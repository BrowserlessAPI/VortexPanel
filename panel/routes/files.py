from flask import Blueprint, jsonify, request, session
from panel.utils.authctx import authed as _vp_authed, current_user
from panel.utils import fsuser
from panel.users import file_paths, norm_path, root_of, site_roots
from functools import wraps
import os, re, shutil, stat as _stat
import subprocess, urllib.request, urllib.parse, threading, zipfile, gzip

files_bp = Blueprint('files', __name__)
def req(): return _vp_authed()
ROOT = '/'
def get_webroot():
    """The panel's web root (/www/wwwroot) -- one implementation for the
    whole panel (websites_core -> os_utils.get_webroot())."""
    try:
        from panel.routes.websites_core import get_webroot as _gw
    except ImportError:
        from websites_core import get_webroot as _gw
    return _gw()
MAX_EDIT_SIZE = 1024*1024  # 1MB

def safe_path(p):
    return norm_path(p)


# --- Site managers --------------------------------------------------------------
# An administrator works server-wide as root. Everybody else works inside the websites
# assigned to them, with the file rights of the account that owns the website.
def _site_user():
    """The current user when it is not an administrator, else None."""
    u = current_user()
    return u if u and u.get('role', 'admin') != 'admin' else None


def _no(msg):
    return jsonify({'ok': False, 'error': msg, 'forbidden': True}), 403


def _site_account(root):
    """The account a website's files belong to."""
    uid = os.stat(root).st_uid
    if uid == 0:
        from panel.routes.websites_core import web_owner
        uid = _pwd.getpwnam(web_owner()).pw_uid
    return fsuser.account(uid)


def _in_site(tree=False):
    """For the file manager's routes: a site manager's request runs as the website's account.
    Files there that belong to root (made by an administrator or an older panel) are given to
    that account first; `tree`: folders with everything in them."""
    def deco(fn):
        @wraps(fn)
        def run(*a, **k):
            u = _site_user()
            if not u:
                return fn(*a, **k)
            roots = site_roots(u.get('sites') or [])
            body = request.form.to_dict() if request.path == '/api/files/upload' else request.get_json(silent=True)
            found = file_paths(request.method, request.path, request.args.to_dict(), body)
            if u.get('role') != 'site' or isinstance(found, str) or not found:
                return _no(found if isinstance(found, str) and found else 'Your account does not have access to this page.')
            accts = []
            for kind, real in found:
                root = root_of(real, roots)
                if not root or (kind == 'entry' and real in roots):
                    return _no('You can only open files inside your websites.')
                try:
                    acct = _site_account(root)
                except (OSError, KeyError) as e:
                    return _no(f'The account of this website could not be used: {e}')
                accts.append(acct)
                if root.count('/') >= 2:
                    up = real
                    while up != root and root_of(os.path.dirname(up), [root]):
                        up = os.path.dirname(up)
                        fsuser.adopt(up, acct)
                    fsuser.adopt(real, acct, recursive=tree)
            if len({x.uid for x in accts}) != 1:
                return _no('These websites belong to different accounts. Download the files and upload them instead.')
            with fsuser.run_as(accts[0]):
                return fn(*a, **k)
        return run
    return deco


def _make_dirs(path):
    """os.makedirs, with every new folder readable for the web server (see _public)."""
    new, p = [], path
    while p != '/' and not os.path.lexists(p):
        new.append(p)
        p = os.path.dirname(p)
    os.makedirs(path, exist_ok=True)
    for d in reversed(new):
        _public(d, False)


def _public(path, was_there):
    """A new file or folder in a website is readable for the web server and belongs to the
    website's account, whoever made it. (The panel itself creates files only root can read.)"""
    if was_there:
        return
    try:
        if not fsuser.current():
            real = os.path.realpath(path)
            if not any(real.startswith(w + '/') for w in ('/www/wwwroot', '/var/www', '/home')) \
                    or not fsuser.is_website_folder(real):
                return
            uid = os.stat(os.path.dirname(real)).st_uid
            if uid:
                fsuser.adopt(real, fsuser.account(uid))
        # files with passwords stay readable by the account alone
        if not re.search(r'/\.(ssh|gnupg)(/|$)|/\.env[^/]*$|/wp-config\.php$', path):
            os.chmod(path, 0o755 if os.path.isdir(path) else 0o644)
    except OSError:
        pass


# The file manager is deliberately server-wide (root), but a single misclick
# must not be able to delete/move/chmod the OS itself.
_PROTECTED = {'/', '/bin', '/boot', '/dev', '/etc', '/home', '/lib', '/lib32', '/lib64', '/libx32',
              '/media', '/mnt', '/opt', '/proc', '/root', '/run', '/sbin', '/srv', '/sys', '/tmp',
              '/usr', '/var', '/var/lib', '/var/log', '/var/www', '/www', '/www/wwwroot',
              '/opt/vortexpanel', '/etc/nginx', '/etc/ssh', '/etc/systemd', '/usr/local',
              '/var/lib/mysql', '/var/lib/postgresql', '/var/lib/pgsql', '/var/lib/mongodb'}

def _is_protected(path, follow=True):
    """True for the protected paths themselves (resolved through symlinks when
    follow=True), not for things inside them. Deleting/moving a symlink only
    touches the link, so those callers pass follow=False for links."""
    cands = {path.rstrip('/') or '/'}
    if follow:
        try: cands.add(os.path.realpath(path))
        except OSError: pass
    return any(c in _PROTECTED for c in cands)

