from flask import Blueprint, render_template
from panel.routes.update import get_current_version
main_bp = Blueprint('main', __name__)

@main_bp.route('/')
def index():
    try:
        from panel.routes.settings import load_config
        name = (load_config().get('panel_name') or '').strip() or 'VortexPanel'
    except Exception:
        name = 'VortexPanel'
    return render_template('index.html', panel_version=get_current_version(), panel_name=name)