def _protected_resp(path):
    return jsonify({'ok':False,'error':f'{path} is a protected system path'}), 403

def _err(e, code=500):
    return jsonify({'ok':False,'error':str(e)}), code

@files_bp.route('/api/files/list')
@_in_site()
def list_files():
    if not req(): return jsonify({'ok':False}),401
    path = safe_path(request.args.get('path', get_webroot()))
    if not os.path.isdir(path): return jsonify({'ok':False,'error':'Not a directory'}),400
    items = []
    try:
        names = sorted(os.listdir(path))
    except PermissionError: return jsonify({'ok':False,'error':'Permission denied'}),403
    except OSError as e: return _err(e)
    for name in names:
        fp = os.path.join(path, name)
        # A broken symlink (or a file deleted mid-listing) used to make
        # os.stat raise and turn the whole directory listing into a 500.
        try:
            st = os.stat(fp)
        except OSError:
            try: st = os.lstat(fp)
            except OSError: continue
        items.append({
            'name': name,
            'path': fp,
            'type': 'dir' if _stat.S_ISDIR(st.st_mode) else 'file',
            'size': st.st_size,
            'mtime': int(st.st_mtime),
            'perms': oct(st.st_mode)[-3:],
            'link': os.path.islink(fp),
        })
    return jsonify({'ok':True,'path':path,'items':items})

def _looks_binary(path):
    try:
        with open(path, 'rb') as f: chunk = f.read(8192)
    except OSError:
        return False
    return b'\x00' in chunk

@files_bp.route('/api/files/read')
@_in_site()
def read_file():
    if not req(): return jsonify({'ok':False}),401
    path = safe_path(request.args.get('path',''))
    if not os.path.isfile(path): return jsonify({'ok':False,'error':'Not a file'}),404
    if os.path.getsize(path) > MAX_EDIT_SIZE:
        return jsonify({'ok':False,'error':'File too large to edit (max 1MB)'}),400
    # Reading a binary file with errors='replace' and saving it back from the
    # editor silently corrupts it - refuse instead.
    if _looks_binary(path):
        return jsonify({'ok':False,'error':'This looks like a binary file and cannot be edited'}),400
    try:
        with open(path, 'r', encoding='utf-8', errors='replace', newline='') as f: content = f.read()
        return jsonify({'ok':True,'content':content,'path':path})
    except Exception as e: return _err(e)

@files_bp.route('/api/files/write', methods=['POST'])
@_in_site()
def write_file():
    if not req(): return jsonify({'ok':False}),401
    d = request.get_json() or {}
    path = safe_path(d.get('path',''))
    content = d.get('content','')
    if not isinstance(content, str): return jsonify({'ok':False,'error':'Invalid content'}),400
    if os.path.isdir(path): return jsonify({'ok':False,'error':'Path is a directory'}),400
    try:
        _make_dirs(os.path.dirname(path))
        _history_save(path)
        there = os.path.exists(path)
        with open(path,'w', encoding='utf-8', newline='') as f: f.write(content)
        _public(path, there)
        return jsonify({'ok':True})
    except Exception as e: return _err(e)

@files_bp.route('/api/files/delete', methods=['POST'])
@_in_site(tree=True)
def delete_file():
    if not req(): return jsonify({'ok':False}),401
    d = request.get_json() or {}
    path = safe_path(d.get('path',''))
    if _is_protected(path, follow=not os.path.islink(path)): return _protected_resp(path)
    if not os.path.lexists(path): return jsonify({'ok':False,'error':'Not found'}),404
    # Recycle bin (Files > Recycle bin): deleted items can be restored for
    # RECYCLE_DAYS days unless the caller asks for a permanent delete.
    if not d.get('permanent') and _recycle_enabled():
        try:
            entry = _recycle_put_site(path) if fsuser.current() else _recycle_put(path)
            return jsonify({'ok':True, 'recycled':entry['id']})
        except Exception as e:
            return _err(f'Could not move it to the recycle bin ({e}); delete permanently instead')
    try:
        # A symlink to a directory: remove the link, never the target tree
        # (rmtree refuses symlinks and the delete used to fail outright).
        if os.path.islink(path) or not os.path.isdir(path): os.unlink(path)
        else: shutil.rmtree(path)
        return jsonify({'ok':True})
    except FileNotFoundError: return jsonify({'ok':False,'error':'Not found'}),404
    except Exception as e: return _err(e)

@files_bp.route('/api/files/mkdir', methods=['POST'])
@_in_site()
def make_dir():
    if not req(): return jsonify({'ok':False}),401
    path = safe_path((request.get_json() or {}).get('path',''))
    try:
        _make_dirs(path)
    except Exception as e: return _err(e)
    return jsonify({'ok':True})

def _move(src, dst):
    if _is_protected(src, follow=not os.path.islink(src)): return _protected_resp(src)
    if not os.path.lexists(src): return jsonify({'ok':False,'error':'Source not found'}),404
    try:
        shutil.move(src, dst)
        return jsonify({'ok':True})
    except Exception as e: return _err(e)

@files_bp.route('/api/files/rename', methods=['POST'])
@_in_site(tree=True)
def rename_file():
    if not req(): return jsonify({'ok':False}),401
    d = request.get_json() or {}
    return _move(safe_path(d.get('src','')), safe_path(d.get('dst','')))

@files_bp.route('/api/files/chmod', methods=['POST'])
@_in_site()
def chmod_file():
    if not req(): return jsonify({'ok':False}),401
    d = request.get_json() or {}
    path = safe_path(d.get('path',''))
    raw = str(d.get('mode','755')).strip()
    try:
        mode = int(raw, 8)
        # setuid, setgid and sticky are for administrators only
        if not 0 <= mode <= (0o777 if _site_user() else 0o7777): raise ValueError
    except ValueError:
        return jsonify({'ok':False,'error':'Invalid mode - use octal like 755 or 0644'}),400
    if _is_protected(path): return _protected_resp(path)
    try:
        os.chmod(path, mode)
    except Exception as e: return _err(e)
    return jsonify({'ok':True})

@files_bp.route('/api/files/upload', methods=['POST'])
@_in_site()
def upload_file():
    if not req(): return jsonify({'ok':False}),401
    path = safe_path(request.form.get('path','/tmp'))
    f = request.files.get('file')
    if not f: return jsonify({'ok':False,'error':'No file'}),400
    # Client-supplied filename: keep only the last component (no '../x').
    name = os.path.basename((f.filename or '').replace('\\', '/'))
    if not name or name in ('.', '..'): return jsonify({'ok':False,'error':'Invalid file name'}),400
    if not os.path.isdir(path): return jsonify({'ok':False,'error':'Target directory does not exist'}),400
    dest = os.path.join(path, name)
    try:
        there = os.path.exists(dest)
        f.save(dest)
        _public(dest, there)
    except Exception as e: return _err(e)
    return jsonify({'ok':True,'path':dest})

@files_bp.route('/api/files/copy', methods=['POST'])
@_in_site(tree=True)
def copy_file():
    if not req(): return jsonify({'ok':False}),401
    d = request.get_json() or {}
    src = safe_path(d.get('src',''))
    dst = safe_path(d.get('dst',''))
    if not os.path.lexists(src): return jsonify({'ok':False,'error':'Source not found'}),404
    try:
        if os.path.isdir(src) and not os.path.islink(src):
            rs, rd = os.path.realpath(src), os.path.realpath(dst)
            if rd == rs or rd.startswith(rs.rstrip('/') + '/'):
                return jsonify({'ok':False,'error':'Cannot copy a directory into itself'}),400
            # symlinks=True copies links as links (following them could pull
            # in an entire unrelated tree, e.g. a link to /).
            shutil.copytree(src, dst, symlinks=True)
        else: shutil.copy2(src, dst, follow_symlinks=False)
        return jsonify({'ok':True})
    except Exception as e: return _err(e)

@files_bp.route('/api/files/move', methods=['POST'])
@_in_site(tree=True)
def move_file():
    if not req(): return jsonify({'ok':False}),401
    d = request.get_json() or {}
    return _move(safe_path(d.get('src','')), safe_path(d.get('dst','')))

@files_bp.route('/api/files/compress', methods=['POST'])
@_in_site(tree=True)
def compress_file():
    if not req(): return jsonify({'ok':False}),401
    d = request.get_json() or {}
    paths  = [safe_path(p) for p in (d.get('paths') or [])]
    output = safe_path(d.get('output',''))
    fmt    = d.get('format','zip')
    if not paths or not d.get('output'): return jsonify({'ok':False,'error':'paths and output required'}),400
    parent = os.path.dirname(paths[0])
    if any(os.path.dirname(p) != parent for p in paths):
        return jsonify({'ok':False,'error':'All items must be in the same directory'}),400
    names  = [os.path.basename(p) for p in paths]
    try:
        if fmt == 'zip':
            if shutil.which('zip'):
                r = subprocess.run(['zip', '-r', '-y', output, '--'] + names, **fsuser.sub(
                                   cwd=parent, capture_output=True, text=True, timeout=3600))
                if r.returncode != 0: return jsonify({'ok':False,'error':(r.stderr or r.stdout)[:500]}),500
            else:
                # zip is not installed on minimal images - use Python's zipfile
                with zipfile.ZipFile(output, 'w', zipfile.ZIP_DEFLATED, allowZip64=True) as zf:
                    for n in names:
                        full = os.path.join(parent, n)
                        if os.path.isdir(full) and not os.path.islink(full):
                            for root, dirs, files in os.walk(full):
                                for fn in files:
                                    fpath = os.path.join(root, fn)
                                    if os.path.isfile(fpath) and not os.path.islink(fpath):
                                        zf.write(fpath, os.path.relpath(fpath, parent))
                        elif os.path.isfile(full) and not os.path.islink(full):
                            zf.write(full, n)
        else:
            r = subprocess.run(['tar', '-czf', output, '--'] + names, **fsuser.sub(
                               cwd=parent, capture_output=True, text=True, timeout=3600))
            if r.returncode != 0: return jsonify({'ok':False,'error':r.stderr[:500]}),500
        return jsonify({'ok':True,'output':output})
    except subprocess.TimeoutExpired: return jsonify({'ok':False,'error':'Compression timed out'}),500
    except Exception as e: return _err(e)

def _zip_extract_py(src, dst):
    real = os.path.realpath(dst)
    with zipfile.ZipFile(src) as zf:
        for m in zf.infolist():
            target = os.path.realpath(os.path.join(real, m.filename))
            if target != real and not target.startswith(real.rstrip('/') + '/'):
                raise ValueError(f'Archive contains an unsafe path: {m.filename}')
        zf.extractall(real)

def _run(cmd, timeout=3600):
    try:
        r = subprocess.run(cmd, **fsuser.sub(public=True, capture_output=True, text=True, timeout=timeout))
        return r.returncode, (r.stderr or r.stdout or '')
    except FileNotFoundError:
        return 127, f'{cmd[0]} is not installed'
    except subprocess.TimeoutExpired:
        return 124, 'Timed out'

@files_bp.route('/api/files/extract', methods=['POST'])
@_in_site()
def extract_file():
    if not req(): return jsonify({'ok':False}),401
    d   = request.get_json() or {}
    src = safe_path(d.get('path',''))
    dst = safe_path(d.get('dest') or os.path.dirname(src))
    if not os.path.isfile(src): return jsonify({'ok':False,'error':'Archive not found'}),404
    try:
        _make_dirs(dst)
        low = src.lower()
        if low.endswith('.zip'):
            rc, out = _run(['unzip', '-o', src, '-d', dst])
            if rc == 0 and 'unsupported compression method' not in out.lower():
                return jsonify({'ok': True, 'error': ''})
            errs = ['unzip: ' + out[:300]]
            # unzip missing (minimal images) or failed: Python zipfile, then 7z
            # (AES-encrypted / method 99 zips).
            try:
                _zip_extract_py(src, dst)
                return jsonify({'ok': True, 'error': ''})
            except Exception as e:
                errs.append('zipfile: ' + str(e)[:200])
            rc7, out7 = _run(['7z', 'x', src, f'-o{dst}', '-y'])
            if rc7 == 0:
                return jsonify({'ok': True, 'error': ''})
            errs.append('7z: ' + out7[:300])
            return jsonify({'ok': False, 'error': ' | '.join(errs)})
        elif low.endswith(('.tar.gz', '.tgz')):
            rc, out = _run(['tar', '-xzf', src, '-C', dst])
        elif low.endswith(('.tar.bz2', '.tbz2')):
            rc, out = _run(['tar', '-xjf', src, '-C', dst])
        elif low.endswith(('.tar.xz', '.txz')):
            rc, out = _run(['tar', '-xJf', src, '-C', dst])
        elif low.endswith('.tar'):
            rc, out = _run(['tar', '-xf', src, '-C', dst])
        elif low.endswith('.gz'):
            # plain gzip (e.g. dump.sql.gz): decompress next to the target
            outp = os.path.join(dst, os.path.basename(src)[:-3])
            with gzip.open(src, 'rb') as fi, open(outp, 'wb') as fo:
                shutil.copyfileobj(fi, fo, 1024 * 1024)
            rc, out = 0, ''
        elif low.endswith(('.7z', '.rar')):
            rc, out = _run(['7z', 'x', src, f'-o{dst}', '-y'])
        else:
            # let tar auto-detect the compression
            rc, out = _run(['tar', '-xf', src, '-C', dst])
        return jsonify({'ok': rc==0, 'error': out[:300] if rc!=0 else ''})
    except Exception as e: return _err(e)

@files_bp.route('/api/files/search')
@_in_site()
def search_files():
    if not req(): return jsonify({'ok':False}),401
    path    = safe_path(request.args.get('path', get_webroot()))
    keyword = request.args.get('q','').strip()
    in_file = request.args.get('content','false') == 'true'
    if not keyword: return jsonify({'ok':True,'results':[]})
    if path in ('/', '/proc', '/sys', '/dev'):
        return jsonify({'ok':False,'error':'Search a more specific directory than '+path,'results':[]})
    results = []
    # capture_output=True together with stderr=DEVNULL raised ValueError on
    # every call, which the old bare except turned into "no files found".
    try:
        if in_file:
            out = subprocess.run(['grep', '-r', '-l', '-I', '-F', '-m', '1', '-e', keyword, '--', path],
                                 **fsuser.sub(stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True,
                                              errors='replace', timeout=30)).stdout
            for line in out.strip().split('\n')[:50]:
                if line.strip(): results.append({'path':line.strip(),'type':'file','name':os.path.basename(line.strip())})
        else:
            out = subprocess.run(['find', path, '-maxdepth', '6', '-iname', '*' + keyword + '*'],
                                 **fsuser.sub(stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True,
                                              errors='replace', timeout=30)).stdout
            for line in out.strip().split('\n')[:100]:
                if line.strip():
                    fp = line.strip()
                    results.append({'path':fp,'type':'dir' if os.path.isdir(fp) else 'file','name':os.path.basename(fp)})
    except subprocess.TimeoutExpired:
        return jsonify({'ok':False,'error':'Search timed out - narrow the directory','results':results})
    except Exception as e:
        return jsonify({'ok':False,'error':str(e),'results':results})
    return jsonify({'ok':True,'results':results})

def _du(path):
    try:
        out = subprocess.run(['du', '-sb', path], **fsuser.sub(stdout=subprocess.PIPE, stderr=subprocess.DEVNULL,
                             text=True, timeout=120)).stdout.strip()
    except (subprocess.TimeoutExpired, OSError):
        return None
    return int(out.split()[0]) if out and out.split()[0].isdigit() else None

@files_bp.route('/api/files/size')
@_in_site()
def calc_size():
    if not req(): return jsonify({'ok':False}),401
    path = safe_path(request.args.get('path',''))
    if os.path.isfile(path): return jsonify({'ok':True,'size':os.path.getsize(path)})
    if not os.path.isdir(path): return jsonify({'ok':False,'error':'Not found'}),404
    size = _du(path)
    if size is None: return jsonify({'ok':False,'error':'Could not calculate size'})
    return jsonify({'ok':True,'size':size})

@files_bp.route('/api/files/remote-download', methods=['POST'])
def remote_download():
    if not req(): return jsonify({'ok':False}),401
    d    = request.get_json() or {}
    url  = d.get('url','').strip()
    dest = safe_path(d.get('dest') or get_webroot())
    if not url: return jsonify({'ok':False,'error':'URL required'}),400
    if urllib.parse.urlparse(url).scheme not in ('http', 'https'):
        return jsonify({'ok':False,'error':'Only http:// and https:// URLs are supported'}),400
    if not os.path.isdir(dest): return jsonify({'ok':False,'error':'Destination directory does not exist'}),400
    fname = os.path.basename(urllib.parse.unquote(urllib.parse.urlparse(url).path)) or 'download'
    if fname in ('.', '..'): fname = 'download'
    fpath = os.path.join(dest, fname)
    from panel.routes.job_state import save_job
    import uuid as _u
    jid = 'dl_' + _u.uuid4().hex[:12]
    state = {'done': False, 'success': False, 'bytes': 0, 'total': 0, 'path': fpath, 'error': ''}
    save_job(jid, state)

    def do_dl():
        # Bounded socket timeout and a .part file so a failed download never
        # leaves a truncated file under the real name. Progress is written to
        # a job file every 2 seconds for the File Manager to show.
        part = fpath + '.part'
        try:
            rq = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (VortexPanel)'})
            with urllib.request.urlopen(rq, timeout=60) as resp, open(part, 'wb') as out:
                state['total'] = int(resp.headers.get('Content-Length') or 0)
                last = 0
                import time as _t
                while True:
                    chunk = resp.read(1024 * 1024)
                    if not chunk:
                        break
                    out.write(chunk)
                    state['bytes'] += len(chunk)
                    if _t.time() - last > 2:
                        last = _t.time(); save_job(jid, state)
            os.replace(part, fpath)
            state['success'] = True
        except Exception as e:
            state['error'] = str(e)[:300]
            try: os.unlink(part)
            except OSError: pass
        state['done'] = True
        save_job(jid, state)
    threading.Thread(target=do_dl, daemon=True).start()
    return jsonify({'ok':True,'filename':fname,'path':fpath,'job_id':jid,'message':'Download started in background'})


@files_bp.route('/api/files/remote-download/<jid>')
def remote_download_status(jid):
    if not req(): return jsonify({'ok':False}),401
    from panel.routes.job_state import load_job
    st = load_job(jid if re.fullmatch(r'dl_[0-9a-f]{12}', jid) else 'x', None)
    if not st: return jsonify({'ok':False,'error':'No such download'}),404
    return jsonify({'ok':True, **st})

@files_bp.route('/api/files/properties')
@_in_site()
def file_properties():
    if not req(): return jsonify({'ok':False}),401
    path = safe_path(request.args.get('path',''))
    if not os.path.lexists(path): return jsonify({'ok':False,'error':'Not found'}),404
    try: st = os.stat(path)
    except OSError: st = os.lstat(path)
    import pwd, grp, time as t
    try: owner = pwd.getpwuid(st.st_uid).pw_name
    except KeyError: owner = str(st.st_uid)
    try: group = grp.getgrgid(st.st_gid).gr_name
    except KeyError: group = str(st.st_gid)
    if os.path.isdir(path):
        size = _du(path) or 0
    else:
        size = st.st_size
    return jsonify({'ok':True,'props':{
        'path':path,'name':os.path.basename(path),
        'type':'directory' if os.path.isdir(path) else 'file',
        'size':size,'perms':oct(st.st_mode)[-3:],
        'owner':owner,'group':group,
        'mtime':t.strftime('%Y-%m-%d %H:%M:%S', t.localtime(st.st_mtime)),
        'atime':t.strftime('%Y-%m-%d %H:%M:%S', t.localtime(st.st_atime)),
    }})

@files_bp.route('/api/files/lint', methods=['POST'])
@_in_site()
def lint_file():
    """Basic syntax check for PHP, Python, JSON"""
    if not req(): return jsonify({'ok':False}),401
    d    = request.get_json() or {}
    path = safe_path(d.get('path',''))
    ext  = os.path.splitext(path)[1].lower()
    errors = []
    try:
        if ext == '.php':
            php_bin = shutil.which('php')
            if not php_bin:
                # remi-only RHEL: no php on PATH, use an installed version
                try:
                    from panel.routes.php import installed_php_layouts
                    lays = installed_php_layouts()
                    php_bin = lays[0]['bin'] if lays else None
                except Exception:
                    php_bin = None
            if not php_bin:
                return jsonify({'ok':True,'errors':[],'clean':True,'skipped':'php-cli is not installed'})
            r = subprocess.run([php_bin, '-l', path], **fsuser.sub(capture_output=True, text=True, timeout=10))
            if r.returncode != 0:
                for line in (r.stdout + '\n' + r.stderr).split('\n'):
                    if 'error' in line.lower() or 'Parse' in line:
                        errors.append(line.strip())
                if not errors: errors.append((r.stdout or r.stderr).strip()[:300])
        elif ext == '.py':
            # compile() in-process: `python3 -m py_compile` wrote __pycache__/
            # directories into the user's site on every lint.
            with open(path, 'rb') as f: src = f.read()
            try:
                compile(src, path, 'exec', dont_inherit=True)
            except SyntaxError as e:
                errors.append(f'{e.msg} (line {e.lineno})')
            except ValueError as e:
                errors.append(str(e))
        elif ext in ('.json',):
            import json as _json
            try:
                with open(path, encoding='utf-8') as f: _json.load(f)
            except ValueError as e:
                errors.append(str(e))
    except Exception as e:
        errors.append(str(e))
    return jsonify({'ok':True,'errors':errors,'clean':len(errors)==0})

def _clamd_config():
    for p in ('/etc/clamav/clamd.conf', '/etc/clamd.d/scan.conf', '/usr/local/etc/clamav/clamd.conf'):
        if os.path.isfile(p): return p
    return None

def _clamd_running():
    for unit in ('clamav-daemon', 'clamd@scan'):
        try:
            r = subprocess.run(['systemctl', 'is-active', unit], capture_output=True, text=True, timeout=10)
            if r.stdout.strip() == 'active': return True
        except (OSError, subprocess.TimeoutExpired): pass
    return False

@files_bp.route('/api/files/scan', methods=['POST'])
@_in_site()
def scan_file():
    if not req(): return jsonify({'ok':False}), 401
    d = request.get_json() or {}
    path = safe_path((d.get('path') or '').strip())
    if not path or not os.path.exists(path):
        return jsonify({'ok':False,'error':'Path not found'})

    # clamdscan when the daemon is up (Debian: clamav-daemon + /etc/clamav/clamd.conf,
    # RHEL: clamd@scan + /etc/clamd.d/scan.conf). --fdpass lets clamd (running as
    # the clamav user) scan files it cannot open itself. Otherwise clamscan.
    conf = _clamd_config()
    if shutil.which('clamdscan') and conf and _clamd_running():
        cmd = ['clamdscan', f'--config-file={conf}', '--fdpass', '--multiscan', '--no-summary', path]
    elif shutil.which('clamscan'):
        cmd = ['clamscan', '--recursive', '--no-summary', path]
    else:
        return jsonify({'ok':False,'error':'ClamAV is not installed'})

    try:
        r = subprocess.run(cmd, **fsuser.sub(capture_output=True, text=True, timeout=1800))
        output = r.stdout + r.stderr
        # Parse results
        infected = []
        for line in output.split('\n'):
            if line.rstrip().endswith('FOUND'):
                parts = line.rsplit(':', 1)
                if len(parts) == 2:
                    infected.append({'file': parts[0].strip(), 'virus': parts[1].replace('FOUND','').strip()})
        # exit codes: 0 clean, 1 virus found, 2 error
        if r.returncode >= 2 and not infected:
            return jsonify({'ok':False,'error':'Scan failed: ' + output.strip()[-400:],'output':output})
        return jsonify({'ok':True, 'clean':r.returncode == 0, 'infected':infected, 'output':output, 'path':path})
    except subprocess.TimeoutExpired:
        return jsonify({'ok':False,'error':'Scan timed out (30 min limit)'})
    except Exception as e:
        return jsonify({'ok':False,'error':str(e)})


# --- Recycle bin, edit history, owner change, remote downloads (v3.7.0) -----------
import json as _json, time as _time, hashlib as _hashlib, uuid as _uuid, pwd as _pwd, grp as _grp

RECYCLE_DIR = '/opt/vortexpanel/data/recycle'
RECYCLE_DAYS = 30
HISTORY_DIR = '/opt/vortexpanel/data/file_history'
HISTORY_KEEP = 20
_SETTINGS = '/opt/vortexpanel/data/files_settings.json'


def _settings():
    try:
        return _json.load(open(_SETTINGS))
    except Exception:
        return {}


def _recycle_enabled():
    return _settings().get('recycle', True)


def _bin_for(path):
    """A recycle directory on the same filesystem as `path` (a rename, not a
    copy), falling back to the panel's data directory."""
    try:
        dev = os.stat(path if os.path.isdir(path) else os.path.dirname(path)).st_dev
        for root in ('/www', '/home', '/var/www', '/srv'):
            if path.startswith(root + '/') and os.path.isdir(root) and os.stat(root).st_dev == dev:
                return os.path.join(root, '.recycle_bin')
    except OSError:
        pass
    return RECYCLE_DIR


def _recycle_dirs():
    return [d for d in {RECYCLE_DIR, '/www/.recycle_bin', '/home/.recycle_bin', '/var/www/.recycle_bin',
                        '/srv/.recycle_bin'} if os.path.isdir(d)]


def _du_quick(p):
    if os.path.islink(p) or not os.path.isdir(p):
        try:
            return os.lstat(p).st_size
        except OSError:
            return 0
    return _du(p) or 0


def _recycle_put(path):
    bin_ = _bin_for(path)
    os.makedirs(bin_, mode=0o700, exist_ok=True)
    os.chmod(bin_, 0o700)
    rid = f'{int(_time.time())}_{_uuid.uuid4().hex[:8]}'
    slot = os.path.join(bin_, rid)
    os.makedirs(slot, mode=0o700)
    entry = {'id': rid, 'path': path, 'name': os.path.basename(path), 'deleted': int(_time.time()),
             'type': 'dir' if (os.path.isdir(path) and not os.path.islink(path)) else 'file',
             'size': _du_quick(path), 'bin': bin_}
    shutil.move(path, os.path.join(slot, 'item'))
    with open(os.path.join(slot, 'meta.json'), 'w') as f:
        _json.dump(entry, f)
    return entry


def _recycle_put_site(path):
    """The recycle bin for a site manager. The bin belongs to root, so the move is done as
    root, between two folders opened without following links."""
    path = os.path.join(os.path.realpath(os.path.dirname(path)), os.path.basename(path))
    size, is_dir = _du_quick(path), os.path.isdir(path) and not os.path.islink(path)
    with fsuser.as_root():
        bin_ = os.path.realpath(_bin_for(path))
        os.makedirs(bin_, mode=0o700, exist_ok=True)
        os.chmod(bin_, 0o700)
        rid = f'{int(_time.time())}_{_uuid.uuid4().hex[:8]}'
        slot = os.path.join(bin_, rid)
        os.makedirs(slot, mode=0o700)
        try:
            fsuser.rename(path, os.path.join(slot, 'item'))
        except OSError:
            os.rmdir(slot)
            raise
        entry = {'id': rid, 'path': path, 'name': os.path.basename(path), 'deleted': int(_time.time()),
                 'type': 'dir' if is_dir else 'file', 'size': size, 'bin': bin_}
        with open(os.path.join(slot, 'meta.json'), 'w') as f:
            _json.dump(entry, f)
    return entry


def _recycle_mine(e):
    """May the current user see and restore this entry? A site manager: only what was deleted
    in a website assigned to them."""
    u = _site_user()
    if not u:
        return True
    p = str(e.get('path') or '')
    return p.startswith('/') and root_of(os.path.realpath(os.path.dirname(p)), site_roots(u.get('sites') or [])) is not None


def _recycle_list():
    out = []
    for b in _recycle_dirs():
        for rid in os.listdir(b):
            try:
                e = _json.load(open(os.path.join(b, rid, 'meta.json')))
                e['bin'] = b
                out.append(e)
            except Exception:
                continue
    out.sort(key=lambda e: e.get('deleted', 0), reverse=True)
    return out


def _recycle_find(rid):
    if not re.fullmatch(r'\d+_[0-9a-f]{8}', rid or ''):
        return None
    for e in _recycle_list():
        if e['id'] == rid:
            return e
    return None


def recycle_purge_old(days=None):
    days = days if days is not None else int(_settings().get('recycle_days', RECYCLE_DAYS))
    cutoff = _time.time() - days * 86400
    n = 0
    for e in _recycle_list():
        if e.get('deleted', 0) < cutoff:
            shutil.rmtree(os.path.join(e['bin'], e['id']), ignore_errors=True)
            n += 1
    return n


@files_bp.route('/api/files/recycle')
def recycle_list():
    if not req(): return jsonify({'ok':False}),401
    st = _settings()
    return jsonify({'ok':True, 'items':[e for e in _recycle_list() if _recycle_mine(e)][:1000], 'enabled':st.get('recycle', True),
                    'days':int(st.get('recycle_days', RECYCLE_DAYS))})


@files_bp.route('/api/files/recycle/settings', methods=['PUT'])
def recycle_settings():
    if not req(): return jsonify({'ok':False}),401
    if _site_user(): return _no('Only an administrator can do this.')
    d = request.get_json() or {}
    st = _settings()
    if 'enabled' in d: st['recycle'] = bool(d['enabled'])
    if 'days' in d:
        try: st['recycle_days'] = max(1, min(365, int(d['days'])))
        except (TypeError, ValueError): return jsonify({'ok':False,'error':'Days must be a number'}),400
    os.makedirs(os.path.dirname(_SETTINGS), exist_ok=True)
    with open(_SETTINGS, 'w') as f: _json.dump(st, f)
    return jsonify({'ok':True})


@files_bp.route('/api/files/recycle/restore', methods=['POST'])
def recycle_restore():
    if not req(): return jsonify({'ok':False}),401
    e = _recycle_find((request.get_json() or {}).get('id'))
    if not e or not _recycle_mine(e): return jsonify({'ok':False,'error':'Not found in the recycle bin'}),404
    dest = e['path']
    site = _site_user()
    if site: dest = os.path.join(os.path.realpath(os.path.dirname(dest)), os.path.basename(dest))
    if os.path.lexists(dest):
        base, ext = os.path.splitext(dest)
        dest = f'{base}.restored-{_time.strftime("%Y%m%d%H%M%S")}{ext}'
    if site:
        try:
            acct = _site_account(root_of(os.path.dirname(dest), site_roots(site.get('sites') or [])))
            with fsuser.run_as(acct):
                _make_dirs(os.path.dirname(dest))
            fsuser.rename(os.path.join(os.path.realpath(e['bin']), e['id'], 'item'), dest)
            fsuser.adopt(dest, acct, recursive=True)
        except (OSError, KeyError) as x:
            return _err(f'Could not restore it ({x})')
    else:
        os.makedirs(os.path.dirname(dest), exist_ok=True)
        shutil.move(os.path.join(e['bin'], e['id'], 'item'), dest)
    shutil.rmtree(os.path.join(e['bin'], e['id']), ignore_errors=True)
    return jsonify({'ok':True, 'path':dest})


@files_bp.route('/api/files/recycle/<rid>', methods=['DELETE'])
def recycle_delete(rid):
    if not req(): return jsonify({'ok':False}),401
    if rid == 'all':
        if _site_user(): return _no('Only an administrator can empty the recycle bin.')
        n = 0
        for e in _recycle_list():
            shutil.rmtree(os.path.join(e['bin'], e['id']), ignore_errors=True); n += 1
        return jsonify({'ok':True, 'removed':n})
    e = _recycle_find(rid)
    if not e or not _recycle_mine(e): return jsonify({'ok':False,'error':'Not found'}),404
    shutil.rmtree(os.path.join(e['bin'], e['id']), ignore_errors=True)
    return jsonify({'ok':True})


def _hist_dir(path):
    return os.path.join(HISTORY_DIR, _hashlib.sha256(path.encode()).hexdigest()[:24])


def _history_save(path):
    """Keep the previous content of a file before the editor overwrites it. It is read with
    the rights of the request and stored as root (the panel's data folder is root's)."""
    try:
        if not os.path.isfile(path) or os.path.getsize(path) > MAX_EDIT_SIZE:
            return
        with open(path, 'rb') as f: old = f.read(MAX_EDIT_SIZE + 1)
        st = os.stat(path)
        with fsuser.as_root():
            d = _hist_dir(path)
            os.makedirs(d, mode=0o700, exist_ok=True)
            with open(os.path.join(d, 'path'), 'w') as f: f.write(path)
            v = os.path.join(d, _time.strftime('%Y%m%d-%H%M%S') + f'-{_uuid.uuid4().hex[:4]}')
            with open(v, 'wb') as f: f.write(old)
            os.utime(v, (st.st_atime, st.st_mtime))
            versions = sorted(v for v in os.listdir(d) if v != 'path')
            for v in versions[:-HISTORY_KEEP]:
                os.unlink(os.path.join(d, v))
    except Exception:
        pass


@files_bp.route('/api/files/history')
def file_history():
    if not req(): return jsonify({'ok':False}),401
    path = safe_path(request.args.get('path',''))
    d = _hist_dir(path)
    out = []
    if os.path.isdir(d):
        for v in sorted((v for v in os.listdir(d) if v != 'path'), reverse=True):
            st = os.stat(os.path.join(d, v))
            out.append({'version': v, 'size': st.st_size, 'time': int(st.st_mtime)})
    ver = request.args.get('version')
    if ver:
        if not re.fullmatch(r'\d{8}-\d{6}-[0-9a-f]{4}', ver) or not os.path.exists(os.path.join(d, ver)):
            return jsonify({'ok':False,'error':'No such version'}),404
        with open(os.path.join(d, ver), 'r', encoding='utf-8', errors='replace') as f:
            return jsonify({'ok':True, 'content':f.read()})
    return jsonify({'ok':True, 'versions':out})


@files_bp.route('/api/files/history/restore', methods=['POST'])
@_in_site()
def file_history_restore():
    if not req(): return jsonify({'ok':False}),401
    d0 = request.get_json() or {}
    path = safe_path(d0.get('path',''))
    ver = str(d0.get('version') or '')
    src = os.path.join(_hist_dir(path), ver)
    with fsuser.as_root():
        if not re.fullmatch(r'\d{8}-\d{6}-[0-9a-f]{4}', ver) or not os.path.exists(src):
            return jsonify({'ok':False,'error':'No such version'}),404
        with open(src, 'rb') as f: old = f.read()
    _history_save(path)
    try:
        there = os.path.exists(path)
        with open(path, 'wb') as f: f.write(old)
        _public(path, there)
    except OSError as e:
        return _err(e)
    return jsonify({'ok':True})


@files_bp.route('/api/files/chown', methods=['POST'])
def chown_path():
    if not req(): return jsonify({'ok':False}),401
    d = request.get_json() or {}
    path = safe_path(d.get('path',''))
    if _is_protected(path): return _protected_resp(path)
    if not os.path.lexists(path): return jsonify({'ok':False,'error':'Not found'}),404
    u = _site_user()
    if u:
        # a website's files can only be given (back) to the website's own account
        real = os.path.realpath(path)
        root = root_of(real, site_roots(u.get('sites') or []))
        if not root: return _no('You can only open files inside your websites.')
        try:
            acct = _site_account(root)
        except (OSError, KeyError) as e:
            return _err(e)
        if str(d.get('owner') or '') != acct.name or str(d.get('group') or acct.group) != acct.group:
            return _no(f'Files of this website can only belong to {acct.name}:{acct.group}.')
        return jsonify({'ok':True, 'changed':fsuser.adopt(real, acct, recursive=bool(d.get('recursive')), any_owner=True)})
    try:
        uid = _pwd.getpwnam(str(d.get('owner') or '')).pw_uid
        gid = _grp.getgrnam(str(d.get('group') or d.get('owner') or '')).gr_gid
    except KeyError:
        return jsonify({'ok':False,'error':'Unknown user or group'}),400
    n = 0
    try:
        os.lchown(path, uid, gid); n += 1
        if d.get('recursive') and os.path.isdir(path) and not os.path.islink(path):
            for root, dirs, files in os.walk(path):
                for x in dirs + files:
                    os.lchown(os.path.join(root, x), uid, gid); n += 1
    except OSError as e:
        return _err(e)
    return jsonify({'ok':True, 'changed':n})


@files_bp.route('/api/files/owners')
def owner_choices():
    if not req(): return jsonify({'ok':False}),401
    u = _site_user()
    if u:
        accts = []
        for root in site_roots(u.get('sites') or []):
            try: accts.append(_site_account(root))
            except (OSError, KeyError): pass
        return jsonify({'ok':True, 'users':sorted({a.name for a in accts}), 'groups':sorted({a.group for a in accts})})
    users = sorted({p.pw_name for p in _pwd.getpwall()
                    if p.pw_uid == 0 or p.pw_uid >= 1000 or p.pw_name in ('www-data', 'nginx', 'apache', 'nobody', 'www', 'lsadm', 'caddy')})
    groups = sorted({g.gr_name for g in _grp.getgrall()
                     if g.gr_gid == 0 or g.gr_gid >= 1000 or g.gr_name in ('www-data', 'nginx', 'apache', 'nogroup', 'nobody', 'www', 'lsadm', 'caddy')})
    return jsonify({'ok':True, 'users':users, 'groups':groups})
