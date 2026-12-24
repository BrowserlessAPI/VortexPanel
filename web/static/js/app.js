// Line-icon set used instead of emoji across the UI (Feather-style paths).
const VP_ICONS = {"grid": "<rect x=\"3\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"3\" width=\"7\" height=\"7\"/><rect x=\"14\" y=\"14\" width=\"7\" height=\"7\"/><rect x=\"3\" y=\"14\" width=\"7\" height=\"7\"/>", "globe": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/><path d=\"M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z\"/>", "lock": "<rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/>", "key": "<circle cx=\"7.5\" cy=\"15.5\" r=\"5.5\"/><path d=\"M11.4 11.6L21 2m-5 5l3 3m-6-6l3 3\"/>", "shield": "<path d=\"M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z\"/>", "alert": "<path d=\"M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z\"/><line x1=\"12\" y1=\"9\" x2=\"12\" y2=\"13\"/><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"/>", "info": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"12\" y1=\"16\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"8\" x2=\"12.01\" y2=\"8\"/>", "zap": "<polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"/>", "check": "<path d=\"M22 11.08V12a10 10 0 1 1-5.93-9.14\"/><polyline points=\"22 4 12 14.01 9 11.01\"/>", "x-circle": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"15\" y1=\"9\" x2=\"9\" y2=\"15\"/><line x1=\"9\" y1=\"9\" x2=\"15\" y2=\"15\"/>", "ban": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><line x1=\"4.93\" y1=\"4.93\" x2=\"19.07\" y2=\"19.07\"/>", "search": "<circle cx=\"11\" cy=\"11\" r=\"8\"/><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"/>", "folder": "<path d=\"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z\"/>", "file": "<path d=\"M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><polyline points=\"13 2 13 9 20 9\"/>", "file-text": "<path d=\"M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><polyline points=\"13 2 13 9 20 9\"/><line x1=\"16\" y1=\"13\" x2=\"8\" y2=\"13\"/><line x1=\"16\" y1=\"17\" x2=\"8\" y2=\"17\"/>", "file-code": "<path d=\"M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z\"/><polyline points=\"13 2 13 9 20 9\"/><polyline points=\"10 12.5 8 15 10 17.5\"/><polyline points=\"14 12.5 16 15 14 17.5\"/>", "image": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/><polyline points=\"21 15 16 10 5 21\"/>", "archive": "<polyline points=\"21 8 21 21 3 21 3 8\"/><rect x=\"1\" y=\"3\" width=\"22\" height=\"5\"/><line x1=\"10\" y1=\"12\" x2=\"14\" y2=\"12\"/>", "package": "<path d=\"M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z\"/><polyline points=\"3.27 6.96 12 12.01 20.73 6.96\"/><line x1=\"12\" y1=\"22.08\" x2=\"12\" y2=\"12\"/>", "external": "<path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/><polyline points=\"15 3 21 3 21 9\"/><line x1=\"10\" y1=\"14\" x2=\"21\" y2=\"3\"/>", "hard-drive": "<line x1=\"22\" y1=\"12\" x2=\"2\" y2=\"12\"/><path d=\"M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z\"/><line x1=\"6\" y1=\"16\" x2=\"6.01\" y2=\"16\"/><line x1=\"10\" y1=\"16\" x2=\"10.01\" y2=\"16\"/>", "settings": "<circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z\"/>", "database": "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\"/><path d=\"M21 12c0 1.66-4 3-9 3s-9-1.34-9-3\"/><path d=\"M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5\"/>", "shuffle": "<polyline points=\"16 3 21 3 21 8\"/><line x1=\"4\" y1=\"20\" x2=\"21\" y2=\"3\"/><polyline points=\"21 16 21 21 16 21\"/><line x1=\"15\" y1=\"15\" x2=\"21\" y2=\"21\"/><line x1=\"4\" y1=\"4\" x2=\"9\" y2=\"9\"/>", "link": "<path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/>", "clipboard": "<path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/>", "trash": "<polyline points=\"3 6 5 6 21 6\"/><path d=\"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\"/>", "clock": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><polyline points=\"12 6 12 12 16 14\"/>", "tool": "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"/>", "play": "<polygon points=\"6 3 20 12 6 21 6 3\"/>", "cloud": "<path d=\"M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z\"/>", "redirect": "<polyline points=\"15 10 20 15 15 20\"/><path d=\"M4 4v7a4 4 0 0 0 4 4h12\"/>", "book": "<path d=\"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z\"/><path d=\"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z\"/>", "monitor": "<rect x=\"2\" y=\"3\" width=\"20\" height=\"14\" rx=\"2\"/><line x1=\"8\" y1=\"21\" x2=\"16\" y2=\"21\"/><line x1=\"12\" y1=\"17\" x2=\"12\" y2=\"21\"/>", "cpu": "<rect x=\"4\" y=\"4\" width=\"16\" height=\"16\" rx=\"2\"/><rect x=\"9\" y=\"9\" width=\"6\" height=\"6\"/><line x1=\"9\" y1=\"1\" x2=\"9\" y2=\"4\"/><line x1=\"15\" y1=\"1\" x2=\"15\" y2=\"4\"/><line x1=\"9\" y1=\"20\" x2=\"9\" y2=\"23\"/><line x1=\"15\" y1=\"20\" x2=\"15\" y2=\"23\"/><line x1=\"20\" y1=\"9\" x2=\"23\" y2=\"9\"/><line x1=\"20\" y1=\"14\" x2=\"23\" y2=\"14\"/><line x1=\"1\" y1=\"9\" x2=\"4\" y2=\"9\"/><line x1=\"1\" y1=\"14\" x2=\"4\" y2=\"14\"/>", "send": "<line x1=\"22\" y1=\"2\" x2=\"11\" y2=\"13\"/><polygon points=\"22 2 15 22 11 13 2 9 22 2\"/>", "arrow-up": "<line x1=\"12\" y1=\"19\" x2=\"12\" y2=\"5\"/><polyline points=\"5 12 12 5 19 12\"/>", "upload": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"17 8 12 3 7 8\"/><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"15\"/>", "download": "<path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\"/>", "circle": "<circle cx=\"12\" cy=\"12\" r=\"9\"/>", "dot": "<circle cx=\"12\" cy=\"12\" r=\"5\" fill=\"currentColor\" stroke=\"none\"/>", "edit": "<path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z\"/>", "scissors": "<circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><line x1=\"20\" y1=\"4\" x2=\"8.12\" y2=\"15.88\"/><line x1=\"14.47\" y1=\"14.48\" x2=\"20\" y2=\"20\"/><line x1=\"8.12\" y1=\"8.12\" x2=\"12\" y2=\"12\"/>", "pin": "<path d=\"M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z\"/><circle cx=\"12\" cy=\"10\" r=\"3\"/>", "mail": "<path d=\"M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z\"/><polyline points=\"22,6 12,13 2,6\"/>", "activity": "<polyline points=\"22 12 18 12 15 21 9 3 6 12 2 12\"/>", "sliders": "<line x1=\"4\" y1=\"21\" x2=\"4\" y2=\"14\"/><line x1=\"4\" y1=\"10\" x2=\"4\" y2=\"3\"/><line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"3\"/><line x1=\"20\" y1=\"21\" x2=\"20\" y2=\"16\"/><line x1=\"20\" y1=\"12\" x2=\"20\" y2=\"3\"/><line x1=\"1\" y1=\"14\" x2=\"7\" y2=\"14\"/><line x1=\"9\" y1=\"8\" x2=\"15\" y2=\"8\"/><line x1=\"17\" y1=\"16\" x2=\"23\" y2=\"16\"/>", "power": "<path d=\"M18.36 6.64a9 9 0 1 1-12.73 0\"/><line x1=\"12\" y1=\"2\" x2=\"12\" y2=\"12\"/>", "bar-chart": "<line x1=\"12\" y1=\"20\" x2=\"12\" y2=\"10\"/><line x1=\"18\" y1=\"20\" x2=\"18\" y2=\"4\"/><line x1=\"6\" y1=\"20\" x2=\"6\" y2=\"16\"/>", "trending-up": "<polyline points=\"23 6 13.5 15.5 8.5 10.5 1 18\"/><polyline points=\"17 6 23 6 23 12\"/>", "trending-down": "<polyline points=\"23 18 13.5 8.5 8.5 13.5 1 6\"/><polyline points=\"17 18 23 18 23 12\"/>", "droplet": "<path d=\"M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z\"/>", "code": "<polyline points=\"16 18 22 12 16 6\"/><polyline points=\"8 6 2 12 8 18\"/>", "terminal": "<polyline points=\"4 17 10 11 4 5\"/><line x1=\"12\" y1=\"19\" x2=\"20\" y2=\"19\"/>", "refresh": "<polyline points=\"23 4 23 10 17 10\"/><polyline points=\"1 20 1 14 7 14\"/><path d=\"M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15\"/>", "repeat": "<polyline points=\"17 1 21 5 17 9\"/><path d=\"M3 11V9a4 4 0 0 1 4-4h14\"/><polyline points=\"7 23 3 19 7 15\"/><path d=\"M21 13v2a4 4 0 0 1-4 4H3\"/>", "film": "<rect x=\"2\" y=\"2\" width=\"20\" height=\"20\" rx=\"2.18\"/><line x1=\"7\" y1=\"2\" x2=\"7\" y2=\"22\"/><line x1=\"17\" y1=\"2\" x2=\"17\" y2=\"22\"/><line x1=\"2\" y1=\"12\" x2=\"22\" y2=\"12\"/>", "music": "<path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/>", "wifi": "<path d=\"M5 12.55a11 11 0 0 1 14.08 0\"/><path d=\"M1.42 9a16 16 0 0 1 21.16 0\"/><path d=\"M8.53 16.11a6 6 0 0 1 6.95 0\"/><line x1=\"12\" y1=\"20\" x2=\"12.01\" y2=\"20\"/>", "cart": "<circle cx=\"9\" cy=\"21\" r=\"1\"/><circle cx=\"20\" cy=\"21\" r=\"1\"/><path d=\"M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6\"/>", "eye": "<path d=\"M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "tag": "<path d=\"M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z\"/><line x1=\"7\" y1=\"7\" x2=\"7.01\" y2=\"7\"/>", "heart": "<path d=\"M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z\"/>", "server": "<rect x=\"2\" y=\"2\" width=\"20\" height=\"8\" rx=\"2\"/><rect x=\"2\" y=\"14\" width=\"20\" height=\"8\" rx=\"2\"/><line x1=\"6\" y1=\"6\" x2=\"6.01\" y2=\"6\"/><line x1=\"6\" y1=\"18\" x2=\"6.01\" y2=\"18\"/>", "layers": "<polygon points=\"12 2 2 7 12 12 22 7 12 2\"/><polyline points=\"2 17 12 22 22 17\"/><polyline points=\"2 12 12 17 22 12\"/>", "square": "<rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/>", "wind": "<path d=\"M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2\"/>", "bug": "<circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 2v5M12 17v5M2 12h5M17 12h5M4.9 4.9l3.5 3.5M15.6 15.6l3.5 3.5M4.9 19.1l3.5-3.5M15.6 8.4l3.5-3.5\"/>", "home": "<path d=\"M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"/><polyline points=\"9 22 9 12 15 12 15 22\"/>", "users": "<path d=\"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M23 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/>", "compass": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><polygon points=\"16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76\"/>", "puzzle": "<path d=\"M19.4 11H18V7a2 2 0 0 0-2-2h-4V3.6a2.6 2.6 0 0 0-5.2 0V5H3v5h1.4a2.6 2.6 0 0 1 0 5.2H3V21h5.8v-1.4a2.6 2.6 0 0 1 5.2 0V21H18v-4h1.4a2.6 2.6 0 0 0 0-5.2z\"/>", "bot": "<rect x=\"3\" y=\"8\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M12 8V4\"/><circle cx=\"12\" cy=\"3\" r=\"1\"/><line x1=\"9\" y1=\"14\" x2=\"9.01\" y2=\"14\"/><line x1=\"15\" y1=\"14\" x2=\"15.01\" y2=\"14\"/>", "flame": "<path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z\"/>", "bulb": "<path d=\"M9 18h6\"/><path d=\"M10 22h4\"/><path d=\"M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z\"/>", "disc": "<circle cx=\"12\" cy=\"12\" r=\"10\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/>", "bucket": "<path d=\"M4 7h16l-2 14H6z\"/><ellipse cx=\"12\" cy=\"7\" rx=\"8\" ry=\"2\"/>", "feather": "<path d=\"M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z\"/><line x1=\"16\" y1=\"8\" x2=\"2\" y2=\"22\"/><line x1=\"17.5\" y1=\"15\" x2=\"9\" y2=\"15\"/>", "hole": "<ellipse cx=\"12\" cy=\"14\" rx=\"9\" ry=\"4\"/><path d=\"M3 14V8\"/><path d=\"M21 14V8\"/>", "coffee": "<path d=\"M18 8h1a4 4 0 0 1 0 8h-1\"/><path d=\"M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z\"/><line x1=\"6\" y1=\"1\" x2=\"6\" y2=\"4\"/><line x1=\"10\" y1=\"1\" x2=\"10\" y2=\"4\"/><line x1=\"14\" y1=\"1\" x2=\"14\" y2=\"4\"/>"};
// Alpine 3.15 applies a STRING :style with setAttribute('style'), which wipes
// the element's own style="..." and the display:none that x-show sets (hidden
// boxes reappear as empty bars). An OBJECT :style is merged property by
// property instead, so every :style in the templates goes through vpCss().
function vpCss(v){
  if (!v) return {};
  if (typeof v === 'object') return v;
  const o = {};
  String(v).split(';').forEach(d => {
    const i = d.indexOf(':');
    if (i > 0) { const k = d.slice(0, i).trim(), val = d.slice(i + 1).trim(); if (k && val) o[k] = val; }
  });
  return o;
}
// Phone layout for tables: every cell gets data-label = its column's header,
// so CSS can show each row as a card of "label: value" lines (no sideways
// scrolling, action buttons always visible). Runs whenever rows are added.
function vpLabelTables(root) {
  (root || document).querySelectorAll('table.data-table').forEach(t => {
    const heads = [...t.querySelectorAll(':scope > thead th')].map(th => (th.textContent || '').trim());
    if (!heads.length) return;
    t.querySelectorAll(':scope > tbody > tr').forEach(tr => {
      let i = 0;
      for (const td of tr.children) {
        if (td.tagName !== 'TD') continue;
        const lab = heads[i] || '';
        if (td.getAttribute('data-label') !== lab) td.setAttribute('data-label', lab);
        i += parseInt(td.getAttribute('colspan') || '1', 10);
      }
    });
  });
}
(function () {
  let pending = false;
  const run = () => { pending = false; try { vpLabelTables(document); } catch (e) {} };
  const start = () => {
    run();
    new MutationObserver(() => { if (!pending) { pending = true; requestAnimationFrame(run); } })
      .observe(document.body, {childList: true, subtree: true});
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
function vpEsc(t){ return String(t==null?'':t).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function vpIcon(n){
  if(!n) return '';
  n = String(n);
  // Raw SVG pass-through only for markup without script/handlers (icons can
  // come from server data, and this result is rendered with x-html).
  if(n.startsWith('<svg') && !/<script|\son\w+\s*=|javascript:/i.test(n)) return n;
  const p = VP_ICONS[n];
  if(p) return '<svg class="vp-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+p+'</svg>';
  return vpEsc(n);
}
window.vpIcon = vpIcon; window.vpEsc = vpEsc;

// --- UTILITIES ------------------------------------------------------------------
// CodeMirror instance kept OUTSIDE Alpine's reactive data on purpose: Alpine
// deep-proxies object properties, and CodeMirror's internal closures hold
// references to the raw instance. Mixing raw + proxied references to the same
// instance breaks internal identity checks (editing silently fails while
// simple things like cursor tracking still work). Keeping it module-level
// avoids this entirely.
let _editorCM = null;

// Every page is mounted behind the login screen and loads its data on start.
// Until the session is confirmed those calls can only get 401s (about 50 per
// page load), so they are answered locally; each page loads again on
// 'vortex-logged-in'.
let _vpAuthed = false;
// Mirror of panel/users.py for limited roles, so pages that a viewer or site
// manager cannot use do not fire requests the server would refuse anyway
// (the server stays the authority).
let _vpRole = 'admin', _vpSites = [];
function _vpRoleAllows(method, url) {
  if (_vpRole === 'admin') return true;
  const p = url.split('?')[0];
  if (/^\/api\/auth\/(security-settings|audit-log)/.test(p)) return false;
  if (/^\/api\/(auth|i18n|health|users\/me)\b/.test(p)) return true;
  if (_vpRole === 'viewer') {
    return method === 'GET' && (/^\/api\/(dashboard|system|monitor|monitoring|bandwidth|services|alerts\/history)(\/|$)/.test(p)
      || p === '/api/websites' || p === '/api/modules' || p === '/api/modules/list');
  }
  if (_vpRole === 'site') {
    if (method === 'GET' && /^\/api\/(dashboard|system)(\/|$)/.test(p)) return true;
    if (method === 'GET' && ['/api/websites', '/api/wp/sites', '/api/backups/sites', '/api/websites/php-versions',
        '/api/wp/php-versions', '/api/wp/wp-versions', '/api/wp/db-engines'].includes(p)) return true;
    const m = p.match(/^\/api\/(?:websites|wp)\/([^\/]+)/) || p.match(/^\/api\/backups\/sites\/([^\/]+)\//);
    if (m) return _vpSites.includes(decodeURIComponent(m[1]));
    return /^\/api\/files\//.test(p);
  }
  return false;
}
async function api(method, url, body) {
  if (_vpAuthed && url.startsWith('/api/') && !_vpRoleAllows(method, url)) {
    return { ok: false, forbidden: true, error: 'Your account does not have access to this.' };
  }
  if (!_vpAuthed && url.startsWith('/api/') && !/^\/api\/(auth\/(check|login|verify-2fa|logout)|i18n|health)/.test(url)) {
    return { ok: false, error: 'Unauthorized' };
  }
  const opts = { method, headers: {'Content-Type':'application/json'}, cache: 'no-store' };
  if (body) opts.body = JSON.stringify(body);
  try {
    const r = await fetch(url, opts);
    try {
      return await r.json();
    } catch (parseErr) {
      // Server responded but not with JSON - happens during a brief restart
      // window (deploy.sh) when a proxy serves its own error page instead
      // of the app. Report this the same way a normal API error would look,
      // rather than throwing an uncaught exception into whichever
      // component's init() was awaiting this call.
      return { ok: false, error: `Server returned an unexpected response (HTTP ${r.status})` };
    }
  } catch (networkErr) {
    // The request never reached the server at all - also typical during a
    // deploy restart. Same reasoning: fail gracefully instead of throwing.
    return { ok: false, error: 'Network error — the server may be restarting, try again in a moment' };
  }
}
const get  = url       => api('GET', url);
const post = (url, b)  => api('POST', url, b);
const put  = (url, b)  => api('PUT', url, b);
const del  = (url, b)  => api('DELETE', url, b);

// Current page of the root app, or null while logged out. Page components are
// all mounted at once (x-show, not x-if), so polling timers must check this
// themselves -- otherwise every page keeps hitting the server in the
// background forever.
function vpActivePage() {
  try {
    const el = document.getElementById('vortex-root');
    const d = el && window.Alpine ? Alpine.$data(el) : null;
    return d && d.loggedIn ? d.page : null;
  } catch (e) { return null; }
}

// Page components start in order: the page on screen first, the others one after
// another once it has loaded, so they do not all hit the server at the same moment
// after login (the panel serves 16 requests at a time). Opening a page starts it
// at once. Used in index.html: x-data="vpLazy('modules', modulesPage())".
const _vpLazyQ = [];
let _vpLazyBusy = false;
function _vpLazyPump() {
  if (_vpLazyBusy) return;
  _vpLazyBusy = true;
  setTimeout(async () => {
    while (_vpLazyQ.length) {
      const go = _vpLazyQ.shift();
      // each page gets up to 3 s before the next one starts
      await Promise.race([go(), new Promise(r => setTimeout(r, 3000))]);
    }
    _vpLazyBusy = false;
  }, 1500);
}
function vpLazy(pageId, obj) {
  const orig = obj && obj.init;
  if (typeof orig !== 'function') return obj;
  let started = false;
  obj.init = function () {
    const self = this;
    if (started) return orig.call(self);
    const go = () => {
      if (started) return Promise.resolve();
      started = true;
      try { return Promise.resolve(orig.call(self)).catch(() => {}); } catch (e) { return Promise.resolve(); }
    };
    if (vpActivePage() === pageId) return go();
    window.addEventListener('vp:page', e => { if (e.detail === pageId) go(); });
    document.addEventListener('vortex-logged-in', () => setTimeout(() => {
      if (started) return;
      if (vpActivePage() === pageId) go(); else { _vpLazyQ.push(go); _vpLazyPump(); }
    }, 0));
  };
  return obj;
}

// Poll a background-job status URL until it reports done. Several job
// endpoints keep their state in the memory of one gunicorn worker, so a poll
// can land on a worker that has never seen the job and get "not found";
// those misses are tolerated for a while instead of freezing the job window
// on "Working..." forever. onUpdate(j) gets every successful response;
// onDone(j) is called exactly once (j.ok false + j.error when it gave up).
function vpPollJob(url, onUpdate, onDone, opts) {
  const o = Object.assign({interval: 800, maxMisses: 60, active: null}, opts || {});
  let misses = 0, stopped = false;
  const tick = async () => {
    if (stopped) return;
    if (o.active && !o.active()) { stopped = true; return; }
    const j = await get(url);
    if (j && j.ok) {
      misses = 0;
      try { onUpdate && onUpdate(j); } catch (e) {}
      if (j.done) { stopped = true; onDone && onDone(j); return; }
    } else if (++misses > o.maxMisses) {
      stopped = true;
      onDone && onDone({ok:false, done:true, success:false,
        error: (j && j.error ? j.error + ' -- ' : '') + 'lost track of the job. It may still be running on the server; refresh in a minute to see the result.'});
      return;
    }
    setTimeout(tick, o.interval);
  };
  setTimeout(tick, Math.min(500, o.interval));
  return () => { stopped = true; };
}

// Register a component's global event listeners only once. init() is called
// again on every 'vortex-logged-in', and re-adding listeners there doubled
// them on each login (two project creations per click, double reloads,
// multiplied polling timers).
// Keyed by the component's own method object (a fresh function per component
// instance), NOT by a flag on `this`: Alpine merges nested x-data scopes, so a
// flag set on the root app was visible from every page component and made
// them all skip their listeners (pages then never loaded after login).
const _vpOnceSeen = new WeakSet();
function vpOnce(self, key) {
  const fn = self ? self[key] : null;
  const token = (typeof fn === 'function') ? fn : self;
  if (!token || _vpOnceSeen.has(token)) return false;
  _vpOnceSeen.add(token);
  return true;
}


// Store init — must be before function definitions
document.addEventListener('alpine:init', () => {
  Alpine.store('vp', {
    // Node.js add/logs modals
    nodeAdd:  { show:false, mode:'default', name:'', path:'/www/wwwroot', startup_file:'',
                run_opt:'', run_cmd:'', port:'', user:'www', node_version:'', domain:'',
                pkg_mgr:'npm', clusters:1, mem_limit:1024, auto_restart:true,
                no_pkg_install:false, env_vars:'', remark:'', show_more:false,
                loading:false, scripts:[], wsInfo:null },
    nodeLogs: { show:false, name:'', logs:'' },
    // Go add/edit/settings/logs modals
    goAdd:    { show:false, loading:false, name:'', exec_file:'', port:'', exec_cmd:'',
                user:'www', domain:'', env_vars:'', remark:'', release_port:false, show_more:false },
    goEdit:   { show:false, project:null, port:'', exec_cmd:'', domain:'', user:'www',
                env_vars:'', release_port:false },
    goSettings:{ show:false, project:null, tab:'service' },
    goLogs:   { show:false, name:'', logs:'' },
    dockerDomain: { show:false, name:'', domain:'', port:'', webserver:'', detectedPorts:'', hasExisting:false, loading:false },
    ffmpegDetail: { show:false, version:'', path:'', full_command:'', command:'' },
    importWizard: {
      show:false, step:1, panelType:'cpanel',
      uploading:false, uploadProgress:0, importId:'', filename:'',
      detecting:false, detected:null,
      domain:'', docRoot:'', phpVersion:'8.3', databases:[],
      ssl:null, importSsl:true, sslChecking:false, cron:[], mail:[], mailReady:false, mailAll:true,
      executing:false, jobLines:[], jobDone:false, jobSuccess:false, jobResult:null,
    },
    // File picker
    picker:   { show:false, mode:'dir', path:'/', items:[], loading:false, selected:'', cb:null },
    // Security settings modals (2FA / password / IP allowlist / audit log) —
    // live in the top-level body portal (see below), not inside settingsPage(),
    // so this state must be in the global store, same reasoning as
    // importWizard/picker above: portal modals are siblings of every page
    // component, not children, and cannot reach a page's own x-data.
    security: {
      show2FA:false, showPw:false, showIP:false, showAudit:false,
      twofa: {enabled:false, secret:'', qr_svg:'', code:'', err:'',
              setupLoading:false, enabling:false,
              disableConfirm:false, disablePw:'', disabling:false,
              backupCodes:[], codesLeft:0, regenConfirm:false, regenPw:''},
      pwForm: {current:'', newpw:'', confirm:''},
      allowlistText: '', sessionHours: 24,
      auditLog: [], auditLoading: false,
    },
    role: 'admin',
  });
}); // end alpine:init

function toast(msg, type='info', ms) {
  // Pages mounted behind the login screen may call the API before the user
  // signs in; their "Unauthorized" replies are expected, not errors to show.
  if (msg === 'Unauthorized' && vpActivePage() === null) return;
  if (msg === 'Your account does not have access to this.' && _vpRole !== 'admin') return;
  const c = document.getElementById('toast-container');
  const d = document.createElement('div');
  if (type === 'warn') type = 'warning';
  if (!['success','error','info','warning'].includes(type)) type = 'info';
  d.className = `toast toast-${type}`;
  d.textContent = (msg == null ? '' : (window.vpT ? vpT(String(msg)) : msg));
  d.setAttribute('role', type === 'error' ? 'alert' : 'status');
  c.appendChild(d);
  setTimeout(() => d.remove(), ms || (type === 'error' ? 6000 : 3500));
}

// --- Security settings modals (2FA / password / IP allowlist / audit log) —
// GLOBAL functions, same reasoning as the import wizard functions below:
// these modals live in the top-level body portal (a sibling of every page
// component, not a child), so their buttons cannot reach methods defined
// inside settingsPage()'s own x-data.
async function openSecurityModal(which) {
  const s = Alpine.store('vp').security;
  const r = await get('/api/auth/2fa/status').catch(()=>({ok:false}));
  if (r.ok) { s.twofa.enabled = r.enabled; s.twofa.codesLeft = r.backup_codes_left || 0; }
  const sc = await get('/api/auth/security-settings').catch(()=>({ok:false}));
  if (sc.ok) { s.allowlistText = (sc.allowed_ips||[]).join('\n'); s.sessionHours = sc.session_hours||24; }
  if (which === 'Audit') await loadLoginAuditLog();
  s['show'+which] = true;
}

async function loadLoginAuditLog() {
  const s = Alpine.store('vp').security;
  s.auditLoading = true;
  const r = await get('/api/auth/audit-log').catch(()=>({ok:false}));
  if (r.ok) s.auditLog = r.entries || [];
  s.auditLoading = false;
}

// --- 2FA / password / allowlist logic below is a faithful copy of the
// original settingsPage() methods (same endpoints, same field names, same
// client-side validation) -- only `this.x` became `s.x` (the store) so
// portal-based modals can call these too. Not reimplemented from scratch.
// Render an otpauth:// URI as an inline SVG QR code with the vendored
// qrcode-generator (MIT) - the TOTP secret never leaves the browser (it used
// to be sent to api.qrserver.com as an <img> URL). '' if it cannot render.
function vpQrSvg(text) {
  try {
    if (!text || typeof qrcode !== 'function') return '';
    const q = qrcode(0, 'M');
    q.addData(String(text));
    q.make();
    return q.createSvgTag({cellSize: 4, margin: 2, scalable: true});
  } catch (e) { return ''; }
}

async function setup2FA() {
  const s = Alpine.store('vp').security;
  s.twofa.setupLoading=true;
  const r = await post('/api/auth/2fa/setup', {});
  s.twofa.setupLoading=false;
  if (r.ok) {
    s.twofa.secret=r.secret; s.twofa.qr_svg=vpQrSvg(r.uri || ''); s.twofa.code=''; s.twofa.err='';
  }
  else toast(r.error||'Failed','error');
}

async function enable2FA() {
  const s = Alpine.store('vp').security;
  if (!s.twofa.code||s.twofa.code.length<6) { s.twofa.err='Enter the 6-digit code'; return; }
  s.twofa.enabling=true; s.twofa.err='';
  const r = await post('/api/auth/2fa/enable', {code:s.twofa.code});
  s.twofa.enabling=false;
  if (r.ok) {
    s.twofa.enabled=true; s.twofa.secret=''; s.twofa.qr_svg=''; s.twofa.code='';
    s.twofa.backupCodes = r.backup_codes || []; s.twofa.codesLeft = s.twofa.backupCodes.length;
    toast('2FA enabled','success');
  }
  else { s.twofa.err=r.error||'Invalid code'; }
}

async function regenBackupCodes() {
  const s = Alpine.store('vp').security;
  if (!s.twofa.regenPw) { toast('Enter your password','error'); return; }
  const r = await post('/api/auth/2fa/backup-codes', {password:s.twofa.regenPw});
  if (r.ok) {
    s.twofa.backupCodes = r.backup_codes || []; s.twofa.codesLeft = s.twofa.backupCodes.length;
    s.twofa.regenConfirm = false; s.twofa.regenPw = '';
  } else toast(r.error||'Failed','error');
}

// Confirmation for removing an app: what it affects on this server (sites,
// databases, FTP accounts, ...) and where its configuration is saved.
async function vpConfirmUninstall(name, id, ver) {
  const r = await get(`/api/modules/${id}/uninstall-impact` + (ver ? `?version=${encodeURIComponent(ver)}` : '')).catch(() => ({ok:false}));
  let msg = `Uninstall ${name}${ver ? ' ' + ver : ''}?`;
  const w = (r && r.ok && r.warnings) || [];
  if (w.length) msg += '\n\nThis will affect your server:\n- ' + w.join('\n- ');
  if (r && r.ok && r.config_backup) msg += `\n\nIts configuration (${r.config_paths.join(', ')}) is saved to ${r.backup_dir} first.`;
  msg += '\n\nData that is deleted cannot be recovered.';
  return confirm(msg);
}

function copyText(text) {
  const done = () => toast('Copied','success');
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(done, () => fallback());
  } else fallback();
  function fallback() {
    const t = document.createElement('textarea');
    t.value = text; t.style.position = 'fixed'; t.style.opacity = '0';
    document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); done(); } catch (e) { toast('Copy failed','error'); }
    t.remove();
  }
}

function downloadText(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], {type:'text/plain'}));
  a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}

async function disable2FA() {
  const s = Alpine.store('vp').security;
  if (!s.twofa.disablePw) { toast('Enter your password','error'); return; }
  s.twofa.disabling=true;
  const r = await post('/api/auth/2fa/disable', {password:s.twofa.disablePw});
  s.twofa.disabling=false;
  if (r.ok) { s.twofa.enabled=false; s.twofa.disableConfirm=false; s.twofa.disablePw=''; toast('2FA disabled','success'); }
  else toast(r.error||'Failed','error');
}

async function saveIPAllowlist() {
  const s = Alpine.store('vp').security;
  const ips = s.allowlistText.split('\n').map(x=>x.trim()).filter(Boolean);
  if (ips.length && !confirm('Only these IPs will be able to reach the panel:\n\n'+ips.join('\n')+'\n\nMake sure your own current IP is included, or you will be locked out. Continue?')) return;
  const r = await post('/api/auth/security-settings', {allowed_ips:ips});
  toast(r.ok?'Allowlist saved':(r.error||'Failed'), r.ok?'success':'error');
}

async function saveSessionTimeout() {
  const s = Alpine.store('vp').security;
  const r = await post('/api/auth/security-settings', {session_hours:parseInt(s.sessionHours,10)||24});
  toast(r.ok?'Session timeout saved':(r.error||'Failed'), r.ok?'success':'error');
}

async function changePanelPassword() {
  const s = Alpine.store('vp').security;
  if (s.pwForm.newpw!==s.pwForm.confirm) { toast('Passwords do not match','error'); return; }
  if (s.pwForm.newpw.length<8) { toast('Minimum 8 characters','error'); return; }
  const r = await post('/api/settings/password', {current_password:s.pwForm.current, new_password:s.pwForm.newpw});
  if (r.ok) { toast('Password changed','success'); s.pwForm={current:'',newpw:'',confirm:''}; }
  else toast(r.error||'Failed','error');
}

// --- Import Website wizard — GLOBAL functions (not scoped to any Page()).
// The wizard modal lives in the top-level body portal (a sibling of every
// page component, not a child), so its buttons cannot reach methods defined
// inside websitesPage() or any other page's x-data. Same pattern as
// toast()/get()/post() above: plain global functions, reachable from any
// Alpine expression regardless of which component triggered them.
function openImportWizard() {
  Alpine.store('vp').importWizard = {
    show:true, step:1, panelType:'cpanel',
    uploading:false, uploadProgress:0, importId:'', filename:'',
    detecting:false, detected:null,
    domain:'', docRoot:'', phpVersion:'8.3', databases:[],
      ssl:null, importSsl:true, sslChecking:false, cron:[], mail:[], mailReady:false, mailAll:true,
    executing:false, jobLines:[], jobDone:false, jobSuccess:false, jobResult:null,
  };
}

async function importUploadFile(fileInput) {
  const w = Alpine.store('vp').importWizard;
  const file = fileInput.target.files[0];
  if (!file) return;
  w.uploading = true;
  const formData = new FormData();
  formData.append('file', file);
  try {
    const res = await fetch('/api/import/upload', { method:'POST', body:formData });
    const r = await res.json();
    w.uploading = false;
    if (r.ok) {
      w.importId = r.import_id;
      w.filename = r.filename;
      toast('Uploaded '+r.filename, 'success');
    } else {
      toast(r.error||'Upload failed', 'error');
    }
  } catch (e) {
    w.uploading = false;
    toast('Upload failed: '+e.message, 'error');
  }
}

async function importDetect() {
  const w = Alpine.store('vp').importWizard;
  if (!w.importId) { toast('Upload a backup file first', 'error'); return; }
  w.detecting = true;
  const r = await post(`/api/import/${w.importId}/detect`, {panel_type: w.panelType});
  w.detecting = false;
  if (!r.ok) { toast(r.error||'Detection failed', 'error'); return; }
  w.detected = r;
  w.domain = r.domain || '';
  w.docRoot = r.doc_root || '';
  w.databases = (r.databases||[]).map(db => ({...db, target_db_name: db.name||''}));
  w.ssl = r.ssl || null;
  w.importSsl = !!(r.ssl && !r.ssl.expired);
  w.cron = (r.cron||[]).map(j => ({...j, selected:true, original: j.command, command: importRewritePath(j.command, w.domain)}));
  w.mail = ((r.mail||{}).boxes||[]).map(b => ({...b, selected:true}));
  w.mailReady = !!(r.mail||{}).ready;
  w.step = 2;
}

// Old account paths in imported cron commands -> the new site folder
function importRewritePath(cmd, domain) {
  const root = '/www/wwwroot/' + (domain || 'example.com');
  const esc = (domain||'').replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return String(cmd||'')
    .replace(/\/home\/[A-Za-z0-9_.-]+\/public_html/g, root)
    .replace(new RegExp('/home/[A-Za-z0-9_.-]+/(?:web|domains)/' + esc + '/public_html', 'g'), root)
    .replace(new RegExp('/home/' + esc + '/public_html', 'g'), root);
}

// Domain edited in the preview: check the backup for a certificate of the new name
async function importDomainChanged() {
  const w = Alpine.store('vp').importWizard;
  w.cron.forEach(j => { j.command = importRewritePath(j.original, w.domain); });
  if (!w.importId || !w.domain) return;
  w.sslChecking = true;
  const r = await post(`/api/import/${w.importId}/ssl`, {domain: w.domain});
  w.sslChecking = false;
  if (r.ok) { w.ssl = r.ssl || null; w.importSsl = !!(r.ssl && !r.ssl.expired); }
}

function importAddDbRow() {
  Alpine.store('vp').importWizard.databases.push({name:'', target_db_name:'', dump_path:'', note:'Manually added'});
}
function importRemoveDbRow(idx) {
  Alpine.store('vp').importWizard.databases.splice(idx, 1);
}

async function importExecute() {
  const w = Alpine.store('vp').importWizard;
  if (!w.domain) { toast('Domain is required', 'error'); return; }
  if (!w.docRoot) { toast('Document root path is required', 'error'); return; }
  w.step = 3;
  w.executing = true;
  w.jobLines = []; w.jobDone = false; w.jobSuccess = false;
  const r = await post(`/api/import/${w.importId}/execute`, {
    domain: w.domain, doc_root: w.docRoot, php_version: w.phpVersion,
    databases: w.databases.filter(db => db.target_db_name),
    import_ssl: !!(w.ssl && w.importSsl),
    cron_jobs: w.cron.filter(j => j.selected).map(j => ({schedule: j.schedule, command: j.command})),
    mail_boxes: w.mailReady ? w.mail.filter(b => b.selected).map(b => b.email) : [],
  });
  if (!r.ok) {
    w.executing = false;
    toast(r.error||'Import failed to start', 'error');
    w.jobLines.push('[ERROR] '+(r.error||'Failed to start import'));
    w.jobDone = true; w.jobSuccess = false;
    return;
  }
  const es = new EventSource(`/api/import/job/${r.job_id}`);
  es.onmessage = (e) => {
    let d; try { d = JSON.parse(e.data); } catch (_) { return; }
    if (d.line) w.jobLines.push(d.line);
    if (d.done) {
      es.close();
      w.executing = false; w.jobDone = true; w.jobSuccess = d.success; w.jobResult = d;
      if (d.success) {
        toast('Import complete: '+w.domain, 'success');
        window.dispatchEvent(new CustomEvent('vp:page', {detail:'websites'}));
      } else {
        toast('Import failed — check the log', 'error');
      }
    }
    if (d.error) { es.close(); w.executing=false; w.jobDone=true; w.jobSuccess=false; w.jobLines.push('[ERROR] '+d.error); toast(d.error, 'error'); }
    setTimeout(()=>{
      const t=document.querySelector('.import-job-terminal');
      if(t) t.scrollTop=t.scrollHeight;
    }, 50);
  };
  es.onerror = () => {
    es.close();
    if (w.jobDone) return;
    // The stream ended without a final "done" (proxy timeout, panel restart,
    // 10-minute stream limit). Unlock the wizard instead of leaving the
    // "Importing..." button disabled forever.
    w.executing = false; w.jobDone = true; w.jobSuccess = false;
    w.jobLines.push('[WARN] Lost the connection to the import log. The import may still be running on the server -- check the Websites page in a few minutes.');
  };
}

function importClose() {
  const w = Alpine.store('vp').importWizard;
  if (w.executing) { toast('Import still running — please wait for it to finish', 'error'); return; }
  w.show = false;
}

function fmtBytes(b) {
  if (!b) return '0 B';
  const units = ['B','KB','MB','GB','TB'];
  let i=0; while(b>=1024&&i<4){b/=1024;i++;}
  return b.toFixed(i?1:0)+' '+units[i];
}
function fmtDate(ts) {
  if (!ts) return '—';
  return new Date(ts*1000).toLocaleString();
}
function fmtSize(bytes) { return fmtBytes(bytes); }
// "5 min ago" for a Unix time in seconds
function vpAgo(t) {
  const s = Math.max(0, Math.floor(Date.now() / 1000 - (t || 0)));
  if (s < 60) return 'just now';
  if (s < 3600) return Math.floor(s / 60) + ' min ago';
  if (s < 86400) return Math.floor(s / 3600) + ' h ago';
  return Math.floor(s / 86400) + ' days ago';
}

// --- ROOT APP (single Alpine scope — handles auth + panel) ----------------------
// Applies a theme mode to <html data-theme> and recolours any live charts so
// their axis text and grid lines follow the new theme without a reload.
function vpApplyTheme(mode) {
  let dark = mode === 'dark';
  if (mode === 'system') {
    try { dark = window.matchMedia('(prefers-color-scheme: dark)').matches; } catch (e) { dark = false; }
  }
  const root = document.documentElement;
  if (root.getAttribute('data-theme') === (dark ? 'dark' : 'light')) return;
  root.setAttribute('data-theme', dark ? 'dark' : 'light');
  try {
    if (typeof Chart === 'undefined') return;
    const css = getComputedStyle(root);
    const grid = css.getPropertyValue('--border').trim();
    const text = css.getPropertyValue('--text-muted').trim();
    Object.values(Chart.instances || {}).forEach(ch => {
      const sc = (ch.options && ch.options.scales) || {};
      Object.values(sc).forEach(a => {
        if (a.ticks) a.ticks.color = text;
        if (a.grid && a.grid.display !== false) a.grid.color = grid;
      });
      const lg = ch.options && ch.options.plugins && ch.options.plugins.legend;
      if (lg && lg.labels) lg.labels.color = text;
      ch.update('none');
    });
  } catch (e) {}
  window.dispatchEvent(new CustomEvent('vp:theme', {detail: dark ? 'dark' : 'light'}));
}

function rootApp() {
  return {
    // Auth state
    loggedIn:  false,
    authChecked: false,
    loginUser: '',
    loginPass: '',
    loginErr:  '',
    loginLoading: false,
    show2fa: false,
    totpCode: '',
    useBackupCode: false,
    totpErr: '',
    totpLoading: false,

    // Panel state
    // open the page in the address (#modules, ...) from the start instead of showing the
    // dashboard first; _onLoggedIn checks it against the user's role
    username: '', page: (['websites','databases','files','modules','services','firewall','terminal','backups','mail','ftp',
                          'cron','monitoring','bandwidth','security','docker','caddy','cdn','logs','settings','node-projects',
                          'go-projects','python-projects','wp','waf','disk','users','alerts','migration','all-projects']
                         .includes(location.hash.replace('#', '')) ? location.hash.replace('#', '') : 'dashboard'),
    sidebarOpen: false,
    themeMode: (function(){ try { return localStorage.getItem('vp-theme') || 'system'; } catch(e) { return 'system'; } })(),
    online: true,
    moduleStatus: {},
    updateAvailable: false,
    panelVersion: '',
    updateModal: {
      show:false, current:'v3.1.0', latest:'', name:'',
      body:'', published:'', url:'', error:'',
    },
    nav: [
      { group: 'Overview', items: [
        { id:'dashboard',    icon:'grid', label:'Dashboard',        color:'#2563eb', colorBg:'#dbeafe' },
        { id:'websites',     icon:'globe', label:'Websites',        color:'#16a34a', colorBg:'#dcfce7' },
        { id:'all-projects', icon:'layers', label:'All Projects',   color:'#4f46e5', colorBg:'#e0e7ff' },
        { id:'wp',           icon:'layers', label:'WP Toolkit',      color:'#2563eb', colorBg:'#dbeafe' },
        { id:'node-projects',icon:'code', label:'Node.js Projects',color:'#16a34a', colorBg:'#dcfce7' },
        { id:'go-projects',  icon:'wind', label:'Go Projects',     color:'#0369a1', colorBg:'#e0f2fe' },
        { id:'python-projects', icon:'terminal', label:'Python Projects', color:'#ca8a04', colorBg:'#fef9c3' },
        { id:'databases',    icon:'database', label:'Databases',       color:'#d97706', colorBg:'#fef3c7' },
        { id:'files',        icon:'folder', label:'File Manager',    color:'#db2777', colorBg:'#fce7f3' },
        { id:'hosting-module', icon:'users', label:'Hosting Module', color:'#0891b2', colorBg:'#cffafe' },
      ]},
      { group: 'Server', items: [
        { id:'services',  icon:'settings', label:'Services',    color:'#7c3aed', colorBg:'#ede9fe' },
        { id:'modules',   icon:'package', label:'App Store',   color:'#0891b2', colorBg:'#cffafe' },
        { id:'docker',    icon:'package', label:'Docker',      color:'#0369a1', colorBg:'#e0f2fe' },
        { id:'firewall',  icon:'shield', label:'Firewall',    color:'#dc2626', colorBg:'#fee2e2' },
        { id:'terminal',  icon:'terminal', label:'Terminal',    color:'#374151', colorBg:'#f3f4f6' },
        { id:'backups',   icon:'hard-drive', label:'Backups',     color:'#059669', colorBg:'#d1fae5' },
        { id:'migration', icon:'repeat', label:'Migration',   color:'#0f766e', colorBg:'#ccfbf1' },
      ]},
      { group: 'Network', items: [
        { id:'mail',  icon:'mail', label:'Mail Server', color:'#c2410c', colorBg:'#ffedd5' },
        { id:'ftp',   icon:'folder', label:'FTP / SFTP',  color:'#0e7490', colorBg:'#cffafe' },
        { id:'cdn',   icon:'zap', label:'CDN Manager', color:'#a16207', colorBg:'#fef9c3' },
      ]},
      { group: 'System', items: [
        { id:'cron',       icon:'clock', label:'Cron Jobs',  color:'#6d28d9', colorBg:'#ede9fe' },
        { id:'monitoring', icon:'bar-chart', label:'Monitoring', color:'#0f766e', colorBg:'#ccfbf1' },
        { id:'disk',       icon:'hard-drive', label:'Disk Usage', color:'#b45309', colorBg:'#fef3c7' },
        { id:'logs',       icon:'clipboard', label:'Log Viewer', color:'#374151', colorBg:'#f3f4f6' },
        { id:'bandwidth',  icon:'trending-up', label:'Bandwidth',  color:'#0369a1', colorBg:'#e0f2fe' },
        { id:'alerts',     icon:'alert', label:'Alerts',     color:'#c2410c', colorBg:'#ffedd5' },
        { id:'security',   icon:'lock', label:'Security',   color:'#b91c1c', colorBg:'#fee2e2' },
        { id:'waf',        icon:'shield', label:'WAF',        color:'#9333ea', colorBg:'#f3e8ff' },
        { id:'users',      icon:'users', label:'Users & API', color:'#4338ca', colorBg:'#e0e7ff' },
        { id:'settings',   icon:'settings', label:'Settings',   color:'#374151', colorBg:'#f3f4f6' },
      ]},
    ],
    role: 'admin', userSites: [],
    languages: [], lang: (window.vpLang ? vpLang() : 'en'),
    // Pages each limited role can open (the server enforces the same rules).
    _rolePages: {
      site:   ['dashboard', 'websites', 'wp', 'files'],
      viewer: ['dashboard', 'monitoring', 'bandwidth', 'services', 'alerts'],
    },
    cdnOff: false,
    visibleNav() {
      const allow = this._rolePages[this.role];
      // modules turned off in the App Store (CDN Manager) leave the sidebar
      const hide = i => (i.id === 'cdn' && this.cdnOff);
      return this.nav.map(g => ({group: g.group, items: g.items.filter(i => (!allow || allow.includes(i.id)) && !hide(i))}))
                     .filter(g => g.items.length);
    },

    async init() {
      window.addEventListener('nav', e => this.go(e.detail.page));
      window.addEventListener('vp:cdn-state', e => { this.cdnOff = !e.detail.enabled; });
      document.addEventListener('vortex-logged-in', async () => {
        try { const r = await get('/api/cdn/module'); if (r && r.ok) this.cdnOff = !r.state.enabled; } catch (e) {}
      });
      window.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K') && _vpAuthed) { e.preventDefault(); this.openSearch(); }
      });
      if (window.vpLanguages) vpLanguages().then(l => { this.languages = l; });
      // Connection indicator: the server answers /api/health or it does not.
      const ping = async () => {
        try { const r = await fetch('/api/health', {cache:'no-store'}); this.online = r.ok; }
        catch (e) { this.online = false; }
      };
      setInterval(() => { if (!document.hidden) ping(); }, 15000);
      window.addEventListener('online', ping); window.addEventListener('offline', () => { this.online = false; });
      // Follow the OS setting while the theme is "System".
      try {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = () => { if (this.themeMode === 'system') this.setTheme('system'); };
        if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
      } catch (e) {}
      // Close the mobile menu with Escape.
      window.addEventListener('keydown', e => { if (e.key === 'Escape' && this.sidebarOpen) this.sidebarOpen = false; });
      // Check existing session first
      try {
        // Only a real answer decides: while the panel is restarting or busy (network
        // error, proxy page, 5xx) keep asking for up to a minute instead of showing
        // the login screen to someone who is logged in.
        let r = await get('/api/auth/check');
        for (let i = 0; i < 30 && !(r && r.ok); i++) {
          await new Promise(res => setTimeout(res, 2000));
          r = await get('/api/auth/check');
        }
        if (r.ok && r.logged_in) {
          this.username = r.username || 'admin';
          this.role = r.role || 'admin'; this.userSites = r.sites || [];
          this.loggedIn = true;
          await this._onLoggedIn();
        }
      } catch {}
      this.authChecked = true;
    },

    // --- Login -----------------------------------------------------------------
    async doLogin() {
      if (!this.loginUser || !this.loginPass) {
        this.loginErr = 'Enter username and password'; return;
      }
      this.loginLoading = true;
      this.loginErr = '';
      try {
        const r = await post('/api/auth/login', {
          username: this.loginUser,
          password: this.loginPass,
        });
        if (r.ok && r.requires_2fa) {
          // Server accepted password but 2FA is required
          this.show2fa = true;
          this.totpCode = '';
          this.totpErr = '';
        } else if (r.ok) {
          this.username = r.username || this.loginUser;
          this.role = r.role || 'admin';
          this.loggedIn = true;
          this.loginPass = '';
          await this._onLoggedIn();
        } else {
          this.loginErr = r.error || 'Invalid username or password';
        }
      } catch(e) {
        this.loginErr = 'Connection error — try again';
      }
      this.loginLoading = false;
    },

    async verify2fa() {
      if (!this.totpCode) { this.totpErr = this.useBackupCode ? 'Enter a backup code' : 'Enter the 6-digit code'; return; }
      this.totpLoading = true;
      this.totpErr = '';
      try {
        const r = await post('/api/auth/verify-2fa', { code: this.totpCode });
        if (r.ok) {
          this.show2fa = false;
          this.useBackupCode = false;
          if (r.backup_codes_left !== null && r.backup_codes_left !== undefined)
            setTimeout(() => toast(`Signed in with a backup code. ${r.backup_codes_left} left - create new codes in Settings > Security.`, r.backup_codes_left < 3 ? 'error' : 'info'), 500);
          this.username = r.username || this.loginUser;
          this.role = r.role || 'admin';
          this.loggedIn = true;
          this.loginPass = '';
          this.totpCode = '';
          await this._onLoggedIn();
        } else {
          this.totpErr = r.error || 'Invalid code';
        }
      } catch(e) {
        this.totpErr = 'Connection error — try again';
      }
      this.totpLoading = false;
    },

    async _onLoggedIn() {
      _vpAuthed = true;
      // Restore page from URL hash (e.g. #files > go to files page)
      const hash = window.location.hash.replace('#', '');
      const validPages = ['dashboard','websites','databases','files','modules',
                          'services','firewall','terminal','backups','mail','ftp',
                          'cron','monitoring','bandwidth','security','docker','caddy',
                          'cdn','logs','settings','node-projects','go-projects','python-projects','wp','waf','disk',
                          'users','alerts','migration'];
      try { const me = await get('/api/auth/check'); if (me.ok && me.logged_in) { this.role = me.role || 'admin'; this.userSites = me.sites || []; } } catch {}
      const allowed = this._rolePages[this.role];
      if (hash && validPages.includes(hash) && (!allowed || allowed.includes(hash))) {
        this.page = hash;
      } else if (allowed && !allowed.includes(this.page)) {
        this.page = allowed[0];
      }
      _vpRole = this.role; _vpSites = this.userSites || [];
      document.documentElement.setAttribute('data-role', this.role);
      try { Alpine.store('vp').role = this.role; } catch (e) {}
      if (this.role !== 'admin') { document.dispatchEvent(new CustomEvent('vortex-logged-in')); return; }
      // Pages start loading their data now; nothing below waits for the slow App
      // Store list (before, every page waited for it after each login and reload).
      document.dispatchEvent(new CustomEvent('vortex-logged-in'));
      // Sidebar indicators: the last App Store list at once, the fresh one when the
      // App Store page builds it
      const setStatus = r => { if (r && r.ok) r.modules.forEach(m => { this.moduleStatus[m.id] = m.installed; }); };
      get('/api/modules?fast=1').then(r => {
        setStatus(r);
        // a saved list may be old: refresh the indicators once the pages have loaded
        if (r && r.stale) setTimeout(() => get('/api/modules').then(setStatus).catch(() => {}), 8000);
      }).catch(() => {});
      get('/api/update/version').then(uv => { if (uv && uv.ok) this.panelVersion = uv.version; }).catch(() => {});
      await this.loadPluginPages();
      // Silent update check after 3s
      setTimeout(() => this.silentUpdateCheck(), 3000);
    },

    // --- Theme (light / dark / system) -----------------------------------------
    setTheme(mode) {
      if (!['light','dark','system'].includes(mode)) mode = 'system';
      this.themeMode = mode;
      try { localStorage.setItem('vp-theme', mode); } catch (e) {}
      vpApplyTheme(mode);
    },

    // --- Global search (Ctrl+K) ---------------------------------------------------
    search: {show: false, q: '', items: [], sel: 0, loaded: 0},
    async openSearch() {
      this.search.show = true; this.search.q = ''; this.search.sel = 0;
      this.$nextTick(() => setTimeout(() => { const el = document.getElementById('vp-search-input'); if (el) { el.focus(); el.select(); } }, 60));
      if (Date.now() - this.search.loaded < 60000) return;
      const items = [];
      for (const g of this.visibleNav()) for (const i of g.items) items.push({kind: 'Page', label: i.label, sub: g.group, icon: i.icon, go: () => this.go(i.id)});
      const extra = [['Settings', 'Panel port, domain, login path, SSL', 'settings'], ['Security', 'SSH, Fail2ban, ModSecurity, malware scan', 'security'],
                     ['Alerts', 'Email, Telegram, webhook alerts', 'alerts'], ['Users & API', 'Accounts, roles, API keys', 'users']];
      for (const [label, sub, id] of extra) items.push({kind: 'Page', label: label + ' - ' + sub, sub: '', icon: 'search', go: () => this.go(id)});
      this.search.items = items; this.search.loaded = Date.now();
      const add = (list) => { this.search.items = this.search.items.concat(list); };
      const admin = this.role === 'admin';
      get('/api/websites').then(w => { if (w.ok) add((w.sites || []).map(x => ({kind: 'Website', label: x.domain, sub: x.path || '', icon: 'globe',
        go: () => { window.__vpOpenSite = x.domain; this.go('websites'); setTimeout(() => window.dispatchEvent(new CustomEvent('vp:open-site', {detail: x.domain})), 300); }}))); }).catch(() => {});
      if (!admin) return;
      get('/api/modules').then(m => { if (m.ok) add((m.modules || []).filter(x => x.installed).map(x => ({kind: 'App', label: x.name, sub: 'App Store - installed', icon: 'package',
        go: () => { this.go('modules'); setTimeout(() => window.dispatchEvent(new CustomEvent('vp:open-app', {detail: x.id})), 600); }}))); }).catch(() => {});
      get('/api/python/projects').then(r => { if (r.ok) add((r.projects || []).map(x => ({kind: 'Python', label: x.name, sub: x.path, icon: 'terminal', go: () => this.go('python-projects')}))); }).catch(() => {});
      get('/api/nodejs/projects').then(r => { if (r.ok) add((r.projects || []).map(x => ({kind: 'Node.js', label: x.name || x.id, sub: x.path || '', icon: 'code', go: () => this.go('node-projects')}))); }).catch(() => {});
      get('/api/go/projects').then(r => { if (r.ok) add((r.projects || []).map(x => ({kind: 'Go', label: x.name || x.id, sub: x.exec_file || '', icon: 'wind', go: () => this.go('go-projects')}))); }).catch(() => {});

    },
    searchResults() {
      const q = this.search.q.trim().toLowerCase();
      const list = q ? this.search.items.filter(i => (i.label + ' ' + i.sub + ' ' + i.kind).toLowerCase().includes(q)) : this.search.items.filter(i => i.kind === 'Page');
      return list.slice(0, 30);
    },
    searchKey(e) {
      const n = this.searchResults().length;
      if (e.key === 'ArrowDown') { this.search.sel = Math.min(n - 1, this.search.sel + 1); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { this.search.sel = Math.max(0, this.search.sel - 1); e.preventDefault(); }
      else if (e.key === 'Enter') { const r = this.searchResults()[this.search.sel]; if (r) this.searchPick(r); }
    },
    searchPick(r) { this.search.show = false; r.go(); },

    // --- Plugin pages ------------------------------------------------------------
    // Each loaded plugin can add admin pages: its styles and scripts load
    // first (they define the Alpine components), then the page HTML is placed
    // in the page area and a nav entry is added to the group it names.
    pluginPages: [],
    async loadPluginPages() {
      const r = await get('/api/plugins').catch(() => null);
      if (!r || !r.ok) return;
      const core = new Set(this.nav.flatMap(g => g.items.map(i => i.id)));
      for (const p of r.plugins.filter(x => x.status === 'loaded')) {
        for (const href of p.styles) {
          if (document.querySelector('link[href="' + href + '"]')) continue;
          const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = href; document.head.appendChild(l);
        }
        for (const src of p.scripts) {
          if (document.querySelector('script[src="' + src + '"]')) continue;
          await new Promise(res => { const sc = document.createElement('script'); sc.src = src; sc.onload = res; sc.onerror = res; document.head.appendChild(sc); });
        }
        for (const pg of p.pages) {
          if (core.has(pg.id) || this.pluginPages.some(x => x.id === pg.id)) continue;
          let html = '';
          try { const fr = await fetch('/api/plugins/' + encodeURIComponent(p.id) + '/fragment/' + encodeURIComponent(pg.id), {cache: 'no-cache'}); if (fr.ok) html = await fr.text(); } catch (e) {}
          if (!html) continue;
          this.pluginPages.push({id: pg.id, html, plugin: p.id});
          let grp = this.nav.find(g => g.group === (pg.group || 'Plugins'));
          if (!grp) { grp = {group: pg.group || 'Plugins', items: []}; this.nav.push(grp); }
          grp.items.push({id: pg.id, icon: pg.icon || 'puzzle', label: pg.label || pg.id, color: '#0e7490', colorBg: '#cffafe', plugin: p.id});
        }
      }
      const hash = window.location.hash.replace('#', '');
      if (hash && this.pluginPages.some(x => x.id === hash)) this.go(hash);
    },

    // --- Panel navigation -------------------------------------------------------
    go(id) {
      this.page = id;
      this.sidebarOpen = false;
      if (history.replaceState) history.replaceState(null, '', '#' + id);
      // Notify page components so they refresh their data
      window.dispatchEvent(new CustomEvent('vp:page', {detail: id}));
    },

    pageTitle() {
      for (const g of this.nav) {
        const item = g.items.find(i => i.id === this.page);
        if (item) return item.label;
      }
      return '';
    },

    pageAvailable(pageId) {
      const requires = {
        'ftp':  ['pure-ftpd','proftpd','vsftpd'],
        'mail': ['postfix'],
      };
      const req = requires[pageId];
      if (!req) return true;
      return req.some(m => this.moduleStatus[m]);
    },

    logout() {
      fetch('/api/auth/logout', {method:'POST'})
        .catch(() => {})
        .then(() => {
          _vpAuthed = false;
          this.loggedIn=false; this.loginUser=''; this.loginPass=''; this.loginErr='';
          this.show2fa=false; this.totpCode='';
          document.dispatchEvent(new CustomEvent('vortex-logged-out'));
        });
    },

    // --- Update -----------------------------------------------------------------
    async silentUpdateCheck() {
      try {
        const r = await get('/api/update/check');
        if (r.current) this.updateModal.current = r.current;
        if (r.ok && r.has_update) {
          this.updateAvailable = true;
          this.updateModal.latest    = r.latest    || r.current;
          this.updateModal.name      = r.name      || 'VortexPanel';
          this.updateModal.body      = r.body      || '';
          this.updateModal.published = r.published || '';
          this.updateModal.url       = r.url       || '';
        }
      } catch {}
    },

    async openUpdateModal() {
      document.dispatchEvent(new CustomEvent('vortex-open-update-modal'));
    },
  };
}


// --- DASHBOARD ------------------------------------------------------------------
function dashboardPage() {
  // Chart history lives here, OUTSIDE the object Alpine wraps in reactivity below.
  // Alpine.raw() was tried first to unwrap the Proxy before handing arrays to
  // Chart.js, but a real browser console dump confirmed recursion crashes
  // persisted even with genuinely fresh, cache-busted code -- meaning that
  // approach wasn't fully solving it. Keeping this data in a closure variable
  // instead means it's plain JS from the start and can never become a Proxy,
  // so there's nothing left for Chart.js's own internal instrumentation to
  // conflict with.
  const hist = { labels:[], cpu:[], ram:[], netRx:[], netTx:[] };
  const charts = {};
  return {
    stats:{cpu:0,ram:0,disk:0,uptime:'',load:'',ramTotal:'',diskTotal:'',network:''},
    wsConflict:{conflict:false, active:[], message:''},
    services:[], quickActions:[
      {icon:'globe',label:'Manage Websites',page:'websites'},
      {icon:'database',label:'Manage Databases',page:'databases'},
      {icon:'folder',label:'File Manager',page:'files'},
      {icon:'terminal',label:'Terminal',page:'terminal'},
      {icon:'hard-drive',label:'Create Backup',page:'backups'},
      {icon:'package',label:'Install Modules',page:'modules'},
    ],
    loading: true,
    sslAlerts: [],
    php2shell: {worst:'fixed', rows:[], enabled:true},
    diskCats: {data:null, measuring:false},
    securityUpdates: {total:0, critical:0, packages:[], checked:false},
    _prevNet: null,

    async init() {
      try {
        await Promise.all([this.loadStats(),this.loadServices(),this.loadSslAlerts()]);
      } catch(e) {
        console.warn('[VortexPanel] Dashboard init had an error, showing what loaded so far:', e);
      } finally {
        this.loading = false;
      }
      this._waitForChartJs();
      this.loadSecurityUpdates();  // non-blocking -- runs real apt/dnf commands, don't hold up the page for it
      this.loadPhp2shell();        // non-blocking -- reads every PHP's version (cached on the server)
      this.loadDiskCats();         // non-blocking -- last measurement at once, a new one in the background
      if (!vpOnce(this, 'init')) return;
      // Poll only while the dashboard is the visible page (all pages stay
      // mounted, so an unconditional timer kept polling on every page).
      setInterval(()=>{ if (vpActivePage()==='dashboard' && !document.hidden) this.loadStats(); },5000);
      setInterval(()=>{ if (vpActivePage()==='dashboard' && !document.hidden) this.loadSslAlerts(); },60000); // recheck every minute, not every 5s
      document.addEventListener("vortex-logged-in", () => { this.init(); });
      window.addEventListener("vp:page", (e) => { if(e.detail==="dashboard") { this.loadStats(); this.loadServices(); this.loadSslAlerts(); this.loadSecurityUpdates(); this.loadPhp2shell(); } });
    },
    // PHP2Shell (CVE-2026-109618/109619): warn on the dashboard when any PHP on this server is
    // affected or has no fixed release, and open the PHP2Shell tab from there
    async loadPhp2shell() {
      if (typeof _vpRole !== 'undefined' && _vpRole && _vpRole !== 'admin') return;   // only an admin can act on it
      const r = await get('/api/dashboard/php2shell').catch(()=>({ok:false}));
      if (r.ok) this.php2shell = {worst: r.worst || 'fixed', rows: r.rows || [], enabled: r.enabled !== false};
    },
    async loadDiskCats(refresh) {
      if (typeof _vpRole !== 'undefined' && _vpRole && _vpRole !== 'admin') return;
      const r = await get('/api/dashboard/disk-categories'+(refresh?'?refresh=1':'')).catch(()=>({ok:false}));
      if (!r.ok) return;
      const before = this.diskCats.data && this.diskCats.data.t;
      this.diskCats = {data: r.data || this.diskCats.data, measuring: !!r.measuring};
      // while a measurement runs, look again shortly (not on the 5 s stats timer)
      if (r.measuring && (this._dcTries = (refresh ? 0 : (this._dcTries||0)) + 1) <= 40) {
        clearTimeout(this._dcTimer);
        this._dcTimer = setTimeout(async () => {
          const q = await get('/api/dashboard/disk-categories').catch(()=>({ok:false}));
          if (q.ok && q.data && q.data.t !== before) { this.diskCats = {data: q.data, measuring: false}; }
          else if (vpActivePage()==='dashboard') this.loadDiskCats();
        }, 15000);
      }
    },
    openPhp2shell() {
      this.go('modules');
      setTimeout(() => window.dispatchEvent(new CustomEvent('vp:open-app', {detail: {id: 'php', tab: 'php2shell'}})), 600);
    },
    async loadSslAlerts() {
      const r = await get('/api/dashboard/ssl-alerts').catch(()=>({ok:false}));
      if (r.ok) this.sslAlerts = r.alerts || [];
    },
    async loadSecurityUpdates() {
      // Deliberately NOT on a tight interval like loadSslAlerts -- this
      // runs real apt-get/dnf commands server-side and takes several
      // seconds, unlike the lightweight SSL check. Once per dashboard
      // visit is enough; security updates don't change minute to minute.
      const r = await get('/api/settings/security-updates').catch(()=>({ok:false}));
      if (r.ok) this.securityUpdates = {total:r.total, critical:r.critical, packages:r.packages||[], checked:true};
    },
    async loadStats() {
      const r = await get('/api/dashboard/stats').catch(()=>({ok:false}));
      if(r.ok) {
        this.stats=r;
        this.wsConflict = r.webserver_conflict || {conflict:false, active:[], message:''};
        this._pushHistory(r);
      }
    },
    async loadServices() {
      const r = await get('/api/services').catch(()=>({ok:false}));
      if(r.ok) this.services=(r.services||[]).slice(0,8);
    },
    go(page){ window.dispatchEvent(new CustomEvent('nav',{detail:{page}})); },
    ramPct()  { const r=this.stats.ram;  return (r && r.total) ? Math.round(r.used/r.total*100) : 0; },
    diskPct() { const d=this.stats.disk; return (d && d.total) ? Math.round(d.used/d.total*100) : 0; },

    _pushHistory(r) {
      const now = new Date();
      const label = now.getHours().toString().padStart(2,'0')+':'+now.getMinutes().toString().padStart(2,'0')+':'+now.getSeconds().toString().padStart(2,'0');
      const h = hist;
      h.labels.push(label);
      h.cpu.push(r.cpu || 0);
      h.ram.push(this.ramPct());
      // Compute network rate (bytes/sec) from cumulative counters
      const rx = r.net?.rx || 0, tx = r.net?.tx || 0;
      const t = Date.now();
      if (this._prevNet) {
        // Real elapsed time: polling pauses while another page is shown.
        const dt = Math.max(1, (t - (this._prevNet.t || t - 5000)) / 1000);
        h.netRx.push(Math.max(0, (rx - this._prevNet.rx) / dt));
        h.netTx.push(Math.max(0, (tx - this._prevNet.tx) / dt));
      } else {
        h.netRx.push(0); h.netTx.push(0);
      }
      this._prevNet = {rx, tx, t};
      const CAP = 30;
      if (h.labels.length > CAP) {
        h.labels.shift(); h.cpu.shift(); h.ram.shift(); h.netRx.shift(); h.netTx.shift();
      }
      this._updateCharts();
    },

    _chartColors() {
      const css = getComputedStyle(document.documentElement);
      return {
        cpu:   css.getPropertyValue('--stat-cpu').trim()   || '#f97316',
        ram:   css.getPropertyValue('--stat-ram').trim()   || '#6366f1',
        rx:    '#22c55e',
        tx:    '#3b82f6',
        grid:  css.getPropertyValue('--border').trim()     || 'rgba(148,163,184,.15)',
        text:  css.getPropertyValue('--text-muted').trim() || '#94a3b8',
      };
    },

    _waitForChartJs(attempt = 0) {
      if (typeof Chart !== 'undefined') { this.$nextTick(() => this._initCharts()); return; }
      if (attempt >= 40) { console.warn('[VortexPanel] Chart.js failed to load after 10s — dashboard charts will stay empty. Check the Network tab for a failed request to cdnjs.cloudflare.com/ajax/libs/Chart.js.'); return; }
      setTimeout(() => this._waitForChartJs(attempt + 1), 250);
    },

    _initCharts() {
      if (typeof Chart === 'undefined') return; // CDN not loaded yet — retry next tick
      const c = this._chartColors();
      const baseOpts = (yMax, suffix) => ({
        responsive: true, maintainAspectRatio: false, animation: false,
        interaction: { mode: 'index', intersect: false },
        scales: {
          x: { grid: {display:false}, ticks: { color: c.text, maxTicksLimit: 6, font:{size:10} } },
          y: { min: 0, max: yMax, grid: { color: c.grid }, ticks: { color: c.text, font:{size:10},
                callback: v => v + (suffix||'') } },
        },
        plugins: { legend: { labels: { color: c.text, boxWidth: 10, font:{size:11} } } },
      });

      const cpuRamEl = document.getElementById('vp-chart-cpuram');
      if (cpuRamEl && !charts.cpuram) {
        charts.cpuram = new Chart(cpuRamEl, {
          type: 'line',
          data: { labels: hist.labels, datasets: [
            { label:'CPU %', data:hist.cpu, borderColor:c.cpu, backgroundColor:c.cpu+'22', fill:true, tension:.35, pointRadius:0, borderWidth:2 },
            { label:'RAM %', data:hist.ram, borderColor:c.ram, backgroundColor:c.ram+'22', fill:true, tension:.35, pointRadius:0, borderWidth:2 },
          ]},
          options: baseOpts(100, '%'),
        });
      }

      const netEl = document.getElementById('vp-chart-net');
      if (netEl && !charts.net) {
        charts.net = new Chart(netEl, {
          type: 'line',
          data: { labels: hist.labels, datasets: [
            { label:'In',  data:hist.netRx, borderColor:c.rx, backgroundColor:c.rx+'22', fill:true, tension:.35, pointRadius:0, borderWidth:2 },
            { label:'Out', data:hist.netTx, borderColor:c.tx, backgroundColor:c.tx+'22', fill:true, tension:.35, pointRadius:0, borderWidth:2 },
          ]},
          options: { ...baseOpts(undefined, ''),
            scales: { ...baseOpts(undefined,'').scales,
              y: { min:0, grid:{color:c.grid}, ticks:{ color:c.text, font:{size:10}, callback: v => fmtBytes(v)+'/s' } } } },
        });
      }
    },

    _updateCharts() {
      if (!charts.cpuram) { this._initCharts(); if(!charts.cpuram) return; }
      // hist is a plain closure variable (see top of dashboardPage), never
      // touched by Alpine's reactivity -- confirmed via a real browser
      // console dump that an earlier Alpine.raw()-unwrapping approach still
      // caused an infinite recursion crash even with genuinely fresh code.
      // Keeping this data outside Alpine's reactive object entirely means
      // there's nothing for Chart.js's own internal instrumentation to
      // conflict with.
      charts.cpuram.data.labels = hist.labels;
      charts.cpuram.data.datasets[0].data = hist.cpu;
      charts.cpuram.data.datasets[1].data = hist.ram;
      charts.cpuram.update('none');
      if (charts.net) {
        charts.net.data.labels = hist.labels;
        charts.net.data.datasets[0].data = hist.netRx;
        charts.net.data.datasets[1].data = hist.netTx;
        charts.net.update('none');
      }
    },
  };
}

// --- WEBSITES -------------------------------------------------------------------
function websitesPage() {
  return {
    sites:[], phpVersions:[], showAdd:false, addTab:'create', webroot:'/www/wwwroot',
    gh:{url:'',folder:'',draft:'',checking:false,error:'',key:'',keyFor:'',keyUrl:'',res:null,option:0,form:{domain:'',env:[]}},
    ghRun:{show:false,id:'',domain:'',title:'',install:false,lines:[],done:false,success:false,error:'',res:{}},
    ghList:{show:false,apps:[],open:'',logs:'',env:[],delData:false},
    // site name: a label in this list (the domain, folder and configuration do not change)
    nameModal:{show:false, domain:'', name:'', saving:false},
    openName(s) { this.nameModal = {show:true, domain:s.domain, name:s.name||'', saving:false}; },
    async saveName() {
      const m = this.nameModal; m.saving = true;
      const r = await put('/api/websites/'+encodeURIComponent(m.domain)+'/name', {name: m.name.trim()});
      m.saving = false;
      if (!r.ok) { toast(r.error||'Could not save the name','error'); return; }
      const st = this.sites.find(x => x.domain === m.domain); if (st) st.name = r.name;
      m.show = false; toast(r.name ? 'Site name saved' : 'Site name removed','success');
    },
    backupCounts:{}, requestCounts:{}, bpBadges:{},
    form:{domain:'',path:'',php:'8.3',type:'PHP',createDb:false,createFtp:false,path_edited:false},
    batchDomains:'', batchLog:[], batchRunning:false, deployApps:[], deployApp:'', deployDomain:'', deployDb:true,
    deployForm:{php:'',title:'',admin_user:'',admin_email:''},
    deployRun:{show:false,app:null,domain:'',lines:[],done:false,success:false,result:{},error:''},
    maintAll:{show:false, saving:false, enabled:false, allow:[], not_covered:[], your_ip:'', form:{enabled:false, message:'', allow:''}},
    async loadMaintAll() {
      const r = await get('/api/websites/maintenance-all').catch(() => null);
      if (r && r.ok) Object.assign(this.maintAll, {enabled: r.enabled, allow: r.allow || [], not_covered: r.not_covered || [], your_ip: r.your_ip || '', message: r.message || ''});
    },
    async openMaintAll() {
      await this.loadMaintAll();
      const m = this.maintAll;
      m.form = {enabled: true, message: m.message || 'We are performing scheduled maintenance. Please check back soon.', allow: m.allow.join('\n')};
      if (!m.enabled && m.your_ip && !m.allow.length) m.form.allow = m.your_ip;
      m.show = true;
    },
    async saveMaintAll() {
      const m = this.maintAll; m.saving = true;
      const r = await post('/api/websites/maintenance-all', {enabled: m.form.enabled, message: m.form.message,
        allow: m.form.allow.split(/[\s,]+/).map(x => x.trim()).filter(Boolean)});
      m.saving = false;
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      toast(r.enabled ? 'Maintenance mode is on for all sites' : 'Maintenance mode is off - sites are live', r.enabled ? 'warning' : 'success');
      m.show = false; this.loadMaintAll();
    },
    drawer:{
      show:false,site:null,tab:'config',
      confContent:'',confPath:'',
      sslKind:'le',sslMethod:'http',zsMode:'email',zsEmail:'',zsKid:'',zsHmac:'',sslAccounts:{},sslDisclaimer:'',sslChain:'',sslPfx:'',sslPfxName:'',sslPfxPass:'',sslCheck:null,sslCheckErr:'',bizBrand:'digicert',bizKey:'',bizBusy:false,bizCatalog:null,bizProduct:'',bizKind:'single',bizYears:1,bizExtra:'',bizOrgId:'',bizOrg:{},bizDcv:'http',bizPayment:'balance',bizOrders:[],bizCsr:'',bizImportNo:'',bizImportKey:'',
      sslTab:'le',sslEmail:'',dnsProviders:[],dnsLocalZone:false,dnsProvider:'',dnsCreds:{},dnsWildcard:false,dnsBusy:false,dnsOutput:'',sslKey:'',sslCert:'',sslOutput:'',sslInfo:'',sslSummary:null,
      http3Enabled:false, http3Capable:false, http3NginxVersion:'',
      http3Webserver:'nginx', http3Support:'manual', http3Message:'',
      http3UdpOpen:false, http3UpgradeNeeded:false, http3Upgrading:false,
      phpVer:'8.3',
      clone:{new_domain:'',database:'',copy_db:true,info:{},job:null,running:false},stats:{days:7,totals:{},top:{},series:[]},git:{url:'',branch:'main',post_cmd:'',auto_deploy:false,secret:'',configured:false,public_key:'',webhook_url:'',last:{},job:{}},
      proxies:[],showAddProxy:false,
      proxyForm:{name:'',path:'/',target:'',sent_domain:'$host'},
      redirectForm:{target:'',mode:'301',keep_uri:'true'},
      nodejsEnabled:false,nodejsForm:{app_path:'',startup:'index.js',port:'3000',runtime:'node'},
      envVars:{}, envRows:[], envSaving:false, envMsg:'', envOk:false,
      maintEnabled:false,maintMessage:'We are performing scheduled maintenance. Please check back soon.',
      loading:false,
      integrityStatus:{enabled:false,created:'',file_count:0},
      diskUsage:{loading:false,size_human:'',size_bytes:0,file_count:0,dir_count:0},
      integrityScanning:false, integrityResult:null, integrityLoading:false,
      // directory.path has a real backend endpoint (GET/PUT /api/websites/<domain>/directory)
      // and working load code that was missing this object to assign into.
      // antixss/accesslog have NO backend support anywhere in the codebase --
      // kept here only so the checkboxes don't throw console errors; they are
      // not wired to anything real yet and need actual backend work.
      directory: {path:'', antixss:false, accesslog:false},
      hotlink: {enabled:false, suffixes:'jpg,jpeg,gif,png,js,css', domains:'', response:'404'},
      limitRules: [], limitForm: {name:'', path:'/admin', user:'', pass:''},
      extras: {},
    },
    drawerTabs:[
      {id:'domains',label:'Domain Manager'},
      {id:'directory',label:'Directory'},
      {id:'config',label:'Config'},
      {id:'ssl',label:'SSL'},
      {id:'php',label:'PHP Version'},
      {id:'rewrite',label:'URL Rewrite'},
      {id:'proxy',label:'Reverse Proxy'},
      {id:'redirect',label:'Redirect'},
      {id:'defaultdoc',label:'Default Doc'},
      {id:'limit',label:'Limit Access'},
      {id:'hotlink',label:'Hotlink'},
      {id:'extras',label:'Security & Limits'},
      {id:'botprot',label:'Bot Protection'},
      {id:'nodejs',label:'App Runner'},
      {id:'maintenance',label:'Maintenance'},
      {id:'composer',label:'Composer'},
      {id:'stats',label:'Statistics'},
      {id:'git',label:'Git Deploy'},
      {id:'clone',label:'Clone Site'},
      {id:'logs',label:'Response Log'},
      {id:'integrity',label:'Tamper-proof'},
    ],
    // Tabs that edit nginx configs only; hidden for sites served by Apache,
    // OpenLiteSpeed or Caddy (their Config tab edits the real vhost instead).
    // Default Doc is also supported for Apache sites (backend _set_index).
    _nginxOnlyTabs:['rewrite','proxy','redirect','limit','hotlink','nodejs','maintenance','extras','botprot'],
    drawerTabIcon(id) {
      return ({domains:'globe', directory:'folder', config:'file-code', ssl:'lock', php:'code', rewrite:'shuffle',
               proxy:'server', redirect:'redirect', defaultdoc:'file-text', limit:'ban', hotlink:'link', extras:'shield',
               nodejs:'play', maintenance:'tool', composer:'package', logs:'activity', integrity:'eye',
               clone:'layers', git:'repeat', stats:'bar-chart', scan:'bug', botprot:'shield'})[id] || 'settings';
    },
    siteDrawerTabs() {
      const ws = this.drawer?.site?.webserver || 'nginx';
      // tabs a site manager cannot use (the server refuses them: panel/users.py)
      const base = _vpRole === 'site'
        ? this.drawerTabs.filter(t => !['config', 'directory', 'git', 'clone', 'composer', 'nodejs', 'proxy'].includes(t.id))
        : this.drawerTabs;
      if (ws === 'nginx') return base;
      return base.filter(t => !this._nginxOnlyTabs.includes(t.id)
        && !(t.id==='defaultdoc' && ws!=='apache')
        && !(ws==='openlitespeed' && t.id==='php'));
    },
    async init() {
      const wr=await get('/api/websites/webroot').catch(()=>({ok:false}));
      if(wr.ok) this.webroot=wr.path;
      await this.refreshPhpVersions();
      await this.load();
      this.loadMaintAll();
      if (!vpOnce(this, 'init')) return;
      document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="websites") { this.load(); this.refreshPhpVersions(); } });
      // a site picked in search before this page had started: open it now
      if (window.__vpOpenSite) { const d = window.__vpOpenSite; window.__vpOpenSite = ''; const s0 = this.sites.find(x => x.domain === d); if (s0) this.openDrawer(s0); }
      window.addEventListener('vp:open-site', async (e) => {
        window.__vpOpenSite = '';
        if (!this.sites.length) await this.load();
        const s = this.sites.find(x => x.domain === e.detail); if (s) this.openDrawer(s);
      });
    },
    async refreshPhpVersions() {
      const pv=await get('/api/websites/php-versions').catch(()=>({ok:false}));
      if(pv.ok) this.phpVersions=pv.versions||[];
      if(this.phpVersions.length && !this.phpVersions.some(v=>v.version===this.form.php)) this.form.php=this.phpVersions[0].version;
    },
    async openAddSite() {
      await this.refreshPhpVersions();
      this.showAdd = true;
    },
    async load() {
      const r=await get('/api/websites');
      if(r.ok) this.sites=r.sites;
      // Backup counts and today's request counts are fetched separately from
      // their own endpoints (backups.py / bandwidth.py) rather than baked
      // into /api/websites, so a slow log scan or backup listing never
      // blocks the site list itself from rendering.
      this.loadBackupCounts();
      this.loadRequestCounts();
      this.loadBpBadges();
    },
    async loadBackupCounts() {
      const r=await get('/api/backups').catch(()=>({ok:false}));
      if(!r.ok || !Array.isArray(r.backups)) return;
      const counts={};
      for(const b of r.backups){
        const d=b.domain || (b.name && b.name.match(/^website_(.+?)_\d+/)||[])[1];
        if(!d) continue;
        counts[d]=(counts[d]||0)+1;
      }
      this.backupCounts=counts;
    },
    async loadRequestCounts() {
      const r=await get('/api/bandwidth/domains').catch(()=>({ok:false}));
      if(!r.ok || !Array.isArray(r.domains)) return;
      const counts={};
      for(const d of r.domains) counts[d.domain]=d.requests||0;
      this.requestCounts=counts;
    },
    siteBackupCount(domain) { return this.backupCounts[domain]||0; },
    siteRequests(domain) { return this.requestCounts[domain]||0; },
    formatRequests(n) {
      if(!n) return '0 today';
      if(n>=1000000) return (n/1000000).toFixed(1)+'M today';
      if(n>=1000) return (n/1000).toFixed(1)+'K today';
      return n+' today';
    },
    async toggleSite(s) {
      const start = !s.enabled;
      if(!start && !confirm('Stop '+s.domain+'?\n\nVisitors will see a "site stopped" page until you start it again.')) return;
      s._busy = true;
      const r = await post('/api/websites/'+s.domain+'/status', {enabled:start});
      s._busy = false;
      if(r.ok){ s.enabled = start; toast(s.domain+(start?' started':' stopped'),'success'); }
      else toast(r.error||'Failed','error');
    },
    async quickBackup(domain) {
      toast('Backing up '+domain+'…','info');
      const r=await post('/api/backups/create',{domain});
      if(r.ok){ toast('Backup started for '+domain,'success'); setTimeout(()=>this.loadBackupCounts(),3000); }
      else toast(r.error||'Backup failed','error');
    },
    async createBatch() {
      const doms=(this.batchDomains||'').split(/[\s,]+/).map(d=>d.trim().toLowerCase()).filter(Boolean);
      if(!doms.length){toast('Enter at least one domain','error');return;}
      this.batchRunning=true; this.batchLog=[]; let ok=0;
      for(const d of doms){
        const r=await post('/api/websites',{domain:d, php:this.form.php, createDb:this.form.createDb,
                                            path:(this.webroot||'/www/wwwroot')+'/'+d.replace(/^\*\./,'')});
        this.batchLog.push(d+': '+(r.ok?'created'+(r.db?' (database '+(r.db.name||'')+')':''):'failed - '+(r.error||'unknown error')));
        if(r.ok) ok++;
      }
      this.batchRunning=false;
      toast('Created '+ok+' of '+doms.length+' sites', ok===doms.length?'success':'error');
      await this.load();
    },
    async create() {
      const r=await post('/api/websites',this.form);
      if(r.ok){toast('Site created: '+r.domain,'success');this.showAdd=false;await this.load();}
      else toast(r.error||'Failed','error');
    },
    async del(domain) {
      if(!confirm('Delete '+domain+'?\n\nThe site configuration is removed from the web server. This cannot be undone.')) return;
      const r=await del('/api/websites/'+domain);
      if(r.ok){toast('Deleted','success');await this.load();}
      else toast(r.error||'Delete failed','error');
    },
    async loadDeployApps() {
      const r=await get('/api/websites/deploy-apps');
      if(r.ok){
        this.deployApps=r.apps;
        this.deployDb=r.database;
        if(!this.deployApp&&this.deployApps.length) this.deployApp=this.deployApps[0].id;
        this.pickDeployApp(this.deployApp);
      } else toast(r.error||'Could not load the app list','error');
    },
    pickDeployApp(id) {
      this.deployApp=id;
      const a=this.deployApps.find(x=>x.id===id); if(!a) return;
      const f=this.deployForm;
      if(!a.php_versions.includes(f.php)) f.php=a.php_recommended;
      if(!f.admin_user) f.admin_user='admin_'+Math.random().toString(36).slice(2,6);
    },
    deployAppInfo() { return this.deployApps.find(x=>x.id===this.deployApp)||null; },
    async deployNow() {
      const a=this.deployAppInfo(), f=this.deployForm;
      const domain=(this.deployDomain||'').trim().toLowerCase();
      if(!domain){toast('Enter a domain first','error');return;}
      if(!a){toast('Select an app','error');return;}
      if(!this.deployDb){toast('Install MySQL or MariaDB from the App Store first','error');return;}
      if(!a.php_versions.length){toast(a.name+' needs PHP '+a.php_min+' or newer. Install it from the App Store first.','error');return;}
      if(a.fields.includes('admin_email')&&f.admin_email&&!/^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(f.admin_email)){toast('Enter a valid admin email','error');return;}
      const body={domain,app:a.id,php:f.php,title:f.title,admin_user:f.admin_user,admin_email:f.admin_email};
      let r;
      if(a.id==='wordpress'){
        r=await post('/api/wp/install',{domain,php_version:f.php,site_title:f.title||undefined,admin_user:f.admin_user||undefined,
          admin_email:f.admin_email||undefined,db_engine:undefined,auto_ssl:true});
        if(r.ok===false&&!r.error) r.error='Install failed';
      } else r=await post('/api/websites/deploy',body);
      if(!r.ok){toast(r.error||'Install failed','error');return;}
      this.deployRun={show:true,app:a,domain,lines:[],done:false,success:false,result:{},error:''};
      this.showAdd=false;
      this.pollDeploy();
    },
    async pollDeploy() {
      const d=this.deployRun; if(!d.show||d.done) return;
      const wp=d.app.id==='wordpress';
      const r=await get((wp?'/api/wp/install/status':'/api/websites/deploy/status')+'?domain='+encodeURIComponent(d.domain));
      if(r.ok){
        if(wp){ if(r.step&&d.lines[d.lines.length-1]!==r.step) d.lines.push(r.step); }
        else if(r.lines) d.lines=r.lines;
        if(r.done){
          d.done=true; d.success=!!r.success; d.error=r.error||'';
          if(wp&&r.success){
            r.url=r.site_url; r.admin_url=(r.site_url||'').replace(/\/$/,'')+'/wp-admin/';
            d.lines.push('WordPress is ready.');
          }
          if(wp&&!r.success) d.lines.push('FAILED: '+(r.error||'unknown error'));
          d.result=r;
          await this.load();
          return;
        }
      }
      setTimeout(()=>this.pollDeploy(),1500);
    },
    // ---- From GitHub ----
    ghPlan(){ return this.gh.res&&this.gh.res.options[this.gh.option]||null; },
    ghNeeds(){ const p=this.ghPlan(), db=this.gh.form.database; if(!p) return [];
      return (p.needs||[]).filter(n=>!(db==='none'&&/MySQL|PostgreSQL/.test(n))); },
    ghReady(){ const p=this.ghPlan(); return !!p&&!(p.blocked||[]).length&&!this.ghNeeds().length&&!!this.gh.form.domain.trim(); },
    ghPick(){
      const p=this.ghPlan(), old=this.gh.form; if(!p) return;
      this.gh.form={domain:old.domain||'',ssl:old.ssl!==false,title:old.title||'',admin_user:old.admin_user||'admin',admin_email:old.admin_email||'',mem_limit:'',
        php:p.php||'',python:p.python||'',node:p.node||'',database:p.database||'none',service:p.service||'',port:p.port||'',sql_file:p.sql_file||'',
        install:p.install||'',build:p.build||'',start:p.start||'',migrate:p.migrate||'',docroot:p.docroot||'',env:JSON.parse(JSON.stringify(this.gh.res.env||[]))};
    },
    async ghCheck(sub){
      const g=this.gh; if(g.checking||!g.url.trim()) return;
      if(!sub) g.folder='';
      Object.assign(g,{checking:true,error:'',res:null,option:0});
      try{
        const r=await post('/api/github/check',{url:g.url.trim(),folder:g.folder,draft:g.key&&g.keyFor===g.url.trim()?g.draft:''});
        if(!r.ok){ g.error=r.error||'Check failed'; return; }
        g.draft=r.draft; g.key=''; g.keyUrl='';
        for(let i=0;i<600;i++){
          await new Promise(s=>setTimeout(s,1000));
          const c=await get('/api/github/check/'+g.draft);
          if(c.running) continue;
          if(c.need_key){ g.key=c.public_key; g.keyFor=g.url.trim(); g.keyUrl=c.key_url; }
          else if(!c.success) g.error=c.error||'Check failed';
          else { g.res=c; this.ghPick(); }
          return;
        }
        g.error='The check took too long.';
      } finally { g.checking=false; }
    },
    async ghInstall(){
      const g=this.gh, d=g.form.domain.trim().toLowerCase();
      const r=await post('/api/github/install',{...g.form,domain:d,draft:g.draft,option:g.option});
      if(!r.ok){ toast(r.error||'Install failed','error'); return; }
      this.showAdd=false; this.ghWatch(r.id,d,'Installing '+this.ghPlan().framework+' on '+d,true);
    },
    ghWatch(id,domain,title,install){
      this.ghRun={show:true,id,domain,title,install:!!install,lines:[],done:false,success:false,error:'',res:{}};
      this.ghPoll(this.ghRun);
    },
    async ghPoll(run){
      if(this.ghRun.id!==run.id||this.ghRun.done) return;
      const r=await get('/api/github/apps/'+run.id+'/job'), d=this.ghRun;
      if(r.ok){
        d.lines=r.lines||[];
        this.$nextTick(()=>{ const e=document.getElementById('gh-log'); if(e) e.scrollTop=e.scrollHeight; });
        if(r.done){ d.done=true; d.success=!!r.success; d.error=r.error||''; d.res=r;
          if(d.install&&d.success) this.gh={url:'',folder:'',draft:'',checking:false,error:'',key:'',keyUrl:'',res:null,option:0,form:{domain:'',env:[]}};
          await this.load(); if(this.ghList.show) await this.ghLoad(); return; }
      }
      setTimeout(()=>this.ghPoll(run),1500);
    },
    async ghLoad(){ const r=await get('/api/github/apps'); if(r.ok) this.ghList.apps=r.apps; else toast(r.error||'Could not load the projects','error'); },
    async ghShow(){ this.ghList={show:true,apps:[],open:'',logs:'',env:[],delData:false}; await this.ghLoad(); },
    async ghOpen(a,what){
      const k=a.id+':'+what; if(this.ghList.open===k){ this.ghList.open=''; return; }
      this.ghList.logs=''; this.ghList.env=[]; this.ghList.delData=false; this.ghList.open=k;
      if(what==='logs'){ const r=await get('/api/github/apps/'+a.id+'/logs'); this.ghList.logs=r.ok?r.logs:(r.error||''); }
      if(what==='env'){ const r=await get('/api/github/apps/'+a.id+'/env'); if(r.ok) this.ghList.env=r.env; }
    },
    async ghAct(a,act,body){
      const r=await post('/api/github/apps/'+a.id+'/'+act,body||{});
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      this.ghWatch(a.id,a.domain,'Updating '+a.domain);
    },
    async ghCtl(a,act){ const r=await post('/api/github/apps/'+a.id+'/'+act,{}); toast(r.ok?'Done':(r.error||'Failed'),r.ok?'success':'error'); await this.ghLoad(); },
    async ghAuto(a,on){ const r=await post('/api/github/apps/'+a.id+'/auto',{on}); if(r.ok) a.auto=r.auto; else toast(r.error||'Failed','error'); },
    async ghSaveEnv(a){
      const r=await put('/api/github/apps/'+a.id+'/env',{env:this.ghList.env});
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      this.ghWatch(a.id,a.domain,'Applying settings to '+a.domain);
    },
    async ghDelete(a){
      const all=this.ghList.delData;
      if(!confirm('Delete '+a.domain+'?\n\n'+(all?'The website, its files and its data are deleted. This cannot be undone.':'The website is removed. Its files and database are kept.'))) return;
      const r=await del('/api/github/apps/'+a.id,{delete_data:all});
      toast(r.ok?'Deleted':(r.error||'Delete failed'),r.ok?'success':'error'); this.ghList.open=''; await this.ghLoad(); await this.load();
    },
    closeDeploy(openWp) {
      this.deployRun={...this.deployRun,show:false,result:{}};
      this.deployForm={php:'',title:'',admin_user:'',admin_email:''};
      if(openWp) window.dispatchEvent(new CustomEvent('nav',{detail:{page:'wp'}}));
    },
    openDrawer(s) {
      this.drawer={...this.drawer,show:true,site:s,tab:'config',loading:false,
        phpVer:(s.php&&s.php!=='none')?s.php:'static',clone:{new_domain:'',database:'',copy_db:true,info:{},job:null,running:false},stats:{days:7,totals:{},top:{},series:[]},git:{url:'',branch:'main',post_cmd:'',auto_deploy:false,secret:'',configured:false,public_key:'',webhook_url:'',last:{},job:{}},proxies:[],showAddProxy:false,
        proxyForm:{name:'',path:'/',target:'',sent_domain:'$host'},
        redirectForm:{target:'',mode:'301',keep_uri:'true'},
        nodejsEnabled:false,nodejsForm:{app_path:s.path||'',startup:'index.js',port:'3000',runtime:'node'},
        maintEnabled:false,maintMessage:'We are performing scheduled maintenance.',
        sslEmail:'',sslKey:'',sslCert:'',sslOutput:'',sslInfo:'',sslSummary:null,
        sslKind:'le',sslMethod:'http',zsMode:'email',zsEmail:'',zsKid:'',zsHmac:'',sslAccounts:{},sslDisclaimer:'',sslChain:'',sslPfx:'',sslPfxName:'',sslPfxPass:'',sslCheck:null,sslCheckErr:'',bizBrand:'digicert',bizKey:'',bizBusy:false,bizCatalog:null,bizProduct:'',bizKind:'single',bizYears:1,bizExtra:'',bizOrgId:'',bizOrg:{},bizDcv:'http',bizPayment:'balance',bizOrders:[],bizCsr:'',bizImportNo:'',bizImportKey:'',
        dnsProviders:[],dnsLocalZone:false,dnsProvider:'',dnsCreds:{},dnsWildcard:false,dnsBusy:false,dnsOutput:'',
        bp:null, bpForm:null, bpBusy:false, bpMsg:'', bpErr:'', bpNeedRealip:false, bpRules:null,
        directory: {path:'', antixss:false, accesslog:false},
        hotlink: {enabled:false, suffixes:'jpg,jpeg,gif,png,js,css', domains:'', response:'404'},
        limitRules: [], limitForm: {name:'', path:'/admin', user:'', pass:''},
        composerAction:'install', composerPkg:'', composerPhp:'', composerOutput:'', composerRunning:false,
        logType:'access', accessLog:'', errorLog:'', defaultDoc:'', domains:[], domainInput:'',
        rewriteContent:'', rewriteTemplates:[], showLimitAdd:false, confError:'',
      };
      this.refreshPhpVersions();
      this.loadDrawerTab();
    },
    async loadDrawerTab() {
      const d=this.drawer; const domain=d.site?.domain; if(!domain) return;
      if(d.tab==='stats'){ await this.loadStats(); return; }
      if(d.tab==='botprot'){ await this.loadBotprot(); return; }
      if(d.tab==='git'){
        const r=await get('/api/websites/'+domain+'/git');
        if(r.ok){ d.git={...r, secret:''}; if(r.job?.running) this._gitPoll(); }
        return;
      }
      if(d.tab==='clone'){
        d.clone={new_domain:'', database:'', copy_db:true, info:{}, job:null, running:false};
        const r=await get('/api/websites/'+domain+'/clone/info');
        if(r.ok){ d.clone.info=r; d.clone.database=r.wp_database||''; }
        return;
      }
      if(d.tab==='config'){
        const r=await get('/api/websites/'+domain+'/config');
        if(r.ok){ d.confContent=r.content; d.confPath=r.path; d.confWebserver=r.webserver||'nginx'; d.confError=''; }
        else { d.confContent=''; d.confPath=''; d.confError=r.error||'Config could not be loaded'; }
      }
      else if(d.tab==='ssl'){
        const r=await get('/api/websites/'+domain+'/ssl/info');
        if(r.ok){
          d.sslInfo=r.info;
          d.sslSummary={brand:r.brand,expiresOn:r.expires_on,daysLeft:r.days_left,acme:r.acme||null,
                        source:r.source||(r.order?'business':''),order:r.order||null,previous:r.previous||null};
          // open on the kind of certificate the site has now
          d.sslKind = r.order ? 'business' : (r.source==='own' ? 'own' : (r.acme?.ca==='ZeroSSL' ? 'zerossl' : 'le'));
          if(r.acme) d.sslMethod = r.acme.method || 'dns';
        } else {
          d.sslInfo=''; d.sslSummary=null;
        }
        this.loadDnsProviders(domain);
        this.sslLoadAccounts();
        this.bizLoadOrders();
        const r2=await get('/api/websites/'+domain+'/http3');
        if(r2.ok){
          d.http3Enabled        = r2.enabled;
          d.http3Capable        = r2.nginx_supports_http3 ?? (r2.http3_support === 'auto');
          d.http3NginxVersion   = r2.nginx_version || '';
          d.http3Webserver      = r2.webserver || 'nginx';
          d.http3Support        = r2.http3_support || 'manual';
          d.http3Message        = r2.message || '';
          d.http3UdpOpen        = r2.udp_443_open ?? false;
          d.http3UpgradeNeeded  = r2.upgrade_needed ?? false;
        }
      }
      else if(d.tab==='proxy'){const r=await get('/api/websites/'+domain+'/proxy');if(r.ok)d.proxies=r.proxies;}
      else if(d.tab==='nodejs'){
        const r=await get('/api/websites/'+domain+'/nodejs');
        if(r.ok){
          d.nodejsEnabled=r.enabled;
          if(r.port)d.nodejsForm.port=r.port;
          if(r.runtime)d.nodejsForm.runtime=r.runtime;
          if(r.app_path)d.nodejsForm.app_path=r.app_path;
          if(r.startup)d.nodejsForm.startup=r.startup;
        }
        if(d.nodejsEnabled) await this.loadEnvVars();
      }
      else if(d.tab==='maintenance'){const r=await get('/api/websites/'+domain+'/maintenance');if(r.ok)d.maintEnabled=r.enabled;}
      else if(d.tab==='domains'){const r=await get('/api/websites/'+domain+'/domains');if(r.ok)d.domains=r.domains||[];}
      else if(d.tab==='directory'){const r=await get('/api/websites/'+domain+'/directory');if(r.ok){d.directory.path=r.path||d.site?.path||'';d.directory.antixss=!!r.antixss;d.directory.accesslog=!!r.accesslog;} this.loadDiskUsage();}
      else if(d.tab==='defaultdoc'){const r=await get('/api/websites/'+domain+'/directory');if(r.ok){const ix=Array.isArray(r.indexes)?r.indexes:String(r.indexes||'').split(/[\s,]+/);d.defaultDoc=ix.map(x=>String(x).trim()).filter(Boolean).join('\n');}else toast(r.error||'Could not load the default documents','error');}
      else if(d.tab==='rewrite'){const r=await get('/api/websites/'+domain+'/rewrite');if(r.ok)d.rewriteContent=r.content||'';const rt=await get('/api/websites/'+domain+'/rewrite/templates');if(rt.ok)d.rewriteTemplates=rt.templates||[];}
      else if(d.tab==='extras'){const r=await get('/api/websites/'+domain+'/extras');if(r.ok){d.extras=Object.assign({},r,{deny_text:(r.deny_paths||[]).join('\n')});}else{d.extras={error:r.error||'Not available'};}}
      else if(d.tab==='hotlink'){const r=await get('/api/websites/'+domain+'/hotlink');if(r.ok){d.hotlink.enabled=r.enabled||false;d.hotlink.suffixes=r.suffixes||'jpg,jpeg,gif,png,js,css';d.hotlink.domains=r.access_domain||'';d.hotlink.response=r.response||'404';}}
      else if(d.tab==='limit'){const r=await get('/api/websites/'+domain+'/limit-access');if(r.ok)d.limitRules=r.rules||[];}
      else if(d.tab==='logs'){const r=await get('/api/websites/'+domain+'/logs');if(r.ok){d.accessLog=r.access||'No access logs';d.errorLog=r.error||'No error logs';}}
      else if(d.tab==='integrity'){await this.loadIntegrityStatus();}
    },
    async loadDiskUsage() {
      const d = this.drawer;
      if (!d.site?.domain) return;
      d.diskUsage.loading = true;
      const r = await get('/api/websites/'+d.site.domain+'/disk-usage').catch(()=>({ok:false}));
      if (r.ok) {
        d.diskUsage = {loading:false, size_human:r.size_human, size_bytes:r.size_bytes,
                       file_count:r.file_count, dir_count:r.dir_count};
      } else {
        d.diskUsage.loading = false;
        d.diskUsage.size_human = 'Unavailable';
      }
    },

    async loadIntegrityStatus() {
      const domain=this.drawer.site?.domain; if(!domain) return;
      const r = await get('/api/websites/'+domain+'/integrity/status');
      if (r.ok) this.drawer.integrityStatus = r;
      this.drawer.integrityResult = null;
    },
    async createBaseline() {
      const domain=this.drawer.site?.domain; if(!domain) return;
      this.drawer.integrityLoading = true;
      const r = await post('/api/websites/'+domain+'/integrity/baseline', {});
      this.drawer.integrityLoading = false;
      if (r.ok) { toast('Baseline created ('+r.file_count+' files)','success'); await this.loadIntegrityStatus(); }
      else toast(r.error||'Failed','error');
    },
    async scanIntegrity() {
      const domain=this.drawer.site?.domain; if(!domain) return;
      this.drawer.integrityScanning = true;
      const r = await get('/api/websites/'+domain+'/integrity/scan');
      this.drawer.integrityScanning = false;
      if (r.ok) { this.drawer.integrityResult = r; if(r.clean) toast('No changes detected','success'); else toast('Changes detected!','error'); }
      else toast(r.error||'Failed','error');
    },
    async disableIntegrity() {
      const domain=this.drawer.site?.domain; if(!domain) return;
      if (!confirm('Disable tamper-proof monitoring for '+domain+'? This removes the baseline.')) return;
      const r = await del('/api/websites/'+domain+'/integrity/baseline');
      if (r.ok) { toast('Disabled','success'); await this.loadIntegrityStatus(); }
      else toast(r.error||'Failed','error');
    },
    async saveConf(){const r=await put('/api/websites/'+this.drawer.site?.domain+'/config',{content:this.drawer.confContent});toast(r.ok?'Saved':(r.error||'Failed'),r.ok?'success':'error');},
    async enableWaf(){
      const r=await post('/api/websites/'+this.drawer.site?.domain+'/waf',{});
      this.drawer.wafOk = r.ok; this.drawer.wafMessage = r.ok ? (r.message || 'WAF enabled for this site') : (r.error || 'Failed to enable WAF');
      toast(this.drawer.wafMessage, r.ok?'success':'error');
    },
    async disableWaf(){
      const r=await del('/api/websites/'+this.drawer.site?.domain+'/waf');
      this.drawer.wafOk = r.ok; this.drawer.wafMessage = r.ok ? (r.message || 'WAF disabled for this site') : (r.error || 'Failed to disable WAF');
      toast(this.drawer.wafMessage, r.ok?'success':'error');
    },
    async issueLetsEncrypt(){
      this.drawer.loading=true;
      const r=await post('/api/websites/'+this.drawer.site?.domain+'/ssl/letsencrypt',{email:this.drawer.sslEmail});
      this.drawer.loading=false; this.drawer.sslOutput=r.output||r.error||'';
      toast(r.ok?'SSL issued!':(r.error||'SSL issuance failed - see the output below'),r.ok?'success':'error');
      if(r.ok){ this.loadDrawerTab(); this.load(); }
    },
    async loadDnsProviders(domain){
      const r=await get('/api/ssl/acme/providers?domain='+encodeURIComponent(domain));
      if(!r.ok) return;
      const d=this.drawer;
      d.dnsProviders=r.providers||[]; d.dnsLocalZone=!!r.local_zone;
      if(!d.dnsProvider) d.dnsProvider = r.local_zone ? 'vortexpanel' : ((d.dnsProviders.find(p=>p.configured && p.id!=='vortexpanel')||{}).id || 'cloudflare');
      this.dnsPickProvider();
    },
    dnsCurrent(){ return (this.drawer.dnsProviders||[]).find(p=>p.id===this.drawer.dnsProvider) || null; },
    dnsPickProvider(){
      const p=this.dnsCurrent(); const c={};
      (p?.fields||[]).forEach(f=>{ c[f.var]=f.secret?'':(f.value||''); });
      this.drawer.dnsCreds=c;
    },
    async pollAcmeJob(jobId, outKey){
      const d=this.drawer;
      for(let i=0;i<400;i++){
        await new Promise(r=>setTimeout(r,2000));
        const r=await get('/api/ssl/acme/job/'+jobId);
        if(!r.ok) { d[outKey]=r.error||'Lost the job status'; return false; }
        d[outKey]=(r.log||[]).join('\n');
        if(r.done) return !!r.ok;
      }
      return false;
    },
    // --- Website SSL: certificate kind, ZeroSSL, business orders, own certificate -------
    sslKinds(){
      return [
        {id:'le', name:"Let's Encrypt", line:'Free. No account needed.', badge:'Free, automatic', free:true},
        {id:'zerossl', name:'ZeroSSL', line:'Free 90-day certificate with a ZeroSSL account.', badge:'Free, automatic', free:true},
        {id:'business', name:'Business certificate', line:'DV, OV or EV from DigiCert, GeoTrust, ZeroSSL or Sectigo.', badge:'Paid, your own account', free:false},
        {id:'own', name:'Own certificate', line:'Already bought one? Paste or upload the certificate.', badge:'Paid / existing', free:false},
      ];
    },
    sslPickKind(k){ const d=this.drawer; d.sslKind=k; d.sslOutput=''; d.dnsOutput=''; if(k==='business') this.bizLoadCatalog(); },
    sslCaArgs(){
      const d=this.drawer;
      if(d.sslKind!=='zerossl') return {ca:'letsencrypt'};
      return d.zsMode==='eab' ? {ca:'zerossl', eab_kid:d.zsKid, eab_hmac:d.zsHmac} : {ca:'zerossl', email:d.zsEmail};
    },
    async sslLoadAccounts(){
      const r=await get('/api/ssl/accounts'); if(!r.ok) return;
      const d=this.drawer; d.sslAccounts=r.accounts||{}; d.sslDisclaimer=r.disclaimer||'';
      if(!d.zsEmail && d.sslAccounts.zerossl?.email) d.zsEmail=d.sslAccounts.zerossl.email;
      if(d.sslAccounts.zerossl?.eab_kid && !d.sslAccounts.zerossl?.email) d.zsMode='eab';
      if(d.sslKind==='business') this.bizLoadCatalog();
    },
    async sslIssueFree(){
      const d=this.drawer, domain=d.site?.domain; if(!domain) return;
      if(d.sslKind==='le') return this.issueLetsEncrypt();
      const args=this.sslCaArgs();
      if(d.zsMode==='eab' && !(d.zsKid||d.sslAccounts.zerossl?.eab_kid)){ toast('Enter the EAB keys from the ZeroSSL dashboard','error'); return; }
      d.dnsBusy=true; d.dnsOutput='Checking that the website answers on port 80…'; d.sslOutput='';
      const r=await post('/api/websites/'+domain+'/ssl/acme-http',{...args, email:args.email||d.sslEmail});
      if(!r.ok){ d.dnsBusy=false; d.dnsOutput=r.error||'Failed'; toast(r.error||'Failed','error'); return; }
      if(r.note) d.dnsOutput='Note:'+r.note;
      const ok=await this.pollAcmeJob(r.job_id,'dnsOutput');
      d.dnsBusy=false;
      toast(ok?'Certificate installed':'The certificate was not issued - see the output',ok?'success':'error');
      if(ok){ this.loadDrawerTab(); this.load(); }
    },
    async sslSwitchBack(){
      const d=this.drawer, domain=d.site?.domain, p=d.sslSummary?.previous; if(!domain||!p) return;
      if(!confirm('Switch '+domain+' back to the '+(p.issuer||'previous')+' certificate (expires '+p.expires_on+')?')) return;
      d.loading=true;
      const r=await post('/api/websites/'+domain+'/ssl/switch-back',{});
      d.loading=false;
      toast(r.ok?(r.message||'Switched back'):(r.error||'Failed'), r.ok?'success':'error');
      if(r.ok){ this.loadDrawerTab(); this.load(); }
    },
    async sslLoadFiles(ev){
      const d=this.drawer;
      for(const f of [...(ev.target.files||[])]){
        const name=f.name.toLowerCase();
        if(name.endsWith('.pfx')||name.endsWith('.p12')){
          const buf=new Uint8Array(await f.arrayBuffer()); let bin='';
          for(let i=0;i<buf.length;i+=8192) bin+=String.fromCharCode.apply(null, buf.subarray(i,i+8192));
          d.sslPfx=btoa(bin); d.sslPfxName=f.name; continue;
        }
        const text=await f.text();
        if(/PRIVATE KEY-----/.test(text)) d.sslKey=text.trim();
        else if(/ca-bundle|chain|intermediate/.test(name)) d.sslChain=text.trim();
        else if(/BEGIN CERTIFICATE/.test(text)){
          // a file with several certificates: the first is the website's, the rest the chain
          const blocks=text.match(/-----BEGIN CERTIFICATE-----[\s\S]+?-----END CERTIFICATE-----/g)||[];
          if(!d.sslCert){ d.sslCert=blocks[0]||text.trim(); if(blocks.length>1) d.sslChain=blocks.slice(1).join('\n'); }
          else d.sslChain=(d.sslChain?d.sslChain+'\n':'')+blocks.join('\n');
        }
      }
      ev.target.value='';
    },
    async sslOwn(checkOnly){
      const d=this.drawer, domain=d.site?.domain; if(!domain) return;
      if(!d.sslPfx && !d.sslCert){ toast('Paste or upload the certificate','error'); return; }
      d.loading=true; d.sslCheckErr='';
      const body=d.sslPfx ? {pfx:d.sslPfx, pfx_password:d.sslPfxPass, chain:d.sslChain} : {cert:d.sslCert, key:d.sslKey, chain:d.sslChain};
      const r=await post('/api/websites/'+domain+'/ssl/manual',{...body, check_only:!!checkOnly});
      d.loading=false;
      d.sslCheck=r.check||null;
      if(!r.ok){ d.sslCheckErr=r.error||'Failed'; toast(r.error||'Failed','error'); return; }
      if(checkOnly){ toast('The certificate can be installed','success'); return; }
      toast('Certificate installed','success');
      d.sslPfx=''; d.sslPfxPass=''; d.sslKey=''; d.sslCert=''; d.sslChain='';
      this.loadDrawerTab(); this.load();
    },
    sslBrands(){
      const a=this.drawer.sslAccounts||{};
      const dc=!!a.digicert?.api_key_saved, zs=!!a.zerossl?.api_key_saved;
      return [
        {id:'digicert', name:'DigiCert', connected:dc, status:dc?'Connected':'Connect CertCentral'},
        {id:'geotrust', name:'GeoTrust', connected:dc, status:dc?'Through your DigiCert account':'Ordered through a DigiCert account'},
        {id:'zerossl', name:'ZeroSSL', connected:zs, status:zs?'Connected':'Connect ZeroSSL'},
        {id:'sectigo', name:'Sectigo', connected:false, status:'Buy on its website, install here'},
      ];
    },
    bizProvider(){ const b=this.drawer.bizBrand; return (b==='digicert'||b==='geotrust') ? 'digicert' : (b==='zerossl' ? 'zerossl' : ''); },
    bizProviderName(){ return {digicert:'DigiCert', zerossl:'ZeroSSL'}[this.bizProvider()] || 'Sectigo'; },
    bizConnected(){ const p=this.bizProvider(); return !!(p && this.drawer.sslAccounts?.[p]?.api_key_saved); },
    bizConnectSteps(){
      if(this.bizProvider()==='zerossl') return ['Sign in at zerossl.com with your own e-mail and password (create an account and choose a paid plan if you have none).',
        'Open Developer and copy your API access key.', 'Paste it below.'];
      return ['No DigiCert account yet? Create one at digicert.com and add funds or a payment card. This is done once, on DigiCert\'s website.',
        'Sign in at digicert.com and open CertCentral > Automation > API keys.', 'Add an API key named "VortexPanel", allowed to place and read orders, and copy it.', 'Paste it below.'];
    },
    bizPickBrand(b){ const d=this.drawer; d.bizBrand=b; d.bizCatalog=null; d.bizProduct=''; d.bizCsr=''; this.bizLoadCatalog(); },
    async bizLoadCatalog(){
      const d=this.drawer, p=this.bizProvider(); if(!p || !this.bizConnected()) return;
      const r=await get('/api/ssl/business/catalog?provider='+p);
      if(!r.ok){ toast(r.error||'Could not read the products of the account','error'); return; }
      d.bizCatalog=r;
      const list=this.bizProducts(); if(!list.find(x=>x.id===d.bizProduct)) d.bizProduct=(list[0]||{}).id||'';
    },
    bizProducts(){
      const d=this.drawer, list=d.bizCatalog?.products||[];
      if(d.bizBrand==='geotrust') return list.filter(p=>p.brand==='GeoTrust');
      if(d.bizBrand==='digicert') return list.filter(p=>p.brand!=='GeoTrust');
      return list;
    },
    bizNeedsOrg(){ const p=this.bizProducts().find(x=>x.id===this.drawer.bizProduct); return !!p && p.level!=='DV'; },
    bizOrgFields(){ return [['name','Legal company name'],['address','Street address'],['city','City'],['state','State'],['zip','Postal code'],['country','Country (2 letters)'],['phone','Phone'],['first_name','Contact first name'],['last_name','Contact last name'],['email','Contact e-mail']]; },
    bizDcvOptions(){
      const wild=this.drawer.bizKind==='wildcard';
      return [
        {id:'http', name:'File on the website', line:'Placed for you in /.well-known/pki-validation/.', disabled:wild},
        {id:'dns', name:'DNS record', line:'Added for you on Cloudflare or this server\'s DNS; otherwise shown to add.', disabled:false},
        {id:'email', name:'E-mail approval', line:'The provider e-mails admin@ of the domain to approve.', disabled:false},
      ];
    },
    async bizConnect(){
      const d=this.drawer, p=this.bizProvider(); if(!p) return;
      d.bizBusy=true;
      const r=await post('/api/ssl/accounts/'+p,{api_key:d.bizKey});
      d.bizBusy=false;
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      d.bizKey=''; toast('Account connected','success');
      await this.sslLoadAccounts(); this.bizLoadCatalog();
    },
    async bizDisconnect(){
      const p=this.bizProvider(); if(!p) return;
      if(!confirm('Remove the '+this.bizProviderName()+' API key from this server?\n\nOrders already placed keep their status, but the panel can no longer check or install them until you connect again.')) return;
      const r=await del('/api/ssl/accounts/'+p);
      toast(r.ok?'Disconnected':(r.error||'Failed'), r.ok?'success':'error');
      this.drawer.bizCatalog=null; this.sslLoadAccounts();
    },
    async bizLoadOrders(){
      const d=this.drawer, domain=d.site?.domain; if(!domain) return;
      const r=await get('/api/websites/'+domain+'/ssl/business/orders');
      if(r.ok){ d.bizOrders=(r.orders||[]).filter(o=>o.kind!=='csr'); if(!d.sslDisclaimer) d.sslDisclaimer=r.disclaimer||''; }
    },
    bizStatusLabel(s){ return {placing:'Placing', validating:'Waiting for the provider', issued:'Issued, installing', installed:'Issued and installed', failed:'Failed', cancelled:'Cancelled'}[s]||s; },
    async bizPlaceOrder(){
      const d=this.drawer, domain=d.site?.domain, p=this.bizProvider(); if(!domain||!p) return;
      if(d.bizKind==='wildcard' && d.bizDcv==='http'){ toast('A wildcard certificate needs the DNS record or e-mail method','error'); return; }
      let org=null;
      if(this.bizNeedsOrg()){
        if(d.bizOrgId) org={id:d.bizOrgId};
        else { org={...d.bizOrg}; if(!org.name||!org.country||!org.phone||!org.email){ toast('Fill in the company name, country, phone and contact e-mail','error'); return; } }
      }
      const prod=this.bizProducts().find(x=>x.id===d.bizProduct);
      if(!confirm('Place this order with '+this.bizProviderName()+'?\n\n'+(prod?.name||d.bizProduct)+', '+d.bizYears+' year(s), for '+domain+'.\nIt is charged to your '+this.bizProviderName()+' account at its price.')) return;
      d.bizBusy=true;
      const r=await post('/api/websites/'+domain+'/ssl/business/orders',{provider:p, product:d.bizProduct, kind:d.bizKind,
        extra_names:(d.bizExtra||'').split(/\s+/).filter(Boolean), years:d.bizYears, dcv:d.bizDcv, organization:org, payment:d.bizPayment});
      d.bizBusy=false;
      if(!r.ok){ toast(r.error||'The order was not placed','error'); this.bizLoadOrders(); return; }
      toast('Order placed. The panel installs the certificate when it is issued.','success');
      this.bizLoadOrders();
    },
    async bizCheck(o){
      const r=await post('/api/ssl/business/orders/'+o.id+'/check',{});
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      toast(r.order.status==='installed'?'Certificate installed':'Still waiting for the provider', r.order.status==='installed'?'success':'info');
      this.bizLoadOrders(); if(r.order.status==='installed'){ this.loadDrawerTab(); this.load(); }
    },
    async bizImport(){
      const d=this.drawer, domain=d.site?.domain, p=this.bizProvider(); if(!domain||!p) return;
      d.bizBusy=true;
      const r=await post('/api/websites/'+domain+'/ssl/business/import',{provider:p, order:d.bizImportNo, key:d.bizImportKey});
      d.bizBusy=false;
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      d.bizImportNo=''; d.bizImportKey='';
      toast('Certificate imported and installed','success'); this.loadDrawerTab(); this.load();
    },
    async bizMakeCsr(){
      const d=this.drawer, domain=d.site?.domain; if(!domain) return;
      d.bizBusy=true;
      const r=await post('/api/websites/'+domain+'/ssl/csr',{kind:d.bizKind, extra_names:(d.bizExtra||'').split(/\s+/).filter(Boolean)});
      d.bizBusy=false;
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      d.bizCsr=r.csr;
      try{ await navigator.clipboard.writeText(r.csr); toast('CSR created and copied','success'); }catch(e){ toast('CSR created','success'); }
    },
    async issueDnsSSL(){
      const d=this.drawer, domain=d.site?.domain; if(!domain) return;
      const p=this.dnsCurrent(); if(!p){ toast('Choose a DNS provider','error'); return; }
      for(const f of p.fields){ if(f.required && !f.saved && !(d.dnsCreds[f.var]||'').trim()){ toast(f.label+' is required','error'); return; } }
      d.dnsBusy=true; d.dnsOutput='Starting…';
      const ca=this.sslCaArgs();
      const r=await post('/api/websites/'+domain+'/ssl/dns',{provider:p.id,creds:d.dnsCreds,wildcard:d.dnsWildcard,...ca,email:ca.email||d.sslEmail});
      if(!r.ok){ d.dnsBusy=false; d.dnsOutput=r.error||'Failed'; toast(r.error||'Failed','error'); return; }
      const ok=await this.pollAcmeJob(r.job_id,'dnsOutput');
      d.dnsBusy=false;
      toast(ok?'Certificate installed':'The certificate was not issued - see the output',ok?'success':'error');
      if(ok){ this.loadDrawerTab(); this.load(); }
    },
    async renewSSL(){
      const d=this.drawer;
      if(!d.sslSummary?.acme) return this.issueLetsEncrypt();
      d.loading=true; d.dnsOutput='Renewing…';
      const r=await post('/api/websites/'+d.site?.domain+'/ssl/acme-renew',{});
      if(!r.ok){ d.loading=false; d.dnsOutput=r.error||'Failed'; toast(r.error||'Failed','error'); return; }
      const ok=await this.pollAcmeJob(r.job_id,'dnsOutput');
      d.loading=false;
      toast(ok?'Certificate renewed':'Renewal failed - see the output',ok?'success':'error');
      if(ok) this.loadDrawerTab();
    },
    async forgetDnsCreds(){
      const p=this.dnsCurrent(); if(!p||p.id==='vortexpanel') return;
      if(!confirm('Remove the saved '+p.name+' credentials from this server?\n\nCertificates that renew through '+p.name+' will fail to renew until you enter them again.')) return;
      const r=await del('/api/ssl/acme/providers/'+p.id);
      toast(r.ok?'Removed':(r.error||'Failed'),r.ok?'success':'error');
      if(r.ok) this.loadDnsProviders(this.drawer.site?.domain);
    },
    // --- Bot protection (Anubis) ---------------------------------------------------
    async loadBotprot(){
      const d=this.drawer, domain=d.site?.domain; if(!domain) return;
      d.bpErr=''; d.bpMsg=''; d.bpNeedRealip=false;
      if(d.bp?.domain!==domain){ d.bp=null; d.bpRules=null; }
      const r=await get('/api/botprot/site/'+domain);
      if(!r.ok){ d.bp={error:r.error||'Could not load'}; return; }
      d.bp=r;
      d.bpForm={...r.cfg, open_paths_text:(r.cfg.open_paths||[]).join('\n'), engines:[...(r.cfg.engines||[])]};
    },
    bpPayload(extra){
      const f=this.drawer.bpForm;
      return {level:f.level, block_ai_training:!!f.block_ai_training, block_ai_search:!!f.block_ai_search, social:!!f.social,
        seo_tools:!!f.seo_tools, engines:f.engines, check_media:!!f.check_media, open_paths:f.open_paths_text,
        pass_days:+f.pass_days||7, tie_ip:!!f.tie_ip, attribution:!!f.attribution, email:f.email||'', language:f.language||'', ...(extra||{})};
    },
    async saveBotprot(enabled, extra){
      const d=this.drawer, domain=d.site?.domain; if(!domain||d.bpBusy) return;
      d.bpBusy=true; d.bpErr=''; d.bpMsg=enabled===false?'Turning off…':'Saving, starting the service and running the search engine test…';
      const body=this.bpPayload({enabled: enabled===undefined ? !!d.bp?.cfg?.enabled : enabled, ...(extra||{})});
      const r=await post('/api/botprot/site/'+domain, body);
      d.bpBusy=false; d.bpMsg='';
      if(r.need_realip){ d.bpNeedRealip=true; return; }
      if(!r.ok){ d.bpErr=r.error||'Failed'; toast(r.error||'Failed','error'); if(r.test) d.bp.test=r.test; return; }
      toast(r.message||'Saved','success');
      await this.loadBotprot(); this.loadBpBadges();
    },
    async bpSetupRealip(){
      const d=this.drawer; d.bpBusy=true;
      const r=await post('/api/botprot/realip',{});
      d.bpBusy=false;
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      d.bpNeedRealip=false; toast('Real visitor address set up','success');
      await this.saveBotprot(true, {realip_ok:true});
    },
    async bpPause(minutes){
      const d=this.drawer, domain=d.site?.domain;
      const r=await post('/api/botprot/site/'+domain+'/pause',{minutes});
      toast(r.ok?(minutes?'Paused for '+minutes+' minutes':'Protection resumed'):(r.error||'Failed'), r.ok?'success':'error');
      if(r.ok){ await this.loadBotprot(); this.loadBpBadges(); }
    },
    async bpTest(){
      const d=this.drawer, domain=d.site?.domain; d.bpBusy=true;
      const r=await post('/api/botprot/site/'+domain+'/test',{});
      d.bpBusy=false;
      if(r.ok){ d.bp.test=r.test; toast(r.test.ok?'Search engine test passed':'Search engine test failed', r.test.ok?'success':'error'); }
      else toast(r.error||'Failed','error');
    },
    async bpLock(locked){
      const d=this.drawer, domain=d.site?.domain;
      const r=await post('/api/botprot/site/'+domain+'/lock',{locked});
      if(r.ok){ d.bp.cfg.locked=locked; d.bpForm.locked=locked; toast(locked?'Locked for the customer':'Unlocked','success'); }
      else toast(r.error||'Failed','error');
    },
    async bpOpenRules(){
      const r=await get('/api/botprot/site/'+this.drawer.site?.domain+'/rules');
      if(r.ok) this.drawer.bpRules={text:r.rules, custom:r.custom, busy:false, err:''};
      else toast(r.error||'Failed','error');
    },
    async bpSaveRules(reset){
      const d=this.drawer, rr=d.bpRules; rr.busy=true; rr.err='';
      const r=await post('/api/botprot/site/'+d.site?.domain+'/rules', reset?{reset:true}:{rules:rr.text});
      rr.busy=false;
      if(!r.ok){ rr.err=r.error||'Failed'; return; }
      toast(reset?'Back to the generated rules':'Rules saved','success'); d.bpRules=null; this.loadBotprot();
    },
    bpAddPath(p){ const f=this.drawer.bpForm; const lines=(f.open_paths_text||'').split('\n').map(x=>x.trim()).filter(Boolean); if(!lines.includes(p)) lines.push(p); f.open_paths_text=lines.join('\n'); },
    bpToggleEngine(k){ const f=this.drawer.bpForm; f.engines = f.engines.includes(k) ? f.engines.filter(x=>x!==k) : [...f.engines, k]; },
    bpIsAdmin(){ return _vpRole==='admin'; },
    bpRo(){ return _vpRole==='viewer' || (!this.bpIsAdmin() && !!this.drawer.bp?.cfg?.locked); },
    async loadBpBadges(){
      const r=await get('/api/botprot/badges').catch(()=>null);
      this.bpBadges = (r && r.ok && r.installed) ? (r.sites||{}) : {};
    },
    bpFmtTime(t){ return t ? new Date(t*1000).toLocaleString() : ''; },
    async disableSSL(){
      const domain=this.drawer.site?.domain; if(!domain) return;
      if(!confirm('Disable SSL for '+domain+'?\n\nThe site will be served over plain HTTP only. The certificate files stay on the server, so you can turn SSL back on later.')) return;
      this.drawer.loading=true;
      const r=await post('/api/websites/'+domain+'/ssl/disable',{});
      this.drawer.loading=false;
      toast(r.ok?'SSL disabled for '+domain:(r.error||'Failed to disable SSL'), r.ok?'success':'error');
      if(r.ok){ this.drawer.sslSummary=null; this.drawer.sslInfo=''; this.loadDrawerTab(); this.load(); }
    },
    async saveManualSSL(){
      if(!this.drawer.sslKey||!this.drawer.sslCert){toast('Key and cert required','error');return;}
      this.drawer.loading=true;
      const r=await post('/api/websites/'+this.drawer.site?.domain+'/ssl/manual',{key:this.drawer.sslKey,cert:this.drawer.sslCert});
      this.drawer.loading=false;
      toast(r.ok?'SSL installed!':r.error||'Failed',r.ok?'success':'error');
      if(r.ok){ this.loadDrawerTab(); this.load(); }
    },
    async toggleHttp3(enable){
      const r=await post('/api/websites/'+this.drawer.site?.domain+'/http3',{enable});
      if(r.ok){
        this.drawer.http3Enabled=enable;
        this.drawer.http3UdpOpen=r.udp_443?.length>0 || this.drawer.http3UdpOpen;
        toast(r.message||(enable?'HTTP/3 enabled':'HTTP/3 disabled'),'success');
      } else {
        toast(r.error||'Failed','error');
      }
    },
    async upgradeNginxMainline(){
      this.drawer.http3Upgrading=true;
      const r=await post('/api/nginx/upgrade-mainline',{});
      this.drawer.http3Upgrading=false;
      if(r.ok){
        this.drawer.http3Capable=true;
        this.drawer.http3UpgradeNeeded=false;
        this.drawer.http3NginxVersion=r.nginx_version||'';
        this.drawer.http3UdpOpen=true;
        toast(r.message||'nginx upgraded to mainline!','success');
      } else {
        toast(r.error||'Upgrade failed','error');
      }
    },
    async saveExtras(){
      const e=this.drawer.extras, domain=this.drawer.site?.domain;
      const body={force_https:e.force_https, hsts:e.hsts, hsts_subdomains:e.hsts_subdomains, http2:e.http2,
                  deny_paths:(e.deny_text||'').split(/[\s,]+/).filter(Boolean), rate_kbps:e.rate_kbps||0,
                  conn_limit:e.conn_limit||0, expires:e.expires||''};
      const r=await put('/api/websites/'+domain+'/extras', body);
      toast(r.ok?'Saved':(r.error||'Failed'), r.ok?'success':'error', r.ok?undefined:8000);
      if(r.ok) await this.loadDrawerTab();
    },
    async loadStats(refresh){
      const d=this.drawer, domain=d.site?.domain; if(!domain) return;
      const r=await get('/api/websites/'+domain+'/stats?days='+(d.stats.days||7)+(refresh?'&refresh=1':''));
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      d.stats={...d.stats, ...r, days:d.stats.days||7};
      this.$nextTick(()=>{
        const el=document.getElementById('vp-site-stats-chart'); if(!el || !window.Chart) return;
        const css=getComputedStyle(document.documentElement);
        const text=css.getPropertyValue('--text-muted').trim()||'#94a3b8', grid=css.getPropertyValue('--border').trim()||'#e2e8f0';
        const labels=r.series.map(x=>x.day.slice(5)), pv=r.series.map(x=>x.pv), uv=r.series.map(x=>x.uv);
        if(_vpHistCharts.siteStats) _vpHistCharts.siteStats.destroy();
        _vpHistCharts.siteStats=new Chart(el,{type:'bar',data:{labels,datasets:[
          {label:'Page views',data:pv,backgroundColor:'#0891b2',borderRadius:3,maxBarThickness:22},
          {label:'Unique visitors',data:uv,backgroundColor:'#f59e0b',borderRadius:3,maxBarThickness:22}]},
          options:{responsive:true,maintainAspectRatio:false,animation:false,
            scales:{x:{grid:{display:false},ticks:{color:text,font:{size:10}}},y:{beginAtZero:true,grid:{color:grid},ticks:{color:text,font:{size:10},precision:0}}},
            plugins:{legend:{labels:{color:text,boxWidth:10,font:{size:11}}}}}});
      });
    },
    _gitPoll(){
      const domain=this.drawer.site?.domain;
      const tick=async()=>{
        if(!this.drawer.show || this.drawer.tab!=='git' || this.drawer.site?.domain!==domain) return;
        const r=await get('/api/websites/'+domain+'/git');
        if(r.ok){ const sec=this.drawer.git.secret; this.drawer.git={...r, secret:sec}; }
        if(r.job?.running) setTimeout(tick,2000);
        else if(r.job?.done) toast(r.job.success?'Deployed '+(r.last?.commit||''):('Deploy failed: '+(r.job.error||'')), r.job.success?'success':'error');
      };
      setTimeout(tick,1500);
    },
    async gitSave(){
      const g=this.drawer.git, domain=this.drawer.site?.domain;
      const body={url:g.url, branch:g.branch, post_cmd:g.post_cmd, auto_deploy:g.auto_deploy};
      if(g.secret) body.secret=g.secret;
      const r=await put('/api/websites/'+domain+'/git', body);
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      this.drawer.git={...r, secret:''}; toast('Saved','success');
    },
    async gitDeploy(){
      const r=await post('/api/websites/'+this.drawer.site?.domain+'/git/deploy',{});
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      this.drawer.git.job={running:true}; this._gitPoll();
    },
    async gitKey(){
      if(this.drawer.git.public_key && !confirm('Replace the deploy key? Add the new key to the repository afterwards.')) return;
      const r=await post('/api/websites/'+this.drawer.site?.domain+'/git/key',{});
      if(r.ok){ this.drawer.git={...this.drawer.git, public_key:r.public_key, webhook_url:r.webhook_url}; toast('Deploy key created','success'); }
      else toast(r.error||'Failed','error');
    },
    async gitNewToken(){
      if(!confirm('Create a new webhook address? The old one stops working.')) return;
      const r=await post('/api/websites/'+this.drawer.site?.domain+'/git/token',{});
      if(r.ok) this.drawer.git.webhook_url=r.webhook_url; else toast(r.error||'Failed','error');
    },
    async gitRemove(){
      if(!confirm('Stop deploying this site from Git? The website files are not changed.')) return;
      const r=await del('/api/websites/'+this.drawer.site?.domain+'/git');
      if(r.ok){ await this.loadDrawerTab(); toast('Git deploy removed','success'); }
    },
    async startClone(){
      const d=this.drawer, c=d.clone, domain=d.site?.domain;
      if(!c.new_domain.trim()){ toast('Enter the new domain','error'); return; }
      c.running=true; c.job={running:true, step:'Starting'};
      const r=await post('/api/websites/'+domain+'/clone',{new_domain:c.new_domain.trim(), database:c.copy_db?c.database:'', copy_db:c.copy_db});
      if(!r.ok){ c.running=false; c.job=null; toast(r.error||'Failed','error'); return; }
      const nd=c.new_domain.trim().toLowerCase();
      const tick=async()=>{
        const j=await get('/api/websites/clone-job/'+encodeURIComponent(nd));
        if(j.ok) c.job=j;
        if(j.running){ setTimeout(tick,2000); return; }
        c.running=false;
        toast(j.success?(domain+' cloned to '+nd):('Clone failed: '+(j.error||'')), j.success?'success':'error');
        if(j.success) this.load();
      };
      setTimeout(tick,1500);
    },
    async savePhpVer(){
      const ver=this.drawer.phpVer; if(!ver) return;
      this.drawer.phpSaving=true;
      const r=await put('/api/websites/'+this.drawer.site?.domain+'/php',{version:ver});
      this.drawer.phpSaving=false;
      toast(r.ok?(ver==='static'?'Site now serves static files only':'PHP '+ver+' applied'):(r.error||'Failed'),r.ok?'success':'error');
      if(r.ok){ if(this.drawer.site) this.drawer.site.php=ver; await this.load(); }
    },
    async addProxy(){
      const f={...this.drawer.proxyForm};
      // The proxy name is the marker the delete button uses; an empty name
      // made every rule share the same marker and left them undeletable.
      if(!(f.name||'').trim()) f.name='proxy_'+((f.path||'/').replace(/[^A-Za-z0-9]+/g,'_').replace(/^_+|_+$/g,'')||'root')+'_'+Date.now().toString(36);
      const r=await post('/api/websites/'+this.drawer.site?.domain+'/proxy',f);
      if(r.ok){toast('Proxy added','success');this.drawer.showAddProxy=false;this.drawer.proxyForm={name:'',path:'/',target:'',sent_domain:'$host'};await this.loadDrawerTab();}else toast(r.error||'Failed','error');
    },
    async delProxy(name){
      if(!confirm('Remove proxy rule '+name+'?')) return;
      const r=await del('/api/websites/'+this.drawer.site?.domain+'/proxy/'+encodeURIComponent(name));
      if(r.ok){toast('Removed','success');await this.loadDrawerTab();} else toast(r.error||'Failed','error');
    },
    async saveRedirect(){const k=this.drawer.redirectForm.keep_uri;const form={...this.drawer.redirectForm,keep_uri:(k===true||k==='true')};const r=await post('/api/websites/'+this.drawer.site?.domain+'/redirect',form);toast(r.ok?'Redirect set':(r.error||'Failed'),r.ok?'success':'error');},
    async delRedirect(){if(!confirm('Remove the redirect for '+this.drawer.site?.domain+'?')) return;const r=await del('/api/websites/'+this.drawer.site?.domain+'/redirect');toast(r.ok?'Removed':(r.error||'Failed'),r.ok?'success':'error');},
    async enableNodejs(){const r=await post('/api/websites/'+this.drawer.site?.domain+'/nodejs',{...this.drawer.nodejsForm,port:parseInt(this.drawer.nodejsForm.port)||this.drawer.nodejsForm.port,enable:true});toast(r.ok?'App enabled':(r.error||'Failed'),r.ok?'success':'error');if(r.ok){this.drawer.nodejsEnabled=true;await this.load();await this.loadEnvVars();}},
    async disableNodejs(){if(!confirm('Stop and disable the app for '+this.drawer.site?.domain+'?')) return;const r=await post('/api/websites/'+this.drawer.site?.domain+'/nodejs',{enable:false});if(r.ok){toast('Disabled','success');this.drawer.nodejsEnabled=false;await this.load();} else toast(r.error||'Failed','error');},

    async loadEnvVars(){
      const domain=this.drawer.site?.domain; if(!domain) return;
      const r=await get('/api/websites/'+domain+'/env');
      if(r.ok){
        this.drawer.envVars=r.env||{};
        this.drawer.envRows=Object.entries(this.drawer.envVars).map(([key,value])=>(
          {_id:Date.now()+Math.random(), key, value, show:false}
        ));
      }
    },

    async saveEnvVars(){
      const domain=this.drawer.site?.domain; if(!domain) return;
      // Validate: no empty keys, no duplicate keys
      const rows=(this.drawer.envRows||[]).filter(r=>r.key.trim());
      const keys=rows.map(r=>r.key.trim().toUpperCase());
      const dupes=keys.filter((k,i)=>keys.indexOf(k)!==i);
      if(dupes.length){ toast('Duplicate variable name: '+dupes[0],'error'); return; }

      const env={};
      rows.forEach(r=>{ env[r.key.trim().toUpperCase()]=r.value; });

      this.drawer.envSaving=true; this.drawer.envMsg='';
      const r=await put('/api/websites/'+domain+'/env',{env});
      this.drawer.envSaving=false;
      this.drawer.envOk=r.ok;
      this.drawer.envMsg=r.ok
        ? `Saved ${r.count} variable${r.count!==1?'s':''} and restarted the app.`
        : 'Failed: '+(r.error||'Unknown error');
      toast(r.ok?'Environment variables saved':'Failed to save', r.ok?'success':'error');
      if(r.ok) await this.loadEnvVars();
    },
    async runComposer(){
      const d=this.drawer;
      if(d.composerRunning) return;
      d.composerRunning=true; d.composerOutput='Running...';
      const r=await post('/api/websites/'+d.site?.domain+'/composer',{
        action:d.composerAction,packages:d.composerPkg,php_ver:d.composerPhp,work_dir:d.site?.path
      });
      if(!r.ok){toast(r.error||'Failed','error');d.composerRunning=false;return;}
      d.composerJobId=r.job_id;
      vpPollJob('/api/websites/'+d.site?.domain+'/composer/job/'+d.composerJobId,
        (j)=>{ d.composerOutput=j.output||''; },
        (j)=>{
          d.composerRunning=false;
          if(!j.ok){ d.composerOutput=(d.composerOutput?d.composerOutput+'\n':'')+j.error; toast('Composer status unavailable','error'); return; }
          if(j.error) d.composerOutput=(d.composerOutput?d.composerOutput+'\n':'')+j.error;
          toast(j.exit===0?'Composer finished':'Composer failed (exit '+(j.exit??'?')+')',j.exit===0?'success':'error');
        }, {interval:1000, maxMisses:120});
    },
    async toggleMaintenance(enable){const r=await post('/api/websites/'+this.drawer.site?.domain+'/maintenance',{enable,message:this.drawer.maintMessage});toast(r.ok?(enable?'Maintenance ON':'Site LIVE'):(r.error||'Failed'),r.ok?'success':'error');if(r.ok)this.drawer.maintEnabled=enable;},

    // --- Domain manager / directory / rewrite / limit-access helpers --------
    async addDomainBinding(){
      const d=this.drawer; const dom=(d.domainInput||'').trim();
      if(!dom){toast('Enter a domain','error');return;}
      const r=await post('/api/websites/'+d.site?.domain+'/domains',{domain:dom});
      if(r.ok){toast('Domain added','success');d.domainInput='';this.loadDrawerTab();}
      else toast(r.error||'Failed','error');
    },
    async removeDomainBinding(target){
      const d=this.drawer;
      if(!confirm('Remove '+target+' from '+d.site?.domain+'?')) return;
      const r=await del('/api/websites/'+d.site?.domain+'/domains/'+encodeURIComponent(target));
      if(r.ok){toast('Removed','success');this.loadDrawerTab();}
      else toast(r.error||'Failed','error');
    },
    async saveDirectory(){
      const d=this.drawer;
      if(!(d.directory.path||'').trim()){toast('Enter the site directory','error');return;}
      const r=await put('/api/websites/'+d.site?.domain+'/directory',{path:d.directory.path.trim()});
      toast(r.ok?'Site directory saved':(r.error||'Failed'),r.ok?'success':'error');
      if(r.ok) this.load();
    },
    async toggleDirectoryOption(kind){
      // kind: 'antixss' | 'accesslog' -- the checkbox has already flipped.
      const d=this.drawer; const enabled=!!d.directory[kind];
      const r=await post('/api/websites/'+d.site?.domain+'/directory/'+kind,{enabled});
      if(r.ok){
        toast((kind==='antixss'?'Anti-XSS (open_basedir) ':'Access log ')+(enabled?'enabled':'disabled'),'success');
        if(r.warning) toast(r.warning,'warning');
      } else { d.directory[kind]=!enabled; toast(r.error||'Failed','error'); }
    },
    async saveDefaultDoc(){
      const d=this.drawer;
      const idx=(d.defaultDoc||'').split(/[\s,]+/).map(x=>x.trim()).filter(Boolean);
      if(!idx.length){toast('Enter at least one index file','error');return;}
      const r=await put('/api/websites/'+d.site?.domain+'/config',{action:'set_index',indexes:idx.join(' ')});
      toast(r.ok?'Default document saved':(r.error||'Failed'),r.ok?'success':'error');
    },
    // Fallback copies of the built-in nginx rewrite templates. Older backends
    // treated {template:id} as a save with EMPTY content (wiping the site's
    // "location /" block); the loaded text is only saved on Save.
    _rewriteTemplates:{
      wordpress:'location / {\n    try_files $uri $uri/ /index.php?$args;\n}',
      laravel:'location / {\n    try_files $uri $uri/ /index.php?$query_string;\n}',
      codeigniter:'location / {\n    try_files $uri $uri/ /index.php?/$request_uri;\n}',
      thinkphp:'location / {\n    if (!-e $request_filename) {\n        rewrite ^(.*)$ /index.php?s=$1 last;\n        break;\n    }\n}',
    },
    async applyRewriteTemplate(id, el){
      if(el) el.value='';
      if(!id) return;
      if(id==='current'){ await this.loadDrawerTab(); return; }
      // {template:id} without "content" only returns the template text.
      const r=await post('/api/websites/'+this.drawer.site?.domain+'/rewrite',{template:id});
      const t=(r.ok && typeof r.content==='string') ? r.content : this._rewriteTemplates[id];
      if(!t){ toast(r.error||'Template not found','error'); return; }
      this.drawer.rewriteContent=t;
      toast('Template loaded - click Save to apply it','info');
    },
    async saveRewrite(){
      const d=this.drawer;
      if(!(d.rewriteContent||'').trim() && !confirm('Save EMPTY rewrite rules? This removes the site\'s "location /" rules.')) return;
      const r=await post('/api/websites/'+d.site?.domain+'/rewrite',{content:d.rewriteContent||''});
      toast(r.ok?'Rewrite rules saved':(r.error||'Failed'),r.ok?'success':'error');
    },
    async addLimitRule(){
      const d=this.drawer; const f=d.limitForm;
      // The backend uses the rule name as the HTTP basic-auth username and
      // reads the password from "password" (the form's "pass" field was
      // ignored, so every rule silently got the password "changeme").
      const user=(f.user||f.name||'').trim();
      if(!user||!(f.path||'').trim()||!f.pass){toast('Username, path and password are required','error');return;}
      if(!/^[A-Za-z0-9_.-]+$/.test(user)){toast('Username may only contain letters, digits, dot, dash and underscore','error');return;}
      const r=await post('/api/websites/'+d.site?.domain+'/limit-access',{action:'add_rule',name:user,path:f.path.trim(),password:f.pass});
      if(r.ok){toast('Access limit added','success');d.showLimitAdd=false;d.limitForm={name:'',path:'/admin',user:'',pass:''};this.loadDrawerTab();}
      else toast(r.error||'Failed','error');
    },
    async delLimitRule(rule){
      const d=this.drawer;
      if(!confirm('Remove the access limit on '+rule.path+'?')) return;
      const r=await del('/api/websites/'+d.site?.domain+'/limit-access/'+encodeURIComponent(rule.name)+'?path='+encodeURIComponent(rule.path||''));
      if(r.ok){toast('Deleted','success');this.loadDrawerTab();}
      else toast(r.error||'Failed','error');
    },
    async saveHotlink(){
      const d=this.drawer, h=d.hotlink;
      const r=await post('/api/websites/'+d.site?.domain+'/hotlink',{enable:!!h.enabled,suffixes:h.suffixes,access_domain:h.domains,response:h.response});
      toast(r.ok?'Hotlink protection saved':(r.error||'Failed'),r.ok?'success':'error');
    },
  };
}

// --- DATABASES ------------------------------------------------------------------
function wpPage() {
  return {
    sites: [], loading: false, scanning: false,
    wpcliInstalled: false, activeWebserver: 'nginx',
    phpVersions: [], dbEngines: [], wpVersions: [],
    installedWebservers: ['nginx'],
    searchQ: '', filterTab: 'all',
    showInstall: false, installing: false, installResult: null,
    installLog: '',
    drawer: { show: false, site: null, tab: 'overview' },
    plugins: [], themes: [], backups: [], security: null,
    secScanning: false, pluginLoading: false, themeLoading: false,
    backupLoading: false, stagingLoading: false,
    stagingDomain: '', cloneType: 'full',
    installForm: {
      domain:'', path:'', php_version:'8.4', db_engine:'mysql',
      wp_version:'latest', locale:'en_US', webserver:'',
      site_title:'', admin_user:'', admin_pass:'', admin_email:'',
      table_prefix:'', auto_ssl:true, system_cron:true, block_xmlrpc:false,
    },
    async init() {
      await this.load();
      if (!vpOnce(this, 'init')) return;
      document.addEventListener('vortex-logged-in', () => { this.init(); });
      window.addEventListener("vp:page", (e) => { if(e.detail==="wp") this.load(); });
    },
    async load() {
      this.loading = true;
      const r = await get('/api/wp/sites');
      if (r.ok) {
        this.sites = r.sites || [];
        this.wpcliInstalled = r.wpcli_installed;
        this.activeWebserver = r.active_webserver || 'nginx';
        this.installedWebservers = r.installed_webservers || [r.active_webserver || 'nginx'];
        this.phpVersions = (r.php_versions || []).map(v => v.version);
        this.dbEngines = r.db_engines || ['mysql','mariadb'];
        if (this.installForm.php_version === '8.4' && this.phpVersions.length)
          this.installForm.php_version = this.phpVersions[0];
        if (this.installForm.db_engine === 'mysql' && this.dbEngines.length)
          this.installForm.db_engine = this.dbEngines[0];
        this.installForm.webserver = this.activeWebserver;
      }
      this.loading = false;
    },
    async scan() {
      this.scanning = true;
      await this.load();
      this.scanning = false;
    },
    get filteredSites() {
      let s = this.sites;
      if (this.searchQ) s = s.filter(x => x.domain.includes(this.searchQ) || x.path.includes(this.searchQ));
      if (this.filterTab === 'updates') s = s.filter(x => x.update_count > 0);
      if (this.filterTab === 'staging') s = s.filter(x => x.is_staging);
      return s;
    },
    get totalUpdates() { return this.sites.reduce((a, s) => a + (s.update_count || 0), 0); },
    get stagingCount() { return this.sites.filter(s => s.is_staging).length; },
    diskFmt(bytes) {
      if (!bytes) return '0 B';
      const u = ['B','KB','MB','GB']; let i=0;
      while(bytes>=1024 && i<3){bytes/=1024;i++;}
      return bytes.toFixed(i?1:0)+' '+u[i];
    },
    phpBadgeClass(v) {
      const n = parseFloat(v);
      if (n >= 8.2 && n <= 8.4) return 'badge-green';
      if (n === 8.5) return 'badge-yellow';
      return 'badge-gray';
    },
    async openDrawer(site, tab) {
      this.drawer = { show: true, site, tab: tab || 'overview' };
      // Clear the previous site's lists -- switchDrawerTab() only loads when
      // a list is empty, so another site's plugins/themes were shown.
      this.plugins = []; this.themes = []; this.backups = []; this.security = null;
      if (tab === 'plugins' || tab === 'overview') await this.loadPlugins();
      if (tab === 'themes') await this.loadThemes();
      if (tab === 'backups') await this.loadBackups();
      if (tab === 'security') await this.runSecurityScan();
    },
    switchDrawerTab(tab) {
      this.drawer.tab = tab;
      if (tab === 'plugins' && !this.plugins.length) this.loadPlugins();
      if (tab === 'themes' && !this.themes.length) this.loadThemes();
      if (tab === 'backups' && !this.backups.length) this.loadBackups();
      if (tab === 'security' && !this.security) this.runSecurityScan();
    },
    async loadPlugins() {
      if (!this.drawer.site) return;
      this.pluginLoading = true;
      const r = await get(`/api/wp/${this.drawer.site.domain}/plugins?path=${encodeURIComponent(this.drawer.site.path)}`);
      if (r.ok) this.plugins = r.plugins || [];
      this.pluginLoading = false;
    },
    async loadThemes() {
      if (!this.drawer.site) return;
      this.themeLoading = true;
      const r = await get(`/api/wp/${this.drawer.site.domain}/themes?path=${encodeURIComponent(this.drawer.site.path)}`);
      if (r.ok) this.themes = r.themes || [];
      this.themeLoading = false;
    },
    async loadBackups() {
      if (!this.drawer.site) return;
      this.backupLoading = true;
      const r = await get(`/api/wp/${this.drawer.site.domain}/backups`);
      if (r.ok) this.backups = r.backups || [];
      this.backupLoading = false;
    },
    async runSecurityScan() {
      if (!this.drawer.site) return;
      this.secScanning = true; this.security = null;
      const r = await get(`/api/wp/${this.drawer.site.domain}/security?path=${encodeURIComponent(this.drawer.site.path)}`);
      if (r.ok) this.security = r;
      this.secScanning = false;
    },
    async pluginAction(plugin, action) {
      if (action === 'delete' && !confirm(`Delete plugin "${plugin}" and its files?`)) return;
      const r = await post(`/api/wp/${this.drawer.site.domain}/plugins/${plugin}`, { action, path: this.drawer.site.path });
      toast(r.ok ? `Plugin ${action}d` : 'Failed: '+(r.error||''), r.ok?'success':'error');
      if (r.ok) await this.loadPlugins();
    },
    async updateAllPlugins() {
      if (!confirm('Update all plugins on '+this.drawer.site.domain+'? Consider taking a backup first.')) return;
      const r = await post(`/api/wp/${this.drawer.site.domain}/plugins/update-all`, { path: this.drawer.site.path });
      toast(r.ok ? 'All plugins updated' : 'Failed: '+(r.error||''), r.ok?'success':'error');
      if (r.ok) await this.loadPlugins();
    },
    async themeAction(theme, action) {
      if (action === 'delete' && !confirm(`Delete theme "${theme}" and its files?`)) return;
      const r = await post(`/api/wp/${this.drawer.site.domain}/themes/${theme}`, { action, path: this.drawer.site.path });
      toast(r.ok ? `Theme ${action}d` : 'Failed: '+(r.error||''), r.ok?'success':'error');
      if (r.ok) await this.loadThemes();
    },
    async updateCore() {
      const r = await post(`/api/wp/${this.drawer.site.domain}/update-core`, { path: this.drawer.site.path });
      toast(r.ok ? 'Core updated' : 'Failed: '+(r.error||''), r.ok?'success':'error');
      if (r.ok) { await this.load(); }
    },
    async createBackup() {
      this.backupLoading = true;
      const r = await post(`/api/wp/${this.drawer.site.domain}/backups`, { path: this.drawer.site.path, label:'manual' });
      toast(r.ok ? 'Backup created' : 'Failed: '+(r.error||''), r.ok?'success':'error');
      if (r.ok) await this.loadBackups();
      this.backupLoading = false;
    },
    async deleteBackup(filename) {
      if (!confirm('Delete this backup?')) return;
      const r = await del(`/api/wp/${this.drawer.site.domain}/backups/${encodeURIComponent(filename)}`);
      if (!r.ok) toast(r.error||'Delete failed','error');
      await this.loadBackups();
    },
    async applyFix(fix) {
      const r = await post(`/api/wp/${this.drawer.site.domain}/security/fix`, { fix, path: this.drawer.site.path });
      toast(r.ok ? 'Fix applied' : 'Failed: '+(r.error||r.output||''), r.ok?'success':'error');
      if (r.ok) await this.runSecurityScan();
    },
    async cloneSite() {
      if (!this.stagingDomain) { toast('Staging domain required','error'); return; }
      this.stagingLoading = true;
      const r = await post(`/api/wp/${this.drawer.site.domain}/clone`, {
        path: this.drawer.site.path, dest_domain: this.stagingDomain,
        type: this.cloneType, php_version: this.drawer.site.php_version,
        webserver: this.activeWebserver,
      });
      toast(r.ok ? 'Staging created at '+this.stagingDomain : 'Failed: '+(r.error||''), r.ok?'success':'error');
      if (r.ok) { await this.load(); this.stagingDomain = ''; }
      this.stagingLoading = false;
    },
    async pushToLive(stagingSite) {
      if (!confirm('This will overwrite the live site. A backup is created first. Continue?')) return;
      const liveDomain = stagingSite.domain.replace(/^staging\./,'');
      const liveSite = this.sites.find(s => s.domain === liveDomain);
      if (!liveSite) { toast('Live site not found','error'); return; }
      const r = await post(`/api/wp/${liveDomain}/push-staging`, {
        staging_path: stagingSite.path, live_path: liveSite.path,
      });
      toast(r.ok ? 'Staging pushed to live' : 'Failed: '+(r.error||''), r.ok?'success':'error');
      if (r.ok) await this.load();
    },
    async deleteSite(site) {
      if (!confirm(`Delete ${site.domain} and all its data? This cannot be undone.`)) return;
      const r = await del(`/api/wp/${site.domain}`, { path: site.path, delete_db: true });
      toast(r.ok ? 'Site deleted' : 'Failed: '+(r.error||''), r.ok?'success':'error');
      if (r.ok) { this.drawer.show = false; await this.load(); }
    },
    async oneClickLogin(site) {
      const r = await get(`/api/wp/${site.domain}/login?path=${encodeURIComponent(site.path)}`);
      if (r.ok && r.login_url) window.open(r.login_url, '_blank');
      else toast(r.error||'Login failed — wp-cli may not be installed','error');
    },
    async openInstallModal() {
      this.showInstall = true; this.installResult = null; this.installLog = '';
      // Auto-generate username and prefix
      const rand = () => Math.random().toString(36).substring(2,7);
      this.installForm.admin_user  = 'admin_' + rand();
      this.installForm.table_prefix = 'wp_' + rand() + '_';
      // Refresh PHP/DB/webserver options in case something was installed since this page last loaded
      await this.load();
      // Fetch WP versions
      const r = await get('/api/wp/wp-versions');
      if (r.ok) this.wpVersions = r.versions;
      else this.wpVersions = ['7.0','6.9.4','6.9.3','6.9.2','6.9.1','6.8.1','6.7.2'];
    },
    async runInstall() {
      if (!this.installForm.domain) { toast('Domain required','error'); return; }
      if (!this.installForm.admin_email) { toast('Admin email required','error'); return; }
      this.installing = true; this.installLog = 'Starting WordPress installation…\n';
      const start = await post('/api/wp/install', this.installForm);
      if (!start.ok) {
        this.installing = false;
        this.installLog += 'Failed: ' + (start.error || 'Unknown error');
        toast('Installation failed: '+(start.error||''),'error');
        return;
      }
      const domain = this.installForm.domain;
      let lastStep = '';
      for (let i = 0; i < 150; i++) {
        await new Promise(res => setTimeout(res, 2000));
        const st = await get('/api/wp/install/status?domain=' + encodeURIComponent(domain));
        if (st.step && st.step !== lastStep) {
          lastStep = st.step;
          this.installLog += st.step + '\n';
        }
        if (st.done) {
          this.installing = false;
          if (st.success) {
            this.installResult = st;
            this.installLog += `WordPress installed at ${st.site_url}\nAdmin: ${st.admin_user} / ${st.admin_pass}\nDB: ${st.db_name}`;
            await this.load();
          } else {
            this.installLog += 'Failed: ' + (st.error || 'Unknown error');
            toast('Installation failed: '+(st.error||''),'error');
          }
          return;
        }
      }
      this.installing = false;
      this.installLog += 'Timed out waiting for installation to finish — check the server manually.';
      toast('Installation timed out','error');
    },
    async installWpCli() {
      const r = await post('/api/wp/install-wpcli', {});
      toast(r.ok ? 'wp-cli installed: '+r.version : (r.error||'Failed to install wp-cli'), r.ok?'success':'error');
      if (r.ok) { this.wpcliInstalled = true; }
    },
    async saveSettings(settings) {
      const r = await put(`/api/wp/${this.drawer.site.domain}/settings`, { ...settings, path: this.drawer.site.path });
      toast(r.ok ? 'Settings saved' : 'Failed: '+(r.error||''), r.ok?'success':'error');
      if (r.ok) await this.load();
    },
  };
}

function databasesPage() {
  return {
    dbs:[], users:[], showAdd:false, showAddUser:false,
    engines:[], activeEngine:'auto', dbInfo:{}, noEngine:false, pmaUrl:'',
    async loadPma() {
      const r = await get('/api/modules/phpmyadmin/settings').catch(()=>({ok:false}));
      this.pmaUrl = (r.ok && r.installed) ? ('http://' + location.hostname + ':' + (r.port || '8082')) : '';
    },
    form:{name:'',user:'',pass:'',charset:'utf8mb4'},
    userForm:{name:'',pass:'',host:'localhost'},
    selUser:null, showUserDetail:false, newPass:'', grantDb:'',
    importFile:null, importTargetDb:'', showImport:false,
    searchQuery:'',
    tableToolbox:{show:false,db:'',tables:[],loading:false},
    get filteredDbs(){ return this.dbs.filter(d=>d.name.toLowerCase().includes(this.searchQuery.toLowerCase())); },
    get combined(){
      const systemUsers=['mysql','mariadb.sys','postgres','admin'];
      const filtered=this.users.filter(u=>!systemUsers.includes(u.user));
      return this.filteredDbs.map(db=>{
        let owners=filtered.filter(u=>Array.isArray(u.databases)&&u.databases.includes(db.name));
        let user=owners.length?owners[0]:null;
        return {db,user,owners};
      });
    },
    get isMysql(){ return this.activeEngine==='mysql'||this.activeEngine==='mariadb'; },
    get isMongo(){ return this.activeEngine==='mongodb'; },
    get isPg(){ return this.activeEngine==='postgresql'; },
    async init(){
      await this.load();
      this.loadPma();
      if (!vpOnce(this, 'init')) return;
      document.addEventListener('vortex-logged-in', () => { this.init(); });
      window.addEventListener("vp:page", (e) => { if(e.detail==="databases") { this.load(); this.loadPma(); } });
      // Listen for modal submit event from global portal
      window.addEventListener('vp-submit-nodejs-add', async () => {
        const s = Alpine.store('vp').nodeAdd;
        if(s.loading) return;
        if(!s.name || !s.path){ toast('Name and path required','error'); return; }
        s.loading = true;
        const r = await post('/api/nodejs/projects', {
          name:s.name, path:s.path, pm2:s.mode==='pm2',
          port:s.port, user:s.user, node_version:s.node_version,
          domain:s.domain, startup_file:s.startup_file, run_cmd:s.run_cmd,
          package_manager:s.pkg_mgr, clusters:s.clusters, memory_limit:s.mem_limit,
          auto_restart:s.auto_restart, no_pkg_install:s.no_pkg_install,
          env_vars:s.env_vars, remark:s.remark,
        });
        s.loading = false;
        if(r.ok){
          s.show=false; toast('Project created successfully','success');
          // Refresh the Node.js projects page (this handler lives here for
          // historical reasons; this.load() only reloaded the database list).
          window.dispatchEvent(new CustomEvent('vp:page', {detail:'node-projects'}));
          if(r.proxy_warning) toast(r.proxy_warning,'warning');
        }
        else toast(r.error||'Failed to create project','error');
      });
    },
    async load(){
      const r=await get('/api/databases?engine='+this.activeEngine);
      // Always update engines list regardless of ok status
      if(r.engines) this.engines=r.engines;
      if(r.no_engine) this.noEngine=true;
      if(r.active_engine) this.activeEngine=r.active_engine;
      if(r.ok){
        this.dbs=r.databases||[];
        this.noEngine=r.no_engine||false;
        if(r.info) this.dbInfo=r.info;
        if(this.engines.length && !this.noEngine){
          const u=await get('/api/databases/users?engine='+this.activeEngine);
          if(u.ok) this.users=u.users||[];
        }
      } else {
        this.dbs=[];
        if(r.error) toast(r.error,'error');
      }
    },
    async switchEngine(e){ this.activeEngine=e; this.dbs=[]; this.users=[]; this.dbInfo={}; await this.load(); },
    async create(){
      const r=await post('/api/databases',{...this.form,engine:this.activeEngine});
      if(r.ok){toast('Database created','success');this.showAdd=false;this.form={name:'',user:'',pass:'',charset:'utf8mb4'};await this.load();}
      else toast(r.error||'Failed','error');
    },
    async drop(db){
      const rec = this.activeEngine!=='mongodb';
      if(!confirm('Drop database "'+db+'"?'+(rec?'\n\nA copy is kept in the recycle bin for 7 days.':'\n\nThis cannot be undone.'))) return;
      let r=await del('/api/databases/'+encodeURIComponent(db)+'?engine='+this.activeEngine);
      if(!r.ok && r.recycle_failed && confirm(r.error)) r=await del('/api/databases/'+encodeURIComponent(db)+'?engine='+this.activeEngine+'&force=1');
      if(r.ok){toast(rec?'Dropped - a copy is in the recycle bin':'Dropped','success');await this.load();}
      else toast(r.error||'Drop failed','error');
    },
    recycle:{show:false, items:[], days:7},
    async openRecycle(){ const r=await get('/api/databases/recycle'); if(r.ok){ this.recycle={show:true, items:r.items, days:r.days}; } },
    async restoreRecycled(it){
      let name=it.name;
      let r=await post('/api/databases/recycle/'+encodeURIComponent(it.id)+'/restore',{});
      if(!r.ok && /exists/.test(r.error||'')){ name=prompt('A database named '+it.name+' exists. Restore under another name:', it.name+'_restored'); if(!name) return;
        r=await post('/api/databases/recycle/'+encodeURIComponent(it.id)+'/restore',{name}); }
      toast(r.ok?('Restored as '+r.name):(r.error||'Failed'), r.ok?'success':'error');
      if(r.ok){ await this.openRecycle(); await this.load(); }
    },
    async deleteRecycled(it){ if(!confirm('Delete the saved copy of '+it.name+' for good?')) return; const r=await del('/api/databases/recycle/'+encodeURIComponent(it.id)); if(r.ok) this.openRecycle(); },
    exportDb(name){ window.open('/api/databases/'+name+'/export?engine='+this.activeEngine,'_blank'); },
    toolboxTitle() {
      return this.isMongo ? 'MongoDB Toolbox' : (this.isPg ? 'PostgreSQL Toolbox' : 'MySQL Toolbox');
    },
    tableActions(t) {
      if(this.isPg) return [{id:'reindex',label:'Reindex'},{id:'vacuum',label:'Vacuum'},{id:'analyze',label:'Analyze'}];
      if(this.isMongo) return [{id:'validate',label:'Validate'},{id:'compact',label:'Compact'}];
      return [{id:'repair',label:'Repair'},{id:'optimize',label:'Optimize'},
              t.engine==='InnoDB' ? {id:'myisam',label:'Convert to MyISAM'} : {id:'innodb',label:'Convert to InnoDB'}];
    },
    toolboxHelp() {
      if(this.isPg) return ['Reindex: rebuilds the table\'s indexes (fixes index bloat or corruption).',
                            'Vacuum: reclaims space from deleted rows and refreshes planner statistics.',
                            'Analyze: refreshes planner statistics only (fast).'];
      if(this.isMongo) return ['Validate: full integrity check of the collection and its indexes.',
                               'Compact: rewrites the collection to release unused disk space; can be slow on large collections.'];
      return ['Repair: attempts to fix a damaged table (best-effort - not a substitute for restoring from backup).',
              'Optimize: reclaims unused disk space; safe to run periodically.',
              'Convert: changes the table\'s storage engine; InnoDB is recommended for most workloads.'];
    },
    async openTableToolbox(db) {
      this.tableToolbox = {show:true, db, tables:[], loading:true};
      const r = await get('/api/databases/'+encodeURIComponent(db)+'/tables?engine='+this.activeEngine).catch(()=>({ok:false}));
      this.tableToolbox.loading = false;
      if(r.ok) this.tableToolbox.tables = r.tables||[];
      else toast(r.error||'Could not load tables','error');
    },
    async runTableAction(table, action) {
      if ((action==='innodb'||action==='myisam') && !confirm('Convert table '+table.name+' to '+(action==='innodb'?'InnoDB':'MyISAM')+'? The table is locked while it is rebuilt; take a backup first.')) return;
      const labels = {repair:'Repairing',optimize:'Optimizing',innodb:'Converting to InnoDB',myisam:'Converting to MyISAM',
                      reindex:'Reindexing',vacuum:'Vacuuming',analyze:'Analyzing',validate:'Validating',compact:'Compacting'};
      toast((labels[action]||'Working on')+' '+table.name+'…','info');
      const r = await post('/api/databases/'+encodeURIComponent(this.tableToolbox.db)+'/tables/'+encodeURIComponent(table.name)+'/action?engine='+this.activeEngine, {action});
      if(r.ok){
        toast(table.name+': done','success');
        await this.openTableToolbox(this.tableToolbox.db);
      } else {
        toast(r.error||'Action failed','error');
      }
    },
    formatBytes(n) {
      if(!n) return '0 B';
      const units=['B','KB','MB','GB','TB']; let i=0;
      while(n>=1024 && i<units.length-1){ n/=1024; i++; }
      return n.toFixed(i===0?0:2)+' '+units[i];
    },
    async doImport(){
      if(!this.importFile||!this.importTargetDb){toast('Select file and database','error');return;}
      const fd=new FormData(); fd.append('file',this.importFile);
      let j;
      try {
        const r=await fetch('/api/databases/'+encodeURIComponent(this.importTargetDb)+'/import?engine='+this.activeEngine,{method:'POST',body:fd});
        j=await r.json();
      } catch(e) { j={ok:false,error:'Import failed: '+e.message}; }
      if(j.ok){toast('Imported successfully','success');this.showImport=false;await this.load();}
      else toast(j.error||'Import failed','error');
    },
    async createUser(){
      const r=await post('/api/databases/users',{user:this.userForm.name,password:this.userForm.pass,host:this.userForm.host,engine:this.activeEngine});
      if(r.ok){toast('User created','success');this.showAddUser=false;this.userForm={name:'',pass:'',host:'localhost'};await this.load();}
      else toast(r.error||'Failed','error');
    },
    // u is a user row {user, host}: MySQL accounts are user@host, and
    // without the host the backend dropped 'user'@'localhost' (often a
    // different account, or none - "DROP USER IF EXISTS" then reported success).
    async dropUser(u){
      const name = (u && typeof u === 'object') ? u.user : u;
      const host = (u && typeof u === 'object') ? (u.host || '') : ((this.selUser && this.selUser.user === u) ? (this.selUser.host || '') : '');
      if(!name) return;
      if(!confirm('Drop user "'+name+(host?'@'+host:'')+'"? Applications using this account lose database access.')) return;
      const r=await del('/api/databases/users/'+encodeURIComponent(name)+'?engine='+encodeURIComponent(this.activeEngine)+(host?'&host='+encodeURIComponent(host):''));
      if(r.ok){toast('User '+name+' dropped','success');this.showUserDetail=false;this.selUser=null;await this.load();}
      else toast(r.error||'Drop failed','error');
    },
    async changePass(user){
      if(!this.newPass){toast('Enter new password','error');return;}
      const j=await put('/api/databases/users/'+encodeURIComponent(user)+'/password',{password:this.newPass,engine:this.activeEngine,host:this.selUser?.host});
      toast(j.ok?'Password changed':(j.error||'Failed'),j.ok?'success':'error');
      if(j.ok) this.newPass='';
    },
    async grantAccess(user){
      if(!this.grantDb){toast('Select database','error');return;}
      const r=await post('/api/databases/users/'+encodeURIComponent(user)+'/grant',{database:this.grantDb,host:this.selUser?.host||'localhost',engine:this.activeEngine});
      toast(r.ok?'Access granted':(r.error||'Failed'),r.ok?'success':'error');
    },
  };
}

// --- FILES ----------------------------------------------------------------------
function filesPage() {
  return {
    path: '/www/wwwroot', webroot: '/www/wwwroot',
    items: [], loading: false, sortKey: 'name', sortDir: 1,
    selected: [], clipboard: null, clipboardOp: '',

    // Search
    showSearch: false, searchQuery: '', searchInContent: false,
    searching: false, searchResults: [],

    // New file/folder
    showNewMenu: false, showNewFileModal: false, newFileIsFolder: false, newFileName: '',

    // Rename
    showRenameModal: false, renameTarget: null, renameValue: '',

    // Upload
    showUpload: false, uploadQueue: [], uploading: false,

    // Remote download
    showRemoteDl: false, remoteUrl: '', remoteDest: '',

    // Properties & chmod
    showPropsModal: false, props: null,
    showChmodModal: false, chmodTarget: null, chmodValue: '755',

    // Context menu
    ctxMenu: { show: false, x: 0, y: 0, showFmt: false }, ctxTarget: null,
    // Virus scan
    showScanResult: false, scanLoading: false, scanResult: null, scanTarget: '',

    // --- EDITOR state -------------------------------------------------------
    editorOpen: false,
    editorTabs: [],      // [{path, name, content, original, modified}]
    activeTab: null,
    editorSearch: false,
    findStr: '', replaceStr: '', findCount: 0, findIdx: 0,
    cursorLine: 1, cursorCol: 1,
    lintErrors: [], showLintPanel: false,
    fontSize: 13,
    showHighlight: false, highlightedContent: '',
    editorSidebarOpen: true,
    editorTree: [], editorTreeExpanded: {},
    cmReady: false, cmLoadPromise: null,

    get breadcrumbs() {
      const parts = this.path.split('/').filter(Boolean);
      const crumbs = [{ name: 'Root', path: '/' }];
      let cur = '';
      for (const p of parts) {
        cur += '/' + p;
        crumbs.push({ name: p, path: cur });
      }
      return crumbs;
    },

    get sortedItems() {
      const dirs  = this.items.filter(i => i.type === 'dir');
      const files = this.items.filter(i => i.type === 'file');
      const sort  = (arr) => arr.sort((a, b) => {
        let av = a[this.sortKey] || '', bv = b[this.sortKey] || '';
        if (typeof av === 'string') av = av.toLowerCase();
        if (typeof bv === 'string') bv = bv.toLowerCase();
        return av < bv ? -this.sortDir : av > bv ? this.sortDir : 0;
      });
      return [...sort(dirs), ...sort(files)];
    },

    async init() {
      // Listeners first: the loop below returns early on success, which used
      // to skip registering them (the page never refreshed on revisit).
      if (vpOnce(this, 'init')) {
        document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="files") this.loadDir(this.path||this.webroot); });
        // Disk Usage > "Open in File Manager"
        window.addEventListener('vp:files-open', (e) => { if (e.detail) this.loadDir(e.detail); });
      }
      // A site manager starts in the folder of their first website.
      if (_vpRole === 'site') {
        const ws = await get('/api/websites');
        const site = (ws.sites || [])[0];
        if (site && site.path) { this.webroot = site.path; await this.loadDir(site.path); }
        return;
      }
      // Find first accessible webroot silently
      for (const p of ['/www/wwwroot', '/var/www/html', '/var/www', '/root', '/tmp']) {
        const r = await get('/api/files/list?path=' + encodeURIComponent(p));
        if (r.ok) { this.webroot = p; await this.loadDir(p); return; }
      }
      // Fallback: load root without toast error
      await this.loadDirSilent('/');
    },

    async loadDirSilent(p) {
      this.loading = true;
      const r = await get('/api/files/list?path=' + encodeURIComponent(p));
      this.loading = false;
      if (r.ok) {
        this.path  = r.path;
        this.items = r.items.map(i => ({ ...i, _more: false, calcSize: null }));
      }
      // No toast on silent load
    },

    async loadDir(p) {
      this.loading = true;
      const r = await get('/api/files/list?path=' + encodeURIComponent(p));
      this.loading = false;
      if (r.ok) {
        this.path       = r.path;
        this.items      = r.items.map(i => ({ ...i, _more: false, calcSize: null }));
        this.selected   = [];
        this.remoteDest = r.path;
        this.searchResults = [];
      } else {
        // Only show error if user explicitly navigated, not on auto-init
        if (p !== this.webroot) {
          toast(r.error || 'Cannot open directory', 'error');
        }
      }
    },

    goUp() {
      const parent = this.path.split('/').slice(0, -1).join('/') || '/';
      this.loadDir(parent);
    },

    sortBy(key) {
      if (this.sortKey === key) this.sortDir *= -1;
      else { this.sortKey = key; this.sortDir = 1; }
    },

    // --- File type helpers ----------------------------------------------------
    getIcon(name) {
      const ext = name.split('.').pop().toLowerCase();
      const icons = {
        php:'database', js:'square', ts:'layers', jsx:'code', tsx:'code',
        html:'globe', htm:'globe', css:'droplet', scss:'droplet', sass:'droplet',
        json:'clipboard', xml:'clipboard', yaml:'clipboard', yml:'clipboard', toml:'clipboard',
        py:'code', rb:'package', go:'dot', rs:'code', java:'coffee',
        sh:'terminal', bash:'terminal', zsh:'terminal',
        md:'edit', txt:'edit', log:'clipboard',
        jpg:'image', jpeg:'image', png:'image', gif:'image', svg:'image', webp:'image',
        zip:'package', gz:'package', tar:'package', rar:'package',
        sql:'database', db:'database',
        pdf:'book', doc:'book', docx:'book', xls:'book', xlsx:'book',
        env:'lock', htaccess:'settings', htpasswd:'lock',
        conf:'settings', config:'settings', ini:'settings', cfg:'settings',
        mp4:'film', mp3:'music', wav:'music',
      };
      return icons[ext] || 'file-text';
    },

    getLangIcon(name) {
      return this.getIcon(name);
    },

    getLang(name) {
      const ext = name.split('.').pop().toLowerCase();
      const langs = {
        php:'PHP', js:'JavaScript', ts:'TypeScript', jsx:'JSX', tsx:'TSX',
        html:'HTML', htm:'HTML', css:'CSS', scss:'SCSS', sass:'SASS',
        json:'JSON', xml:'XML', yaml:'YAML', yml:'YAML',
        py:'Python', rb:'Ruby', go:'Go', rs:'Rust', java:'Java',
        sh:'Shell', bash:'Shell', md:'Markdown', txt:'Plain Text',
        sql:'SQL', conf:'Config', ini:'INI', env:'ENV',
      };
      return langs[ext] || 'Plain Text';
    },

    isEditable(name) {
      const ext = name.split('.').pop().toLowerCase();
      const editable = ['php','js','ts','jsx','tsx','html','htm','css','scss','sass',
                        'json','xml','yaml','yml','py','rb','sh','bash','md','txt',
                        'sql','conf','ini','env','htaccess','log','toml','cfg','config'];
      return editable.includes(ext);
    },

    // --- Selection -------------------------------------------------------------
    toggleSelect(p) {
      if (this.selected.includes(p)) this.selected = this.selected.filter(s => s !== p);
      else this.selected.push(p);
    },

    toggleAll(e) {
      if (e.target.checked) this.selected = this.items.map(i => i.path);
      else this.selected = [];
    },

    // --- Code Editor -----------------------------------------------------------
    async openEditor(f) {
      if (!this.isEditable(f.name)) { toast('Cannot edit binary files', 'error'); return; }
      const existing = this.editorTabs.find(t => t.path === f.path);
      this.editorOpen = true;
      if (existing) {
        await this.switchTab(existing);
      } else {
        const r = await get('/api/files/read?path=' + encodeURIComponent(f.path));
        if (!r.ok) {
          toast(r.error || 'Cannot read file', 'error');
          this.editorOpen = this.editorTabs.length > 0;
          return;
        }
        const tab = { path: f.path, name: f.name, content: r.content, original: r.content, modified: false };
        this.editorTabs.push(tab);
        await this.switchTab(tab);
      }
      if (!this.editorTree.length) await this.initEditorTree();
      await this.expandTreeToPath(f.path);
    },

    cmModeFor(name) {
      const ext = name.split('.').pop().toLowerCase();
      const modes = {
        php: 'application/x-httpd-php', html: 'application/x-httpd-php', htm: 'application/x-httpd-php',
        js: 'javascript', jsx: 'javascript', mjs: 'javascript',
        ts: { name: 'javascript', typescript: true }, tsx: { name: 'javascript', typescript: true },
        json: { name: 'javascript', json: true },
        css: 'css', scss: 'css', sass: 'css',
        xml: 'xml', svg: 'xml',
        yaml: 'yaml', yml: 'yaml',
        py: 'python',
        rb: 'ruby',
        sh: 'shell', bash: 'shell',
        md: 'markdown',
        sql: 'sql',
      };
      return modes[ext] || null;
    },

    async ensureCodeMirror() {
      if (window.CodeMirror) return;
      if (this.cmLoadPromise) return this.cmLoadPromise;
      const base = '/static/js/vendor/codemirror/';
      const files = [
        'codemirror.js',
        'mode/xml/xml.js',
        'mode/javascript/javascript.js',
        'mode/css/css.js',
        'mode/clike/clike.js',
        'mode/htmlmixed/htmlmixed.js',
        'mode/php/php.js',
        'mode/python/python.js',
        'mode/shell/shell.js',
        'mode/yaml/yaml.js',
        'mode/markdown/markdown.js',
        'mode/sql/sql.js',
        'mode/ruby/ruby.js',
        'addon/edit/matchbrackets.js',
        'addon/edit/closebrackets.js',
        'addon/selection/active-line.js',
        'addon/search/searchcursor.js',
      ];
      const loadScript = src => new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = src; s.onload = resolve; s.onerror = reject;
        document.head.appendChild(s);
      });
      this.cmLoadPromise = (async () => {
        await loadScript(base + files[0]);
        await Promise.all(files.slice(1).map(p => loadScript(base + p)));
      })();
      return this.cmLoadPromise;
    },

    async initOrSyncCM(tab) {
      await this.ensureCodeMirror();
      const host = this.$refs.cmHost;
      if (!host) return;
      if (!_editorCM) {
        _editorCM = CodeMirror(host, {
          value: tab.content,
          mode: this.cmModeFor(tab.name),
          theme: 'material-darker',
          lineNumbers: true,
          lineWrapping: true,
          matchBrackets: true,
          autoCloseBrackets: true,
          styleActiveLine: true,
          tabSize: 4,
          indentUnit: 4,
          extraKeys: {
            'Tab': cm => cm.replaceSelection('    '),
            'Ctrl-S': () => { this.saveFile(); return false; },
            'Cmd-S': () => { this.saveFile(); return false; },
          },
        });
        _editorCM.getWrapperElement().style.fontFamily = "'JetBrains Mono', monospace";
        _editorCM.getWrapperElement().style.fontSize = this.fontSize + 'px';
        _editorCM.on('change', () => {
          if (this._cmSyncing) return;
          if (this.activeTab) {
            this.activeTab.content = _editorCM.getValue();
            this.activeTab.modified = this.activeTab.content !== this.activeTab.original;
          }
        });
        _editorCM.on('cursorActivity', () => {
          const c = _editorCM.getCursor();
          this.cursorLine = c.line + 1;
          this.cursorCol = c.ch + 1;
        });
        this.cmReady = true;
      } else {
        this._cmSyncing = true;
        _editorCM.setValue(tab.content);
        _editorCM.setOption('mode', this.cmModeFor(tab.name));
        _editorCM.clearHistory();
        this._cmSyncing = false;
      }
      this.$nextTick(() => { _editorCM.refresh(); _editorCM.focus(); });
    },

    async switchTab(tab) {
      if (_editorCM && this.activeTab) {
        this.activeTab.content = _editorCM.getValue();
        this.activeTab.modified = this.activeTab.content !== this.activeTab.original;
      }
      this.activeTab = tab;
      this.lintErrors = [];
      this.showLintPanel = false;
      this.cursorLine = 1; this.cursorCol = 1;
      await this.initOrSyncCM(tab);
    },

    closeTab(tab) {
      if (tab.modified && !confirm('Close "' + tab.name + '"? Unsaved changes will be lost.')) return;
      const idx = this.editorTabs.indexOf(tab);
      this.editorTabs.splice(idx, 1);
      if (this.activeTab === tab) {
        if (this.editorTabs.length) {
          const newTab = this.editorTabs[Math.max(0, idx - 1)];
          this.switchTab(newTab);
        } else {
          this.activeTab = null;
          if (_editorCM) _editorCM.setValue('');
          this.editorOpen = false;
        }
      }
    },

    closeEditorModal() {
      const unsaved = this.editorTabs.filter(t => t.modified);
      if (unsaved.length && !confirm(unsaved.length + ' file(s) have unsaved changes. Close anyway?')) return;
      this.editorOpen = false;
    },

    toggleEditorSearch() {
      this.editorSearch = !this.editorSearch;
      if (this.editorSearch) {
        this.findIdx = -1;
        this.$nextTick(() => { if (this.$refs.findInput) this.$refs.findInput.focus(); });
      }
    },

    async saveFile() {
      if (!this.activeTab || !_editorCM) return;
      const content = _editorCM.getValue();
      this.activeTab.content = content;
      const r = await post('/api/files/write', { path: this.activeTab.path, content });
      if (r.ok) {
        this.activeTab.original = content;
        this.activeTab.modified = false;
        toast('Saved: ' + this.activeTab.name, 'success');
        await this.lintCurrentFile();
      } else {
        toast('Save failed: ' + (r.error || ''), 'error');
      }
    },

    async saveAllFiles() {
      if (_editorCM && this.activeTab) {
        this.activeTab.content = _editorCM.getValue();
        this.activeTab.modified = this.activeTab.content !== this.activeTab.original;
      }
      const failed = [];
      for (const tab of this.editorTabs.filter(t => t.modified)) {
        const r = await post('/api/files/write', { path: tab.path, content: tab.content });
        if (r.ok) { tab.original = tab.content; tab.modified = false; }
        else failed.push(tab.name + (r.error ? ' (' + r.error + ')' : ''));
      }
      if (failed.length) toast('Could not save: ' + failed.join(', '), 'error');
      else toast('All files saved', 'success');
    },

    async lintCurrentFile() {
      if (!this.activeTab) return;
      const r = await post('/api/files/lint', { path: this.activeTab.path });
      if (r.ok) {
        this.lintErrors = r.errors;
        this.showLintPanel = r.errors.length > 0;
        if (r.clean) toast('No syntax errors', 'success');
        else toast('' + r.errors.length + ' error(s) found', 'error');
      }
    },

    cycleFontSize() {
      const sizes = [11, 12, 13, 14, 16, 18];
      const idx = sizes.indexOf(this.fontSize);
      this.fontSize = sizes[(idx + 1) % sizes.length];
      document.documentElement.style.setProperty('--ed-fs', this.fontSize + 'px');
      if (_editorCM) {
        _editorCM.getWrapperElement().style.fontSize = this.fontSize + 'px';
        _editorCM.refresh();
      }
    },

    jumpLine(line) {
      if (!_editorCM) return;
      const ln = Math.max(0, parseInt(line) - 1);
      _editorCM.setCursor({ line: ln, ch: 0 });
      _editorCM.scrollIntoView({ line: ln, ch: 0 }, 100);
      _editorCM.focus();
    },

    doFind() {
      if (!this.findStr || !_editorCM) return;
      const cm = _editorCM;
      let searchCursor = cm.getSearchCursor(this.findStr, cm.getCursor(), { caseFold: true });
      if (!searchCursor.findNext()) {
        searchCursor = cm.getSearchCursor(this.findStr, { line: 0, ch: 0 }, { caseFold: true });
        if (!searchCursor.findNext()) { this.findCount = 0; toast('Not found', 'info'); return; }
      }
      cm.setSelection(searchCursor.from(), searchCursor.to());
      cm.scrollIntoView(searchCursor.from(), 100);
      let count = 0;
      const counter = cm.getSearchCursor(this.findStr, { line: 0, ch: 0 }, { caseFold: true });
      while (counter.findNext()) count++;
      this.findCount = count;
    },

    doReplace() {
      if (!this.findStr || !_editorCM) return;
      const cm = _editorCM;
      if (cm.getSelection().toLowerCase() === this.findStr.toLowerCase()) {
        cm.replaceSelection(this.replaceStr);
      }
      this.doFind();
    },

    doReplaceAll() {
      if (!this.findStr || !_editorCM || !this.activeTab) return;
      const cm = _editorCM;
      let count = 0;
      const searchCursor = cm.getSearchCursor(this.findStr, { line: 0, ch: 0 }, { caseFold: true });
      while (searchCursor.findNext()) {
        searchCursor.replace(this.replaceStr);
        count++;
      }
      this.activeTab.content = cm.getValue();
      this.activeTab.modified = this.activeTab.content !== this.activeTab.original;
      this.findCount = 0;
      toast('Replaced ' + count + ' occurrence(s)', 'success');
    },

    // --- Editor file tree ------------------------------------------------------
    async loadEditorTreeChildren(dirPath) {
      const r = await get('/api/files/list?path=' + encodeURIComponent(dirPath));
      if (!r.ok) return [];
      return r.items
        .map(i => ({ path: i.path, name: i.name, type: i.type }))
        .sort((a, b) => {
          if (a.type !== b.type) return a.type === 'dir' ? -1 : 1;
          return a.name.localeCompare(b.name);
        });
    },

    async initEditorTree() {
      const root = await this.loadEditorTreeChildren(this.webroot);
      this.editorTree = root.map(n => ({ ...n, depth: 0 }));
    },

    async toggleTreeDir(node) {
      if (node.type !== 'dir') return;
      const idx = this.editorTree.indexOf(node);
      if (this.editorTreeExpanded[node.path]) {
        let end = idx + 1;
        while (end < this.editorTree.length && this.editorTree[end].depth > node.depth) end++;
        this.editorTree.splice(idx + 1, end - (idx + 1));
        delete this.editorTreeExpanded[node.path];
      } else {
        const children = await this.loadEditorTreeChildren(node.path);
        this.editorTree.splice(idx + 1, 0, ...children.map(c => ({ ...c, depth: node.depth + 1 })));
        this.editorTreeExpanded[node.path] = true;
      }
    },

    openTreeFile(node) {
      if (node.type === 'dir') { this.toggleTreeDir(node); return; }
      if (!this.isEditable(node.name)) { toast('Cannot edit binary files', 'error'); return; }
      this.openEditor({ path: node.path, name: node.name, type: 'file' });
    },

    async expandTreeToPath(filePath) {
      if (!this.editorTree.length) return;
      let rel = filePath;
      if (rel.startsWith(this.webroot)) rel = rel.slice(this.webroot.length);
      const parts = rel.split('/').filter(Boolean);
      parts.pop();
      let current = this.webroot.replace(/\/$/, '');
      for (const part of parts) {
        current = current + '/' + part;
        const node = this.editorTree.find(n => n.path === current);
        if (node && !this.editorTreeExpanded[current]) {
          await this.toggleTreeDir(node);
        }
      }
    },

    // --- File operations -------------------------------------------------------
    async deleteItem(f) {
      if (!confirm('Delete "' + f.name + '"? It goes to the recycle bin and can be restored.')) return;
      const r = await post('/api/files/delete', { path: f.path });
      if (r.ok) { toast(r.recycled ? 'Moved to the recycle bin' : 'Deleted', 'success'); await this.loadDir(this.path); }
      else toast(r.error || 'Failed', 'error');
    },

    // --- Recycle bin / edit history / owner (v3.7.0) -------------------------------
    recycle: {show:false, items:[], enabled:true, days:30},
    hist: {show:false, path:'', name:'', versions:[], sel:'', content:''},
    owner: {show:false, path:'', name:'', owner:'', group:'', users:[], groups:[], recursive:false, isDir:false},
    remoteJob: {id:'', running:false, text:''},
    async openRecycle() {
      const r = await get('/api/files/recycle');
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      this.recycle = {show:true, items:r.items, enabled:r.enabled, days:r.days};
    },
    async saveRecycleSettings() { await put('/api/files/recycle/settings', {enabled:this.recycle.enabled, days:this.recycle.days}); },
    async restoreRecycled(e) {
      const r = await post('/api/files/recycle/restore', {id:e.id});
      if (r.ok) { toast('Restored to ' + r.path, 'success'); await this.openRecycle(); await this.loadDir(this.path); }
      else toast(r.error || 'Failed', 'error');
    },
    async purgeRecycled(e) {
      if (!confirm('Delete ' + e.name + ' permanently?')) return;
      const r = await del('/api/files/recycle/' + e.id); if (r.ok) await this.openRecycle();
    },
    async emptyRecycle() {
      if (!confirm('Permanently delete everything in the recycle bin?')) return;
      const r = await del('/api/files/recycle/all'); if (r.ok) { toast('Removed ' + r.removed + ' items', 'success'); await this.openRecycle(); }
    },
    async openHistory(f) {
      if (!f) return;
      const r = await get('/api/files/history?path=' + encodeURIComponent(f.path));
      this.hist = {show:true, path:f.path, name:f.name, versions:(r.ok ? r.versions : []), sel:'', content:''};
    },
    async viewVersion(v) {
      const r = await get('/api/files/history?path=' + encodeURIComponent(this.hist.path) + '&version=' + v);
      if (r.ok) { this.hist.sel = v; this.hist.content = r.content; }
    },
    async restoreVersion() {
      if (!confirm('Replace the current file with this version? The current content is kept in the history.')) return;
      const r = await post('/api/files/history/restore', {path:this.hist.path, version:this.hist.sel});
      toast(r.ok ? 'Version restored' : (r.error || 'Failed'), r.ok ? 'success' : 'error');
      if (r.ok) await this.openHistory({path:this.hist.path, name:this.hist.name});
    },
    async openOwner(f) {
      if (!f) return;
      const [o, p] = await Promise.all([get('/api/files/owners'), get('/api/files/properties?path=' + encodeURIComponent(f.path))]);
      if (!o.ok) { toast(o.error || 'Failed', 'error'); return; }
      this.owner = {show:true, path:f.path, name:f.name, users:o.users, groups:o.groups, recursive:false,
                    isDir: f.type === 'dir', owner:(p.props||{}).owner||'', group:(p.props||{}).group||''};
    },
    async saveOwner() {
      const o = this.owner;
      const r = await post('/api/files/chown', {path:o.path, owner:o.owner, group:o.group, recursive:o.recursive});
      if (r.ok) { toast('Owner changed (' + r.changed + ' item' + (r.changed===1?'':'s') + ')', 'success'); this.owner.show = false; }
      else toast(r.error || 'Failed', 'error');
    },

    async deleteSelected() {
      if (!this.selected.length) return;
      if (!confirm('Delete ' + this.selected.length + ' selected items?')) return;
      let ok = 0; const failed = [];
      for (const p of this.selected) {
        const r = await post('/api/files/delete', { path: p });
        if (r.ok) ok++; else failed.push(p.split('/').pop());
      }
      if (failed.length) toast('Deleted ' + ok + ', failed: ' + failed.join(', '), 'error');
      else toast('Deleted ' + ok + ' items', 'success');
      this.selected = [];
      await this.loadDir(this.path);
    },

    startRename(f) { this.renameTarget = f; this.renameValue = f.name; this.showRenameModal = true; },

    async doRename() {
      if (!this.renameTarget || !this.renameValue) return;
      const dir = this.renameTarget.path.split('/').slice(0, -1).join('/');
      const dst = dir + '/' + this.renameValue;
      const r = await post('/api/files/rename', { src: this.renameTarget.path, dst });
      if (r.ok) { toast('Renamed', 'success'); this.showRenameModal = false; await this.loadDir(this.path); }
      else toast(r.error || 'Failed', 'error');
    },

    copyItem(f) { this.clipboard = [f.path]; this.clipboardOp = 'copy'; toast('Copied to clipboard', 'info'); },
    cutItem(f)  { this.clipboard = [f.path]; this.clipboardOp = 'cut';  toast('Cut to clipboard', 'info');  },
    copySelected() { this.clipboard = [...this.selected]; this.clipboardOp = 'copy'; toast(this.selected.length + ' items copied', 'info'); },
    cutSelected()  { this.clipboard = [...this.selected]; this.clipboardOp = 'cut';  toast(this.selected.length + ' items cut', 'info');   },

    async pasteHere() {
      if (!this.clipboard) return;
      const failed = [];
      for (const src of this.clipboard) {
        const name = src.split('/').pop();
        const dst  = this.path.replace(/\/$/, '') + '/' + name;
        const r = this.clipboardOp === 'copy' ? await post('/api/files/copy', { src, dst })
                                              : await post('/api/files/move', { src, dst });
        if (!r.ok) failed.push(name + (r.error ? ' (' + r.error + ')' : ''));
      }
      if (failed.length) toast('Paste failed for: ' + failed.join(', '), 'error');
      else toast('Pasted ' + this.clipboard.length + ' item(s)', 'success');
      if (this.clipboardOp === 'cut') this.clipboard = null;
      await this.loadDir(this.path);
    },

    copyPath(f) {
      navigator.clipboard.writeText(f.path).then(() => toast('Path copied', 'success'));
    },

    async compressItem(f, fmt) {
      fmt = fmt || 'zip';
      const name = f.name + (fmt === 'zip' ? '.zip' : '.tar.gz');
      const out  = this.path + '/' + name;
      const r    = await post('/api/files/compress', { paths: [f.path], output: out, format: fmt });
      if (r.ok) { toast('Compressed: ' + name, 'success'); await this.loadDir(this.path); }
      else toast(r.error || 'Failed', 'error');
    },

    async compressSelected() {
      if (!this.selected.length) return;
      const name = 'archive_' + Date.now() + '.zip';
      const out  = this.path + '/' + name;
      const r    = await post('/api/files/compress', { paths: this.selected, output: out, format: 'zip' });
      if (r.ok) { toast('Archive created: ' + name, 'success'); this.selected = []; await this.loadDir(this.path); }
      else toast(r.error || 'Failed', 'error');
    },

    async extractItem(f) {
      const r = await post('/api/files/extract', { path: f.path, dest: this.path });
      if (r.ok) { toast('Extracted', 'success'); await this.loadDir(this.path); }
      else toast(r.error || 'Failed', 'error');
    },

    openNewFile()   { this.newFileIsFolder = false; this.newFileName = ''; this.showNewMenu = false; this.showNewFileModal = true; this.$nextTick(() => this.$refs.newFileInput?.focus()); },
    openNewFolder() { this.newFileIsFolder = true;  this.newFileName = ''; this.showNewMenu = false; this.showNewFileModal = true; this.$nextTick(() => this.$refs.newFileInput?.focus()); },

    async createNew() {
      if (!this.newFileName) return;
      const p = this.path + '/' + this.newFileName;
      if (this.newFileIsFolder) {
        const r = await post('/api/files/mkdir', { path: p });
        if (r.ok) { toast('Folder created', 'success'); this.showNewFileModal = false; await this.loadDir(this.path); }
        else toast(r.error || 'Could not create folder', 'error');
      } else {
        const r = await post('/api/files/write', { path: p, content: '' });
        if (r.ok) {
          toast('File created', 'success');
          this.showNewFileModal = false;
          await this.loadDir(this.path);
          // Open in editor
          if (this.isEditable(this.newFileName)) await this.openEditor({ path: p, name: this.newFileName, type: 'file' });
        } else toast(r.error || 'Could not create file', 'error');
      }
    },

    async showProps(f) {
      const r = await get('/api/files/properties?path=' + encodeURIComponent(f.path));
      if (r.ok) { this.props = r.props; this.showPropsModal = true; }
      else toast(r.error || 'Could not read properties', 'error');
    },

    chmodItem(f) { this.chmodTarget = f; this.chmodValue = f.perms || '755'; this.showChmodModal = true; },

    async doChmod() {
      if (!this.chmodTarget) return;
      const r = await post('/api/files/chmod', { path: this.chmodTarget.path, mode: this.chmodValue });
      if (r.ok) { toast('Permissions set to ' + this.chmodValue, 'success'); this.showChmodModal = false; await this.loadDir(this.path); }
      else toast(r.error || 'Failed', 'error');
    },

    async calcSize(f) {
      f.calcSize = '...';
      const r = await get('/api/files/size?path=' + encodeURIComponent(f.path));
      f.calcSize = r.ok ? fmtBytes(r.size) : '?';
    },

    async doSearch() {
      if (!this.searchQuery) return;
      this.searching = true; this.searchResults = [];
      const r = await get('/api/files/search?path=' + encodeURIComponent(this.path) +
                          '&q=' + encodeURIComponent(this.searchQuery) +
                          '&content=' + (this.searchInContent ? 'true' : 'false'));
      this.searching = false;
      if (r.ok) this.searchResults = r.results || [];
      if (!r.ok) toast(r.error || 'Search failed', 'error');
      else if (!r.results?.length) toast('No files found', 'info');
    },

    // --- Upload -----------------------------------------------------------------
    handleFileUpload(e) {
      this.uploadQueue = [...e.target.files].map(f => ({ name: f.name, size: f.size, file: f, status: '' }));
    },

    handleDropUpload(e) {
      this.uploadQueue = [...e.dataTransfer.files].map(f => ({ name: f.name, size: f.size, file: f, status: '' }));
    },

    async doUpload() {
      this.uploading = true;
      for (const item of this.uploadQueue) {
        const fd = new FormData();
        fd.append('file', item.file);
        fd.append('path', this.path);
        item.status = 'uploading...';
        try {
          const r = await fetch('/api/files/upload', { method: 'POST', body: fd });
          const j = await r.json();
          item.status = j.ok ? 'done' : 'error';
          if (!j.ok && j.error) item.status = 'error: ' + j.error;
        } catch { item.status = 'error'; }
      }
      this.uploading = false;
      const done = this.uploadQueue.filter(i => i.status === 'done').length;
      toast('Uploaded ' + done + '/' + this.uploadQueue.length + ' files', done === this.uploadQueue.length ? 'success' : 'error');
      await this.loadDir(this.path);
    },

    async doRemoteDownload() {
      if (!this.remoteUrl) { toast('Enter a URL', 'error'); return; }
      const r = await post('/api/files/remote-download', { url: this.remoteUrl, dest: this.remoteDest || this.path });
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      this.remoteJob = {id:r.job_id, running:true, text:'Downloading ' + r.filename + '...'};
      vpPollJob('/api/files/remote-download/' + r.job_id, j => {
        this.remoteJob.text = 'Downloading ' + r.filename + ': ' + fmtSize(j.bytes || 0) + (j.total ? ' of ' + fmtSize(j.total) : '');
      }, async j => {
        this.remoteJob.running = false;
        this.remoteJob.text = j.success ? ('Saved ' + j.path) : ('Download failed: ' + (j.error || 'unknown error'));
        if (j.success) { toast('Downloaded ' + r.filename, 'success'); await this.loadDir(this.path); }
      }, {interval: 1500, maxMisses: 40});
    },

    // --- Context menu -----------------------------------------------------------
    openCtx(e, f) {
      this.ctxTarget = f;
      this.ctxMenu = { show: true, x: Math.min(e.clientX, window.innerWidth - 200), y: Math.min(e.clientY, window.innerHeight - 300) };
    },
    ctxOpen()     { if (!this.ctxTarget) return; this.ctxTarget.type === 'dir' ? this.loadDir(this.ctxTarget.path) : this.openEditor(this.ctxTarget); this.ctxMenu.show = false; },
    ctxEdit()     { if (this.ctxTarget) this.openEditor(this.ctxTarget); this.ctxMenu.show = false; },
    ctxCopy()     { if (this.ctxTarget) this.copyItem(this.ctxTarget); this.ctxMenu.show = false; },
    ctxCut()      { if (this.ctxTarget) this.cutItem(this.ctxTarget); this.ctxMenu.show = false; },
    ctxRename()   { if (this.ctxTarget) this.startRename(this.ctxTarget); this.ctxMenu.show = false; },
    ctxCompress() { if (this.ctxTarget) this.compressItem(this.ctxTarget); this.ctxMenu.show = false; },
    async ctxScan() {
      if (!this.ctxTarget) return;
      this.ctxMenu.show = false;
      this.scanTarget = this.ctxTarget.path;
      this.showScanResult = true;
      this.scanLoading = true;
      this.scanResult = null;
      const r = await post('/api/files/scan', {path: this.ctxTarget.path});
      this.scanLoading = false;
      this.scanResult = r;
      if (!r.ok) toast(r.error || 'Scan failed', 'error');
    },
    ctxExtract()  { if (this.ctxTarget) this.extractItem(this.ctxTarget); this.ctxMenu.show = false; },
    ctxChmod()    { if (this.ctxTarget) this.chmodItem(this.ctxTarget); this.ctxMenu.show = false; },
    ctxProps()    { if (this.ctxTarget) this.showProps(this.ctxTarget); this.ctxMenu.show = false; },
    ctxDelete()   { if (this.ctxTarget) this.deleteItem(this.ctxTarget); this.ctxMenu.show = false; },

    fmtSize: fmtBytes, fmtDate,
  };
}

// --- NEONCODEX AI ASSISTANT -----------------------------------------------------
function aiAssistant() {
  return {
    open:        false,
    loggedIn:    false,
    configured:  false,
    modelName:   'NeonCodex',
    messages:    [],   // [{role:'user'|'assistant', content}]
    input:       '',
    thinking:    false,
    unread:      0,
    inputFocus:  false,
    activeContexts: [],

    quickActions: [
      { icon:'search', label:'Diagnose server',    action:'diagnose',     prompt:'Check my server health and identify any issues. Give me a quick overview.' },
      { icon:'lock', label:'Security tips',      action:'security',     prompt:'Give me the top 5 server hardening tips for a VPS running Nginx + PHP.' },
      { icon:'settings',  label:'Nginx config',       action:'nginx',        prompt:'Generate a production Nginx server block for a PHP WordPress site with SSL, gzip, and security headers.' },
      { icon:'database', label:'PHP optimize',       action:'php',          prompt:'What are the optimal php.ini settings for a production WordPress site with 2GB RAM?' },
      { icon:'database',  label:'MySQL tune',         action:'mysql',        prompt:'Give me MySQL/MariaDB performance tuning settings for a server with 4GB RAM.' },
      { icon:'clipboard', label:'Cron examples',      action:'cron',         prompt:'Show me common cron job examples for a web server: SSL renewal, backup, log rotation, WordPress cron.' },
    ],

    contextOptions: [
      { id:'server',   icon:'monitor', label:'Server Info' },
      { id:'nginx',    icon:'globe', label:'Web Server Logs' },
      { id:'php',      icon:'database', label:'PHP Errors' },
      { id:'mysql',    icon:'database', label:'MySQL Status' },
    ],

    async init() {
      const chk = await get('/api/auth/check').catch(()=>({ok:false}));
      this.loggedIn = !!(chk.ok && chk.logged_in);
      if (!vpOnce(this, 'init')) return;
      document.addEventListener('vortex-logged-in', async () => {
        this.loggedIn = true;
        // The config fetch at page load ran before login and got a 401.
        const c = await get('/api/ai/config').catch(()=>({ok:false}));
        if (c.ok) { this.configured = c.config.enabled && !!c.config.api_key; this.modelName = c.config.model || 'NeonCodex'; }
      });
      document.addEventListener('vortex-logged-out', () => { this.loggedIn = false; });
      // Listen for sidebar button toggle
      document.addEventListener('vortex-toggle-ai', () => {
        this.open = !this.open;
        if (this.open) { this.unread = 0; this.$nextTick(() => this.$refs.chatInput?.focus()); }
      });
      const r = await get('/api/ai/config').catch(()=>({ok:false}));
      if (r.ok) {
        // The backend masks a saved key as '***' -- that still means a key is set.
        this.configured = r.config.enabled && !!r.config.api_key;
        this.modelName  = r.config.model || 'NeonCodex';
      }
    },

    toggleContext(id) {
      if (this.activeContexts.includes(id)) {
        this.activeContexts = this.activeContexts.filter(c => c !== id);
      } else {
        this.activeContexts.push(id);
      }
    },

    async gatherContext() {
      let ctx = '';
      if (this.activeContexts.includes('server')) {
        try {
          const r = await get('/api/dashboard/stats');
          const pair = (o) => (o && typeof o === 'object') ? fmtBytes(o.used)+' / '+fmtBytes(o.total) : (o ?? '?');
          if (r.ok) ctx += `Server Stats: CPU ${r.cpu}%, RAM ${pair(r.ram)}, Disk ${pair(r.disk)}, Load ${(r.load||[]).join(' ')}, Uptime ${r.uptime||'?'}\n`;
        } catch {}
      }
      if (this.activeContexts.includes('nginx')) {
        try {
          const r = await fetch('/api/terminal/exec', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cmd:'found=0; for f in /var/log/nginx/error.log /var/log/apache2/error.log /var/log/httpd/error_log /usr/local/lsws/logs/error.log /var/log/caddy/caddy.log; do if [ -f "$f" ]; then found=1; echo "== $f"; tail -50 "$f"; fi; done; [ "$found" = 1 ] || echo "No web server error log found"',cwd:'/'})});
          const d = await r.json();
          if (d.ok) ctx += `\nWeb Server Error Log (last 50 lines):\n${(d.stdout||'')+(d.stderr||'')}\n`;
        } catch {}
      }
      if (this.activeContexts.includes('php')) {
        try {
          const r = await fetch('/api/terminal/exec', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({cmd:'find /var/log -name "php*error*" 2>/dev/null | head -1 | xargs tail -30 2>/dev/null || echo "No PHP error log found"',cwd:'/'})});
          const d = await r.json();
          if (d.ok) ctx += `\nPHP Error Log:\n${(d.stdout||'')+(d.stderr||'')}\n`;
        } catch {}
      }
      return ctx;
    },

    async send() {
      const text = this.input.trim();
      if (!text || this.thinking) return;
      if (!this.configured) {
        toast('Set your NeonCodex API key in Settings > AI Assistant first', 'error');
        return;
      }
      this.input = '';
      this.$nextTick(() => { if (this.$refs.chatInput) this.$refs.chatInput.style.height = 'auto'; });
      this.messages.push({ role: 'user', content: text });
      await this._doChat();
    },

    async sendQuick(q) {
      if (!this.configured) {
        toast('Set your NeonCodex API key in Settings first', 'error');
        return;
      }
      this.messages.push({ role: 'user', content: q.label });
      this.input = '';
      // Use the full prompt internally
      const actualMsg = this.messages[this.messages.length - 1];
      actualMsg._fullPrompt = q.prompt;
      await this._doChat(q.prompt);
    },

    async _doChat(overridePrompt) {
      this.thinking = true;
      this.$nextTick(() => {
        const box = this.$refs.chatBox;
        if (box) box.scrollTop = box.scrollHeight;
      });

      // Build messages array for API
      const apiMessages = this.messages.slice(-20).map((m, i) => {
        // If last user message has override prompt, use it
        if (overridePrompt && i === this.messages.length - 1 && m.role === 'user') {
          return { role: 'user', content: overridePrompt };
        }
        return { role: m.role, content: m.content };
      });

      const context = await this.gatherContext();
      try {
        const r = await post('/api/ai/chat', { messages: apiMessages, context });
        this.thinking = false;
        if (r.ok) {
          this.messages.push({ role: 'assistant', content: r.content });
          if (!this.open) this.unread++;
        } else {
          this.messages.push({ role: 'assistant', content: 'Error: ' + (r.error || 'Failed to get response.') });
        }
      } catch (e) {
        this.thinking = false;
        this.messages.push({ role: 'assistant', content: 'Network error: ' + e.message });
      }

      this.$nextTick(() => {
        const box = this.$refs.chatBox;
        if (box) box.scrollTop = box.scrollHeight;
        if (this.open) { this.unread = 0; }
        else { this.unread++; }
      });
    },

    clearChat() {
      if (this.messages.length && !confirm('Clear conversation?')) return;
      this.messages = [];
      this.unread = 0;
    },

    // Format assistant messages with basic markdown
    formatMsg(content) {
      if (!content) return '';
      // Rendered with x-html: escape EVERYTHING first (model output can echo
      // log lines or prompt-injected markup), then add the few tags below.
      return vpEsc(content)
        // Code blocks
        .replace(/```(\w+)?\n?([\s\S]*?)```/g, (_, lang, code) =>
          `<pre style="background:#0f1117;border:1px solid #2a2b3a;border-radius:6px;padding:10px;font-family:monospace;font-size:12px;overflow-x:auto;margin:6px 0;white-space:pre-wrap;color:#e2e8f0">${code.trim()}</pre>`)
        // Inline code
        .replace(/`([^`]+)`/g, '<code style="background:rgba(88,101,242,.15);border:1px solid rgba(88,101,242,.3);border-radius:3px;padding:1px 5px;font-family:monospace;font-size:11px;color:#7c8af7">$1</code>')
        // Bold
        .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
        // Bullet points
        .replace(/^[•\-\*]\s(.+)$/gm, '<div style="padding-left:12px;margin:2px 0">- $1</div>')
        // Numbered lists
        .replace(/^\d+\.\s(.+)$/gm, '<div style="padding-left:12px;margin:2px 0">$1</div>')
        // Line breaks
        .replace(/\n\n/g, '<br><br>')
        .replace(/\n/g, '<br>');
    },

    // Expose sendToAI for use from other pages (file editor, etc.)
    async askAboutCode(code, instruction) {
      this.open = true;
      const prompt = (instruction || 'Review this code and explain any issues:') + '\n\n```\n' + code + '\n```';
      this.messages.push({ role: 'user', content: instruction || 'Review this code' });
      await this._doChat(prompt);
    },
  };
}

// --- PHP ------------------------------------------------------------------------
function phpPage() {
  return {
    versions:[], selVer:'',
    // selTab drives the right panel; also keep 'tab' as alias for HTML compatibility
    selTab:'extensions', config:{}, fpmProfile:{}, logContent:'', phpinfo:'',
    extensions:[],
    iniModal:{show:false, version:'', content:''},

    get tab() { return this.selTab; },
    set tab(v) { this.selTab = v; },

    async init() {
      const r = await get('/api/php/versions');
      if (r.ok && r.versions?.length) {
        this.versions = r.versions;
        this.selVer   = r.versions[0].version;
        await this.loadTab();
      }
      if (vpOnce(this, 'init')) document.addEventListener("vortex-logged-in", () => { this.init(); });
    },

    async selectVer(v) { this.selVer = v; await this.loadTab(); },

    async loadTab() {
      if      (this.selTab==='extensions')  await this.loadExts();
      else if (this.selTab==='config')      await this.loadConfig();
      else if (this.selTab==='fpm')         await this.loadFpm();
      else if (this.selTab==='logs')        await this.loadLogs();
      else if (this.selTab==='phpinfo')     await this.loadPhpinfo();
    },

    async loadExts() {
      const r = await get(`/api/php/${this.selVer}/extensions`);
      if (r.ok) this.extensions = r.extensions.map(e=>({...e,loading:false}));
    },

    async installExt(e) {
      e.loading = true;
      const r = await post(`/api/php/${this.selVer}/extensions/${e.name}/install`);
      e.loading = false;
      if (r.ok && r.installed !== false) { e.installed = true; toast(e.name+' installed','success'); }
      else toast(r.error||('Could not install '+e.name+((r.message||r.output)?': '+(r.message||r.output):'')),'error');
    },

    async uninstallExt(e) {
      if (!confirm('Uninstall '+e.name+'?')) return;
      const r = await post(`/api/php/${this.selVer}/extensions/${e.name}/uninstall`);
      if (r.ok) { e.installed = false; toast(e.name+' removed','success'); }
      else toast(r.error||'Failed','error');
    },

    async loadConfig() {
      const r = await get(`/api/php/${this.selVer}/config`);
      if (r.ok) this.config = r.config || {};
    },

    async saveConfig() {
      const r = await put(`/api/php/${this.selVer}/config`, {config: this.config});
      if (r.ok) { toast('Saved & FPM reloaded','success'); }
      else toast(r.error||'Failed','error');
    },

    async loadFpm() {
      const r = await get(`/api/php/${this.selVer}/fpmprofile`);
      if (r.ok) this.fpmProfile = r.config || {};
    },

    // Called from HTML button: fpmAction('start') etc
    async fpmAction(action) {
      const r = await post(`/api/php/${this.selVer}/fpm`, {action});
      if (!r.ok) {
        toast(r.error || `Failed to ${action} PHP ${this.selVer}-FPM`, 'error');
        return;
      }
      // Update version status immediately from backend response
      const v = this.versions.find(v => v.version === this.selVer);
      if (v && r.status) v.status = r.status;

      if (r.success) {
        const statusLabel = r.status === 'active' ? 'running' : r.status;
        toast(`PHP ${this.selVer}-FPM ${action}ed — ${statusLabel}`, 'success');
      } else {
        // Action ran but service still not in expected state
        const errMsg = r.output
          ? `${action} ran but PHP-FPM is ${r.status}. ${r.output}`
          : `PHP-FPM is ${r.status} after ${action}. Check if the service exists.`;
        toast(errMsg, 'error');
        // Still refresh to get accurate state
        const vr = await get('/api/php/versions');
        if (vr.ok) this.versions = vr.versions;
      }
    },

    async loadLogs() {
      const r = await get(`/api/php/${this.selVer}/logs`);
      if (r.ok) this.logContent = r.logs || r.content || '';
    },

    async loadPhpinfo() {
      const r = await get(`/api/php/${this.selVer}/phpinfo`);
      if (r.ok) this.phpinfo = r.content || r.output || '';
    },

    // Opens the raw php.ini editor modal
    async openIni() {
      const r = await get(`/api/php/${this.selVer}/ini`);
      if (r.ok) {
        this.iniModal = {show:true, version:this.selVer, content: r.content||'', path: r.path||''};
      } else {
        // fallback: stringify config object
        const entries = Object.entries(this.config).map(([k,v])=>k+' = '+v).join('\n');
        this.iniModal = {show:true, version:this.selVer, content: entries};
      }
    },

    async saveIni() {
      if (!this.iniModal.path) { toast('php.ini path unknown - reload the editor','error'); return; }
      const r = await put(`/api/php/${this.selVer}/ini`, {path: this.iniModal.path, content: this.iniModal.content});
      if (r.ok) { toast('php.ini saved & FPM reloaded','success'); this.iniModal.show=false; }
      else toast(r.error||'Failed','error');
    },
  };
}

// --- SERVICES -------------------------------------------------------------------
function servicesPage() {
  return {
    services: [],

    async init() { await this.load(); if (!vpOnce(this, 'init')) return; document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="services") this.load(); }); },
    serviceIcon(name) {
      const m = {nginx:'globe',apache2:'globe',caddy:'globe',mysql:'database',mariadb:'database',postgresql:'database',mongodb:'database',redis:'zap',docker:'package',supervisor:'eye',ufw:'shield',fail2ban:'lock',clamav:'bug',bind9:'wifi',ssh:'key',sshd:'key',php:'database',vortexpanel:'refresh'};
      for(const[k,v]of Object.entries(m)){if(name.toLowerCase().includes(k))return v;}
      return 'settings';
    },

    async load() {
      const r = await get('/api/services');
      if (r.ok) this.services = r.services || [];
    },

    async control(name, action) {
      if (action === 'stop' && !confirm('Stop '+name+'?'+(/ssh|vortexpanel/i.test(name)?'\n\nStopping this service can cut off your access to the server or this panel.':''))) return;
      const r = await post(`/api/services/${encodeURIComponent(name)}/${action}`, {});
      if (r.ok) { toast(`${action} ${name}`,'success'); await this.load(); }
      else toast(r.error||'Failed','error');
    },

    statusColor(s) {
      return s==='active'?'var(--green)':s==='inactive'?'var(--red)':'var(--yellow)';
    },
  };
}

// --- MODULES --------------------------------------------------------------------
function modulesPage() {
  return Object.assign({
    modules: [], cat: '',
    verModal:  {show:false, mod:null, selVer:'', action:'install'},
    instModal: {show:false, mod:null, list:[], ver:''},
    updModal:  {show:false, mod:null},
    vxRb: {show:false, mod:null, slot:''},
    vxSw: {show:false, mod:null, ver:''},
    vx: {show:false, busy:false, status:null, updates:[], events:[], form:{channel:'stable', auto:'security', notify:true, source:'r2'}},
    phpUninstallModal: {show:false, versions:[], selVer:''},
    jobModal:  {show:false, title:'', lines:[], done:false, success:false, action:'install', installedVer:''},
    runningJobs: [], _jobsPoll: null,
    installingStream: false,
    f2bWebsiteJails: [], f2bServerJails: [], f2bServerPresets: [], websitesForF2b: [],
    f2bWebsiteForm: {show:false, saving:false, site:'', mode:'anti-cc', port:'80,443', maxretry:120, findtime:60, bantime:600},
    f2bServerForm:  {show:false, saving:false, server:'sshd', port:'22', maxretry:30, findtime:300, bantime:600},
    async init() {
      window.addEventListener('vp:open-app', async (e) => {
        // detail: an App id, or {id, tab} to open a given tab (the dashboard's PHP2Shell warning)
        const d = (e.detail && typeof e.detail === 'object') ? e.detail : {id: e.detail};
        if (!this.modules.length) await this.load();
        const m = this.modules.find(x => x.id === d.id);
        if (m && m.installed) this.openSettings(m, d.tab);
      }); await this.load(); if (!vpOnce(this, 'init')) return; document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="modules") this.load(); }); },

    catalogRefreshing: false, tested: null,
    async refreshCatalog() {
      this.catalogRefreshing = true;
      const r = await post('/api/modules/catalog/refresh', {});
      this.catalogRefreshing = false;
      if (r.ok) {
        toast(r.tested && r.tested.in_use ? `App versions updated (tested list #${r.tested.serial})`
              : `App list updated (${r.updated_apps} app${r.updated_apps===1?'':'s'})`, 'success');
        await this.load();
      } else {
        toast(r.error || 'Failed to update app list', 'error');
      }
    },

    async load() {
      this.loadApps();
      this.loadVx();
      this.loadRunningJobs();
      const seq = (this._loadSeq = (this._loadSeq || 0) + 1);
      if (!this.modules.length) {
        // first paint: the last list the panel built shows at once, the fresh one follows
        const f = await get('/api/modules?fast=1');
        if (f.ok && seq === this._loadSeq) { this._setModules(f); if (!f.stale) return; }
      }
      const r = await get('/api/modules');
      if (r.ok && seq === this._loadSeq) this._setModules(r);
    },
    _setModules(r) {
      this.tested = r.tested || null;
      // keep the versions the user picked, so the list does not jump while it refreshes
      const prev = Object.fromEntries((this.modules || []).map(m => [m.id, m]));
      this.modules = r.modules.map(m => {
        const old = prev[m.id] || {};
        const vs = (m.versions||[]).filter(v => !(m.installedTracks||[]).includes(String(v.value)));
        const keep = old.selVer && (m.versions||[]).some(v => v.value === old.selVer);
        return {
          ...m,
          loading:   false,
          svcStatus: m.svcStatus ? (m.svcStatus.startsWith('active') ? 'active' : m.svcStatus) : m.svcStatus,
          selVer:    keep ? old.selVer : (vs.length ? (vs.find(v=>v.recommended) || vs[0]).value : ''),
        };
      });
    },

    categories() { return [...new Set(this.modules.map(m=>m.category).concat(this.apps.map(a=>a.category)))].sort(); },
    // Server software and VortexPanel Apps in one list (Apps first within a category filter)
    filtered()   { const all = this.appRows().concat(this.modules); return this.cat ? all.filter(m=>m.category===this.cat) : all; },

    async uninstall(m) {
      if (m.id==='php') {
        const r = await get('/api/php/installed');
        const installed = r.versions || [];
        if (installed.length > 0) {
          this.phpUninstallModal = {show:true, versions:installed, selVer:installed[0]};
          return;
        }
      }
      if (m.id==='python') {
        // Only offer versions that are really installed, and never the
        // operating system's own Python (removing it breaks the server).
        const r = await get('/api/modules/python/installed');
        const removable = (r.versions||[]).filter(v => !v.system);
        if (!removable.length) {
          toast('No extra Python versions are installed. Python '+(r.system||'')+' belongs to the operating system and cannot be removed.', 'error');
          return;
        }
        this.verModal = {show:true, mod:{...m, versions:removable}, selVer:removable[0].value, action:'uninstall'};
        return;
      }
      if (!(await vpConfirmUninstall(m.name, m.id, ''))) return;
      await this._startJob(m, 'uninstall', '');
    },

    getConflict(m) {
      // One source of truth: the server's CONFLICT_GROUPS (sent as conflict_group).
      // The old copy here also put PostgreSQL and MongoDB in the MySQL group, so
      // MySQL showed "PostgreSQL is installed" although they run side by side.
      if (!m.conflict_group || m.installed) return null;
      const conflict = this.modules.find(x => x.id !== m.id && x.conflict_group === m.conflict_group && x.installed);
      return conflict ? {group: m.conflict_group, name: conflict.name, id: conflict.id} : null;
    },
    // PHP versions that can still be added (an installed track is updated with its badge instead)
    phpAddable(m) { const have = m.installedTracks || []; return (m.versions || []).filter(v => !have.includes(String(v.track || v.value))); },
    // ---- VortexPanel builds
    // the kept previous version, only when it is older than the one in use (otherwise it is not a rollback)
    _vxOlder(a, b) { const p = v => String(v).split('.').map(x => parseInt(x, 10) || 0);
      const x = p(a), y = p(b); for (let i = 0; i < Math.max(x.length, y.length); i++) { if ((x[i]||0) !== (y[i]||0)) return (x[i]||0) < (y[i]||0); } return false; },
    vxPrev(m) { const sl = (m.vortex && m.vortex.slots) || {};
      const k = Object.keys(sl).find(k => sl[k].prev && this._vxOlder(sl[k].prev, sl[k].version)); return k ? sl[k].prev : ''; },
    askRollback(m) { const sl = (m.vortex && m.vortex.slots) || {};
      this.vxRb = {show:true, mod:m, slot: Object.keys(sl).find(k => sl[k].prev && (this._vxOlder(sl[k].prev, sl[k].version) || (m.vortex.withdrawn||[]).length)) || ''}; },
    async runRollback() {
      const {mod, slot} = this.vxRb; this.vxRb.show = false;
      if (mod) await this._startJob(mod, 'rollback', '', {slot});
    },
    askSwitch(m) {
      const t = (m.installedVer || '').split('.').slice(0, 2).join('.');
      const vs = m.versions || [];
      const same = vs.find(v => (v.track && (t === v.track || t.startsWith(v.track + '.') || (m.installedVer || '').startsWith(v.track + '.'))));
      this.vxSw = {show:true, mod:m, ver: ((same || vs[0] || {}).value || '').slice(3)};
    },
    async runSwitch() {
      const {mod, ver} = this.vxSw; this.vxSw.show = false;
      if (mod && ver) await this._startJob(mod, 'switch', ver);
    },
    async loadVx() {
      const r = await get('/api/softs/status');
      if (r.ok) { this.vx.status = r.status; this.vx.updates = r.updates || []; this.vx.events = r.events || [];
        this.vx.form = Object.assign({}, r.status.settings || this.vx.form);
        this.vx.form.mirrorsText = (this.vx.form.mirrors || []).join('\n');
        this.vx.form.appsMirrorsText = (this.vx.form.apps_mirrors || []).join('\n'); }
    },
    async openVx() { await this.loadVx(); this.vx.show = true; },
    async vxSave() {
      const split = t => String(t || '').split(/\n/).map(s => s.trim()).filter(Boolean);
      this.vx.form.mirrors = split(this.vx.form.mirrorsText);
      this.vx.form.apps_mirrors = split(this.vx.form.appsMirrorsText);
      const r = await post('/api/softs/settings', this.vx.form);
      if (r.ok) { toast('Saved', 'success'); this.vx.show = false; } else toast(r.error || 'Failed', 'error');
    },
    async vxImport(ev) {
      const f = ev.target.files && ev.target.files[0]; if (!f) return;
      this.vx.busy = true;
      const fd = new FormData(); fd.append('file', f);
      let r;
      try { r = await (await fetch('/api/softs/offline/import', {method:'POST', body: fd, cache:'no-store'})).json(); }
      catch (e) { r = {ok:false, error:String(e)}; }
      this.vx.busy = false; ev.target.value = '';
      if (r.ok) { toast(r.message || 'Imported', 'success'); await this.loadVx(); await this.load(); }
      else toast(r.error || 'Import failed', 'error');
    },
    async vxClearOffline() {
      if (!confirm('Remove the imported offline bundle? Installed software is not affected.')) return;
      this.vx.busy = true;
      const r = await post('/api/softs/offline/clear', {});
      this.vx.busy = false;
      if (r.ok) { toast('Offline bundle removed', 'success'); await this.loadVx(); } else toast(r.error || 'Failed', 'error');
    },
    async vxCheck() {
      this.vx.busy = true;
      const r = await post('/api/softs/refresh', {});
      this.vx.busy = false;
      if (!r.ok) toast(r.error || 'The catalog could not be loaded', 'error');
      await this.loadVx(); await this.load();
    },
    askUpdate(m) { this.updModal = {show: true, mod: m}; },
    async runUpdate() {
      const m = this.updModal.mod; this.updModal.show = false;
      // installed from the OS packages: the update moves it to the VortexPanel version
      if (m && m.vortex && m.vortex.migrate) { await this._startJob(m, 'switch', m.vortex.migrate); return; }
      if (m) await this._startJob(m, 'update', '');
    },
    async install(m) {
      const conflict = this.getConflict(m);
      if (conflict) {
        toast('Cannot install '+m.name+': '+conflict.name+' is already installed. Please uninstall it first.', 'error');
        return;
      }
      // FFmpeg uses per-version management — "Install" should open the Settings modal
      // (Versions tab) where the user selects which version to install, same as aaPanel.
      if (m.id === 'ffmpeg') {
        await this.openSettings(m);
        return;
      }
      // Versions from the VortexPanel download server: confirm in the install dialog
      const vxList = m.id === 'php' ? this.phpAddable(m) : (m.versions || []);
      if (vxList.some(v => String(v.value).startsWith('vx:'))) {
        const pick = vxList.find(v => v.value === m.selVer) || vxList.find(v => v.recommended) || vxList[0];
        this.instModal = {show:true, mod:m, list:vxList, ver:pick.value};
        return;
      }
      // PHP: always install directly with selected version (multi-version support)
      if (m.id === 'php') {
        if (!m.selVer) { toast('Select a PHP version first', 'error'); return; }
        await this._startJob(m, 'install', m.selVer);
        return;
      }
      // If user already selected a version from the inline dropdown > install directly
      // Only show the version picker modal if NO version is selected yet
      if (m.versions?.length > 1 && !m.selVer) {
        this.verModal = {show:true, mod:m, selVer:(m.versions.find(v=>v.recommended) || m.versions[0]).value, action:'install'};
        return;
      }
      // Use selected version directly (from dropdown or single-version)
      await this._startJob(m, 'install', m.selVer||'');
    },

    async runInstall() {
      const {mod, ver} = this.instModal; this.instModal.show = false;
      if (mod && ver) { mod.selVer = ver; await this._startJob(mod, 'install', ver); }
    },

    async installWithVer() {
      const {mod, selVer, action} = this.verModal;
      this.verModal.show = false;
      if (action === 'uninstall' && !(await vpConfirmUninstall(mod.name, mod.id, selVer))) return;
      await this._startJob(mod, action||'install', selVer);
    },

    async _startJob(m, action, ver, extra) {
      m.loading = true;
      const r = await post(`/api/modules/${m.id}/${action}`, Object.assign({version: ver}, extra || {}));
      if (!r.ok) {
        m.loading = false;
        if (r.open_settings) { await this.openSettings(m); return; }
        toast(r.error||'Failed','error');
        return;
      }
      const isChannel = ver && ['stable','mainline','latest','builtin'].includes(ver.toLowerCase());
      const verLabel  = ver ? (isChannel ? ' ('+ver+')' : ' v'+ver) : '';
      const label = action==='update' ? `Updating: ${m.name} v${m.installedVer||''}`
                  : action==='rollback' ? `Rolling back: ${m.name}`
                  : action==='switch' ? `Updating: ${m.name} v${m.installedVer||''} to v${ver.replace(/^vx:/,'')}`
                  : `${action==='install'?'Installing':'Removing'}: ${m.name}${verLabel.replace('vx:','')}`;
      this.jobModal = {show:true, title:label, lines:[], done:false, success:false, action, installedVer:'', message:''};
      this.loadRunningJobs();
      this._followJob(r.job_id, (d) => {
        m.loading=false; m.installed=d.installed;
        if (d.installedVer) m.installedVer=d.installedVer;
        if (d.success) window.dispatchEvent(new CustomEvent('vp:module-changed', {detail:{id:m.id, action}}));
        setTimeout(()=>this.load(), 1200);
      });
    },

    // Follow an App Store job until it finishes. Uses the live stream, and if
    // the stream drops (proxy timeout, network blip, panel restart) falls back
    // to polling the job status, so the window can never get stuck on
    // "Working..." with a disabled Close button.
    _followJob(jobId, onDone) {
      const jm = this.jobModal;
      let finished = false, polling = false;
      const scroll = () => this.$nextTick(()=>{ const t=document.querySelector('.job-terminal'); if(t) t.scrollTop=t.scrollHeight; });
      const finish = (d) => {
        if (finished) return; finished = true;
        jm.done = true; jm.success = !!d.success;
        jm.installedVer = d.installedVer || '';
        jm.message = d.message || '';
        try { onDone && onDone(d); } catch(e) {}
        this.loadRunningJobs();
        scroll();
      };
      const poll = async () => {
        if (polling || finished) return; polling = true;
        let misses = 0;
        const started = Date.now();
        while (!finished && Date.now() - started < 4*3600*1000) {
          let r = null;
          try { r = await get(`/api/modules/job/${jobId}/status?since=${jm.lines.length}`); } catch(e) { r = null; }
          if (r && r.ok) {
            misses = 0;
            (r.lines||[]).forEach(l => jm.lines.push(l));
            if ((r.lines||[]).length) scroll();
            if (r.done) { finish(r); return; }
          } else if (r && r.error === 'Job not found') {
            finish({success:false, installed:true, message:'The job record is no longer available. Refresh the App Store to see the current state.'});
            return;
          } else if (++misses > 150) {
            finish({success:false, installed:true, message:'Lost contact with the panel. The operation may still be running on the server -- refresh the App Store in a minute to see the result.'});
            return;
          }
          await new Promise(res => setTimeout(res, 2000));
        }
      };
      const es = new EventSource(`/api/modules/job/${jobId}`);
      es.onmessage = (e) => {
        let d; try { d = JSON.parse(e.data); } catch(_) { return; }
        if (d.line !== undefined) { jm.lines.push(d.line); scroll(); }
        if (d.done) { es.close(); finish(d); }
        if (d.error) { es.close(); poll(); }
      };
      es.onerror = () => { if (finished) return; es.close(); poll(); };
    },

    // --- Running-jobs indicator -------------------------------------------
    // An App Store operation keeps running on the server after its window is
    // hidden with "Hide (keeps running)" or the page is reloaded. The panel
    // lists active jobs, so the header can show them and the user can reopen
    // the live log at any time instead of losing it.
    async loadRunningJobs() {
      let r = null;
      try { r = await get('/api/modules/jobs'); } catch(e) { r = null; }
      this.runningJobs = (r && r.ok ? (r.jobs || []) : []);
      const anyRunning = this.runningJobs.some(j => !j.done);
      if (anyRunning && !this._jobsPoll) {
        // keep the pill fresh while something runs, even with no window open
        this._jobsPoll = setInterval(() => this.loadRunningJobs(), 4000);
      } else if (!anyRunning && this._jobsPoll) {
        clearInterval(this._jobsPoll); this._jobsPoll = null;
      }
    },
    runningCount() { return this.runningJobs.filter(j => !j.done).length; },
    // Reopen the live window for a job still running (or just finished) on the
    // server. A fresh EventSource replays the whole log from the start.
    reopenJob(j) {
      if (!j || !j.job_id) return;
      this.jobModal = {show:true, title:j.title||'App Store operation', lines:[], done:false, success:false, action:'install', installedVer:'', message:''};
      this._followJob(j.job_id, () => { this.loadRunningJobs(); setTimeout(()=>this.load(), 1200); });
    },

    async control(m, action) {
      const r = await post(`/api/modules/${m.id}/control`, {action});
      if (r.ok) { m.svcStatus=r.status; toast(`${action} ${m.name}`,'success'); }
      else toast(r.error||`${action} ${m.name} failed`,'error');
    },

    // --- PHP settings helpers (the settings modal used to post actions
    // 'install_php_ext' / 'uninstall_php_ext' / 'save_php_config' /
    // 'save_fpm_profile' to /api/modules/php/settings, which has no such
    // actions and answered "Unknown action" -- these use the real routes).
    _phpVer() { return this.settingsModal.selPhpVer || this.settingsModal.version || ''; },
    async phpExtAction(ext, install) {
      const ver = this._phpVer();
      if (!ver) { toast('Select a PHP version first','error'); return; }
      if (!install && !confirm('Uninstall '+ext.name+' from PHP '+ver+'?')) return;
      ext._busy = true;
      const r = await post(`/api/php/${ver}/extensions/${encodeURIComponent(ext.name)}/${install?'install':'uninstall'}`, {});
      ext._busy = false;
      if (!r.ok) { toast(r.error||'Failed','error'); return; }
      if (install) {
        if (r.installed === false) { const m=r.message||r.output||''; toast('Could not install '+ext.name+(m?': '+String(m).slice(-200):''),'error'); return; }
        ext.installed = true; toast(ext.name+' installed','success');
      } else { ext.installed = false; toast(ext.name+' removed','success'); }
    },
    async phpSaveConfig(keys) {
      const ver = this._phpVer();
      if (!ver) { toast('Select a PHP version first','error'); return; }
      const all = this.settingsModal.phpConfig || {};
      const cfg = {};
      (keys || Object.keys(all)).forEach(k => { if (all[k] !== undefined) cfg[k] = all[k]; });
      const r = await put(`/api/php/${ver}/config`, {config: cfg});
      toast(r.ok?'PHP configuration saved, PHP-FPM reloaded':(r.error||'Save failed'), r.ok?'success':'error');
    },
    async phpSaveFpmProfile(keys) {
      // No dedicated save route exists: patch the keys into the pool file
      // text loaded by the settings call and save it via save_fpm_content.
      const sm = this.settingsModal;
      if (!sm.fpmConf || !sm.fpmContent) { toast('FPM pool file not loaded - open the FPM Profile tab first','error'); return; }
      let txt = sm.fpmContent;
      const prof = sm.fpmProfile || {};
      for (const k of (keys || Object.keys(prof))) {
        const v = prof[k];
        if (v === undefined || v === null || String(v).trim() === '') continue;
        if (/[\r\n;]/.test(String(v))) { toast('Invalid value for '+k,'error'); return; }
        const esc = k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        // Prefer the active line; fall back to uncommenting a ';key =' one.
        const reActive = new RegExp('^[ \\t]*' + esc + '\\s*=.*$', 'm');
        const reComment = new RegExp('^[ \\t]*;[ \\t]*' + esc + '\\s*=.*$', 'm');
        const line = k + ' = ' + String(v).trim();
        if (reActive.test(txt)) txt = txt.replace(reActive, line);
        else if (reComment.test(txt)) txt = txt.replace(reComment, line);
        else txt = txt.replace(/\s*$/, '\n' + line + '\n');
      }
      const r = await post('/api/modules/php/settings', {action:'save_fpm_content', version:this._phpVer(), conf_path:sm.fpmConf, content:txt});
      if (r.ok) { sm.fpmContent = txt; toast('FPM profile saved, PHP-FPM reloaded','success'); }
      else toast(r.error||'Save failed','error');
    },
    async ftpAddUser() {
      const sm = this.settingsModal;
      if (!sm.ftpUser || !sm.ftpPass) { toast('Username and password are required','error'); return; }
      const r = await post('/api/ftp/accounts', {user:sm.ftpUser, password:sm.ftpPass, home:sm.ftpHome||'/www/wwwroot'});
      if (r.ok) { toast('FTP user added','success'); sm.showFtpAdd=false; sm.ftpUser=''; sm.ftpPass=''; sm.ftpHome=''; this.openSettings(sm.mod); }
      else toast(r.error||'Failed','error');
    },
    async ftpDelUser(u) {
      if (!confirm('Delete FTP user '+u.user+'?')) return;
      const r = await del('/api/ftp/accounts/'+encodeURIComponent(u.user));
      if (r.ok) { toast('Deleted','success'); this.openSettings(this.settingsModal.mod); }
      else toast(r.error||'Failed','error');
    },
    async uninstallPhpVersion() {
      const ver = this.phpUninstallModal.selVer;
      this.phpUninstallModal.show = false;
      const m = this.modules.find(x => x.id === 'php');
      if (!m || !ver) return;
      if (!(await vpConfirmUninstall('PHP', 'php', ver))) return;
      await this._startJob(m, 'uninstall', ver);
    },

    // --- App Settings Modal -----------------------------------------------------
    settingsModal: {
      show: false, mod: null, tab: 'service',
      loading: false, saving: false,
      status: '', version: '', confPath: '', confContent: '',
      logs: '', logPath: '',
      optimization: {},
      port: '', maxConnections: '',
      phpVersions: [], currentPhp: '',
      pmaUrl: '',
      dockerInfo: '',
      confChanged: false,
      phpConfig: {},
      fpmProfile: {},
      zoneForm: {domain:'',ip:''},
      recordForm: {host:'@',type:'A',value:'',ttl:'3600'},
      ddnsForm: {provider:'cloudflare',email:'',domain:'',api_token:'',api_limit:false},
      caddyOpts: {email:'',http_port:'80',https_port:'443',admin:'localhost:2019'},
      rcData: {},
      versions: [], switchVer: '',
      currentStatus: {}, slowLog: '',
      persistence: {}, extensions: [],
      iniContent: '', iniPath: '', fpmConf: '', fpmContent: '',
      selPhpVer: '', phpinfo: {},
      ftpUsers: [], ftpAddr: '',
      jails: [], blackIps: '', whiteIps: '',
      caddyCerts: '', ddnsDomains: [], dnsZones: [],
      dnsRecords: [], dnsSelZone: '', showAddZone: false,
      showAddRecord: false, ddnsStatus: {enabled:false,current_ip:'',interval:300},
      ddnsLog: '', showAddDomain: false,
    },

    // CDN Manager: built into the panel, switched on/off here (no service to start)
    cdnMod: {show:false, busy:false, state:null},
    async openCdnModule(m) {
      const r = await get('/api/cdn/module');
      this.cdnMod = {show:true, busy:false, state: r.ok ? r.state : (m.builtinState || null)};
    },
    async setCdnModule(on) {
      this.cdnMod.busy = true;
      const r = await post('/api/cdn/module', {enabled: on});
      this.cdnMod.busy = false;
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      this.cdnMod.state = r.state;
      window.dispatchEvent(new CustomEvent('vp:cdn-state', {detail: {enabled: on}}));
      toast(on ? 'CDN Manager is on' : 'CDN Manager is off: its page is hidden and its API is closed', 'success');
      this.load();
    },
    async openSettings(m, tab) {
      if (m.id === 'cdn') return this.openCdnModule(m);
      // For pages that have dedicated full pages, navigate there

      // For all other apps — show the settings modal
      const defaultTab = (typeof tab === 'string' && /^[a-z0-9_]{1,40}$/.test(tab)) ? tab
        : ({'ddns':'ddns_domains','bind9':'dns_zones','phpmyadmin':'php_version','roundcube':'rc_overview','ffmpeg':'ffmpeg_versions','modsecurity':'modsec_status','anubis':'bp_overview'}[m.id] || 'service');
      this.settingsModal = {
        ...this.settingsModal,
        show: true, mod: m, tab: defaultTab, rcData: {},
        loading: true, confContent: '', logs: '', status: '',
        configTestOutput: '',
      };
      const r = await get('/api/modules/'+m.id+'/settings');
      this.settingsModal.loading = false;
      if (r.ok) {
        this.settingsModal.status         = r.status  || '';
        this.settingsModal.version        = r.version || '';
        this.settingsModal.confPath       = r.conf_path || '';
        this.settingsModal.confContent    = r.conf_content || '';
        this.settingsModal.logs           = r.logs    || '';
        this.settingsModal.logPath        = r.log_path || '';
        this.settingsModal.optimization   = r.optimization || {};
        this.settingsModal.port           = r.port    || '';
        this.settingsModal.maxConnections = r.max_connections || '';
        this.settingsModal.phpVersions    = r.php_versions || [];
        this.settingsModal.currentPhp     = r.current_php  || '';
        this.settingsModal.pmaUrl         = r.url          || '';
        this.settingsModal.dockerInfo     = r.info         || '';
        { const vs = (r.versions && r.versions.length) ? r.versions : (this.settingsModal.mod?.versions || []);
          this.settingsModal.versions  = vs;
          this.settingsModal.switchVer = ((vs.find(v => v.recommended) || vs[0] || {}).value) || ''; }
        this.settingsModal.currentStatus  = r.current_status || {};
        this.settingsModal.slowLog        = r.slow_log       || '';
        this.settingsModal.persistence    = r.persistence    || {};
        this.settingsModal.phpConfig      = r.config         || {};
        this.settingsModal.fpmProfile     = r.fpm_profile    || {};
        this.settingsModal.extensions     = r.extensions     || [];
        this.settingsModal.iniContent     = r.ini_content    || '';
        this.settingsModal.iniPath        = r.ini_path       || '';
        this.settingsModal.fpmConf        = r.fpm_conf       || '';
        this.settingsModal.fpmContent     = r.fpm_content    || '';
        this.settingsModal.selPhpVer      = r.sel_ver        || '';
        this.settingsModal.phpinfo        = r.phpinfo        || {};
        this.settingsModal.ftpUsers       = r.users          || [];
        this.settingsModal.ftpAddr        = r.ftp_addr       || '';
        this.settingsModal.jails          = r.jails          || [];
        this.settingsModal.blackIps       = r.black_ips      || '';
        this.settingsModal.whiteIps       = r.white_ips      || '';
        this.settingsModal.confChanged    = false;
        this.settingsModal.caddyOpts      = r.global_opts     || {};
        this.settingsModal.caddyCerts     = r.tls_certs       || '';
        this.settingsModal.phpServiceName  = m.id==='php' ? (r.service || '') : '';
        this.settingsModal.ddnsDomains     = r.domains        || [];
        this.settingsModal.dnsZones        = r.zones          || [];
        this.settingsModal.dnsRecords      = r.records        || [];
        this.settingsModal.dnsSelZone      = r.zones?.[0]?.domain || '';
        this.settingsModal.showAddZone     = false;
        this.settingsModal.showAddRecord   = false;
        this.settingsModal.zoneForm        = {domain:'',ip:''};
        this.settingsModal.recordForm      = {host:'@',type:'A',value:'',ttl:'3600'};
        this.settingsModal.modsecInstalled = r.modsec_installed;
        this.settingsModal.connectorLoaded = r.connector_loaded;
        this.settingsModal.engineState     = r.engine_state    || '';
        this.settingsModal.webserverName   = r.webserver_name  || 'nginx';
        this.settingsModal.webserverStatus = r.webserver_status || r.nginx_status || '';
        this.settingsModal.ddnsStatus      = {enabled:r.enabled||false,current_ip:r.current_ip||'',interval:r.interval||300};
        this.settingsModal.ddnsLog         = r.log            || '';
        this.settingsModal.showAddDomain   = false;
        this.settingsModal.ddnsForm        = {provider:'cloudflare',email:'',domain:'',api_token:'',api_limit:false};
        this.settingsModal.rcData          = {imap_host:r.imap_host||'',smtp_host:r.smtp_host||'',smtp_port:r.smtp_port||'587',skin:r.skin||'elastic',db_dsn:r.db_dsn||'',skins:r.skins||[],current_php:r.current_php||'',php_versions:r.php_versions||[],port:r.port||'8083',rc_dir:r.rc_dir||'',logs:r.logs||''};
      } else {
        toast(r.error || 'Failed to load settings', 'error');
      }
      if (m.id === 'anubis') await this.bpAppLoad();
      if (m.id === 'ffmpeg') {
        this.settingsModal.ffmpegVersions = [];
        Alpine.store('vp').ffmpegDetail = {show:false, version:'', path:'', full_command:'', command:''};
        await this.loadFfmpegVersions();
      }
      if (m.id === 'fail2ban') {
        this.f2bWebsiteJails = []; this.f2bServerJails = []; this.f2bServerPresets = [];
        this.f2bWebsiteForm = {show:false, saving:false, site:'', mode:'anti-cc', port:'80,443', maxretry:30, findtime:300, bantime:600};
        this.f2bServerForm  = {show:false, saving:false, server:'sshd', port:'22', maxretry:30, findtime:300, bantime:600};
        await Promise.all([this.loadF2bWebsiteJails(), this.loadF2bServerJails(), this.loadF2bServerPresets(), this.loadWebsitesForF2b()]);
      }
    },

    async loadWebsitesForF2b() {
      const r = await get('/api/websites');
      this.websitesForF2b = r.ok ? (r.sites || []).map(s => s.domain) : [];
    },

    async loadF2bWebsiteJails() {
      const r = await get('/api/security/fail2ban/website-jails');
      if (r.ok) this.f2bWebsiteJails = (r.jails || []).map(j => ({...j, _showIps:false, _bannedIps:[]}));
    },

    async loadF2bServerJails() {
      const r = await get('/api/security/fail2ban/server-jails');
      if (r.ok) this.f2bServerJails = (r.jails || []).map(j => ({...j, _showIps:false, _bannedIps:[]}));
    },

    async loadF2bServerPresets() {
      const r = await get('/api/security/fail2ban/server-presets');
      if (r.ok) this.f2bServerPresets = r.presets || [];
    },

    f2bOnServerChange() {
      const preset = this.f2bServerPresets.find(p => p.id === this.f2bServerForm.server);
      if (preset) this.f2bServerForm.port = preset.default_port;
    },

    async createF2bWebsiteJail() {
      const f = this.f2bWebsiteForm;
      if (!f.site) { toast('Select a site', 'error'); return; }
      f.saving = true;
      const r = await post('/api/security/fail2ban/website-jails', {
        site: f.site, mode: f.mode, port: f.port,
        maxretry: f.maxretry, findtime: f.findtime, bantime: f.bantime,
      });
      f.saving = false;
      if (r.ok) { toast('Jail created', 'success'); f.show = false; await this.loadF2bWebsiteJails(); }
      else toast(r.error || 'Failed to create jail', 'error');
    },

    async createF2bServerJail() {
      const f = this.f2bServerForm;
      f.saving = true;
      const r = await post('/api/security/fail2ban/server-jails', {
        server: f.server, port: f.port,
        maxretry: f.maxretry, findtime: f.findtime, bantime: f.bantime,
      });
      f.saving = false;
      if (r.ok) { toast('Jail created', 'success'); f.show = false; await this.loadF2bServerJails(); }
      else toast(r.error || 'Failed to create jail', 'error');
    },

    async deleteF2bWebsiteJail(name) {
      if (!confirm('Delete this jail? This stops protecting the site until recreated.')) return;
      const r = await del('/api/security/fail2ban/website-jails/' + encodeURIComponent(name));
      if (r.ok) { toast('Jail deleted', 'success'); await this.loadF2bWebsiteJails(); }
      else toast(r.error || 'Failed to delete', 'error');
    },

    async deleteF2bServerJail(name) {
      if (!confirm('Delete this jail?')) return;
      const r = await del('/api/security/fail2ban/server-jails/' + encodeURIComponent(name));
      if (r.ok) { toast('Jail deleted', 'success'); await this.loadF2bServerJails(); }
      else toast(r.error || 'Failed to delete', 'error');
    },

    async loadF2bBannedIps(jail) {
      jail._showIps = !jail._showIps;
      if (!jail._showIps) return;
      const r = await get('/api/security/fail2ban');
      if (r.ok) {
        const match = (r.jails || []).find(j => j.name === jail.name);
        jail._bannedIps = match ? match.banned_ips : [];
      }
    },

    async unbanF2bIp(jail, ip) {
      const r = await post('/api/security/fail2ban/unban', {ip, jail: jail.name});
      if (r.ok) {
        toast('IP unbanned', 'success');
        jail._bannedIps = (jail._bannedIps || []).filter(x => x !== ip);
        jail.currently_banned = Math.max(0, (jail.currently_banned || 1) - 1);
      } else {
        toast(r.error || 'Failed to unban', 'error');
      }
    },

    async loadFfmpegVersions() {
      const r = await get('/api/modules/ffmpeg/versions');
      if (r.ok) this.settingsModal.ffmpegVersions = r.versions || [];
    },

    async ffmpegInstall(version) {
      const r = await post(`/api/modules/ffmpeg/versions/${version}/install`, {});
      if (!r.ok) { toast(r.error || 'Install failed', 'error'); return; }
      this.jobModal = {show:true, title:`Installing: ffmpeg ${version}`, lines:[], done:false, success:false, action:'install', installedVer:'', message:''};
      this._followJob(r.job_id, (d) => {
        toast(d.success ? `ffmpeg ${version} installed` : 'Install failed -- check the log', d.success ? 'success' : 'error');
        this.loadFfmpegVersions();
      });
    },

    async ffmpegUninstall(version) {
      if (!confirm(`Uninstall ffmpeg ${version}? This removes /www/server/ffmpeg/ffmpeg-${version} and its command alias.`)) return;
      const r = await post(`/api/modules/ffmpeg/versions/${version}/uninstall`, {});
      if (r.ok) { toast(`ffmpeg ${version} removed`, 'success'); await this.loadFfmpegVersions(); }
      else toast(r.error || 'Uninstall failed', 'error');
    },

    async ffmpegResetAll() {
      if (!confirm('Remove ALL ffmpeg versions and command aliases? This also clears any leftover state from an interrupted install.')) return;
      const r = await post('/api/modules/ffmpeg/reset', {});
      if (r.ok) {
        toast('ffmpeg manager fully reset', 'success');
        await this.loadFfmpegVersions();
        await this.load();
      } else {
        toast(r.error || 'Reset failed', 'error');
      }
    },

    async ffmpegShowDetail(version) {
      const r = await get(`/api/modules/ffmpeg/versions/${version}/detail`);
      if (r.ok) Alpine.store('vp').ffmpegDetail = {show:true, version, ...r};
      else toast(r.error || 'Failed to load detail', 'error');
    },

    async settingsControl(action) {
      const m = this.settingsModal.mod;
      if (!m) return;
      const r = await post('/api/modules/'+m.id+'/control', {action});
      if (r.ok) {
        this.settingsModal.status = r.status || '';
        // Also update the modules list status
        const mod = this.modules.find(x => x.id === m.id);
        if (mod) mod.svcStatus = r.status || '';
        toast(action+' '+m.name, 'success');
      } else toast(r.error||'Failed','error');
    },

    async settingsSaveConfig() {
      const sm = this.settingsModal;
      if (!sm.confPath || !sm.confContent) return;
      sm.saving = true;
      const r = await post('/api/modules/'+sm.mod.id+'/settings', {
        action: 'save_config',
        conf_path: sm.confPath,
        content: sm.confContent,
      });
      sm.saving = false;
      if (r.ok) { sm.confChanged=false; toast('Saved & reloaded','success'); }
      else toast(r.error||'Save failed','error');
    },

    async settingsSaveOptimization() {
      const sm = this.settingsModal;
      sm.saving = true;
      const r = await post('/api/modules/'+sm.mod.id+'/settings', {
        action: 'save_optimization',
        optimization: sm.optimization,
      });
      sm.saving = false;
      toast(r.ok?'Optimization saved':'Failed: '+(r.error||''), r.ok?'success':'error');
    },

    // Redis "Set Persistence": no dedicated backend action exists, so patch
    // the keys into redis.conf (loaded by the settings call) and save it via
    // the generic save_config action - that one restarts Redis and restores
    // the previous file if Redis does not come back.
    async redisSavePersistence(keys) {
      const sm = this.settingsModal;
      if (!sm.confPath || !sm.confContent) { toast('redis.conf was not loaded - reopen the settings','error'); return; }
      const p = sm.persistence || {};
      const vals = {};
      for (const k of keys) {
        let v = k === 'appendonly' ? p.aof_enabled : p[k];
        v = String(v == null ? '' : v).trim();
        if (k === 'dir' && !/^\/[^\s"'\\]*$/.test(v)) { toast('Storage path must be an absolute path without spaces or quotes','error'); return; }
        if (k === 'appendonly' && !['yes','no'].includes(v)) { toast('Invalid append-only value','error'); return; }
        if (k === 'appendfsync' && !['always','everysec','no'].includes(v)) { toast('Invalid appendfsync value','error'); return; }
        vals[k] = v;
      }
      if (vals.dir && !confirm('Move Redis persistence to '+vals.dir+'?\n\nThe directory must already exist and be writable by the redis user; existing dump/AOF files are NOT moved. Redis restarts now.')) return;
      let txt = sm.confContent;
      for (const [k, v] of Object.entries(vals)) {
        const re = new RegExp('^[ \\t]*' + k + '[ \\t]+[^\\n]*$', 'm');
        const reC = new RegExp('^[ \\t]*#[ \\t]*' + k + '[ \\t]+[^\\n]*$', 'm');
        const line = k + ' ' + v;
        if (re.test(txt)) txt = txt.replace(re, line);
        else if (reC.test(txt)) txt = txt.replace(reC, line);
        else txt = txt.replace(/\s*$/, '\n' + line + '\n');
      }
      sm.saving = true;
      const r = await post('/api/modules/'+sm.mod.id+'/settings', {action:'save_config', conf_path: sm.confPath, content: txt});
      sm.saving = false;
      if (r.ok) { sm.confContent = txt; toast(r.message || 'Persistence saved, Redis restarted','success'); }
      else toast(r.error || 'Save failed','error');
    },

    // Port tab: MySQL/MariaDB use save_optimization {port}. pure-ftpd has no
    // backend port action; on RHEL its port is the "Bind" line of
    // pure-ftpd.conf, which the generic save_config action can write. On
    // Debian the port lives in /etc/pure-ftpd/conf/Bind, which no endpoint
    // edits.
    async settingsSavePort() {
      const sm = this.settingsModal;
      const port = parseInt(sm.port, 10);
      if (!(port > 0 && port < 65536)) { toast('Port must be 1-65535','error'); return; }
      const id = sm.mod?.id || 'mysql';
      let r;
      sm.saving = true;
      if (id === 'pure-ftpd' || id === 'pure_ftpd') {
        const re = /^([ \t]*Bind[ \t]+)([^\n,]*,)?\d+[ \t]*$/m;
        if (!sm.confContent || !re.test(sm.confContent)) {
          sm.saving = false;
          toast('This server keeps the FTP port in /etc/pure-ftpd/conf/Bind, which the panel cannot edit yet - change it there and restart pure-ftpd','error');
          return;
        }
        const txt = sm.confContent.replace(re, (m0, a, b) => a + (b || '') + port);
        r = await post('/api/modules/'+id+'/settings', {action:'save_config', conf_path: sm.confPath, content: txt});
        if (r.ok) sm.confContent = txt;
      } else {
        r = await post('/api/modules/'+id+'/settings', {action:'save_optimization', optimization:{port:String(port)}});
      }
      sm.saving = false;
      toast(r.ok ? (r.message || 'Port updated') : (r.error || 'Failed'), r.ok ? 'success' : 'error');
    },

    async settingsPmaSetPort() {
      const sm = this.settingsModal;
      const r = await post('/api/modules/phpmyadmin/settings', {
        action: 'pma_set_port', port: sm.port,
      });
      toast(r.ok?'Port updated. Access: http://YOUR-IP:'+sm.port:'Failed: '+(r.error||''), r.ok?'success':'error');
    },

    async settingsPmaSetPhp() {
      const sm = this.settingsModal;
      const r = await post('/api/modules/phpmyadmin/settings', {
        action: 'pma_set_php', php_version: sm.currentPhp,
      });
      toast(r.ok?'PHP version updated':'Failed: '+(r.error||''), r.ok?'success':'error');
    },

    async settingsSwitchVersion() {
      const sm = this.settingsModal;
      if (!sm.switchVer) { toast('Select a version first','error'); return; }
      const modName = sm.mod?.name || sm.mod?.id;
      if (!confirm(`Switch ${modName} to version ${sm.switchVer}? The service restarts during the switch.`)) return;
      const label   = `Switching ${modName} to v${sm.switchVer}`;
      const r = await post(`/api/modules/${sm.mod.id}/settings`, {
        action: 'switch_version', version: sm.switchVer,
      });
      if (!r.ok) { toast(r.error || 'Failed to start switch', 'error'); return; }
      sm.show = false;
      this.jobModal = {show:true, title:label, lines:[], done:false, success:false, action:'switch_version', installedVer:'', message:''};
      this._followJob(r.job_id, (d) => {
        this.jobModal.installedVer = d.installedVer || sm.switchVer;
        if (d.success) sm.version = d.installedVer || sm.switchVer;
        setTimeout(() => this.load(), 1200);
      });
    },

    // --- Anubis app window ------------------------------------------------------------
    bpApp:{st:null, log:[], busy:false, defaults:null, cust:true, mem:64, alertW:true, alertS:true, listsMsg:'', pick:''},
    async bpAppLoad(){
      const a=this.bpApp;
      const r=await get('/api/botprot/status');
      if(!r.ok){ toast(r.error||'Could not load bot protection','error'); return; }
      a.st=r; a.defaults={...r.settings.defaults}; a.cust=!!r.settings.customers_allowed; a.mem=r.settings.memory_mb;
      a.alertW=!!r.settings.alert_watchdog; a.alertS=!!r.settings.alert_selftest;
      const l=await get('/api/botprot/log'); a.log=l.ok?l.log:[];
    },
    bpOn(){ return (this.bpApp.st?.sites||[]).filter(x=>x.enabled); },
    bpSum(k){ return this.bpOn().reduce((n,x)=>n+((x.stats||{})[k]||0),0); },
    bpMemMB(){ return Math.round(this.bpOn().reduce((n,x)=>n+(x.memory||0),0)/1048576); },
    bpCandidates(){ return (this.bpApp.st?.sites||[]).filter(x=>!x.enabled && (x.webserver||'nginx')==='nginx'); },
    bpOpenSite(d){
      this.settingsModal.show=false;
      Alpine.$data(document.querySelector('[x-data="rootApp()"]')).go('websites');
      setTimeout(()=>{
        const w=Alpine.$data(document.querySelector('[x-data="websitesPage()"]'));
        const s=(w.sites||[]).find(x=>x.domain===d); if(!s) return;
        w.openDrawer(s); w.drawer.tab='botprot'; w.loadDrawerTab();
      },500);
    },
    async bpAppToggle(x){
      const a=this.bpApp; if(a.busy) return; a.busy=true;
      const r=await post('/api/botprot/site/'+x.domain,{enabled:!x.enabled});
      a.busy=false;
      if(r.need_realip){ toast('This website is behind Cloudflare: open it to set up the real visitor address first','warning'); this.bpOpenSite(x.domain); return; }
      toast(r.ok?(r.message||'Done'):(r.error||'Failed'), r.ok?'success':'error');
      this.bpAppLoad();
    },
    async bpAppSave(){
      const a=this.bpApp; a.busy=true;
      const r=await post('/api/botprot/settings',{customers_allowed:a.cust, memory_mb:+a.mem, alert_watchdog:a.alertW, alert_selftest:a.alertS, defaults:a.defaults});
      a.busy=false;
      if(!r.ok){ toast(r.error||'Failed','error'); return; }
      toast('Saved'+((r.turned_off||[]).length?': protection turned off on '+r.turned_off.join(', '):''),'success');
      this.bpAppLoad();
    },
    async bpAppRefreshLists(){
      const a=this.bpApp; a.busy=true; a.listsMsg='Downloading the address lists...';
      const r=await post('/api/botprot/lists/refresh',{});
      a.busy=false; a.listsMsg=r.ok?((r.messages||[]).join(' ')||'Lists checked.'):(r.error||'Failed');
      this.bpAppLoad();
    },
    bpListAge(t){ if(!t) return 'Bundled with the panel'; const h=Math.round((Date.now()/1000-t)/3600); return h<1?'Updated less than an hour ago':(h<48?'Updated '+h+' hours ago':'Updated '+Math.round(h/24)+' days ago'); },
    async p2sLoad() {
      this.settingsModal.p2s = Object.assign({}, this.settingsModal.p2s || {}, {loading: true});
      const r = await get('/api/php/php2shell');
      this.settingsModal.p2s = r.ok ? Object.assign(r, {loading: false}) : {loading: false, error: r.error || 'Could not read the PHP status'};
    },
    async p2sToggle(on) {
      if (!on && !confirm('Turn the PHP2Shell protection off?\n\nPHP2Shell is exploited in the wild and CVE-2026-115560 has no fix yet. Only turn it off if a website needs upload progress bars.')) return;
      this.settingsModal.p2s.busy = true;
      const r = await post('/api/php/php2shell', {enabled: on});
      if (!r.ok) { this.settingsModal.p2s.busy = false; toast(r.error || 'Failed', 'error', 8000); return; }
      this.settingsModal.p2s = Object.assign(r, {loading: false, busy: false});
      toast((on ? 'Protection on' : 'Protection off') + (r.changed && r.changed.length ? ' (' + r.changed.length + ' file(s) changed, PHP reloaded)' : ''), 'success');
      if (r.warnings && r.warnings.length) toast(r.warnings.join(' '), 'error', 10000);
    },
    p2sTone(st) { return {fixed: 'ok', check: 'warn', vulnerable: 'bad', nofix: 'bad'}[st] || 'warn'; },
    p2sLabel(st) { return {fixed: 'Fixed', check: 'Check updates', vulnerable: 'Vulnerable', nofix: 'No fix exists'}[st] || st; },
    settingsTabs(modId) {
      const tabs = {
        nginx:      ['service','config','optimization','switch_version','logs'],
        caddy:      ['service','caddyfile','global_opts','auto_https','logs'],
        nodejs:     ['service','switch_version','info'],
        apache2:    ['service','config','optimization','switch_version','logs'],
        openlitespeed:['service','config','optimization','switch_version','logs'],
        mysql:      ['service','config','storage','port','current_status','optimization','logs','slow_log'],
        mariadb:    ['service','config','port','optimization','logs','slow_log'],
        postgresql: ['service','config','logs'],
        mongodb:    ['service','config','logs'],
        redis:      ['service','switch_version','optimization','config','current_status','persistence','logs'],
        memcached:  ['service','config','switch_version','current_status','optimization'],
        ffmpeg:     ['ffmpeg_versions'],
        php:        ['service','php2shell','extensions','config','ini','fpm','upload_limit','timeout_limit','disabled_functions','load_average','session_config','slow_log','logs','phpinfo'],
        'pure-ftpd':['service','switch_version','users','port','config','logs'],
        fail2ban:   ['service','website_protection','server_protection','black_ip','white_ip','logs'],
        supervisor: ['service','config','logs'],
        clamav:     ['service','logs'],
        ddns:       ['ddns_domains','ddns_server','ddns_log'],
        bind9:      ['service','dns_zones','dns_records','dns_config','dns_private','switch_version','logs'],
        phpmyadmin: ['php_version','security'],
        roundcube:  ['rc_overview','rc_config','rc_php','rc_logs'],
        docker:     ['service','info'],
        modsecurity:['modsec_status'],
        anubis:     ['bp_overview','bp_sites','bp_lists','bp_defaults','bp_log'],
      };
      const labels = {
        service:'Service', config:'Config File', optimization:'Optimization',
        logs:'Error Log', php_version:'PHP Version', security:'Security',
        info:'Info', storage:'Storage Location', port:'Port',
        current_status:'Current Status', slow_log:'Slow Log',
        switch_version:'Switch Version', persistence:'Set Persistence',
        ffmpeg_versions:'Versions',
        extensions:'Install Extensions', ini:'Configuration File',
        fpm:'FPM Profile', phpinfo:'phpinfo', php2shell:'PHP2Shell',
        caddyfile:'Caddyfile', global_opts:'Global Options', auto_https:'Auto HTTPS',
        ddns_domains:'Domain List', ddns_server:'DDNS Server', ddns_log:'Log',
        dns_zones:'Zone List', dns_records:'DNS Records', dns_config:'Config', dns_private:'Private DNS',
        upload_limit:'Limit of Upload', timeout_limit:'Limit of Timeout',
        disabled_functions:'Disabled Functions', load_average:'Load Average',
        session_config:'Session Config', users:'User Management', rc_overview:'Overview', rc_config:'Mail Config', rc_php:'PHP Version', rc_logs:'Logs',
        website_protection:'Website Protection',
        server_protection:'Server Protection', black_ip:'Black IP', white_ip:'White IP',
        modsec_status:'Status',
        bp_overview:'Overview', bp_sites:'Protected websites', bp_lists:'Search engine lists', bp_defaults:'Defaults', bp_log:'Activity log',
      };
      const icons = {
        service:'tool', config:'file-text', optimization:'zap', logs:'clipboard',
        php_version:'database', security:'lock', info:'info', storage:'hard-drive',
        port:'power', current_status:'bar-chart', slow_log:'clock',
        switch_version:'refresh', persistence:'disc', extensions:'puzzle',
        ini:'settings', fpm:'monitor', phpinfo:'file-text',
        caddyfile:'file-text', global_opts:'globe', auto_https:'lock',
        ddns_domains:'globe', ddns_server:'monitor', ddns_log:'clipboard',
        dns_zones:'folder', dns_records:'edit', dns_config:'settings', dns_private:'lock',
        upload_limit:'upload', timeout_limit:'clock', disabled_functions:'ban',
        load_average:'trending-up', session_config:'key', users:'users', rc_overview:'globe', rc_config:'mail', rc_php:'database', rc_logs:'clipboard',
        website_protection:'shield', server_protection:'shield', php2shell:'shield',
        black_ip:'ban', white_ip:'check', modsec_status:'', bp_overview:'shield', bp_sites:'globe', bp_lists:'search', bp_defaults:'sliders', bp_log:'clipboard',
      };
      return (tabs[modId]||['service']).map(t => ({id:t, label:labels[t]||t, icon:icons[t]||'settings'}));
    },
  }, vpAppsMixin());
}

// --- FIREWALL -------------------------------------------------------------------
function firewallPage() {
  return {
    rules: [], status: '', showAdd: false, backend: '', fwError: '', loaded: false, installing: false,
    form: {port:'', protocol:'tcp', action:'allow', comment:''},

    async installFw() {
      this.installing = true;
      const r = await post('/api/firewall/install', {});
      this.installing = false;
      if (r.ok) toast('Firewall installed (still off). Allowed ports: ' + (r.allowed_ports||[]).join(', '), 'success', 6000);
      else toast(r.error || 'Install failed', 'error');
      await this.load();
    },

    async init() { await this.load(); if (!vpOnce(this, 'init')) return; document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="firewall") this.load(); }); },

    async load() {
      const r = await get('/api/firewall');
      if (r.ok) {
        this.rules   = r.rules  || [];
        this.status  = r.status || '';
        this.backend = r.backend || '';
        this.fwError = r.backend ? (r.error || '') : '';
      } else if (r.error) this.fwError = r.error;
      this.loaded = true;
    },

    get backendLabel() { return this.backend === 'firewalld' ? 'firewalld' : this.backend === 'ufw' ? 'UFW' : 'No firewall manager'; },

    // The backend refuses to block/delete the rule that keeps SSH or the
    // panel port reachable unless the request carries force=true.
    _fwNeedsForce(r) { return !!(r && !r.ok && /force=true/.test(String(r.error || ''))); },

    async add() {
      if (!String(this.form.port).trim()) { toast('Port required','error'); return; }
      const body = {...this.form, port:String(this.form.port).trim()};
      let r = await post('/api/firewall/rules', body);
      if (this._fwNeedsForce(r) && confirm(String(r.error).replace(/\s*Send force=true to override\.?/, '') + '\n\nAdd the rule anyway? You may lose access to SSH or this panel.')) {
        r = await post('/api/firewall/rules', {...body, force:true});
      } else if (this._fwNeedsForce(r)) return;
      if (r.ok) { toast('Rule added','success'); this.showAdd=false; await this.load(); }
      else toast(r.error||'Failed','error');
    },

    async del(num) {
      if (!confirm('Delete firewall rule #'+num+'?')) return;
      const n = parseInt(num,10);
      let r = await del(`/api/firewall/rules/${n}`);
      if (this._fwNeedsForce(r)) {
        if (!confirm(String(r.error).replace(/\s*Send force=true to override\.?/, '') + '\n\nDelete it anyway? You may lose access to SSH or this panel.')) return;
        r = await del(`/api/firewall/rules/${n}?force=1`);
      }
      if (r.ok) { toast('Rule removed','success'); await this.load(); }
      else { toast(r.error||'Failed to remove rule','error'); await this.load(); }
    },

    async toggleFirewall(enable) {
      if (!enable && !confirm('Disable the firewall? All ports become reachable.')) return;
      const r = await post('/api/firewall/toggle', {enable});
      if (r.ok) { toast(enable?'Firewall enabled':'Firewall disabled','success'); await this.load(); }
      else toast(r.error||'Failed','error');
    },
  };
}

// --- TERMINAL (xterm.js + WebSocket PTY) --------------------------------------
function terminalPage() {
  return {
    connected: false,
    term: null, fitAddon: null, ws: null,
    init() {
     try {
      // Alpine calls init() at page load for every (hidden) page; only build
      // the terminal and open the PTY socket once the Terminal page is
      // actually shown (x-effect calls init() again on navigation). Opening
      // it at load time hit the socket before login, so the first visit
      // always showed "[Connection closed]".
      if (vpActivePage() !== 'terminal') return;
      if (this.term) {
        if (!this.ws || this.ws.readyState > 1) this.reconnect();
        setTimeout(()=>this.fitAddon.fit(), 50);
        setTimeout(()=>this.fitAddon.fit(), 300);
        return;
      }
      this.term = new Terminal({
        cursorBlink: true,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 13,
        theme: { background: '#0d0e14', foreground: '#e2e8f0', cursor: '#7c8af7' },
        scrollback: 5000,
      });
      this.fitAddon = new FitAddon.FitAddon();
      this.term.loadAddon(this.fitAddon);
      this.term.open(this.$refs.term);
      this.connect();
      const doFit = () => {
        try {
          this.fitAddon.fit();
          this.sendResize();
        } catch(e) {}
      };
      // Refit repeatedly while layout settles
      setTimeout(doFit, 50);
      setTimeout(doFit, 200);
      setTimeout(doFit, 500);
      setTimeout(doFit, 1000);
      // Refit whenever the terminal container resizes (e.g. tab switch, sidebar toggle)
      const ro = new ResizeObserver(() => doFit());
      ro.observe(this.$refs.term);
      window.addEventListener('resize', doFit);
      this.term.onData(data => {
        if (this.ws && this.ws.readyState === WebSocket.OPEN) this.ws.send(data);
      });
      this.term.onResize(() => this.sendResize());
     } catch(e) { console.error('Terminal init error:', e); }
    },
    sendResize() {
      if (this.ws && this.ws.readyState === WebSocket.OPEN && this.term) {
        const {cols, rows} = this.term;
        this.ws.send('\x00RESIZE\x00' + cols + ',' + rows);
      }
    },
    connect() {
      const proto = location.protocol === 'https:' ? 'wss' : 'ws';
      this.ws = new WebSocket(`${proto}://${location.host}/ws/terminal`);
      this.ws.onopen = () => {
        this.connected = true;
        setTimeout(() => this.sendResize(), 200);
      };
      this.ws.onmessage = (ev) => { if (this.term) this.term.write(ev.data); };
      this.ws.onclose = () => {
        this.connected = false;
        if (this.term) this.term.write('\r\n\x1b[31m[Connection closed]\x1b[0m\r\n');
      };
      this.ws.onerror = () => { this.connected = false; };
    },
    reconnect() {
      if (this.ws) { try { this.ws.close(); } catch(e){} }
      if (this.term) this.term.clear();
      this.connect();
    },
  };
}
// --- BACKUPS --------------------------------------------------------------------
function backupsPage() {
  return {
    tab:'sites', cloudConfig:{connected:false},
    sb: {sites:[], databases:[], cloud:{connected:false, bucket:''}, scheduler_active:true}, sbLoaded:false, sbRunning:{},
    schedModal: {show:false, domain:'', s:{}, dbMode:'auto', dbs:[], detected:[], excludes:'', err:'', saving:false},
    siteBk: {show:false, domain:'', items:[], loading:false}, cloudForm:{provider:'aws',region:'us-east-1',endpoint_url:'',access_key:'',secret_key:'',bucket:''}, cloudSaving:false, cloudList:[],
    backups: [], info: {websites:[], databases:[], mysql:false, webroot:'/www/wwwroot'},
    creating: '',
    jobModal:     {show:false, title:'', lines:[], done:false, success:false, error:''},
    restoreModal: {show:false, name:'', type:'', target:'', customPath:'', files:true, databases:true, dbs:[], path:''},
    showUpload:   false, uploadFile:null, uploadType:'website', uploadTarget:'',
    uploading:    false,
    form: {website:{domain:''}, db:{name:''}},
    storageTargets: [], rcloneInstalled: false, rcloneInstalling: false,
    targetForm: {show:false}, targetSaving: false, browse: {show:false, id:'', name:'', files:[], loading:false},
    pb: {settings:{enabled:false, hour:2, keep:14, target:'', keep_remote:30}, backups:[], targets:[]},

    async loadTargets() {
      const r = await get('/api/storage/targets');
      if (r.ok) { this.storageTargets = r.targets; this.rcloneInstalled = r.rclone_installed; }
    },
    openTarget(type, t) {
      this.targetForm = t ? Object.assign({show:true, password:'', config:''}, JSON.parse(JSON.stringify(t)))
        : {show:true, type, id:'', name:'', host:'', port:21, username:'', password:'', tls:true, passive:true,
           config:'', prefix:'vortexpanel-backups'};
      if (type === 'rclone') this.loadTargets();
    },
    async saveTarget() {
      const f = this.targetForm; this.targetSaving = true;
      const body = {type:f.type, name:f.name, prefix:f.prefix, host:f.host, port:f.port, username:f.username,
                    password:f.password, tls:f.tls, passive:f.passive, config:f.config};
      const r = f.id ? await put('/api/storage/targets/' + f.id, body) : await post('/api/storage/targets', body);
      if (!r.ok) { this.targetSaving = false; toast(r.error || 'Failed', 'error'); return; }
      const t = await post('/api/storage/targets/' + r.target.id + '/test', {});
      this.targetSaving = false;
      toast(t.ok ? t.message : ('Saved, but the test failed: ' + t.error), t.ok ? 'success' : 'error', 8000);
      this.targetForm.show = false; await this.loadTargets(); await this.loadSites();
    },
    async testTarget(t) {
      toast('Testing ' + t.name + '...', 'info');
      const r = await post('/api/storage/targets/' + t.id + '/test', {});
      toast(r.ok ? r.message : r.error, r.ok ? 'success' : 'error', 8000);
    },
    async deleteTarget(t) {
      if (!confirm(`Remove the destination "${t.name}"? Files already there are not deleted.`)) return;
      const r = await del('/api/storage/targets/' + t.id);
      if (r.ok) { await this.loadTargets(); await this.loadSites(); } else toast(r.error || 'Failed', 'error');
    },
    async browseTarget(t) {
      this.browse = {show:true, id:t.id, name:t.name, files:[], loading:true};
      const r = await get('/api/storage/targets/' + t.id + '/files');
      this.browse.loading = false;
      if (r.ok) this.browse.files = r.files; else toast(r.error || 'Failed', 'error');
    },
    async _storageJob(jid, title) {
      this.jobModal = {show:true, title, lines:[], done:false, success:false, error:''};
      await new Promise(res => vpPollJob('/api/storage/job/' + jid, j => { this.jobModal.lines = j.lines || []; },
        j => { this.jobModal.done = true; this.jobModal.success = !!j.success && !j.error;
               if (j.error) this.jobModal.lines.push('Failed: ' + j.error); res(); }, {interval: 1000, maxMisses: 30}));
    },
    async fetchFromTarget(name) {
      const r = await post('/api/storage/targets/' + this.browse.id + '/fetch', {name});
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      await this._storageJob(r.job_id, 'Copying ' + name + ' to this server');
      await this.load(); if (name.startsWith('panel_')) await this.loadPanelBackups();
    },
    async deleteTargetFile(name) {
      if (!confirm('Delete ' + name + ' from ' + this.browse.name + '?')) return;
      const r = await del('/api/storage/targets/' + this.browse.id + '/files/' + encodeURIComponent(name));
      if (r.ok) await this.browseTarget({id:this.browse.id, name:this.browse.name}); else toast(r.error || 'Failed', 'error');
    },
    async installRclone() {
      this.rcloneInstalling = true;
      const r = await post('/api/storage/rclone/install', {});
      if (r.ok) await this._storageJob(r.job_id, 'Installing rclone');
      this.rcloneInstalling = false; await this.loadTargets();
    },
    async loadPanelBackups() {
      const r = await get('/api/panel-backup');
      if (r.ok) this.pb = {settings:r.settings, backups:r.backups, targets:r.targets};
    },
    async savePanelBackupSettings() {
      const r = await put('/api/panel-backup/settings', this.pb.settings);
      toast(r.ok ? 'Schedule saved' : (r.error || 'Failed'), r.ok ? 'success' : 'error');
    },
    async createPanelBackup() {
      const r = await post('/api/panel-backup/create', {upload: !!this.pb.settings.target});
      if (r.ok) toast('Panel backup created' + (r.upload ? ' (' + r.upload + ')' : ''), r.upload && r.upload !== 'uploaded' ? 'error' : 'success', 6000);
      else toast(r.error || 'Failed', 'error');
      await this.loadPanelBackups();
    },
    async restorePanelBackup(name) {
      const acc = confirm('Restore accounts and passwords too?\n\nOK = settings AND accounts (passwords, 2FA, API keys)\nCancel = settings only');
      if (!confirm(`Restore ${name}? The current state is saved first, and the panel restarts.`)) return;
      const r = await post('/api/panel-backup/' + name + '/restore', {settings:true, accounts:acc});
      if (r.ok) toast(`Restored ${r.restored} files. The panel restarts now - reload in a few seconds.`, 'success', 9000);
      else toast(r.error || 'Failed', 'error');
    },
    async deletePanelBackup(name) {
      if (!confirm('Delete ' + name + '?')) return;
      const r = await del('/api/panel-backup/' + name);
      if (r.ok) await this.loadPanelBackups();
    },
    async uploadPanelBackup(ev) {
      const f = ev.target.files[0]; if (!f) return;
      const fd = new FormData(); fd.append('file', f);
      const r = await fetch('/api/panel-backup/upload', {method:'POST', body:fd}).then(x => x.json()).catch(() => ({ok:false}));
      toast(r.ok ? 'Uploaded' : (r.error || 'Upload failed'), r.ok ? 'success' : 'error');
      ev.target.value = ''; await this.loadPanelBackups();
    },

    async init() {
      await Promise.all([this.load(), this.loadInfo(), this.loadSites(), this.loadCloudConfig()]);
      if (!vpOnce(this, 'init')) return;
      document.addEventListener("vortex-logged-in", () => { this.init(); });
      window.addEventListener("vp:page", (e) => { if(e.detail==="backups") { this.load(); this.loadSites(); } });
    },

    // --- Website backups (files + databases, schedules, cloud) ---
    async loadSites() {
      const r = await get('/api/backups/sites');
      if (r.ok) { this.sb = r; this.sbLoaded = true; }
    },
    schedText(s) {
      const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
      if (s.frequency === 'hourly') return 'Every ' + s.every_hours + (s.every_hours > 1 ? ' hours' : ' hour');
      if (s.frequency === 'weekly') return 'Weekly, ' + days[s.weekday] + ' ' + s.time;
      if (s.frequency === 'monthly') return 'Monthly, day ' + s.monthday + ' ' + s.time;
      return 'Daily at ' + s.time;
    },
    async runSiteBackup(site) {
      this.sbRunning = {...this.sbRunning, [site.domain]: true};
      const r = await post('/api/backups/sites/' + encodeURIComponent(site.domain) + '/run', {});
      if (!r.ok) { this.sbRunning = {...this.sbRunning, [site.domain]: false}; toast(r.error || 'Failed', 'error'); return; }
      this.jobModal = {show:true, title:'Backing up ' + site.domain, lines:[], done:false, success:false, error:''};
      vpPollJob(`/api/backups/job/${r.job_id}`,
        (j) => { this.jobModal.lines = j.lines || []; },
        async (j) => {
          this.sbRunning = {...this.sbRunning, [site.domain]: false};
          const lines = [...(this.jobModal.lines || [])];
          if (j.error) lines.push('Error: ' + j.error);
          this.jobModal = {...this.jobModal, lines, done:true, success:!!j.success, error:j.error || ''};
          await Promise.all([this.loadSites(), this.load()]);
        });
    },
    openSchedule(site) {
      const s = JSON.parse(JSON.stringify(site.schedule));
      this.schedModal = {show:true, domain:site.domain, s, dbMode: site.databases_auto ? 'auto' : 'pick',
                         dbs: site.databases_auto ? [...site.detected] : [...(s.databases || [])],
                         detected: site.detected || [], excludes: (s.excludes || []).join('\n'), err:'', saving:false};
    },
    async saveSchedule() {
      const m = this.schedModal;
      const body = Object.assign({}, m.s, {databases: m.dbMode === 'auto' ? null : m.dbs, excludes: m.excludes});
      m.saving = true; m.err = '';
      const r = await put('/api/backups/sites/' + encodeURIComponent(m.domain) + '/schedule', body);
      m.saving = false;
      if (!r.ok) { m.err = r.error || 'Could not save'; return; }
      m.show = false;
      toast(m.s.enabled ? 'Schedule saved - next backup ' + fmtDate(r.next_run) : 'Saved', 'success');
      await this.loadSites();
    },
    async openSiteBackups(site) {
      this.siteBk = {show:true, domain:site.domain, items:[], loading:true};
      const r = await get('/api/backups/sites/' + encodeURIComponent(site.domain) + '/backups');
      this.siteBk.loading = false;
      if (r.ok) this.siteBk.items = r.backups || [];
      else toast(r.error || 'Failed', 'error');
    },

    async load() {
      const r = await get('/api/backups');
      if (r.ok) this.backups = r.backups || [];
    },

    async loadInfo() {
      const r = await get('/api/backups/info');
      if (r.ok) this.info = r;
    },
    async loadCloudConfig() {
      const r = await get('/api/backups/cloud/config');
      if (r.ok) { this.cloudConfig = r; if (r.config) this.cloudForm = {...this.cloudForm, ...r.config}; }
    },
    async saveCloudConfig() {
      this.cloudSaving = true;
      const r = await put('/api/backups/cloud/config', this.cloudForm);
      this.cloudSaving = false;
      if (r.ok) { toast('Connected to cloud storage','success'); await this.loadCloudConfig(); await this.loadCloudList(); }
      else toast(r.error||'Connection failed','error');
    },
    async disconnectCloud() {
      if (!confirm('Disconnect cloud storage? Local config will be removed.')) return;
      const r = await del('/api/backups/cloud/config');
      if (r.ok) { toast('Disconnected','success'); this.cloudConfig={connected:false}; this.cloudList=[]; }
      else toast(r.error||'Failed','error');
    },
    async loadCloudList() {
      if (!this.cloudConfig.connected) return;
      const r = await get('/api/backups/cloud/list');
      if (r.ok) this.cloudList = r.items || [];
    },
    async uploadToCloud(name) {
      const r = await post('/api/backups/cloud/upload/'+encodeURIComponent(name), {});
      if (r.ok) { toast('Upload started','success'); setTimeout(()=>this.loadCloudList(), 3000); }
      else toast(r.error||'Failed','error');
    },
    async downloadFromCloud(name) {
      const r = await post('/api/backups/cloud/download/'+encodeURIComponent(name), {});
      if (r.ok) { toast('Downloaded to server','success'); await this.load(); }
      else toast(r.error||'Failed','error');
    },
    async deleteCloudBackup(name) {
      if (!confirm('Delete '+name+' from cloud storage?')) return;
      const r = await del('/api/backups/cloud/'+encodeURIComponent(name));
      if (r.ok) { toast('Deleted','success'); await this.loadCloudList(); }
      else toast(r.error||'Failed','error');
    },

    async createBackup(type, domain, dbName) {
      this.creating = type;
      const r = await post('/api/backups/create', {type, domain, database:dbName});
      if (!r.ok) { this.creating=''; toast(r.error||'Failed','error'); return; }
      this.jobModal = {show:true, title:`Creating ${type} backup…`, lines:[], done:false, success:false, error:''};
      vpPollJob(`/api/backups/job/${r.job_id}`,
        (j) => { this.jobModal.lines = j.lines || []; },
        async (j) => {
          this.creating='';
          const lines = [...(this.jobModal.lines||[])];
          if (j.error) lines.push('Error: '+j.error);
          this.jobModal = {...this.jobModal, lines, done:true, success:!!j.success, error:j.error||''};
          if (j.success) await this.load(); else toast(j.error||'Backup failed','error');
        });
    },

    downloadBackup(name) {
      window.location.href = `/api/backups/download/${encodeURIComponent(name)}`;
    },

    async openRestore(b) {
      if (/^site_.+_\d{8}_\d{6}\.tar\.gz$/.test(b.name)) {
        // files + databases archive
        let dbs = b.databases, path = b.path;
        if (!dbs) {
          const dom = b.name.replace(/^site_/, '').replace(/_\d{8}_\d{6}\.tar\.gz$/, '').replace(/^wildcard\./, '*.');
          const r = await get('/api/backups/sites/' + encodeURIComponent(dom) + '/backups');
          const it = r.ok ? (r.backups || []).find(x => x.name === b.name) : null;
          dbs = it ? it.databases : []; path = it ? it.path : '';
        }
        this.siteBk.show = false;
        this.restoreModal = {show:true, name:b.name, type:'site', target:'', customPath:'', files:true, databases:(dbs||[]).length>0, dbs:dbs||[], path:path||''};
        return;
      }
      let type = b.name.includes('database')||b.name.endsWith('.sql.gz') ? 'database' : 'website';
      this.restoreModal = {show:true, name:b.name, type, target:'', customPath:'', files:true, databases:true, dbs:[], path:''};
    },

    async doRestore() {
      const target = this.restoreModal.customPath || this.restoreModal.target;
      if (this.restoreModal.type==='database' && !target) { toast('Enter a database name','error'); return; }
      if (this.restoreModal.type==='site' && !this.restoreModal.files && !this.restoreModal.databases) { toast('Choose files, databases or both','error'); return; }
      if (!confirm(`Restore "${this.restoreModal.name}"? This will overwrite existing data.`)) return;
      this.restoreModal.show = false;
      const r = this.restoreModal.type === 'site'
        ? await post('/api/backups/sites/restore', {name:this.restoreModal.name, files:this.restoreModal.files, databases:this.restoreModal.databases, target: this.restoreModal.files ? this.restoreModal.customPath : ''})
        : await post('/api/backups/restore', {name:this.restoreModal.name, type:this.restoreModal.type, target});
      if (!r.ok) { toast(r.error||'Failed','error'); return; }
      this.jobModal = {show:true, title:'Restoring…', lines:[], done:false, success:false, error:''};
      vpPollJob(`/api/backups/job/${r.job_id}`,
        (j) => { this.jobModal.lines = j.lines||[]; },
        (j) => {
          const lines = [...(this.jobModal.lines||[])];
          if (j.error) lines.push('Error: '+j.error);
          this.jobModal = {...this.jobModal, lines, done:true, success:!!j.success, error:j.error||''};
          if (j.success) toast('Restored!','success'); else toast(j.error||'Restore failed','error');
        });
    },

    handleDrop(e) {
      const f = e.dataTransfer.files[0];
      if (f) { this.uploadFile=f; this.uploadType=f.name.includes('.sql')?'database':'website'; }
    },

    async doUpload() {
      if (!this.uploadFile) { toast('Select a file','error'); return; }
      const fd = new FormData();
      fd.append('file', this.uploadFile);
      fd.append('type', this.uploadType);
      fd.append('target', this.uploadTarget);
      this.uploading = true;
      try {
        const resp = await fetch('/api/backups/upload', {method:'POST', body:fd});
        const r = await resp.json();
        if (r.ok) { toast(r.message||'Upload complete','success'); this.showUpload=false; await this.load(); }
        else toast(r.error||'Failed','error');
      } catch(e) { toast('Upload failed: '+e.message,'error'); }
      this.uploading = false;
    },

    async del(name) {
      if (!confirm(`Delete backup "${name}"?`)) return;
      const r = await del(`/api/backups/${encodeURIComponent(name)}`);
      if (r.ok) { toast('Deleted','success'); await this.load(); }
      else toast(r.error||'Delete failed','error');
    },

    fmtSize: fmtBytes, fmtDate,
  };
}

// --- DNS ------------------------------------------------------------------------
function dnsPage() {
  return {
    zones: [], selZone: null, records: [],
    showAddZone: false, showAddRecord: false,
    zoneForm:  {domain:'', ip:''},
    recForm:   {type:'A', name:'', value:'', ttl:'3600'},

    async init() { await this.loadZones(); if (!vpOnce(this, 'init')) return; document.addEventListener("vortex-logged-in", () => { this.init(); }); },

    async loadZones() {
      const r = await get('/api/dns/zones');
      if (r.ok) this.zones = r.zones || [];
    },

    async addZone() {
      const r = await post('/api/dns/zones', this.zoneForm);
      if (r.ok) { toast('Zone created','success'); this.showAddZone=false; await this.loadZones(); }
      else toast(r.error||'Failed','error');
    },

    async delZone(z) {
      if (!confirm(`Delete zone ${z.domain}?`)) return;
      const r = await del(`/api/dns/zones/${z.domain}`);
      if (r.ok) { toast('Deleted','success'); this.selZone=null; await this.loadZones(); }
      else toast(r.error||'Failed','error');
    },

    async selectZone(z) {
      this.selZone = z;
      const r = await get(`/api/dns/zones/${z.domain}/records`);
      if (r.ok) this.records = r.records || [];
    },

    async addRecord() {
      const r = await post(`/api/dns/zones/${this.selZone.domain}/records`, this.recForm);
      if (r.ok) { toast('Record added','success'); this.showAddRecord=false; await this.selectZone(this.selZone); }
      else toast(r.error||'Failed','error');
    },

    async delRecord(rec, idx) {
      if (!confirm('Delete this DNS record?')) return;
      const r = await post(`/api/dns/zones/${this.selZone.domain}/records/delete`, {index: rec.index ?? idx});
      if (r.ok) { toast('Deleted','success'); await this.selectZone(this.selZone); }
      else toast(r.error||'Failed','error');
    },
  };
}

// --- MAIL -----------------------------------------------------------------------
function mailPage() {
  return {
    status: {postfix:'', dovecot:''},
    domains: [], accounts: [],
    selDomain: '', showAddDomain: false, showAddAccount: false,
    domainForm:  {domain:''},
    accountForm: {user:'', pass:''},
    showResetPass:false, resetPassTarget:'', resetPassValue:'',
    tab:'mailboxes', dkimDomain:'', dkimRecord:'', dkimLoading:false, queueOutput:'', queueLoading:false,

    forwardingRules:[], showAddForward:false, forwardForm:{source:'',destination:''},
    logFilter:'mail', logLines:'100', logSearch:'', mailLogOutput:'', filteredMailLog:'',
    async init() { await this.loadStatus(); await this.loadDomains(); if (!vpOnce(this, 'init')) return; document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="mail") { this.loadStatus(); this.loadDomains(); } }); },

    settingUp: false, setupLog: [],
    async loadStatus() {
      const r = await get('/api/mail/status');
      if (r.ok) this.status = Object.assign(r, {checked: true});
    },
    async setupMail() {
      this.settingUp = true; this.setupLog = [];
      const r = await post('/api/mail/setup', {});
      this.settingUp = false;
      this.setupLog = (r.log || []).concat(r.error ? ['Error: ' + r.error] : []).concat(r.warning ? ['Note: ' + r.warning] : []);
      if (r.ok) toast('Mail server is set up', 'success'); else toast(r.error || 'Setup failed', 'error');
      await this.loadStatus();
    },

    async loadDomains() {
      const r = await get('/api/mail/domains');
      if (r.ok) this.domains = r.domains || [];
    },

    async addDomain() {
      const r = await post('/api/mail/domains', this.domainForm);
      if (r.ok) { toast((r.log || ['Domain added']).join('. '),'success'); this.showAddDomain=false; this.domainForm={domain:''}; await this.loadDomains(); }
      else toast(r.error||'Failed','error');
    },

    async loadAccounts(domain) {
      this.selDomain = domain;
      const r = await get(`/api/mail/accounts?domain=${encodeURIComponent(domain)}`);
      if (r.ok) this.accounts = r.accounts || [];
    },

    async addAccount() {
      let email = (this.accountForm.user||'').trim().toLowerCase();
      if (!email || !this.accountForm.pass) { toast('Email and password required','error'); return; }
      if (!email.includes('@')) email = email + '@' + this.selDomain;
      if (!email.endsWith('@'+this.selDomain)) { toast('Email must end with @'+this.selDomain, 'error'); return; }
      const r = await post('/api/mail/accounts', {email, password:this.accountForm.pass});
      if (r.ok) { toast('Account created','success'); this.showAddAccount=false; this.accountForm={user:'',pass:''}; await this.loadAccounts(this.selDomain); }
      else toast(r.error||'Failed','error');
    },

    async delAccount(email) {
      if (!confirm(`Delete ${email}?`)) return;
      const r = await del(`/api/mail/accounts/${encodeURIComponent(email)}`);
      if (r.ok) { toast('Deleted','success'); await this.loadAccounts(this.selDomain); }
      else toast(r.error||'Delete failed','error');
    },

    async loadQueue() { this.queueLoading=true; const r=await get('/api/mail/queue'); this.queueLoading=false; this.queueOutput=r.ok?(r.output||'Queue empty'):''; },
    async flushQueue() { const r=await post('/api/mail/queue/flush',{}); if(r.ok){toast('Flush requested','success'); await this.loadQueue();} else toast(r.error||'Failed','error'); },
    async resetPassword() { if(!this.resetPassValue){toast('Enter new password','error');return;} const r=await put('/api/mail/accounts/'+encodeURIComponent(this.resetPassTarget)+'/password',{password:this.resetPassValue}); if(r.ok){toast('Password updated','success');this.showResetPass=false;this.resetPassValue='';}else toast(r.error||'Failed','error'); },
    async loadForwarding() {
      const r = await get('/api/mail/forwarding?domain='+(this.selDomain||''));
      if (r.ok) this.forwardingRules = r.rules || [];
    },
    async addForwarding() {
      let source = (this.forwardForm.source||'').trim().toLowerCase();
      const dest = (this.forwardForm.destination||'').trim().toLowerCase();
      if (!source.includes('@')) source = source + '@' + this.selDomain;
      if (!source.includes('@') || !dest.includes('@')) { toast('Valid email addresses required','error'); return; }
      const r = await post('/api/mail/forwarding', {source, destination:dest});
      if (r.ok) { toast('Forwarding rule added','success'); this.showAddForward=false; this.forwardForm={source:'',destination:''}; await this.loadForwarding(); }
      else toast(r.error||'Failed','error');
    },
    async delForwarding(source) {
      if (!confirm('Remove forwarding for '+source+'?')) return;
      const r = await del('/api/mail/forwarding', {source});
      if (r.ok) { toast('Removed','success'); await this.loadForwarding(); }
      else toast(r.error||'Failed','error');
    },
    async loadMailLogs() {
      const r = await get('/api/mail/logs?which='+this.logFilter+'&lines='+(this.logLines||'100'));
      if (r.ok) { this.mailLogOutput = r.lines || 'No log entries'; this.filterMailLogs(); }
    },
    filterMailLogs() {
      const q = (this.logSearch||'').toLowerCase().trim();
      if (!q) { this.filteredMailLog = ''; return; }
      this.filteredMailLog = (this.mailLogOutput||'').split('\n').filter(l=>l.toLowerCase().includes(q)).join('\n') || 'No matching entries.';
    },
    async loadDkim() { if(!this.dkimDomain){toast('Select a domain','error');return;} this.dkimLoading=true; const r=await get('/api/mail/dkim/'+this.dkimDomain); this.dkimLoading=false; this.dkimRecord=r.ok?r.record:''; if(!r.ok) toast(r.error||'No DKIM key for this domain yet','error'); },
    async genDkim() { if(!this.dkimDomain){toast('Select a domain','error');return;} this.dkimLoading=true; const r=await post('/api/mail/dkim/'+this.dkimDomain,{}); this.dkimLoading=false; if(r.ok){this.dkimRecord=r.record;toast('DKIM generated','success');}else toast(r.error||'Failed','error'); },
    // ---- spam filter, limits, autoresponders, DNS records
    extras: {loaded:false}, xs: {spam:{}, limits:{}, allowText:'', blockText:''}, xsBusy:'', xsTimer:null,
    recs: {records:[]}, recsLoading:false,
    ar: {show:false, email:'', enabled:false, subject:'', body:'', start:'', end:'', days:3, busy:false},
    lim: {show:false, email:'', own:false, value:0, def:0},
    copyText(t) { copyText(t); },
    async loadExtras() {
      const r = await get('/api/mail/extras');
      if (!r.ok) return;
      this.extras = Object.assign(r, {loaded:true});
      if (!this.xsBusy) {
        const s = r.settings || {};
        this.xs = {spam: Object.assign({}, s.spam), limits: Object.assign({}, s.limits),
                   allowText: (s.spam?.allow||[]).join('\n'), blockText: (s.spam?.block||[]).join('\n')};
      }
      clearTimeout(this.xsTimer);
      if (r.install?.running) this.xsTimer = setTimeout(() => this.loadExtras(), 3000);
    },
    async installExtras() {
      const r = await post('/api/mail/extras/install', {});
      if (!r.ok) { toast(r.error || 'Could not start the install', 'error'); return; }
      await this.loadExtras();
    },
    async saveExtras(part) {
      this.xsBusy = part;
      const body = {apply: part};
      if (part === 'spam') body.spam = Object.assign({}, this.xs.spam, {allow: this.xs.allowText, block: this.xs.blockText});
      else body.limits = this.xs.limits;
      const r = await post('/api/mail/extras/settings', body);
      this.xsBusy = '';
      if (r.ok) toast('Saved', 'success'); else toast(r.error || 'Save failed', 'error');
      await this.loadExtras();
      if (this.selDomain) await this.loadAccounts(this.selDomain);
    },
    async loadRecords() {
      if (!this.extras.loaded) this.loadExtras();
      if (!this.dkimDomain) { this.recs = {records:[]}; return; }
      this.recsLoading = true;
      const r = await get('/api/mail/records/' + encodeURIComponent(this.dkimDomain));
      this.recsLoading = false;
      if (r.ok) this.recs = r; else toast(r.error || 'Could not read the records', 'error');
    },
    async recordsAction(action, policy) {
      this.recsLoading = true;
      const r = await post('/api/mail/records/' + encodeURIComponent(this.dkimDomain), {action, policy});
      this.recsLoading = false;
      if (r.ok) { this.recs = Object.assign(r, {dmarc_policy: action === 'dmarc' ? policy : this.recs.dmarc_policy}); toast((r.log || ['Done']).join('. '), 'success'); }
      else toast(r.error || 'Failed', 'error');
      if (action === 'dmarc') await this.loadRecords();
    },
    async openAutoresponder(a) {
      const r = await get('/api/mail/accounts/' + encodeURIComponent(a.email) + '/autoresponder');
      const x = (r.ok && r.autoresponder) || {};
      this.ar = {show:true, email:a.email, enabled:!!x.enabled, subject:x.subject||'', body:x.body||'', start:x.start||'', end:x.end||'', days:x.days||3, busy:false};
    },
    async saveAutoresponder() {
      this.ar.busy = true;
      const {email, enabled, subject, body, start, end, days} = this.ar;
      const r = await post('/api/mail/accounts/' + encodeURIComponent(email) + '/autoresponder', {enabled, subject, body, start, end, days});
      this.ar.busy = false;
      if (r.ok) { toast(enabled ? 'Autoresponder on' : 'Autoresponder off', 'success'); this.ar.show = false; await this.loadAccounts(this.selDomain); }
      else toast(r.error || 'Save failed', 'error');
    },
    openLimit(a) {
      const own = a.own_limit !== undefined && a.own_limit !== null;
      this.lim = {show:true, email:a.email, own, value: own ? a.own_limit : (a.limit||0), def: (this.extras.settings?.limits?.mailbox ?? a.limit)};
      if (!this.extras.loaded) this.loadExtras().then(() => { this.lim.def = this.extras.settings?.limits?.mailbox ?? this.lim.def; });
    },
    async saveLimit() {
      const r = await post('/api/mail/accounts/' + encodeURIComponent(this.lim.email) + '/limit', {limit: this.lim.own ? this.lim.value : null});
      if (r.ok) { toast('Limit saved', 'success'); this.lim.show = false; await this.loadAccounts(this.selDomain); }
      else toast(r.error || 'Save failed', 'error');
    },
    async control(svc, action) {
      const r = await post('/api/mail/control', {service:svc, action});
      if (r.ok) { toast(`${action} ${svc}`,'success'); await this.loadStatus(); }
      else toast(r.error||'Failed','error');
    },
  };
}

// --- FTP ------------------------------------------------------------------------
function ftpPage() {
  return {
    accounts: [], ftpStatus: {installed:false, daemon:'', status:'', accounts_count:0},
    showAdd: false, sites: [],
    form:    {user:'', password:'', home:'', selectedDomain:''},
    pwModal: {show:false, user:'', password:''},
    logs: [], logsShown: false,

    async loadLogs() {
      const r = await get('/api/ftp/logs'); this.logsShown = true;
      if (r.ok) this.logs = r.lines || []; else toast(r.error || 'Failed', 'error');
    },
    async toggleAcct(a) {
      if (!a.disabled && !confirm(`Disable ${a.user}? The account keeps its password and files but cannot sign in.`)) return;
      const r = await put('/api/ftp/accounts/' + a.user + '/settings', {disabled: !a.disabled});
      if (r.ok) { a.disabled = r.disabled; toast(a.disabled ? 'Account disabled' : 'Account enabled', 'success'); }
      else toast(r.error || 'Failed', 'error');
    },
    async setQuota(a) {
      const v = prompt(`Disk quota for ${a.user} in MB (0 = no limit):`, a.quota_mb || 0);
      if (v === null) return;
      const r = await put('/api/ftp/accounts/' + a.user + '/settings', {quota_mb: parseInt(v, 10) || 0});
      if (r.ok) { a.quota_mb = r.quota_mb; toast('Quota saved', 'success'); } else toast(r.error || 'Failed', 'error');
    },

    async init() {
      await this.load();
      const ws = await get('/api/websites');
      if (ws.ok) this.sites = ws.sites || [];
      if (!vpOnce(this, 'init')) return;
      document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="ftp") this.load(); });
    },

    async load() {
      const s = await get('/api/ftp/status');
      if (s.ok) this.ftpStatus = s;
      if (s.ok && s.installed) {
        const a = await get('/api/ftp/accounts');
        if (a.ok) this.accounts = a.accounts || [];
      }
    },

    onDomainChange() {
      if (!this.form.selectedDomain) return;
      const site = this.sites.find(x => x.domain === this.form.selectedDomain);
      this.form.home = (site && site.path) || `/www/wwwroot/${this.form.selectedDomain}`;
    },

    async create() {
      if (!this.form.user)     { toast('Username required','error'); return; }
      if (!this.form.password) { toast('Password required','error'); return; }
      const r = await post('/api/ftp/accounts', {
        user:     this.form.user,
        password: this.form.password,
        home:     this.form.home || `/www/wwwroot/${this.form.user}`,
      });
      if (r.ok) { toast('FTP account created','success'); this.showAdd=false; this.form={user:'',password:'',home:'',selectedDomain:''}; await this.load(); }
      else toast(r.error||'Failed','error');
    },

    async del(user) {
      if (!confirm(`Delete FTP account "${user}"?`)) return;
      const r = await del(`/api/ftp/accounts/${encodeURIComponent(user)}`);
      if (r.ok) { toast('Deleted','success'); await this.load(); }
      else toast(r.error||'Delete failed','error');
    },

    changePw(user) { this.pwModal = {show:true, user, password:''}; },

    async savePw() {
      if (this.pwModal.password.length < 6) { toast('Min 6 characters','error'); return; }
      const r = await put(`/api/ftp/accounts/${encodeURIComponent(this.pwModal.user)}/password`, {password:this.pwModal.password});
      if (r.ok) { toast('Password changed','success'); this.pwModal.show=false; }
      else toast(r.error||'Failed','error');
    },
  };
}

// --- SETTINGS -------------------------------------------------------------------
function settingsPage() {
  return {
    pluginInfo: {plugins: [], safe_mode: false, dir: ''},
    async loadPlugins() {
      const r = await get('/api/plugins').catch(() => null);
      if (r && r.ok) this.pluginInfo = r;
    },
    async togglePlugin(pl, on) {
      if (!on && !confirm('Disable ' + pl.name + '? Its pages disappear after the panel restarts; its data is kept.')) return;
      const r = await post('/api/plugins/' + encodeURIComponent(pl.id) + '/' + (on ? 'enable' : 'disable'), {});
      toast(r.ok ? r.message : (r.error || 'Failed'), r.ok ? 'success' : 'error');
      if (r.ok) { pl.status = on ? 'loaded' : 'disabled'; }
    },
    panelVersion: 'v3.2.0',
    cfg: {panel_name:'VortexPanel', port:8888, ssl_enabled:false, auto_update:true, timezone:'UTC', panel_domain:'', security_path:''},
    system: {hostname:'', os:'', kernel:'', cpu:'', ip:'', uptime:'', timezone:'UTC', server_time:''},
    ssl: {enabled:false, type:'none', trusted:false, names:[], panel_domain:'', days_left:-1, expiry:'', loading:false, msg:'', ok:false, type_loading:''},
    sslDomain: '',
    newPort: '',
    portApplying: false, portMsg: '', portMsgOk: true,
    newHostname: '',
    scanPath: '',
    scanPaths: [],
    scanner: {loading:false, done:false, scanned:0, total:0, critical:0, high:0, medium:0, findings:[], current:''}, _scanTimer:null,
    aiConfig: {enabled:true, api_key:'', base_url:'https://neoncodex.io/api/v1', model:'neoncodex-default', max_tokens:2048},
    aiModels: [], showApiKey: false, aiKeySet: false,
    aiTesting: false, aiTestResult: '', aiTestOk: false,
    securityUpdates: {total:0, critical:0, packages:[], checked:false, loading:false},
    livepatch: {loaded:false, loading:false, data:null, provider:'', token:'', busy:'', log:'', output:''},
    applyingSecurityUpdates: false, securityUpdateOutput: '', securityUpdatePollTimer: null,

    async init() {
      await this.loadSettings();
      // Was never called: the AI form showed defaults and "Save AI Config"
      // overwrote the stored model/base URL (and the key) with them.
      this.loadAiConfig();
      this.loadSecurityUpdates();
      this.loadLivepatch();
      const s = Alpine.store('vp').security;
      const r2 = await get('/api/auth/2fa/status').catch(()=>({ok:false}));
      if (r2.ok) s.twofa.enabled = r2.enabled;
      const sc = await get('/api/auth/security-settings').catch(()=>({ok:false}));
      if (sc.ok) { s.allowlistText=(sc.allowed_ips||[]).join('\n'); s.sessionHours=sc.session_hours||24; }
      const sp = await get('/api/settings/webshell-scan/paths').catch(()=>({ok:false}));
      if (sp.ok) this.scanPaths = (sp.paths||[]).map(p => typeof p === 'string' ? {path:p, label:p} : p);
      if (this.scanPaths.length && !this.scanPath) this.scanPath = this.scanPaths[0].path;
      const ss = await get('/api/settings/webshell-scan/status').catch(()=>({ok:false}));
      if (ss.ok && (ss.running || ss.done)) { this.applyScanState(ss); if (ss.running) this.pollWebshellScan(); }
      if (!vpOnce(this, 'init')) return;
      document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="settings") { this.loadSettings(); this.loadSecurityUpdates(); this.loadLivepatch(); } });
    },

    async loadSecurityUpdates(force) {
      this.securityUpdates.loading = true;
      const r = await get('/api/settings/security-updates'+(force?'?refresh=1':'')).catch(()=>({ok:false}));
      if (r.ok) this.securityUpdates = {total:r.total, critical:r.critical, packages:r.packages||[], checked:true, loading:false,
                                        vendor_total:r.vendor_total||0, reboot_required:!!r.reboot_required};
      else this.securityUpdates.loading = false;
      // Resume progress if an apply is already running (page reload, other tab)
      if (!this.applyingSecurityUpdates) {
        const st = await get('/api/settings/security-updates/status').catch(()=>({ok:false}));
        if (st.ok && st.running) { this.applyingSecurityUpdates = true; this.securityUpdateOutput = st.output||''; this.pollSecurityUpdates(); }
      }
    },

    async applySecurityUpdates() {
      if (this.applyingSecurityUpdates) return;
      this.applyingSecurityUpdates = true;
      this.securityUpdateOutput = 'Starting...';
      const r = await post('/api/settings/security-updates/apply', {}).catch(()=>({ok:false}));
      if (!r.ok) {
        toast(r.error || 'Failed to start', 'error');
        this.applyingSecurityUpdates = false;
        return;
      }
      this.pollSecurityUpdates();
    },

    pollSecurityUpdates() {
      clearInterval(this.securityUpdatePollTimer);
      let misses = 0;
      this.securityUpdatePollTimer = setInterval(async () => {
        const s = await get('/api/settings/security-updates/status').catch(()=>({ok:false}));
        if (!s.ok) {
          // Stop after ~5 minutes without an answer (logged out, panel gone)
          if (++misses > 150) { clearInterval(this.securityUpdatePollTimer); this.applyingSecurityUpdates = false; toast('Lost contact with the update job - reload the page to see its state','error'); }
          return;
        }
        misses = 0;
        this.securityUpdateOutput = s.output || '';
        if (s.done) {
          clearInterval(this.securityUpdatePollTimer);
          this.applyingSecurityUpdates = false;
          const applied = s.applied ?? 0, remaining = s.remaining ?? 0;
          if (s.reboot_required) toast(`Updates applied — reboot required to finish`, 'success');
          else if (s.success) toast(`${applied} security update${applied===1?'':'s'} applied`, 'success');
          else if (remaining) toast(`${applied} applied, ${remaining} could not be upgraded — see details`, 'error');
          else toast('Update failed — see output', 'error');
          this.loadSecurityUpdates(); // refresh the list — should now be empty or shorter
        }
      }, 2000);
    },

    async loadSettings() {
      const r = await get('/api/settings');
      if (!r.ok) return;
      this.cfg    = {...this.cfg, ...r.config};
      this.system = {...this.system, ...r.system};
      this.ssl    = {...this.ssl, ...r.ssl};
      this.newPort = String(this.cfg.port||8888);
      const uv = await get('/api/update/version').catch(()=>({ok:false}));
      if (uv.ok) this.panelVersion = uv.version;
    },

    async saveSettings() {
      const r = await put('/api/settings', {panel_name:this.cfg.panel_name, auto_update:this.cfg.auto_update, timezone:this.cfg.timezone});
      if (r.ok) this.applyPanelName(r.panel_name || this.cfg.panel_name);
      toast(r.ok?'Settings saved':(r.error||'Failed'), r.ok?'success':'error');
    },

    async savePanelDomain() {
      const dom = (this.cfg.panel_domain||'').trim().toLowerCase();
      if (dom && !confirm('From now on the panel answers only at '+dom+'. Continue?')) return;
      const r = await put('/api/settings', {panel_domain: dom});
      toast(r.ok?(dom?'Panel domain saved':'Panel domain removed'):(r.error||'Failed'), r.ok?'success':'error', r.ok?undefined:9000);
    },

    async saveSecurityPath() {
      const sp = (this.cfg.security_path||'').trim().replace(/^\/+|\/+$/g,'');
      if (sp && !/^[A-Za-z0-9_-]{4,64}$/.test(sp)) { toast('Login path: 4-64 letters, digits, dash or underscore','error'); return; }
      if (sp && !confirm('From now on the panel can only be opened at\n\n'+location.origin+'/'+sp+'\n\nWrite it down. You stay signed in now. Continue?')) return;
      const r = await put('/api/settings', {security_path: sp});
      if (r.ok) this.cfg.security_path = sp;
      toast(r.ok?(sp?'Login path saved':'Login path turned off'):(r.error||'Failed'), r.ok?'success':'error');
    },

    async savePanelName() {
      const r = await put('/api/settings', {panel_name:this.cfg.panel_name});
      if (r.ok) this.applyPanelName(r.panel_name || this.cfg.panel_name);
      toast(r.ok?'Panel name saved':(r.error||'Failed'), r.ok?'success':'error');
    },

    // sidebar, sign-in box and browser tab show the saved name (the page renders it too)
    applyPanelName(name) {
      name = (name || '').trim() || 'VortexPanel';
      this.cfg.panel_name = name;
      document.querySelectorAll('[data-vp-brand]').forEach(el => { el.textContent = name; });
      document.title = name;
    },

    async changePort() {
      const p = parseInt(this.newPort);
      if (!p || p<1024||p>65535) { toast('Port must be 1024–65535','error'); return; }
      if (!confirm('Move the panel to port '+p+'? Make sure this port is open in the firewall (and any cloud security group) first, or you will lock yourself out.')) return;
      this.portApplying = true; this.portMsg = ''; this.portMsgOk = true;
      const r = await post('/api/settings/port', {port:p});
      if (!r.ok) { this.portApplying = false; this.portMsgOk = false; this.portMsg = r.error || 'Failed'; toast('Failed: '+(r.error||''), 'error'); return; }
      if (!r.apply_id) { this.portApplying = false; toast(r.message || 'Port unchanged', 'success'); return; }
      this.portMsg = r.message || ('Moving the panel to port ' + p + '...');
      await this.pollPortApply(r.apply_id, p);
    },

    // Same detached verify-and-roll-back helper as the HTTPS switch
    // (pollSslApply): the panel restarts on the new port, and only if it does
    // not answer there is the old port restored - in which case this tab can
    // reach apply-log again and show why. The page CSP (connect-src 'self')
    // forbids probing the new port with fetch, so the new port is detected
    // with an image probe where the CSP allows it (https) and otherwise by the
    // old port staying down past the helper's rollback window.
    async pollPortApply(applyId, newPort) {
      const scheme = window.location.protocol.replace(':', '');
      const targetUrl = `${scheme}://${window.location.hostname}:${newPort}/#settings`;
      let answered = false;
      const probe = () => new Promise(res => {
        if (scheme !== 'https') return res(false);
        const img = new Image(); const tm = setTimeout(() => { img.src = ''; res(false); }, 2500);
        img.onload = () => { clearTimeout(tm); res(true); };
        img.onerror = () => { clearTimeout(tm); res(false); };
        img.src = `${targetUrl.replace('/#settings', '')}/static/icons/docker.svg?_=${Date.now()}`;
      });
      let downSince = 0;
      for (let i = 0; i < 80 && !answered; i++) {
        await new Promise(r => setTimeout(r, 1500));
        let log = null;
        const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 2500);
        try { log = await (await fetch('/api/settings/ssl/apply-log', {cache:'no-store', signal:ctl.signal})).json(); } catch (e) { log = null; }
        clearTimeout(tm);
        if (log && log.id === applyId && log.status === 'failed') {
          this.portApplying = false; this.portMsgOk = false;
          this.portMsg = (log.error || 'Port change failed') + (log.log ? '\n\n' + log.log : '');
          toast('The panel did not come up on port ' + newPort + ' - the previous port was restored', 'error');
          this.loadSettings();
          return;
        }
        if (log && log.id === applyId && log.status === 'ok') { answered = true; break; }
        if (!log) {
          if (!downSince) downSince = Date.now();
          if (await probe()) { answered = true; break; }
          // The helper gives the new port ~20 probes before rolling back;
          // once the old port has stayed down well past that, it worked.
          if (Date.now() - downSince > 35000) { answered = true; break; }
        } else downSince = 0;
      }
      if (!answered) {
        this.portApplying = false; this.portMsgOk = false;
        this.portMsg = 'No result from the port change yet. Try ' + targetUrl.replace('/#settings', '') + ' or reload this page.';
        return;
      }
      this.portMsg = 'Panel moved to port ' + newPort + ' - redirecting...';
      toast('Reconnecting on port ' + newPort + '...', 'success');
      await new Promise(r => setTimeout(r, 1200));
      window.location.href = targetUrl;
    },

    async setHostname() {
      if (!this.newHostname) return;
      const r = await post('/api/settings/hostname', {hostname:this.newHostname.trim()});
      toast(r.ok?'Hostname changed':(r.error||'Failed'), r.ok?'success':'error');
      if (r.ok) { this.system.hostname=this.newHostname; this.newHostname=''; }
    },

    async syncTime() {
      const r = await post('/api/settings/sync-time', {});
      toast(r.ok?'Time synced: '+r.time:(r.error||'Failed'), r.ok?'success':'error');
      if (r.ok) this.system.server_time = r.time;
    },

    async systemUpdate() {
      if (!confirm('Upgrade all system packages now? Services may restart while it runs.')) return;
      const r = await post('/api/settings/update', {});
      toast(r.ok?(r.message||'System update started in background'):(r.error||'Failed'), r.ok?'success':'error');
    },

    async reboot() {
      if (!confirm('Reboot the server now? All sites and services go offline until it is back.')) return;
      const r = await post('/api/settings/reboot', {});
      toast(r.ok?'Rebooting in 3 seconds…':(r.error||'Failed'), r.ok?'success':'error');
    },

    // --- SSL --------------------------------------------------------------------
    async genSelfSigned() {
      this.ssl.loading=true; this.ssl.type_loading='selfsigned'; this.ssl.ok=true;
      this.ssl.msg='Generating the certificate and test-starting the panel with it…';
      const r = await post('/api/settings/ssl/self-signed', {domain:this.sslDomain});
      if (!r.ok) { this.ssl.loading=false; this.ssl.ok=false; this.ssl.msg=r.error||'Failed'; toast('Failed: '+(r.error||''), 'error'); return; }
      await this.pollSslApply(r.apply_id, 'https', true);
    },

    async issueLetsEncrypt() {
      if (!this.sslDomain) { toast('Enter a domain or IP address for Let\'s Encrypt','error'); return; }
      this.ssl.loading=true; this.ssl.type_loading='le'; this.ssl.ok=true; this.ssl.msg='Issuing certificate and applying changes…';
      const r = await post('/api/settings/ssl/letsencrypt', {domain:this.sslDomain});
      if (!r.ok) { this.ssl.loading=false; this.ssl.ok=false; this.ssl.msg=r.error||'Failed'; toast('Failed: '+(r.error||''), 'error'); return; }
      // a domain certificate is valid at that domain: reconnect there, not at the IP
      await this.pollSslApply(r.apply_id, 'https', false, this.sslDomain.trim());
    },

    // The panel restarts on the other scheme on the SAME port, so once the
    // switch succeeds this tab can no longer reach it. A detached helper on
    // the server verifies the switch and rolls back if the panel doesn't
    // come up - in that case the old scheme answers again and apply-log
    // says why, which is the only failure this page can observe.
    async pollSslApply(applyId, targetScheme, selfSigned, targetHost) {
      const port = this.cfg.port || 8888;
      const targetUrl = `${targetScheme}://${targetHost || window.location.hostname}:${port}/#settings`;
      this.ssl.msg = `Restarting the panel on ${targetScheme.toUpperCase()}…`;
      let wentDown = 0;
      for (let i = 0; i < 40; i++) {
        await new Promise(r => setTimeout(r, 1500));
        // Hard timeout: once the port speaks the other scheme, a request
        // over the old one doesn't fail - it hangs (TLS vs plain HTTP).
        let log = null;
        const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 2500);
        try { log = await (await fetch('/api/settings/ssl/apply-log', {cache:'no-store', signal:ctl.signal})).json(); } catch (e) { log = null; }
        clearTimeout(tm);
        if (!log) { wentDown++; if (wentDown >= 5) break; continue; }   // ~7s unreachable: switched
        if (log.id === applyId && log.status === 'failed') {
          this.ssl.loading=false; this.ssl.ok=false;
          this.ssl.msg = (log.error||'Switch failed') + (log.log ? '\n\n' + log.log : '');
          toast('The panel could not start on ' + targetScheme.toUpperCase() + ' - previous settings restored', 'error');
          this.loadSettings();
          return;
        }
      }
      this.ssl.msg = `Switched to ${targetScheme.toUpperCase()} - redirecting…` +
        (selfSigned ? ' Your browser will warn that the certificate is self-signed; choose Advanced -> Proceed.' : '');
      toast(`Reconnecting over ${targetScheme.toUpperCase()}…`, 'success');
      await new Promise(r => setTimeout(r, selfSigned ? 3500 : 1500));
      window.location.href = targetUrl;
    },

    async disableSSL() {
      if (!confirm('Switch the panel back to plain HTTP?')) return;
      const r = await post('/api/settings/ssl/disable', {});
      if (!r.ok) { toast('Failed: '+(r.error||''),'error'); return; }
      this.ssl.loading=true; this.ssl.ok=true; this.ssl.msg='Reverting to plain HTTP…';
      await this.pollSslApply(r.apply_id, 'http', false);
    },

    // --- Webshell scanner -------------------------------------------------------
    async runWebshellScan() {
      if (!this.scanPath) { toast('Choose a folder to scan','error'); return; }
      this.scanner = {...this.scanner, loading:true, done:false, scanned:0, current:'', findings:[], total:0, critical:0, high:0, medium:0};
      const r = await post('/api/settings/webshell-scan', {path:this.scanPath}).catch(()=>({ok:false}));
      if (!r.ok) { this.scanner.loading=false; toast(r.error||'Scan failed','error'); return; }
      this.pollWebshellScan();
    },

    applyScanState(st) {
      this.scanner = {...this.scanner, ...st, loading: !!st.running, done: !!st.done && !st.running};
    },

    pollWebshellScan() {
      clearInterval(this._scanTimer);
      let misses = 0;
      this._scanTimer = setInterval(async () => {
        const st = await get('/api/settings/webshell-scan/status').catch(()=>({ok:false}));
        if (!st.ok) {
          if (++misses > 200) { clearInterval(this._scanTimer); this.scanner.loading = false; toast('Lost contact with the scan - reload the page to see its state','error'); }
          return;
        }
        misses = 0;
        this.applyScanState(st);
        if (!st.running) {
          clearInterval(this._scanTimer);
          if (st.error) toast(st.error, 'error');
          else if (st.critical>0) toast(`${st.critical} critical threat${st.critical===1?'':'s'} found`,'error');
          else if (st.total>0) toast(`${st.total} suspicious file${st.total===1?'':'s'} to review`,'warning');
          else toast(`Clean - ${st.scanned} PHP files scanned`,'success');
        }
      }, 1500);
    },

    // --- Kernel live patching (Canonical Livepatch / TuxCare KernelCare) --------
    async loadLivepatch() {
      const lp = this.livepatch;
      lp.loading = true;
      const r = await get('/api/livepatch/status').catch(() => ({ok:false}));
      lp.loading = false;
      if (!r.ok) return;
      lp.data = r; lp.loaded = true;
      const av = r.available || [];
      if (!av.find(a => a.id === lp.provider)) lp.provider = av.length ? av[0].id : '';
    },

    get livepatchActiveName() {
      const p = (this.livepatch.data && this.livepatch.data.providers) || {};
      if (p.kernelcare && p.kernelcare.enabled) return 'TuxCare KernelCare';
      if (p.canonical && p.canonical.enabled) return 'Canonical Livepatch';
      return '';
    },

    get livepatchInstalled() {
      const p = (this.livepatch.data && this.livepatch.data.providers) || {};
      return !!((p.kernelcare && p.kernelcare.installed) || (p.canonical && p.canonical.installed));
    },

    async enableLivepatch() {
      const lp = this.livepatch;
      if (!lp.provider) { toast('No live patching provider is available for this server','error'); return; }
      const tok = (lp.token || '').trim();
      if (!tok) { toast('Enter the token / licence key from the provider','error'); return; }
      const name = lp.provider === 'canonical' ? 'Canonical Livepatch' : 'TuxCare KernelCare';
      if (!confirm('Install and enable ' + name + ' with this key? This can take a few minutes.')) return;
      lp.busy = 'install'; lp.log = ''; lp.output = '';
      const r = await post('/api/livepatch/install', {provider: lp.provider, token: tok});
      lp.busy = '';
      lp.log = (r.log || []).join('\n');
      if (r.ok) {
        lp.token = '';
        if (r.status && r.status.ok) lp.data = r.status;
        toast(name + ' enabled', 'success');
        await this.loadLivepatch();
      } else toast(r.error || 'Enabling live patching failed', 'error');
    },

    async updateLivepatch() {
      const lp = this.livepatch;
      lp.busy = 'update'; lp.output = '';
      const r = await post('/api/livepatch/update', {});
      lp.busy = '';
      lp.output = r.output || r.error || '';
      if (r.ok) toast('Live patch check finished', 'success');
      else toast(r.error || (r.output ? 'Patch check failed - see output' : 'Patch check failed'), 'error');
      await this.loadLivepatch();
    },

    async disableLivepatch() {
      if (!confirm('Turn off live kernel patching? The licence or subscription is not cancelled.')) return;
      const lp = this.livepatch;
      lp.busy = 'disable'; lp.output = '';
      const r = await post('/api/livepatch/disable', {});
      lp.busy = '';
      lp.output = r.output || r.error || '';
      if (r.ok) toast('Live patching disabled', 'success');
      else toast(r.error || 'Disabling live patching failed', 'error');
      await this.loadLivepatch();
    },

    // --- AI ---------------------------------------------------------------------
    async loadAiConfig() {
      const r = await get('/api/ai/config');
      if (r.ok) { this.aiConfig={...this.aiConfig,...r.config}; this.aiKeySet=(this.aiConfig.api_key==='***'); if(this.aiKeySet)this.aiConfig.api_key=''; }
    },

    // The backend masks a saved key as '***'; the field is shown empty, and
    // sending that empty value back used to erase the stored key whenever
    // any other AI setting was saved.
    _aiPayload() {
      const p = {...this.aiConfig};
      if (!p.api_key && this.aiKeySet) delete p.api_key;
      return p;
    },

    async saveAiConfig() {
      const r = await put('/api/ai/config', this._aiPayload());
      if (r.ok && this.aiConfig.api_key) this.aiKeySet = true;
      if (r.ok) toast('AI settings saved','success');
      else toast(r.error||'Failed','error');
    },

    async fetchModels() {
      const r = await get('/api/ai/models');
      if (r.ok&&r.models.length) { this.aiModels=r.models; toast(`${r.models.length} models loaded`,'success'); }
      else toast(r.error||'Could not fetch models','error');
    },

    async testAiConnection() {
      this.aiTesting=true; this.aiTestResult='';
      await put('/api/ai/config', this._aiPayload());
      const r = await post('/api/ai/chat', {messages:[{role:'user',content:'Reply with just: \"VortexPanel AI connected\"'}]});
      this.aiTesting=false;
      this.aiTestOk=r.ok;
      this.aiTestResult=r.ok?'Connected: '+(r.content||'').substring(0,80):'Failed: '+(r.error||'Connection failed');
    },
  };
}

// Chart.js instances live outside Alpine's reactive state (see dashboard).
const _vpHistCharts = {};
function monitoringPage() {
  return {
    stats: {cpu:0,ram:'',ramPct:0,disk:0,diskStr:'',uptime:'',load:''},
    processes: [],
    histRange: '1h', histCollector: true, histEmpty: false,

    async loadHistory(range) {
      if (range) this.histRange = range;
      const r = await get('/api/monitoring/history?range=' + this.histRange);
      if (!r.ok || typeof Chart === 'undefined') return;
      this.histCollector = r.collector_active !== false;
      const pts = r.points || [];
      this.histEmpty = !pts.length;
      const long = ['7d','30d','90d'].includes(this.histRange);
      const labels = pts.map(p => { const d = new Date(p.ts * 1000);
        return long ? d.toLocaleDateString([], {month:'short', day:'numeric'}) + ' ' + d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})
                    : d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'}); });
      const css = getComputedStyle(document.documentElement);
      const grid = css.getPropertyValue('--border').trim() || 'rgba(148,163,184,.15)';
      const text = css.getPropertyValue('--text-muted').trim() || '#94a3b8';
      const opts = (yMax, fmt) => ({ responsive:true, maintainAspectRatio:false, animation:false,
        interaction:{mode:'index', intersect:false},
        scales:{ x:{grid:{display:false}, ticks:{color:text, maxTicksLimit:7, font:{size:10}}},
                 y:{min:0, max:yMax, grid:{color:grid}, ticks:{color:text, font:{size:10}, callback: fmt}} },
        plugins:{ legend:{labels:{color:text, boxWidth:10, font:{size:11}}},
                  tooltip:{callbacks:{label: c => c.dataset.label + ': ' + fmt(c.parsed.y)}} } });
      const ds = (label, data, color) => ({label, data, borderColor:color, backgroundColor:color + '22', fill:false,
                                          tension:.3, pointRadius:0, borderWidth:2});
      const usage = [ds('CPU', pts.map(p => p.cpu), '#f97316'), ds('Memory', pts.map(p => p.mem), '#6366f1'),
                     ds('Disk', pts.map(p => p.disk), '#14b8a6')];
      const io = [ds('Network in', pts.map(p => p.net_rx), '#22c55e'), ds('Network out', pts.map(p => p.net_tx), '#3b82f6'),
                  ds('Disk read', pts.map(p => p.io_r), '#a855f7'), ds('Disk write', pts.map(p => p.io_w), '#eab308')];
      const put_ = (key, id, sets, o) => {
        const el = document.getElementById(id); if (!el) return;
        if (_vpHistCharts[key]) { _vpHistCharts[key].data.labels = labels; _vpHistCharts[key].data.datasets = sets; _vpHistCharts[key].update('none'); }
        else _vpHistCharts[key] = new Chart(el, {type:'line', data:{labels, datasets:sets}, options:o});
      };
      put_('usage', 'vp-hist-usage', usage, opts(100, v => Math.round(v) + '%'));
      put_('io', 'vp-hist-io', io, opts(undefined, v => fmtBytes(v) + '/s'));
    },

    wsConflict: {conflict:false, active:[]},
    async init() {
      await this.load();
      if (!vpOnce(this, 'init')) return;
      setInterval(()=>{ if (vpActivePage()==='monitoring' && !document.hidden) this.load(); }, 5000);
      setInterval(()=>{ if (vpActivePage()==='monitoring' && !document.hidden) this.loadHistory(); }, 60000);
      document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="monitoring") { this.load(); this.$nextTick(() => this.loadHistory()); } });
      if (vpActivePage()==='monitoring') this.$nextTick(() => this.loadHistory());
    },
    async killProcess(pid) {
      if (!confirm('Kill process PID '+pid+'?')) return;
      const r = await post('/api/monitoring/processes/kill', {pid: parseInt(pid,10)});
      if (r.ok) { toast('Signal sent to PID '+pid,'success'); setTimeout(()=>this.load(), 1000); }
      else toast(r.error||'Failed','error');
    },

    async load() {
      // Get processes
      const r = await get('/api/monitoring/processes');
      if (r.ok) this.processes = r.processes || [];

      // Get overall stats from dashboard
      const s = await get('/api/dashboard/stats');
      if (s.ok) {
        this.stats.cpu    = s.cpu || 0;
        this.stats.uptime = s.uptime || '';
        this.stats.load   = Array.isArray(s.load) ? s.load.join(' ') : (s.load||'');
        // ram comes as {used, total} — format as string
        if (s.ram && typeof s.ram === 'object') {
          const used  = s.ram.used  || 0;
          const total = s.ram.total || 1;
          this.stats.ramPct = Math.round(used/total*100);
          this.stats.ram    = fmtBytes(used) + ' / ' + fmtBytes(total);
        } else {
          this.stats.ram    = s.ram || '—';
          this.stats.ramPct = 0;
        }
        // disk comes as {used, total} — compute percentage
        if (s.disk && typeof s.disk === 'object') {
          const used  = s.disk.used  || 0;
          const total = s.disk.total || 1;
          this.stats.disk    = Math.round(used/total*100);
          this.stats.diskStr = fmtBytes(used) + ' / ' + fmtBytes(total);
        } else {
          this.stats.disk    = s.disk || 0;
          this.stats.diskStr = '';
        }
        // Webserver conflict
        this.wsConflict = s.webserver_conflict || {conflict:false, active:[]};
      }
    },
  };
}

// --- BANDWIDTH ------------------------------------------------------------------
// Chart instance kept outside Alpine's reactive data (Alpine proxies break
// Chart.js internals - see the dashboard charts).
let _bwSiteChart = null;
function bandwidthPage() {
  return {
    summary: {interface:'', total_rx:0, total_tx:0, daily:[], monthly:[]},
    rt: {rx_per_sec:0, tx_per_sec:0},
    hasVnstat: false,
    periods: [{id:'24h',label:'24 hours'},{id:'7d',label:'7 days'},{id:'30d',label:'30 days'},{id:'12m',label:'12 months'}],
    period: '7d', selDomain: '', series: {points:[], bytes:0, requests:0}, sites: [],
    lastCollect: 0, collectorActive: true, collecting: false,

    async init() {
      await this.loadSummary();
      await this.loadHistory();
      if (!vpOnce(this, 'init')) return;
      if (this._rtInterval) clearInterval(this._rtInterval);
      this._rtInterval = setInterval(()=>{ if (vpActivePage()==='bandwidth' && !document.hidden) this.loadRealtime(); }, 3000);
      document.addEventListener("vortex-logged-in", () => { this.init(); });
      window.addEventListener("vp:page", (e) => { if(e.detail==="bandwidth") { this.loadSummary(); this.loadHistory(); } });
    },

    async loadSummary() {
      const r = await get('/api/bandwidth/summary');
      if (r.ok) { this.summary=r; this.hasVnstat=(r.source==='vnstat'); }
    },

    async loadRealtime() {
      const r = await get('/api/bandwidth/realtime');
      if (r.ok) this.rt = r;
    },

    async loadHistory() {
      const q = '/api/bandwidth/history?period=' + this.period + (this.selDomain ? '&domain=' + encodeURIComponent(this.selDomain) : '');
      const r = await get(q);
      if (!r.ok) { if (vpActivePage()==='bandwidth') toast(r.error||'Could not load traffic history','error'); return; }
      this.series = r.series || {points:[]};
      if (!this.selDomain) this.sites = r.sites || [];
      this.lastCollect = r.last_collect || 0;
      this.collectorActive = r.collector_active !== false;
      this.$nextTick(() => this.drawChart());
    },

    setPeriod(p) { this.period = p; this.loadHistory(); },
    selectSite(d) { this.selDomain = d; this.loadHistory(); },
    shareText(s) {
      const tot = this.sites.reduce((a, b) => a + b.bytes, 0);
      if (!tot) return '0%';
      const v = s.bytes * 100 / tot;
      return v < 1 ? '<1%' : Math.round(v) + '%';
    },
    periodLabel() { return (this.periods.find(p => p.id === this.period) || {}).label || ''; },
    share(s) {
      const tot = this.sites.reduce((a, b) => a + b.bytes, 0);
      return tot ? Math.max(1, Math.round(s.bytes * 100 / tot)) : 0;
    },
    spark(vals) {
      vals = vals || [];
      const w = 84, h = 22, max = Math.max(1, ...vals);
      const pts = vals.map((v, i) => (i * w / Math.max(1, vals.length - 1)).toFixed(1) + ',' + (h - 2 - v * (h - 4) / max).toFixed(1)).join(' ');
      return '<svg width="'+w+'" height="'+h+'" viewBox="0 0 '+w+' '+h+'" aria-hidden="true"><polyline fill="none" stroke="currentColor" stroke-width="1.5" points="'+pts+'"/></svg>';
    },
    ago(t) {
      const s = Math.max(0, Math.floor(Date.now() / 1000) - t);
      if (s < 60) return 'just now';
      if (s < 3600) return Math.floor(s / 60) + ' min ago';
      if (s < 86400) return Math.floor(s / 3600) + ' h ago';
      return Math.floor(s / 86400) + ' days ago';
    },
    async collectNow() {
      this.collecting = true;
      const r = await post('/api/bandwidth/collect', {});
      this.collecting = false;
      if (!r.ok) { toast(r.error || 'Update failed', 'error'); return; }
      await this.loadHistory();
    },

    drawChart() {
      const el = document.getElementById('bw-site-chart');
      if (!el || typeof Chart === 'undefined') return;
      const css = getComputedStyle(document.documentElement);
      const grid = css.getPropertyValue('--border').trim(), text = css.getPropertyValue('--text-muted').trim();
      const accent = css.getPropertyValue('--accent').trim() || '#06b6d4';
      const pts = this.series.points || [];
      const labels = pts.map(p => p.label), data = pts.map(p => p.bytes), reqs = pts.map(p => p.requests);
      if (_bwSiteChart) {
        _bwSiteChart.data.labels = labels;
        _bwSiteChart.data.datasets[0].data = data;
        _bwSiteChart.$reqs = reqs;
        _bwSiteChart.update('none');
        return;
      }
      _bwSiteChart = new Chart(el, {
        type: 'bar',
        data: { labels, datasets: [{ label: 'Data sent', data, backgroundColor: accent + 'b3', borderColor: accent, borderWidth: 1, borderRadius: 3, maxBarThickness: 36 }] },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          plugins: { legend: { display: false }, tooltip: { callbacks: {
            label: (c) => fmtBytes(c.parsed.y) + ' - ' + ((_bwSiteChart && _bwSiteChart.$reqs) ? _bwSiteChart.$reqs[c.dataIndex] : 0).toLocaleString() + ' requests' } } },
          scales: {
            x: { grid: { display: false }, ticks: { color: text, font: { size: 10 }, maxRotation: 0, autoSkip: true, maxTicksLimit: 12 } },
            y: { min: 0, grid: { color: grid }, ticks: { color: text, font: { size: 10 }, callback: v => fmtBytes(v) } },
          },
        },
      });
      _bwSiteChart.$reqs = reqs;
    },

    async installVnstat() {
      toast('Installing vnstat...','info');
      const r = await post('/api/bandwidth/install-vnstat', {});
      toast(r.ok?'vnstat installed':(r.error||'vnstat installation failed'), r.ok?'success':'error');
      if (r.ok) await this.loadSummary();
    },

    fmtBytes,
  };
}

// --- SECURITY -------------------------------------------------------------------
function securityPage() {
  return {
    mw: {path: '', paths: [], clamav: {installed: false, daemon: false}, clamavOn: true, job: {}, schedule: {enabled: false, hour: 3, clamav: true}, quarantine: []},
    async loadScan() {
      const [r, p] = await Promise.all([get('/api/security/malware'), get('/api/settings/webshell-scan/paths')]);
      if (p.ok) { this.mw.paths = p.paths; if (!this.mw.path && p.paths.length) this.mw.path = p.paths[0].path; }
      if (r.ok) { this.mw.job = r.job || {}; this.mw.clamav = r.clamav; this.mw.schedule = r.schedule; this.mw.quarantine = r.quarantine || []; }
      if (this.mw.job.running) setTimeout(() => { if (this.tab === 'scan') this.loadScan(); }, 2500);
    },
    async startScan() {
      const r = await post('/api/security/malware/scan', {path: this.mw.path, clamav: this.mw.clamavOn});
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      this.mw.job = {running: true, scanned: 0}; setTimeout(() => this.loadScan(), 1500);
    },
    async mwQuarantine(f) {
      if (!confirm('Move ' + f.file + ' to quarantine? The site stops using it; you can restore it later.')) return;
      const r = await post('/api/security/malware/quarantine', {file: f.file});
      if (r.ok) { this.mw.job.findings = this.mw.job.findings.filter(x => x.file !== f.file); toast('Quarantined', 'success'); this.loadScan(); }
      else toast(r.error || 'Failed', 'error');
    },
    async mwIgnore(f) {
      const r = await post('/api/security/malware/ignore', {file: f.file});
      if (r.ok) { this.mw.job.findings = this.mw.job.findings.filter(x => x.file !== f.file); toast('Marked as not a threat (until the file changes)', 'success'); }
      else toast(r.error || 'Failed', 'error');
    },
    async mwRestore(q) {
      const r = await post('/api/security/malware/restore', {id: q.id});
      toast(r.ok ? 'Restored to ' + r.path : (r.error || 'Failed'), r.ok ? 'success' : 'error'); this.loadScan();
    },
    async mwDelete(q) {
      if (!confirm('Delete ' + q.path + ' for good?')) return;
      const r = await post('/api/security/malware/delete', {id: q.id}); if (r.ok) this.loadScan();
    },
    async mwSaveSchedule() {
      const r = await post('/api/security/malware/schedule', this.mw.schedule);
      toast(r.ok ? 'Daily scan saved' : (r.error || 'Failed'), r.ok ? 'success' : 'error');
    },
    sshLog: {days: 7, accepted: [], top_failed_ips: [], failed_total: 0, fail2ban: false, loading: false},
    async loadSshLogins() {
      this.sshLog.loading = true;
      const r = await get('/api/security/ssh-logins?days=' + (this.sshLog.days || 7));
      this.sshLog.loading = false;
      if (r.ok) Object.assign(this.sshLog, {accepted: r.accepted, top_failed_ips: r.top_failed_ips, failed_total: r.failed_total, fail2ban: r.fail2ban});
      else toast(r.error || 'Could not read the SSH log', 'error');
    },
    async blockSshIp(ip) {
      if (!confirm('Block ' + ip + ' from this server?')) return;
      const r = await post('/api/security/ssh-logins/block', {ip});
      toast(r.ok ? (ip + ' blocked (' + r.via + ')' + (r.note ? ' - ' + r.note : '')) : (r.error || 'Failed'), r.ok ? 'success' : 'error');
    },
    tab: 'ssh', score: 0, checks: [],
    ssh: {port:'22', password_auth:'yes', root_login:'yes', pubkey_auth:'yes', max_auth_tries:'6', keys_exist:false, sudo_users:[], active_port:'22', saving:false},
    sshPubkey: '',
    newUser: {username:'', password:'', pubkey:'', loading:false, result:'', ok:false},
    f2bJails: [], f2bAvailable: null, attempts: [], portsOutput: '',
    modsec: {installed:false, enabled:false, state:'Off', rules:0, crs_version:'', paranoia_level:1, custom_rules:'', site_overrides:{}, audit_log:false, auditEntries:[], updating:false},
    caddywaf: {installed:false, settings:{anomaly_threshold:20, rate_limit_requests:100, rate_limit_window:10, rate_limit_paths:''},
               ip_blacklist_count:0, dns_blacklist_count:0, enabled_sites:[],
               newIp:'', removeIp:'', newDns:'', removeDns:'', saving:false, saveMessage:''},
    lb: {configured:false, method:'roundrobin', domain:'_', port:'80', cookie_name:'PHPSESSID',
         servers:[{address:'127.0.0.1:8001',weight:1},{address:'127.0.0.1:8002',weight:1}]},
    lbTab: 'http',
    tcpLb: {configured:false, method:'roundrobin', port:'9000', stream_module_available:true,
            installingStream:false, servers:[{address:'127.0.0.1:3306',weight:1}]},
    health: {config:{enabled:false, protocol:'http', check_path:'/health', interval_seconds:10,
                     timeout_seconds:3, unhealthy_threshold:3, healthy_threshold:2, servers:[]},
             state:{}, service_active:false, log:''},
    sites: [],

    async init() {
      if (window.__vpPendingSecurityTab) { this.tab = window.__vpPendingSecurityTab; window.__vpPendingSecurityTab = null; if (this.tab === 'modsec') this.loadModsec(); }
      const sr = await get('/api/websites').catch(()=>({ok:false}));
      if (sr.ok) this.sites = sr.sites || [];
      await Promise.all([this.loadScore(), this.loadSSH()]);
      if (!vpOnce(this, 'init')) return;
      document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => {
        if(e.detail!=="security") return;
        this.loadScore(); this.loadSSH();
        // Set by "Open WAF Controls" in the App Store (read only at load before)
        if (window.__vpPendingSecurityTab) {
          this.tab = window.__vpPendingSecurityTab; window.__vpPendingSecurityTab = null;
          if (this.tab === 'modsec') this.loadModsec();
        }
      });
      window.addEventListener('vp:module-changed', (e) => {
        if (e.detail?.id === 'modsecurity') this.loadModsec();
        // (this page has no loadF2bWebsiteJails/loadF2bServerJails -- calling
        // them threw a TypeError every time fail2ban was installed/removed)
        if (e.detail?.id === 'fail2ban' && this.f2bAvailable !== null) this.loadFail2ban();
      });
    },

    async loadScore() {
      const r = await get('/api/security/score');
      if (r.ok) { this.score=r.score; this.checks=r.checks||[]; }
    },

    async loadSSH() {
      const r = await get('/api/security/ssh');
      if (r.ok) this.ssh = {...this.ssh, ...r.config};
    },

    async saveSSHConfig() {
      const port = parseInt(this.ssh.port, 10);
      if (!port || port < 1 || port > 65535) { toast('SSH port must be 1-65535','error'); return; }
      if (String(port) !== String(this.ssh.active_port||'') && !confirm('Change the SSH port to '+port+'? Open it in the firewall (and any cloud security group) first, or SSH access will be lost.')) return;
      if (this.ssh.password_auth === 'no' && !this.ssh.keys_exist && !confirm('Disable password login although no SSH key is installed for root? You may lock yourself out of SSH.')) return;
      this.ssh.saving = true;
      const r = await put('/api/security/ssh', {
        port:          this.ssh.port,
        password_auth: this.ssh.password_auth,
        root_login:    this.ssh.root_login,
        pubkey_auth:   this.ssh.pubkey_auth,
        max_auth_tries:this.ssh.max_auth_tries,
      });
      this.ssh.saving = false;
      if (r.ok) {
        toast('SSH config saved and applied', 'success');
        await this.loadSSH();
        await this.loadScore();
      } else {
        toast('Failed: ' + (r.error || 'Unknown error'), 'error');
      }
    },

    // Keep old saveSSH as alias
    async saveSSH() { return this.saveSSHConfig(); },

    async addSSHKey() {
      if (!this.sshPubkey.trim()) { toast('Paste your public key first', 'error'); return; }
      const r = await post('/api/security/ssh/add-key', {pubkey: this.sshPubkey});
      if (r.ok) {
        toast('SSH key added to /root/.ssh/authorized_keys', 'success');
        this.sshPubkey = '';
        await this.loadSSH();
      } else toast(r.error || 'Failed', 'error');
    },

    async createSudoUser() {
      if (!this.newUser.username) { toast('Username required', 'error'); return; }
      if (!this.newUser.password && !this.newUser.pubkey) { toast('Password or SSH key required', 'error'); return; }
      this.newUser.loading = true;
      this.newUser.result  = '';
      const r = await post('/api/security/ssh/create-user', {
        username: this.newUser.username,
        password: this.newUser.password,
        pubkey:   this.newUser.pubkey,
      });
      this.newUser.loading = false;
      this.newUser.ok      = r.ok;
      this.newUser.result  = r.ok
        ? `User "${this.newUser.username}" created and added to ${r.sudo_group} group`
        : (r.error || 'Failed');
      if (r.ok) {
        this.newUser.username = '';
        this.newUser.password = '';
        this.newUser.pubkey   = '';
        await this.loadSSH();
        await this.loadScore();
        toast(`User ${r.username || ''} created`, 'success');
      } else toast(r.error || 'Failed', 'error');
    },

    async loadFail2ban() {
      const r = await get('/api/security/fail2ban');
      this.f2bAvailable = !!r.ok;
      if (r.ok) this.f2bJails = (r.jails||[]).map(j=>({...j,banInput:''}));
      else toast(r.error||'Fail2ban not running','error');
    },

    async unbanIP(ip, jail) {
      const r = await post('/api/security/fail2ban/unban', {ip, jail});
      if (r.ok) { toast(`Unbanned ${ip}`,'success'); await this.loadFail2ban(); }
      else toast(r.error||'Unban failed','error');
    },

    async banIP(ip, jail) {
      ip = (ip||'').trim();
      if (!ip) return;
      const r = await post('/api/security/fail2ban/ban', {ip, jail});
      if (r.ok) { toast(`Banned ${ip}`,'success'); await this.loadFail2ban(); }
      else toast(r.error||'Ban failed','error');
    },

    async loadAttempts() {
      const r = await get('/api/security/login-attempts');
      if (r.ok) this.attempts = r.attempts||[];
    },

    async loadPorts() {
      const r = await get('/api/security/ports');
      if (r.ok) this.portsOutput = r.output;
    },

    async loadModsec() {
      const r = await get('/api/security/modsecurity');
      if (r.ok) {
        this.modsec = { ...this.modsec, ...r };
        if (!this.modsec.auditEntries) this.modsec.auditEntries = [];
        if (r.audit_log && (!this.modsec.auditEntries || this.modsec.auditEntries.length === 0)) {
          await this.loadAuditLog();
        }
      }
    },

    async setModsecState(state) {
      const r = await post('/api/security/modsecurity/toggle', {state});
      if (r.ok) {
        this.modsec.state = state;
        this.modsec.enabled = state === 'On';
        const labels = {On:'WAF Blocking Mode ON', DetectionOnly:'WAF Detection Only (logging)', Off:'WAF Disabled'};
        toast(labels[state] || state, r.ok ? 'success' : 'error');
      } else toast(r.error || 'Failed', 'error');
    },

    async loadCaddyWaf() {
      const r = await get('/api/security/caddywaf');
      if (r.ok) {
        this.caddywaf.installed = r.installed;
        this.caddywaf.settings = r.settings;
        this.caddywaf.ip_blacklist_count = r.ip_blacklist_count;
        this.caddywaf.dns_blacklist_count = r.dns_blacklist_count;
        this.caddywaf.enabled_sites = r.enabled_sites || [];
      }
    },

    async saveCaddyWafSettings() {
      this.caddywaf.saving = true; this.caddywaf.saveMessage = '';
      const cs = this.caddywaf.settings || {};
      const num = (v, d) => { const n = parseInt(v, 10); return Number.isFinite(n) && n >= 0 ? n : d; };
      const r = await post('/api/security/caddywaf/settings', {...cs,
        anomaly_threshold: num(cs.anomaly_threshold, 20),
        rate_limit_requests: num(cs.rate_limit_requests, 100),
        rate_limit_window: num(cs.rate_limit_window, 10)});
      this.caddywaf.saving = false;
      if (r.ok) {
        const upd = r.updated_sites || [], fail = r.failed_sites || [];
        this.caddywaf.saveMessage = upd.length
          ? `Applied to ${upd.length} site${upd.length===1?'':'s'}` + (fail.length ? `, ${fail.length} failed` : '')
          : (fail.length ? `Saved, but could not apply to ${fail.length} site${fail.length===1?'':'s'}` : 'Saved');
        toast(this.caddywaf.saveMessage, fail.length && !upd.length ? 'error' : 'success');
      } else {
        toast(r.error || 'Failed to save settings', 'error');
      }
    },

    async addCaddyWafEntry(type) {
      const entry = type === 'ip' ? this.caddywaf.newIp.trim() : this.caddywaf.newDns.trim();
      if (!entry) return;
      const r = await post('/api/security/caddywaf/blacklist', {type, entry});
      if (r.ok) {
        if (type === 'ip') { this.caddywaf.newIp = ''; this.caddywaf.ip_blacklist_count++; }
        else { this.caddywaf.newDns = ''; this.caddywaf.dns_blacklist_count++; }
        toast(r.message || 'Added', 'success');
      } else toast(r.error || 'Failed to add', 'error');
    },

    async removeCaddyWafEntry(type) {
      const entry = type === 'ip' ? this.caddywaf.removeIp.trim() : this.caddywaf.removeDns.trim();
      if (!entry) return;
      const r = await del('/api/security/caddywaf/blacklist', {type, entry});
      if (r.ok) {
        if (type === 'ip') { this.caddywaf.removeIp = ''; this.caddywaf.ip_blacklist_count = Math.max(0, this.caddywaf.ip_blacklist_count-1); }
        else { this.caddywaf.removeDns = ''; this.caddywaf.dns_blacklist_count = Math.max(0, this.caddywaf.dns_blacklist_count-1); }
        toast(r.message || 'Removed', 'success');
      } else toast(r.error || 'Failed to remove', 'error');
    },

    async setParanoia(level) {
      const r = await post('/api/security/modsecurity/paranoia', {level});
      if (r.ok) {
        this.modsec.paranoia_level = level;
        toast(`Paranoia level set to ${level}`, 'success');
      } else toast(r.error || 'Failed', 'error');
    },

    async saveCustomRules() {
      const r = await post('/api/security/modsecurity/custom-rules', {rules: this.modsec.custom_rules || ''});
      toast(r.ok ? 'Custom rules saved and applied' : 'Error: ' + (r.error || 'Failed'), r.ok ? 'success' : 'error');
    },

    async loadAuditLog() {
      const r = await get('/api/security/modsecurity/audit-log?lines=200');
      if (r.ok) this.modsec.auditEntries = r.entries || [];
    },

    async updateCRS() {
      this.modsec.updating = true;
      const r = await post('/api/security/modsecurity/update-crs', {});
      this.modsec.updating = false;
      toast(r.ok ? `CRS updated to v${r.version}` : 'Update failed: ' + (r.error || ''), r.ok ? 'success' : 'error');
      if (r.ok) await this.loadModsec();
    },

    async repairModsec() {
      this.modsec.repairing = true;
      const r = await post('/api/security/modsecurity/repair', {});
      this.modsec.repairing = false;
      if (r.ok) {
        toast('Repair complete — ' + (r.crs_ok ? 'CRS loaded' : 'engine ready, CRS still unavailable'), r.crs_ok ? 'success' : 'info');
      } else {
        toast('Repair failed: ' + (r.error || ''), 'error');
      }
      await this.loadModsec();
    },

    async toggleSiteWAF(domain, enable) {
      const r = await post('/api/security/modsecurity/per-site', {domain, enable});
      toast(r.ok ? (enable ? `WAF enabled for ${domain}` : `WAF disabled for ${domain}`) : 'Failed: ' + (r.error || ''), r.ok ? 'success' : 'error');
      if (r.ok) await this.loadModsec();
    },

    async loadLB() {
      const r = await get('/api/security/loadbalancer');
      if (r.ok && r.configured) {
        this.lb.configured=true;
        this.lb.servers=r.servers?.length?r.servers:this.lb.servers;
        this.lb.method=r.method||'roundrobin';
        // keep the saved listener: re-saving used to reset these to _ / 80 / PHPSESSID
        if (r.domain) this.lb.domain = r.domain === '_' ? '' : r.domain;
        if (r.port) this.lb.port = r.port;
        if (r.cookie_name) this.lb.cookie_name = r.cookie_name;
      }
    },

    async saveLB() {
      if (!this.lb.servers.length) { toast('Add at least one server','error'); return; }
      const r = await put('/api/security/loadbalancer', {
        servers: this.lb.servers,
        method:  this.lb.method,
        domain:  this.lb.domain||'_',
        port:    this.lb.port||'80',
        cookie_name: this.lb.cookie_name||'PHPSESSID',
      });
      if (r.ok) { toast('Load balancer configured!','success'); this.lb.configured=true; }
      else toast(r.error||'Failed','error');
    },

    async deleteLB() {
      if (!confirm('Remove load balancer config?')) return;
      const r = await del('/api/security/loadbalancer');
      if (r.ok) { toast('Removed','success'); this.lb.configured=false; }
      else toast(r.error||'Failed','error');
    },

    // --- TCP / Stream Load Balancer ----------------------------------------------
    async loadTcpLB() {
      const r = await get('/api/security/loadbalancer/tcp');
      if (r.ok) {
        this.tcpLb.stream_module_available = r.stream_module_available;
        if (r.configured) {
          this.tcpLb.configured = true;
          this.tcpLb.servers = r.servers?.length ? r.servers : this.tcpLb.servers;
          this.tcpLb.method = r.method || 'roundrobin';
          this.tcpLb.port = r.port || this.tcpLb.port;
        }
      }
    },

    async installStreamModule() {
      this.tcpLb.installingStream = true;
      try {
        const r = await post('/api/security/loadbalancer/tcp/install-stream', {});
        if (r.ok) {
          toast(r.message || 'Stream module installed!', 'success');
          this.tcpLb.stream_module_available = true;
        } else {
          toast(r.error || 'Installation failed', 'error');
        }
      } catch(e) { toast('Installation failed: ' + e, 'error'); }
      this.tcpLb.installingStream = false;
    },

    async saveTcpLB() {
      if (!this.tcpLb.servers.length) { toast('Add at least one server','error'); return; }
      const r = await put('/api/security/loadbalancer/tcp', {
        servers: this.tcpLb.servers,
        method:  this.tcpLb.method,
        port:    this.tcpLb.port||'9000',
      });
      if (r.ok) { toast('TCP load balancer configured!','success'); this.tcpLb.configured=true; }
      else toast(r.error||'Failed','error');
    },

    async deleteTcpLB() {
      if (!confirm('Remove TCP load balancer config?')) return;
      const r = await del('/api/security/loadbalancer/tcp');
      if (r.ok) { toast('Removed','success'); this.tcpLb.configured=false; }
      else toast(r.error||'Failed','error');
    },

    // --- Active Health Checks ----------------------------------------------------
    async loadHealthCheck() {
      const r = await get('/api/security/loadbalancer/health');
      if (r.ok) {
        this.health.config = {...this.health.config, ...r.config};
        this.health.state = r.state || {};
        this.health.service_active = r.service_active;
        this.health.log = r.log || '';
      }
    },

    async saveHealthCheck() {
      const c = this.health.config, n = (v, d) => { const x = parseInt(v, 10); return Number.isFinite(x) ? x : d; };
      const r = await put('/api/security/loadbalancer/health', {...c,
        interval_seconds: n(c.interval_seconds, 10), timeout_seconds: n(c.timeout_seconds, 3),
        unhealthy_threshold: n(c.unhealthy_threshold, 3), healthy_threshold: n(c.healthy_threshold, 2)});
      if (r.ok) {
        toast(this.health.config.enabled ? 'Health checking enabled' : 'Health checking disabled', 'success');
        this.health.config = {...this.health.config, ...r.config};
        await this.loadHealthCheck();
      } else toast(r.error||'Failed','error');
    },
  };
}

// --- DOCKER ---------------------------------------------------------------------
// --- DOCKER CATALOG -------------------------------------------------------------
const DOCKER_CATALOG = [
  {id:'nginx', icon:'globe', name:'Nginx', hardened:false, image:'nginx', tag:'latest', cat:'Web Server',
   desc:'High-performance web server and reverse proxy.',
   ports:[{host:'8080', container:'80'}], envs:[], volumes:[{host:'/opt/vortexpanel/docker-data/nginx', container:'/usr/share/nginx/html'}],
   cmd:'', docs:'https://hub.docker.com/_/nginx'},

  {id:'httpd', icon:'feather', name:'Apache HTTPD', hardened:false, image:'httpd', tag:'latest', cat:'Web Server',
   desc:'The Apache HTTP Server, widely used and battle-tested.',
   ports:[{host:'8081', container:'80'}], envs:[], volumes:[{host:'/opt/vortexpanel/docker-data/httpd', container:'/usr/local/apache2/htdocs'}],
   cmd:'', docs:'https://hub.docker.com/_/httpd'},

  {id:'mysql', icon:'database', name:'MySQL', hardened:false, image:'mysql', tag:'8.0', cat:'Database',
   desc:'Popular open-source relational database server.',
   ports:[{host:'3306', container:'3306'}],
   envs:[{key:'MYSQL_ROOT_PASSWORD', value:'', placeholder:'set a strong password'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/mysql', container:'/var/lib/mysql'}],
   cmd:'', docs:'https://hub.docker.com/_/mysql'},

  {id:'postgres', icon:'database', name:'PostgreSQL', hardened:false, image:'postgres', tag:'16', cat:'Database',
   desc:'Advanced open-source relational database.',
   ports:[{host:'5432', container:'5432'}],
   envs:[{key:'POSTGRES_PASSWORD', value:'', placeholder:'set a strong password'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/postgres', container:'/var/lib/postgresql/data'}],
   cmd:'', docs:'https://hub.docker.com/_/postgres'},

  {id:'mariadb', icon:'database', name:'MariaDB', hardened:false, image:'mariadb', tag:'11', cat:'Database',
   desc:'Community-developed MySQL fork.',
   ports:[{host:'3307', container:'3306'}],
   envs:[{key:'MARIADB_ROOT_PASSWORD', value:'', placeholder:'set a strong password'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/mariadb', container:'/var/lib/mysql'}],
   cmd:'', docs:'https://hub.docker.com/_/mariadb'},

  {id:'mongo', icon:'database', name:'MongoDB', hardened:false, image:'mongo', tag:'7', cat:'Database',
   desc:'Document-oriented NoSQL database.',
   ports:[{host:'27017', container:'27017'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/mongo', container:'/data/db'}],
   cmd:'', docs:'https://hub.docker.com/_/mongo'},

  {id:'redis', icon:'zap', name:'Redis', hardened:false, image:'redis', tag:'7-alpine', cat:'Cache',
   desc:'In-memory key-value store, cache and message broker.',
   ports:[{host:'6379', container:'6379'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/redis', container:'/data'}],
   cmd:'', docs:'https://hub.docker.com/_/redis'},

  {id:'memcached', icon:'hard-drive', name:'Memcached', hardened:false, image:'memcached', tag:'alpine', cat:'Cache',
   desc:'Distributed memory object caching system.',
   ports:[{host:'11211', container:'11211'}], envs:[], volumes:[],
   cmd:'', docs:'https://hub.docker.com/_/memcached'},

  {id:'wordpress', icon:'edit', name:'WordPress', hardened:false, image:'wordpress', tag:'latest', cat:'CMS',
   desc:"The world's most popular CMS, ready to run.",
   ports:[{host:'8082', container:'80'}],
   envs:[
     {key:'WORDPRESS_DB_HOST', value:'', placeholder:'db-container-name:3306'},
     {key:'WORDPRESS_DB_USER', value:'', placeholder:'wordpress'},
     {key:'WORDPRESS_DB_PASSWORD', value:'', placeholder:'database password'},
     {key:'WORDPRESS_DB_NAME', value:'', placeholder:'wordpress'},
   ],
   volumes:[{host:'/opt/vortexpanel/docker-data/wordpress', container:'/var/www/html'}],
   cmd:'', docs:'https://hub.docker.com/_/wordpress'},

  {id:'portainer', icon:'package', name:'Portainer', hardened:false, image:'portainer/portainer-ce', tag:'latest', cat:'Management',
   desc:'Web UI for managing Docker containers, images and volumes.',
   ports:[{host:'9000', container:'9000'}], envs:[],
   volumes:[
     {host:'/var/run/docker.sock', container:'/var/run/docker.sock'},
     {host:'/opt/vortexpanel/docker-data/portainer', container:'/data'},
   ],
   cmd:'', docs:'https://hub.docker.com/r/portainer/portainer-ce'},

  {id:'adminer', icon:'tool', name:'Adminer', hardened:false, image:'adminer', tag:'latest', cat:'Database Tools',
   desc:'Lightweight database management UI for MySQL/Postgres/SQLite.',
   ports:[{host:'8083', container:'8080'}], envs:[], volumes:[],
   cmd:'', docs:'https://hub.docker.com/_/adminer'},

  {id:'phpmyadmin', icon:'database', name:'phpMyAdmin', hardened:false, image:'phpmyadmin/phpmyadmin', tag:'latest', cat:'Database Tools',
   desc:'Web UI for managing MySQL/MariaDB databases.',
   ports:[{host:'8084', container:'80'}],
   envs:[{key:'PMA_HOST', value:'', placeholder:'db-container-name'}],
   volumes:[], cmd:'', docs:'https://hub.docker.com/r/phpmyadmin/phpmyadmin'},

  {id:'grafana', icon:'bar-chart', name:'Grafana', hardened:false, image:'grafana/grafana', tag:'latest', cat:'Monitoring',
   desc:'Dashboards and visualization for metrics and logs.',
   ports:[{host:'3001', container:'3000'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/grafana', container:'/var/lib/grafana'}],
   cmd:'', docs:'https://hub.docker.com/r/grafana/grafana'},

  {id:'prometheus', icon:'flame', name:'Prometheus', hardened:false, image:'prom/prometheus', tag:'latest', cat:'Monitoring',
   desc:'Metrics collection and alerting toolkit.',
   ports:[{host:'9090', container:'9090'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/prometheus', container:'/prometheus'}],
   cmd:'', docs:'https://hub.docker.com/r/prom/prometheus'},

  {id:'rabbitmq', icon:'package', name:'RabbitMQ', hardened:false, image:'rabbitmq', tag:'3-management', cat:'Messaging',
   desc:'Message broker with web management console.',
   ports:[{host:'5672', container:'5672'},{host:'15672', container:'15672'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/rabbitmq', container:'/var/lib/rabbitmq'}],
   cmd:'', docs:'https://hub.docker.com/_/rabbitmq'},

  {id:'vaultwarden', icon:'lock', name:'Vaultwarden', hardened:false, image:'vaultwarden/server', tag:'latest', cat:'Security',
   desc:'Lightweight self-hosted Bitwarden-compatible password server.',
   ports:[{host:'8085', container:'80'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/vaultwarden', container:'/data'}],
   cmd:'', docs:'https://hub.docker.com/r/vaultwarden/server'},

  {id:'uptime-kuma', icon:'dot', name:'Uptime Kuma', hardened:false, image:'louislam/uptime-kuma', tag:'1', cat:'Monitoring',
   desc:'Self-hosted uptime monitoring tool with notifications.',
   ports:[{host:'3002', container:'3001'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/uptime-kuma', container:'/app/data'}],
   cmd:'', docs:'https://hub.docker.com/r/louislam/uptime-kuma'},
  {id:'traefik', icon:'shuffle', name:'Traefik', hardened:false, image:'traefik', tag:'v3.0', cat:'Web Server',
   desc:'Modern reverse proxy and load balancer with automatic Let\'s Encrypt SSL.',
   ports:[{host:'8079', container:'8080'}], envs:[],
   volumes:[{host:'/var/run/docker.sock', container:'/var/run/docker.sock'},{host:'/opt/vortexpanel/docker-data/traefik', container:'/etc/traefik'}],
   cmd:'', docs:'https://hub.docker.com/_/traefik'},

  {id:'nginx-proxy-manager', icon:'repeat', name:'Nginx Proxy Manager', hardened:false, image:'jc21/nginx-proxy-manager', tag:'latest', cat:'Web Server',
   desc:'Manage reverse proxy hosts and free SSL certificates via a web UI.',
   ports:[{host:'8180', container:'81'},{host:'8880', container:'80'},{host:'8843', container:'443'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/npm/data', container:'/data'},{host:'/opt/vortexpanel/docker-data/npm/letsencrypt', container:'/etc/letsencrypt'}],
   cmd:'', docs:'https://hub.docker.com/r/jc21/nginx-proxy-manager'},

  {id:'wireguard', icon:'lock', name:'WireGuard VPN', hardened:false, image:'linuxserver/wireguard', tag:'latest', cat:'Networking',
   desc:'Fast, modern VPN server for secure remote access to your server.',
   ports:[{host:'51820', container:'51820/udp'}],
   envs:[{key:'SERVERURL', value:'', placeholder:'your-server-ip-or-domain'},{key:'PEERS', value:'1', placeholder:'number of client configs'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/wireguard', container:'/config'}],
   cmd:'', docs:'https://hub.docker.com/r/linuxserver/wireguard'},

  {id:'pihole', icon:'hole', name:'Pi-hole', hardened:false, image:'pihole/pihole', tag:'latest', cat:'Networking',
   desc:'Network-wide ad blocker and local DNS server.',
   ports:[{host:'53', container:'53'},{host:'8090', container:'80'}],
   envs:[{key:'TZ', value:'UTC', placeholder:'e.g. Asia/Kolkata'},{key:'WEBPASSWORD', value:'', placeholder:'admin password'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/pihole/etc-pihole', container:'/etc/pihole'},{host:'/opt/vortexpanel/docker-data/pihole/etc-dnsmasq', container:'/etc/dnsmasq.d'}],
   cmd:'', docs:'https://hub.docker.com/r/pihole/pihole'},

  {id:'netdata', icon:'trending-up', name:'Netdata', hardened:false, image:'netdata/netdata', tag:'latest', cat:'Monitoring',
   desc:'Real-time, per-second performance and health monitoring for your server.',
   ports:[{host:'19999', container:'19999'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/netdata', container:'/etc/netdata'}],
   cmd:'', docs:'https://hub.docker.com/r/netdata/netdata'},

  {id:'gitea', icon:'coffee', name:'Gitea', hardened:false, image:'gitea/gitea', tag:'latest', cat:'Dev Tools',
   desc:'Lightweight self-hosted Git service with a web UI, like a mini GitHub.',
   ports:[{host:'3003', container:'3000'},{host:'2222', container:'22'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/gitea', container:'/data'}],
   cmd:'', docs:'https://hub.docker.com/r/gitea/gitea'},

  {id:'code-server', icon:'monitor', name:'Code Server', hardened:false, image:'codercom/code-server', tag:'latest', cat:'Dev Tools',
   desc:'VS Code running in the browser, accessible from anywhere.',
   ports:[{host:'8443', container:'8080'}],
   envs:[{key:'PASSWORD', value:'', placeholder:'set an access password'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/code-server', container:'/home/coder/project'}],
   cmd:'', docs:'https://hub.docker.com/r/codercom/code-server'},

  {id:'n8n', icon:'link', name:'n8n', hardened:false, image:'n8nio/n8n', tag:'latest', cat:'Automation',
   desc:'Workflow automation tool to visually connect apps and APIs.',
   ports:[{host:'5678', container:'5678'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/n8n', container:'/home/node/.n8n'}],
   cmd:'', docs:'https://hub.docker.com/r/n8nio/n8n'},

  {id:'nextcloud', icon:'cloud', name:'Nextcloud', hardened:false, image:'nextcloud', tag:'latest', cat:'File Storage',
   desc:'Self-hosted file sync, share and collaboration platform.',
   ports:[{host:'8086', container:'80'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/nextcloud', container:'/var/www/html'}],
   cmd:'', docs:'https://hub.docker.com/_/nextcloud'},

  {id:'minio', icon:'bucket', name:'MinIO', hardened:false, image:'minio/minio', tag:'latest', cat:'File Storage',
   desc:'S3-compatible object storage server for backups and apps.',
   ports:[{host:'9091', container:'9000'},{host:'9092', container:'9001'}],
   envs:[{key:'MINIO_ROOT_USER', value:'admin', placeholder:'admin'},{key:'MINIO_ROOT_PASSWORD', value:'', placeholder:'set a strong password'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/minio', container:'/data'}],
   cmd:'server /data --console-address ":9001"', docs:'https://hub.docker.com/r/minio/minio'},

  {id:'meilisearch', icon:'search', name:'Meilisearch', hardened:false, image:'getmeili/meilisearch', tag:'latest', cat:'Search',
   desc:'Lightning-fast open-source search engine for websites and apps.',
   ports:[{host:'7700', container:'7700'}],
   envs:[{key:'MEILI_MASTER_KEY', value:'', placeholder:'set a master key'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/meilisearch', container:'/meili_data'}],
   cmd:'', docs:'https://hub.docker.com/r/getmeili/meilisearch'},

  {id:'influxdb', icon:'trending-down', name:'InfluxDB', hardened:false, image:'influxdb', tag:'2', cat:'Database',
   desc:'Time-series database for metrics, IoT and analytics.',
   ports:[{host:'8089', container:'8086'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/influxdb', container:'/var/lib/influxdb2'}],
   cmd:'', docs:'https://hub.docker.com/_/influxdb'},

  {id:'ghost', icon:'eye', name:'Ghost', hardened:false, image:'ghost', tag:'latest', cat:'CMS',
   desc:'Modern, professional publishing platform for blogs and newsletters.',
   ports:[{host:'2368', container:'2368'}],
   envs:[{key:'url', value:'', placeholder:'http://your-domain.com'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/ghost', container:'/var/lib/ghost/content'}],
   cmd:'', docs:'https://hub.docker.com/_/ghost'},

  {id:'jellyfin', icon:'film', name:'Jellyfin', hardened:false, image:'jellyfin/jellyfin', tag:'latest', cat:'Media Server',
   desc:'Free media server for streaming movies, shows and music.',
   ports:[{host:'8096', container:'8096'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/jellyfin/config', container:'/config'},{host:'/opt/vortexpanel/docker-data/jellyfin/media', container:'/media'}],
   cmd:'', docs:'https://hub.docker.com/r/jellyfin/jellyfin'},

  {id:'duplicati', icon:'database', name:'Duplicati', hardened:false, image:'duplicati/duplicati', tag:'latest', cat:'Backup',
   desc:'Encrypted, scheduled backups to local storage or the cloud.',
   ports:[{host:'8200', container:'8200'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/duplicati/config', container:'/config'},{host:'/opt/vortexpanel/backups', container:'/source'}],
   cmd:'', docs:'https://hub.docker.com/r/duplicati/duplicati'},

  {id:'filebrowser', icon:'folder', name:'File Browser', hardened:false, image:'filebrowser/filebrowser', tag:'latest', cat:'File Storage',
   desc:'Simple web file manager for browsing and uploading server files.',
   ports:[{host:'8088', container:'80'}], envs:[],
   volumes:[{host:'/opt/vortexpanel', container:'/srv'}],
   cmd:'', docs:'https://hub.docker.com/r/filebrowser/filebrowser'},

  {id:'node', icon:'dot', name:'Node.js', hardened:false, image:'node', tag:'lts-alpine', cat:'Runtime',
   desc:'Run custom Node.js applications in an isolated container.',
   ports:[{host:'3010', container:'3000'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/node-app', container:'/app'}],
   cmd:'node /app/index.js', docs:'https://hub.docker.com/_/node'},

  {id:'python', icon:'code', name:'Python', hardened:false, image:'python', tag:'3.12-slim', cat:'Runtime',
   desc:'Run custom Python applications in an isolated container.',
   ports:[{host:'8001', container:'8000'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/python-app', container:'/app'}],
   cmd:'python /app/main.py', docs:'https://hub.docker.com/_/python'},
  {id:'ollama', icon:'bot', name:'Ollama', hardened:false, image:'ollama/ollama', tag:'latest', cat:'AI / LLM',
   desc:'Run open-source LLMs (Llama, Mistral, Phi, etc.) locally via a simple API.',
   ports:[{host:'11434', container:'11434'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/ollama', container:'/root/.ollama'}],
   cmd:'', docs:'https://hub.docker.com/r/ollama/ollama'},

  {id:'open-webui', icon:'bot', name:'Open WebUI', hardened:false, image:'ghcr.io/open-webui/open-webui', tag:'main', cat:'AI / LLM',
   desc:'ChatGPT-style web interface for Ollama and OpenAI-compatible APIs.',
   ports:[{host:'3011', container:'8080'}],
   envs:[{key:'OLLAMA_BASE_URL', value:'', placeholder:'http://ollama-container:11434'}],
   volumes:[{host:'/opt/vortexpanel/docker-data/open-webui', container:'/app/backend/data'}],
   cmd:'', docs:'https://github.com/open-webui/open-webui'},

  {id:'qdrant', icon:'compass', name:'Qdrant', hardened:false, image:'qdrant/qdrant', tag:'latest', cat:'AI / LLM',
   desc:'High-performance vector database for AI search and RAG applications.',
   ports:[{host:'6333', container:'6333'},{host:'6334', container:'6334'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/qdrant', container:'/qdrant/storage'}],
   cmd:'', docs:'https://hub.docker.com/r/qdrant/qdrant'},

  {id:'localai', icon:'cpu', name:'LocalAI', hardened:false, image:'localai/localai', tag:'latest-cpu', cat:'AI / LLM',
   desc:'Drop-in OpenAI-compatible API for running local AI models, CPU-friendly.',
   ports:[{host:'8002', container:'8080'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/localai/models', container:'/models'}],
   cmd:'', docs:'https://hub.docker.com/r/localai/localai'},

  {id:'flowise', icon:'wind', name:'Flowise', hardened:false, image:'flowiseai/flowise', tag:'latest', cat:'AI / LLM',
   desc:'Drag-and-drop UI to build AI agents and chatbot workflows with LLMs.',
   ports:[{host:'3007', container:'3000'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/flowise', container:'/root/.flowise'}],
   cmd:'', docs:'https://hub.docker.com/r/flowiseai/flowise'},
  {id:'mosquitto', icon:'wifi', name:'Eclipse Mosquitto', hardened:false, image:'eclipse-mosquitto', tag:'latest', cat:'IoT / Home Automation',
   desc:'Lightweight open-source MQTT broker for IoT messaging.',
   ports:[{host:'1883', container:'1883'},{host:'9001', container:'9001'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/mosquitto/config', container:'/mosquitto/config'},{host:'/opt/vortexpanel/docker-data/mosquitto/data', container:'/mosquitto/data'}],
   cmd:'', docs:'https://hub.docker.com/_/eclipse-mosquitto'},

  {id:'node-red', icon:'dot', name:'Node-RED', hardened:false, image:'nodered/node-red', tag:'latest', cat:'IoT / Home Automation',
   desc:'Flow-based visual programming for wiring together IoT devices and APIs.',
   ports:[{host:'1880', container:'1880'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/node-red', container:'/data'}],
   cmd:'', docs:'https://hub.docker.com/r/nodered/node-red'},

  {id:'home-assistant', icon:'home', name:'Home Assistant', hardened:false, image:'ghcr.io/home-assistant/home-assistant', tag:'stable', cat:'IoT / Home Automation',
   desc:'Open-source home automation platform to control smart devices.',
   ports:[{host:'8123', container:'8123'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/home-assistant', container:'/config'}],
   cmd:'', docs:'https://github.com/home-assistant/core'},

  {id:'jenkins', icon:'settings', name:'Jenkins', hardened:false, image:'jenkins/jenkins', tag:'lts', cat:'Dev Tools',
   desc:'Automation server for building, testing and deploying code (CI/CD).',
   ports:[{host:'8095', container:'8080'},{host:'50000', container:'50000'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/jenkins', container:'/var/jenkins_home'}],
   cmd:'', docs:'https://hub.docker.com/r/jenkins/jenkins'},

  {id:'verdaccio', icon:'package', name:'Verdaccio', hardened:false, image:'verdaccio/verdaccio', tag:'latest', cat:'Dev Tools',
   desc:'Lightweight private npm registry for hosting your own packages.',
   ports:[{host:'4873', container:'4873'}], envs:[],
   volumes:[{host:'/opt/vortexpanel/docker-data/verdaccio', container:'/verdaccio/storage'}],
   cmd:'', docs:'https://hub.docker.com/r/verdaccio/verdaccio'},
];

function wafPage() {
  return {
    loading: true, modsecInstalled: false,
    wtab: 'overview', period: 'today',
    stats: {total:0, categories:[], top_ips:[], top_uris:[], timeline:[]},
    blockadeEntries: [], blockadeTotal: 0, blockadePage: 1, blockadeSearch: '',
    listsText: {ip_whitelist:'', ip_blacklist:'', ua_blacklist:'', url_blacklist:''},
    listsSaving: false,
    _charts: {},

    async init() {
      const r = await get('/api/security/modsecurity');
      this.modsecInstalled = !!(r.ok && r.installed);
      if (r.ok) await this.wafLoad2();
      this.loading = false;
      if (this.modsecInstalled) {
        await this.loadStats();
      }
      if (!vpOnce(this, 'init')) return;
      window.addEventListener('vp:page', async (e) => {
        if (e.detail !== 'waf') return;
        // Always re-check install status on returning to this page --
        // it can genuinely change while the user was elsewhere (installed
        // or uninstalled via the App Store). Trusting the flag from the
        // very first load meant a fresh install never showed anything
        // but the stale "not installed" state without a full page reload.
        const wasInstalled = this.modsecInstalled;
        const r2 = await get('/api/security/modsecurity');
        this.modsecInstalled = !!(r2.ok && r2.installed);
        await this.wafLoad2();
        if (this.modsecInstalled) {
          if (!wasInstalled || this.wtab === 'overview') this.loadStats();
        }
        // (not 'lists': reloading it would discard unsaved textarea edits)
        if (this.wtab !== 'overview' && this.wtab !== 'lists') this.wafOpenTab(this.wtab);
      });
      window.addEventListener('vp:module-changed', async (e) => {
        // Real-time update the moment an install/uninstall actually
        // completes, matching the same pattern already used on the
        // Security page's WAF tab -- don't make the user navigate away
        // and back just to see a fresh install take effect.
        if (e.detail?.id !== 'modsecurity' && e.detail?.id !== 'caddy') return;
        const r3 = await get('/api/security/modsecurity');
        this.modsecInstalled = !!(r3.ok && r3.installed);
        await this.wafLoad2();
        if (this.modsecInstalled) this.loadStats();
      });
    },

    async loadStats() {
      const r = await get('/api/security/waf/stats?period=' + this.period);
      if (r.ok) {
        this.stats = r;
        this.$nextTick(() => this._renderTimeline());
      }
    },

    async loadBlockadeLog() {
      const params = new URLSearchParams({page: this.blockadePage, per_page: 20});
      if (this.blockadeSearch) params.set('q', this.blockadeSearch);
      const r = await get('/api/security/waf/blockade-log?' + params.toString());
      if (r.ok) {
        this.blockadeEntries = r.entries || [];
        this.blockadeTotal = r.total || 0;
      }
    },

    async loadLists() {
      const r = await get('/api/security/modsecurity/lists');
      if (r.ok) {
        const l = r.lists || {};
        this.listsText = {
          ip_whitelist:  (l.ip_whitelist  || []).join('\n'),
          ip_blacklist:  (l.ip_blacklist  || []).join('\n'),
          ua_blacklist:  (l.ua_blacklist  || []).join('\n'),
          url_blacklist: (l.url_blacklist || []).join('\n'),
        };
      }
    },

    async saveLists() {
      this.listsSaving = true;
      const toArr = (s) => s.split('\n').map(x => x.trim()).filter(Boolean);
      const body = {
        ip_whitelist:  toArr(this.listsText.ip_whitelist),
        ip_blacklist:  toArr(this.listsText.ip_blacklist),
        ua_blacklist:  toArr(this.listsText.ua_blacklist),
        url_blacklist: toArr(this.listsText.url_blacklist),
      };
      const r = await post('/api/security/modsecurity/lists', body);
      this.listsSaving = false;
      if (r.ok) {
        toast('Saved — web server reloaded with the updated rules', 'success');
      } else {
        toast(r.error || 'Save failed — nothing on the server was changed', 'error');
      }
    },

    // --- WAF 2.0 (exceptions, per-site mode, region, custom rules, rate
    // limits, list import/export, Caddy/Coraza) ---------------------------------
    // All state is declared up front: Alpine merges nested x-data scopes, so a
    // property created later on `this` could leak to / collide with the root.
    wafSites: [],                       // [{domain, webserver}]
    wafOv: {exists:false, engine:'Off', paranoia:0, geoip_installed:false, malicious:0},
    wafCaddy: {installed:false, wired_sites:[], in_sync:true, geoip_note:''},
    wafCaddyBusy: '',
    wafHits: [], wafHitsExists: true, wafHitsDomain: '', wafHitsLoading: false,
    wafExcModel: {}, wafExcLoading: false,
    wafCatalog: {categories:[], rules:{}, protected:[], always_block:[]},
    wafExcForm: {show:false, saving:false, domain:'', url_prefix:'', methods:'', client_ips:'', rule_ids:'', note:'', force:false,
                 pickCat:'', pickSearch:''},
    wafModeBusy: '',
    wafGeo: {rules:[], geoip_installed:false, geoip_db:''},
    wafGeoForm: {country:'', action:'block', status:'403', note:'', saving:false},
    wafGeoInstalling: false, wafGeoInstallLog: '',
    wafCustom: {rules:[], fields:[]},
    wafCustomForm: {show:false, saving:false, name:'', domain:'', action:'block', status:'403', enabled:true,
                    conditions:[{field:'uri_prefix', value:''}]},
    wafRl: {rules:[], nginx:false},
    wafRlForm: {name:'', url:'/', rps:10, burst:'', status:'503', domain:'', saving:false},
    wafRlWarning: '',
    wafImport: {text:'', mode:'merge', saving:false},
    wafStatusCodes: ['400','403','404','406','429','451','503'],
    wafFieldHints: {
      ip:'Comma-separated IPs or CIDRs', country:'2-letter ISO code (needs GeoIP)', method:'GET, POST, ...',
      uri_prefix:'Path prefix, e.g. /admin', uri_contains:'Text anywhere in the URI', uri_regex:'Regular expression on the URI',
      query:'Text in the query string', user_agent:'Regular expression on the User-Agent', referer:'Regular expression on the Referer',
    },

    get wafEngineReady() { return this.modsecInstalled || this.wafCaddy.installed; },

    // Every domain the WAF can be configured for: hosted sites plus any domain
    // that already has WAF settings (a removed site's entries stay visible).
    get wafDomains() {
      const s = new Set(this.wafSites.map(x => x.domain));
      Object.keys(this.wafExcModel || {}).forEach(d => s.add(d));
      return [...s].sort();
    },

    get wafExcRows() {
      const rows = [];
      for (const [dom, entry] of Object.entries(this.wafExcModel || {})) {
        for (const e of ((entry && entry.exceptions) || [])) rows.push({...e, domain: dom});
      }
      return rows;
    },

    get wafCounts() {
      return {
        exceptions: this.wafExcRows.length,
        region: (this.wafGeo.rules || []).length,
        custom: (this.wafCustom.rules || []).length,
        ratelimit: (this.wafRl.rules || []).length,
      };
    },

    wafSiteMode(domain) {
      const e = (this.wafExcModel || {})[domain];
      return (e && e.site_mode) || 'enforce';
    },

    wafSiteServer(domain) {
      const s = this.wafSites.find(x => x.domain === domain);
      return s ? (s.webserver || '') : '';
    },

    wafRuleClass(rid) {
      const n = parseInt(rid, 10);
      const inR = (list) => (list || []).some(r => n >= r.from && n <= r.to);
      if (inR(this.wafCatalog.protected)) return 'protected';
      if (inR(this.wafCatalog.always_block)) return 'always_block';
      return '';
    },

    wafRuleCategory(rid) {
      const n = parseInt(rid, 10);
      const c = (this.wafCatalog.categories || []).find(c => n >= c.from && n <= c.to);
      return c ? c.name : '';
    },

    // Rules from the installed CRS for the picker, filtered by category/search.
    get wafPickRules() {
      const f = this.wafExcForm;
      const q = (f.pickSearch || '').toLowerCase().trim();
      const cat = (this.wafCatalog.categories || []).find(c => String(c.from) === String(f.pickCat));
      const out = [];
      for (const [id, msg] of Object.entries(this.wafCatalog.rules || {})) {
        const n = parseInt(id, 10);
        if (cat && (n < cat.from || n > cat.to)) continue;
        if (q && !id.includes(q) && !String(msg).toLowerCase().includes(q)) continue;
        out.push({id, msg, cls: this.wafRuleClass(id)});
        if (out.length >= 80) break;
      }
      return out.sort((a, b) => a.id.localeCompare(b.id));
    },

    get wafExcIds() {
      return String(this.wafExcForm.rule_ids || '').split(/[\s,]+/).map(x => x.trim()).filter(Boolean);
    },

    get wafExcNeedsForce() { return this.wafExcIds.some(id => this.wafRuleClass(id) === 'always_block'); },

    async wafLoad2() {
      // Everything WAF 2.0 shows in the overview strip; the tab data loads on demand.
      const [ws, ov, cs, ex, geo, cr, rl] = await Promise.all([
        get('/api/websites'), get('/api/security/waf/overview'), get('/api/security/waf/caddy/status'),
        get('/api/security/waf/exceptions'), get('/api/security/waf/geo'),
        get('/api/security/waf/custom-rules-builder'), get('/api/security/waf/ratelimit'),
      ]);
      if (ws.ok) this.wafSites = (ws.sites || []).map(s => ({domain: s.domain, webserver: s.webserver || ''}));
      if (ov.ok) this.wafOv = {...this.wafOv, ...ov};
      if (cs.ok) this.wafCaddy = {...this.wafCaddy, ...cs};
      if (ex.ok) this.wafExcModel = ex.sites || {};
      if (geo.ok) this.wafGeo = {rules: geo.rules || [], geoip_installed: !!geo.geoip_installed, geoip_db: geo.geoip_db || ''};
      if (cr.ok) this.wafCustom = {rules: cr.rules || [], fields: cr.fields || []};
      if (rl.ok) this.wafRl = {rules: rl.rules || [], nginx: !!rl.nginx};
    },

    wafOpenTab(id) {
      this.wtab = id;
      if (id === 'blockade') this.loadBlockadeLog();
      else if (id === 'lists') this.loadLists();
      else if (id === 'hits') this.wafLoadHits();
      else if (id === 'exceptions') { this.wafLoadExceptions(); this.wafLoadCatalog(); }
      else if (id === 'region') this.wafLoadGeo();
      else if (id === 'custom') this.wafLoadCustom();
      else if (id === 'ratelimit') this.wafLoadRl();
    },

    async wafLoadHits() {
      this.wafHitsLoading = true;
      const q = this.wafHitsDomain ? '?domain=' + encodeURIComponent(this.wafHitsDomain) : '';
      const r = await get('/api/security/waf/recent-hits' + q);
      this.wafHitsLoading = false;
      if (r.ok) { this.wafHits = r.hits || []; this.wafHitsExists = r.exists !== false; }
      else toast(r.error || 'Could not load recent hits', 'error');
    },

    async wafLoadExceptions() {
      this.wafExcLoading = true;
      const [r, ws] = await Promise.all([get('/api/security/waf/exceptions'), get('/api/websites')]);
      this.wafExcLoading = false;
      if (ws.ok) this.wafSites = (ws.sites || []).map(s => ({domain: s.domain, webserver: s.webserver || ''}));
      if (r.ok) this.wafExcModel = r.sites || {};
      else toast(r.error || 'Could not load exceptions', 'error');
    },

    async wafLoadCatalog() {
      if ((this.wafCatalog.categories || []).length) return;
      const r = await get('/api/security/waf/rule-catalog');
      if (r.ok) this.wafCatalog = {categories: r.categories || [], rules: r.rules || {},
                                   protected: r.protected || [], always_block: r.always_block || []};
    },

    wafNewException(hit) {
      this.wafLoadCatalog();
      let path = '';
      if (hit && hit.uri) { path = String(hit.uri).split('?')[0]; }
      this.wafExcForm = {show:true, saving:false,
        domain: (hit && hit.domain) || this.wafHitsDomain || (this.wafDomains[0] || ''),
        url_prefix: path, methods: (hit && hit.method) || '', client_ips: '',
        rule_ids: (hit && hit.rule_id) ? String(hit.rule_id) : '', note: hit ? 'From WAF hit ' + (hit.timestamp || '') : '',
        force: false, pickCat: '', pickSearch: ''};
    },

    wafPickRule(id) {
      if (this.wafRuleClass(id) === 'protected') { toast('Rule ' + id + ' is a protected protocol-integrity rule and cannot be excepted', 'error'); return; }
      const ids = this.wafExcIds;
      if (!ids.includes(String(id))) ids.push(String(id));
      this.wafExcForm.rule_ids = ids.join(', ');
    },

    async wafSaveException() {
      const f = this.wafExcForm;
      if (!f.domain) { toast('Choose a site', 'error'); return; }
      const split = (s) => String(s || '').split(/[\s,]+/).map(x => x.trim()).filter(Boolean);
      const body = {domain: f.domain, url_prefix: (f.url_prefix || '').trim(), methods: split(f.methods).map(m => m.toUpperCase()),
                    client_ips: split(f.client_ips), rule_ids: this.wafExcIds, note: f.note || '', force: !!f.force};
      f.saving = true;
      const r = await post('/api/security/waf/exceptions', body);
      f.saving = false;
      if (r.ok) { toast('Exception added and applied', 'success'); f.show = false; await this.wafLoadExceptions(); }
      else toast(r.error || 'Could not add the exception', 'error');
    },

    async wafDeleteException(row) {
      if (!confirm('Remove this exception for ' + row.domain + ' (' + row.url_prefix + ')? The excepted rules apply again.')) return;
      const r = await del('/api/security/waf/exceptions/' + encodeURIComponent(row.id) + '?domain=' + encodeURIComponent(row.domain));
      if (r.ok) { toast('Exception removed', 'success'); await this.wafLoadExceptions(); }
      else toast(r.error || 'Could not remove the exception', 'error');
    },

    async wafSetSiteMode(domain, mode, el) {
      const prev = this.wafSiteMode(domain);
      if (mode === prev) return;
      if (mode === 'off' && !confirm('Turn the WAF off for ' + domain + '? Requests to this site are no longer inspected.')) { if (el) el.value = prev; return; }
      this.wafModeBusy = domain;
      const r = await post('/api/security/waf/site-mode', {domain, mode});
      this.wafModeBusy = '';
      if (r.ok) { toast(domain + ': WAF ' + (mode === 'enforce' ? 'enforcing' : mode === 'detect' ? 'detection only' : 'off'), 'success'); }
      else { toast(r.error || 'Could not change the mode', 'error'); if (el) el.value = prev; }
      await this.wafLoadExceptions();
    },

    async wafCaddySync() {
      this.wafCaddyBusy = 'sync';
      const r = await post('/api/security/waf/caddy/sync', {});
      this.wafCaddyBusy = '';
      if (r.ok) toast('Caddy WAF configuration regenerated', 'success');
      else toast(r.error || 'Sync failed', 'error');
      const cs = await get('/api/security/waf/caddy/status');
      if (cs.ok) this.wafCaddy = {...this.wafCaddy, ...cs};
    },

    async wafCaddySite(domain, enable) {
      if (!enable && !confirm('Stop running the WAF on the Caddy site ' + domain + '?')) return;
      this.wafCaddyBusy = domain;
      const r = enable ? await post('/api/security/waf/caddy/site', {domain})
                       : await del('/api/security/waf/caddy/site?domain=' + encodeURIComponent(domain));
      this.wafCaddyBusy = '';
      if (r.ok) toast(r.message || (domain + (enable ? ': WAF enabled on Caddy' : ': WAF removed from Caddy')), 'success');
      else toast(r.error || 'Failed', 'error');
      const cs = await get('/api/security/waf/caddy/status');
      if (cs.ok) this.wafCaddy = {...this.wafCaddy, ...cs};
    },

    async wafLoadGeo() {
      const r = await get('/api/security/waf/geo');
      if (r.ok) this.wafGeo = {rules: r.rules || [], geoip_installed: !!r.geoip_installed, geoip_db: r.geoip_db || ''};
      else toast(r.error || 'Could not load region rules', 'error');
    },

    async wafInstallGeoDb() {
      if (!confirm('Download and install a free country GeoIP database (DB-IP Country Lite, CC BY 4.0) on this server?')) return;
      this.wafGeoInstalling = true; this.wafGeoInstallLog = '';
      const r = await post('/api/security/waf/geo/install-db', {});
      this.wafGeoInstalling = false;
      this.wafGeoInstallLog = [...(r.log || []), r.attribution || ''].filter(Boolean).join('\n');
      if (r.ok) toast('GeoIP database installed: ' + (r.db || ''), 'success');
      else toast(r.error || 'Could not install a GeoIP database', 'error');
      await this.wafLoadGeo();
    },

    async wafAddGeo() {
      const f = this.wafGeoForm;
      const cc = (f.country || '').trim().toUpperCase();
      if (!/^[A-Z]{2}$/.test(cc)) { toast('Enter a 2-letter country code, e.g. CN', 'error'); return; }
      f.saving = true;
      const r = await post('/api/security/waf/geo', {country: cc, action: f.action, status: f.status, note: f.note});
      f.saving = false;
      if (r.ok) { toast('Region rule for ' + cc + ' applied', 'success'); this.wafGeoForm = {country:'', action:'block', status:'403', note:'', saving:false}; await this.wafLoadGeo(); }
      else toast(r.error || 'Could not save the region rule', 'error');
    },

    async wafDeleteGeo(code) {
      if (!confirm('Remove the region rule for ' + code + '?')) return;
      const r = await del('/api/security/waf/geo/' + encodeURIComponent(code));
      if (r.ok) { toast('Region rule removed', 'success'); await this.wafLoadGeo(); }
      else toast(r.error || 'Could not remove the region rule', 'error');
    },

    async wafLoadCustom() {
      const r = await get('/api/security/waf/custom-rules-builder');
      if (r.ok) this.wafCustom = {rules: r.rules || [], fields: r.fields || []};
      else toast(r.error || 'Could not load custom rules', 'error');
    },

    wafNewCustom() {
      this.wafCustomForm = {show:true, saving:false, name:'', domain:'', action:'block', status:'403', enabled:true,
                            conditions:[{field:'uri_prefix', value:''}]};
    },

    async wafSaveCustom() {
      const f = this.wafCustomForm;
      const conds = (f.conditions || []).filter(c => String(c.value || '').trim()).map(c => ({field: c.field, value: String(c.value).trim()}));
      if (!f.name.trim()) { toast('Give the rule a name', 'error'); return; }
      if (!conds.length) { toast('Add at least one condition with a value', 'error'); return; }
      f.saving = true;
      const r = await post('/api/security/waf/custom-rules-builder', {name: f.name, domain: f.domain, action: f.action,
                                                                     status: f.status, enabled: !!f.enabled, conditions: conds});
      f.saving = false;
      if (r.ok) { toast('Custom rule added and applied', 'success'); f.show = false; await this.wafLoadCustom(); }
      else toast(r.error || 'Could not add the rule', 'error');
    },

    async wafDeleteCustom(rule) {
      if (!confirm('Delete the custom rule "' + rule.name + '"?')) return;
      const r = await del('/api/security/waf/custom-rules-builder/' + encodeURIComponent(rule.id));
      if (r.ok) { toast('Custom rule deleted', 'success'); await this.wafLoadCustom(); }
      else toast(r.error || 'Could not delete the rule', 'error');
    },

    async wafLoadRl() {
      const r = await get('/api/security/waf/ratelimit');
      if (r.ok) this.wafRl = {rules: r.rules || [], nginx: !!r.nginx};
      else toast(r.error || 'Could not load rate limits', 'error');
    },

    async wafAddRl() {
      const f = this.wafRlForm;
      if (!/^[A-Za-z0-9_]{1,32}$/.test(f.name || '')) { toast('Name: letters, digits and underscore only (max 32)', 'error'); return; }
      f.saving = true; this.wafRlWarning = '';
      const body = {name: f.name, url: (f.url || '/').trim(), rps: parseInt(f.rps, 10), status: f.status, domain: f.domain};
      if (String(f.burst).trim() !== '') body.burst = parseInt(f.burst, 10);
      const r = await post('/api/security/waf/ratelimit', body);
      f.saving = false;
      if (r.ok) {
        toast('Rate limit zone created. Add the shown limit_req line to the site to activate it.', 'success');
        this.wafRlWarning = r.warning || '';
        this.wafRlForm = {name:'', url:'/', rps:10, burst:'', status:'503', domain:'', saving:false};
        await this.wafLoadRl();
      } else toast(r.error || 'Could not create the rate limit', 'error');
    },

    async wafDeleteRl(rule) {
      if (!confirm('Delete the rate limit "' + rule.name + '"? Remove its limit_req line from the site first, or nginx will refuse the change.')) return;
      const r = await del('/api/security/waf/ratelimit/' + encodeURIComponent(rule.id));
      if (r.ok) { toast('Rate limit deleted', 'success'); await this.wafLoadRl(); }
      else toast(r.error || 'Could not delete the rate limit', 'error');
    },

    wafCopy(text) {
      if (!navigator.clipboard) { toast('Clipboard not available - select the text and copy it', 'error'); return; }
      navigator.clipboard.writeText(text).then(() => toast('Copied', 'success'), () => toast('Copy failed', 'error'));
    },

    async wafExportLists() {
      const r = await get('/api/security/waf/lists/export');
      if (!r.ok) { toast(r.error || 'Export failed', 'error'); return; }
      const blob = new Blob([JSON.stringify({lists: r.lists || {}}, null, 2)], {type: 'application/json'});
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'vortexpanel-waf-lists-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(a.href), 2000);
    },

    wafImportFile(ev) {
      const file = ev.target.files && ev.target.files[0];
      if (!file) return;
      const rd = new FileReader();
      rd.onload = () => { this.wafImport.text = String(rd.result || ''); };
      rd.readAsText(file);
      ev.target.value = '';
    },

    async wafImportLists() {
      let data;
      try { data = JSON.parse(this.wafImport.text || ''); } catch (e) { toast('Not valid JSON: ' + e.message, 'error'); return; }
      const lists = (data && typeof data.lists === 'object' && data.lists) ? data.lists : data;
      if (!lists || typeof lists !== 'object' || Array.isArray(lists)) { toast('Expected an object with ip_whitelist / ip_blacklist / ua_blacklist / url_blacklist', 'error'); return; }
      if (this.wafImport.mode === 'replace' && !confirm('Replace ALL current list entries with the imported ones?')) return;
      this.wafImport.saving = true;
      const r = await post('/api/security/waf/lists/import', {lists, mode: this.wafImport.mode});
      this.wafImport.saving = false;
      if (r.ok) { toast('Lists imported and applied', 'success'); this.wafImport.text = ''; await this.loadLists(); }
      else toast(r.error || 'Import failed', 'error');
    },

    _renderTimeline() {
      if (typeof Chart === 'undefined') return;
      const el = document.getElementById('vp-chart-waf-timeline');
      if (!el) return;
      const labels = (this.stats.timeline || []).map(t => t.label);
      const data   = (this.stats.timeline || []).map(t => t.count);

      if (this._charts.timeline) {
        this._charts.timeline.data.labels = labels;
        this._charts.timeline.data.datasets[0].data = data;
        this._charts.timeline.update('none');
        return;
      }
      const css = getComputedStyle(document.documentElement);
      const purple = css.getPropertyValue('--stat-cpu').trim() || '#9333ea';
      const grid    = css.getPropertyValue('--border').trim() || 'rgba(148,163,184,.15)';
      const text    = css.getPropertyValue('--text-muted').trim() || '#94a3b8';
      this._charts.timeline = new Chart(el, {
        type: 'bar',
        data: { labels, datasets: [{ label: 'Blocked', data, backgroundColor: purple + '99', borderColor: purple, borderWidth: 1 }] },
        options: {
          responsive: true, maintainAspectRatio: false, animation: false,
          scales: {
            x: { grid: {display:false}, ticks: { color: text, font:{size:10} } },
            y: { min: 0, grid: { color: grid }, ticks: { color: text, font:{size:10}, precision: 0 } },
          },
          plugins: { legend: { display: false } },
        },
      });
    },
  };
}

function dockerPage() {
  return {
    status: {installed:false, running:false, version:''},
    loading: true,
    containers: [], images: [], volumes: [], networks: [],
    tab: 'catalog',
    catalogFilter: 'All', search: '',
    showRun: false, runTarget: null,
    runForm: {name:'', ports:[], envs:[], volumes:[], restart:'unless-stopped', cmd:''},
    jobModal:   {show:false, title:'', lines:[], done:false, success:false},
    logsModal:  {show:false, name:'', content:''},
    statsModal: {show:false, name:'', stats:{}},

    async init() {
      await this.loadStatus();
      if (this.status.running) await Promise.all([this.loadContainers(), this.loadImages()]);
      this.loading = false;
      if (!vpOnce(this, 'init')) return;
      document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", async (e) => { if(e.detail==="docker") { await this.loadStatus(); if(this.status.running){ this.loadContainers(); this.loadImages(); } } });
      window.addEventListener('vp-docker-domain-save', () => this.saveDomain());
      window.addEventListener('vp-docker-domain-remove', () => this.removeDomain());
    },

    async loadStatus()     { const r=await get('/api/docker/status');     if(r.ok) this.status=r; },
    async loadContainers() { const r=await get('/api/docker/containers'); if(r.ok) this.containers=r.containers||[]; },
    async loadImages()     { const r=await get('/api/docker/images');     if(r.ok) this.images=r.images||[]; },
    async loadVolumes()    {
      const [v,n] = await Promise.all([get('/api/docker/volumes'),get('/api/docker/networks')]);
      if(v.ok) this.volumes=v.volumes||[];
      if(n.ok) this.networks=n.networks||[];
    },

    get categories() { return ['All',...new Set(DOCKER_CATALOG.map(i=>i.cat))]; },

    get filteredCatalog() {
      return DOCKER_CATALOG.filter(img => {
        const mc = this.catalogFilter==='All' || img.cat===this.catalogFilter;
        const ms = !this.search ||
          img.name.toLowerCase().includes(this.search.toLowerCase()) ||
          img.image.toLowerCase().includes(this.search.toLowerCase());
        return mc && ms;
      });
    },

    isInstalled(img) {
      return this.images.some(i =>
        i.repository===img.image || i.repository.includes(img.image.split('/').pop())
      );
    },

    openRun(img) {
      this.runTarget = img;
      this.runForm = {
        name:    img.id+'_1',
        ports:   img.ports.map(p=>({...p})),
        envs:    img.envs.map(e=>({...e})),
        volumes: img.volumes.map(v=>({...v})),
        restart: 'unless-stopped',
        cmd:     img.cmd||'',
      };
      this.showRun = true;
    },

    async pullAndRun() {
      if (!this.runTarget) return;
      const image = `${this.runTarget.image}:${this.runTarget.tag||'latest'}`;
      this.showRun = false;
      this.jobModal = {show:true, title:'Deploying: '+this.runTarget.name, lines:[], done:false, success:false};
      const r = await post('/api/docker/run', {
        image,
        name:    this.runForm.name,
        ports:   this.runForm.ports.filter(p=>p.host&&p.container),
        envs:    this.runForm.envs.filter(e=>e.key),
        volumes: this.runForm.volumes.filter(v=>v.host&&v.container),
        restart: this.runForm.restart,
        cmd:     this.runForm.cmd||'',
      });
      if (!r.ok) { this.jobModal.lines=[r.error||'Failed']; this.jobModal.done=true; return; }
      const target = this.runTarget;
      vpPollJob(`/api/docker/job/${r.job_id}`,
        (j) => { this.jobModal.lines = j.lines||[]; },
        async (j) => {
          if (j.error) this.jobModal.lines = [...(this.jobModal.lines||[]), j.error];
          this.jobModal.done=true; this.jobModal.success=!!j.success;
          if (j.success) { toast(target.name+' deployed!','success'); await Promise.all([this.loadContainers(),this.loadImages()]); }
        }, {interval:600, maxMisses:200});
    },

    async containerAction(ct, action) {
      if (action==='remove' && !confirm(`Remove container ${ct.name}?`)) return;
      const r = await post(`/api/docker/containers/${ct.id}/action`, {action});
      if (r.ok) { toast(`${action} ${ct.name}`,'success'); await this.loadContainers(); }
      else toast(r.error||'Failed','error');
    },

    async showLogs(ct) {
      const r = await get(`/api/docker/containers/${ct.id}/logs`);
      if (r.ok) this.logsModal = {show:true, name:ct.name, content:r.logs};
      else toast(r.error||'Could not load logs','error');
    },

    async showStats(ct) {
      const r = await get(`/api/docker/containers/${ct.id}/stats`);
      if (r.ok) this.statsModal = {show:true, name:ct.name, stats:r};
      else toast(r.error||'Could not load stats','error');
    },

    async removeImage(img) {
      if (!confirm(`Remove ${img.repository}:${img.tag}?`)) return;
      const r = await del(`/api/docker/images/${encodeURIComponent(img.id)}`);
      if (r.ok) { toast('Removed','success'); await this.loadImages(); }
      else toast(r.error||'Failed (may be in use)','error');
    },

    async prune() {
      if (!confirm('Remove stopped containers + unused images and networks?')) return;
      const r = await post('/api/docker/system/prune', {});
      if (r.ok) { toast('System pruned','success'); await Promise.all([this.loadContainers(),this.loadImages()]); }
      else toast(r.error||'Prune failed','error');
    },

    async openDomainModal(ct) {
      const s = Alpine.store('vp').dockerDomain;
      s.show          = true;
      s.name          = ct.name;
      s.domain        = ct.domain || '';
      s.port          = '';
      s.detectedPorts = ct.ports || '';
      s.hasExisting   = !!ct.domain;
      s.loading       = false;
      const wsInfo = await get('/api/docker/webserver');
      s.webserver = wsInfo.webserver || '';
      if (!wsInfo.ok && wsInfo.message) toast(wsInfo.message,'error');
      // Pre-fill existing port if editing
      if (ct.domain) {
        const d = await get(`/api/docker/containers/${encodeURIComponent(ct.name)}/domain`);
        if (d.ok && d.domain) s.port = d.domain.port || '';
      }
    },

    async saveDomain() {
      const s = Alpine.store('vp').dockerDomain;
      if (!s.domain || !s.port) { toast('Domain and host port are required','error'); return; }
      s.loading = true;
      const r = await post(`/api/docker/containers/${encodeURIComponent(s.name)}/domain`, {
        domain: s.domain, port: s.port,
      });
      s.loading = false;
      if (r.ok) {
        toast('Domain assigned — proxy configured via '+r.webserver, 'success');
        s.show = false;
        await this.loadContainers();
      } else {
        toast(r.error || 'Failed to assign domain', 'error');
      }
    },

    async removeDomain() {
      const s = Alpine.store('vp').dockerDomain;
      if (!confirm(`Remove domain from ${s.name}? This deletes the reverse-proxy config.`)) return;
      const r = await del(`/api/docker/containers/${encodeURIComponent(s.name)}/domain`);
      if (r.ok) {
        toast('Domain removed', 'success');
        s.show = false;
        await this.loadContainers();
      } else {
        toast(r.error || 'Failed to remove domain', 'error');
      }
    },
  };
}

// --- CRON ----------------------------------------------------------------------
function cronPage() {
  return {
    jobs: [], templates: [], schedulePresets: [],
    showForm: false, editTarget: null,
    schedulePreset: '* * * * *', scheduleHuman: 'Every minute',
    showCustom: false, selectedTemplate: null,
    form: {name:'', schedule:'0 0 * * *', command:'', type:'shell', user:'root'},
    runModal: {show:false, name:'', cmd:'', lines:[], done:false, exit:null},
    logModal: {show:false, name:'', log:'', last_run:'', last_exit:''},
    _pollTimer: null,

    typeIcon(t) {
      return {shell:'terminal',php:'database',python:'code',node:'dot',url:'globe',
              backup:'hard-drive',db_backup:'database',certbot:'lock',log_clear:'trash',custom:'settings'}[t]||'settings';
    },

    async init() {
      const r = await get('/api/cron/presets');
      if (r.ok) { this.templates=r.templates||[]; this.schedulePresets=r.schedules||[]; }
      this.selectedTemplate = this.templates.find(t=>t.id==='shell')||null;
      await this.load();
      if (!vpOnce(this, 'init')) return;
      document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="cron") this.load(); });
    },

    async load() {
      const r = await get('/api/cron/jobs');
      if (r.ok) this.jobs = r.jobs||[];
    },

    openAdd() {
      this.editTarget=null;
      this.form={name:'',schedule:'0 0 * * *',command:'',type:'shell',user:'root'};
      this.schedulePreset='0 0 * * *'; this.scheduleHuman='Daily at midnight';
      this.showCustom=false;
      this.selectedTemplate=this.templates.find(t=>t.id==='shell')||null;
      this.showForm=true;
    },

    openEdit(j) {
      this.editTarget=j;
      this.form={name:j.name, schedule:j.schedule, command:j.command, type:j.type||'shell', user:j.user||'root'};
      const match=this.schedulePresets.find(p=>p.value===j.schedule);
      this.schedulePreset=match?match.value:'custom';
      this.showCustom=!match;
      this.scheduleHuman=j.schedule_human||j.schedule;
      this.selectedTemplate=this.templates.find(t=>t.id===j.type)||this.templates[0]||null;
      this.showForm=true;
    },

    selectType(t) {
      this.form.type=t.id; this.selectedTemplate=t;
      if (t.cmd && !this.editTarget) this.form.command=t.cmd;
    },

    onPresetChange() {
      if (this.schedulePreset==='custom') { this.showCustom=true; return; }
      this.showCustom=false; this.form.schedule=this.schedulePreset;
      this.updateScheduleHuman();
    },

    updateScheduleHuman() {
      const p=this.schedulePresets.find(p=>p.value===this.form.schedule);
      if (p&&p.value!=='custom') { this.scheduleHuman=p.label; return; }
      const parts=this.form.schedule.split(' ');
      if (parts.length!==5) { this.scheduleHuman=this.form.schedule; return; }
      const [mn,hr,dom,mon,dow]=parts;
      if (mn==='*'&&hr==='*') this.scheduleHuman='Every minute';
      else if (hr==='*') this.scheduleHuman=`Every hour at :${mn.padStart(2,'0')}`;
      else if (dom==='*'&&mon==='*'&&dow==='*') this.scheduleHuman=`Daily at ${hr.padStart(2,'0')}:${mn.padStart(2,'0')}`;
      else this.scheduleHuman=this.form.schedule;
    },

    async save() {
      if (!this.form.command)                  { toast('Command required','error'); return; }
      if (this.form.schedule.split(' ').length!==5) { toast('Invalid schedule','error'); return; }
      const r = this.editTarget
        ? await put(`/api/cron/jobs/${this.editTarget.id}`, this.form)
        : await post('/api/cron/jobs', this.form);
      if (r.ok) { toast(this.editTarget?'Task updated':'Task added','success'); this.showForm=false; await this.load(); }
      else toast(r.error||'Failed','error');
    },

    async toggleJob(j, enable) {
      const r = await post(`/api/cron/jobs/${j.id}/toggle`, {enable});
      if (r.ok) { j.enabled=enable; toast(enable?'Enabled':'Disabled','success'); }
      else toast(r.error||'Failed','error');
    },

    async del(j) {
      if (!confirm(`Delete task "${j.name||j.command}"?`)) return;
      const r = await del(`/api/cron/jobs/${j.id}`);
      if (r.ok) { toast('Deleted','success'); await this.load(); }
      else toast(r.error||'Delete failed','error');
    },

    async runNow(j) {
      this.runModal = {show:true, name:j.name||'Task', cmd:j.command, lines:[], done:false, exit:null};
      const r = await post(`/api/cron/jobs/${j.id}/run`, {});
      if (!r.ok) { this.runModal.lines=['Error: '+(r.error||'Failed')]; this.runModal.done=true; return; }
      // The old setInterval kept polling forever (500 ms, even after the
      // modal was closed) whenever the run status was not found.
      if (this._stopRunPoll) this._stopRunPoll();
      const modal = this.runModal;
      this._stopRunPoll = vpPollJob(`/api/cron/run/${r.run_id}`,
        (s) => {
          modal.lines=s.lines||[];
          this.$nextTick(()=>{ if(this.$refs.runTerminal) this.$refs.runTerminal.scrollTop=this.$refs.runTerminal.scrollHeight; });
        },
        async (s) => {
          if (!s.ok) modal.lines=[...(modal.lines||[]), 'Error: '+s.error];
          modal.done=true; modal.exit=s.ok ? s.exit_code : null;
          await this.load();
        }, {interval:700, maxMisses:120, active:()=>this.runModal===modal && modal.show});
    },

    async openLogs(j) {
      const r = await get(`/api/cron/jobs/${j.id}/logs`);
      if (r.ok) this.logModal={show:true, name:j.name||j.command, log:r.log, last_run:r.last_run, last_exit:r.last_exit};
      else toast(r.error||'Could not load the log','error');
    },
  };
}

// --- CADDY ----------------------------------------------------------------------
function caddyPage() {
  return {
    status: {installed:false, version:'', status:'inactive'},
    sites: [], webroot: '/www/wwwroot',
    showAdd: false, showCaddyfile: false,
    caddyfileContent: '', caddyfilePath: '/etc/caddy/Caddyfile',
    logContent: '',
    form: {domain:'', path:'', type:'static', php:'8.3', proxy_target:''},
    drawerShow: false, drawerSite: null, drawerConf: '',

    async init() { await Promise.all([this.loadStatus(), this.loadSites()]); if (!vpOnce(this, 'init')) return; document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="caddy") { this.loadStatus(); this.loadSites(); } }); },

    async loadStatus() {
      const r = await get('/api/caddy/status');
      if (r.ok) this.status=r;
    },

    async loadSites() {
      const r = await get('/api/caddy/sites');
      if (r.ok) { this.sites=r.sites||[]; this.webroot=r.webroot||'/www/wwwroot'; }
    },

    async create() {
      if (!this.form.domain) { toast('Domain required','error'); return; }
      const r = await post('/api/caddy/sites', this.form);
      if (r.ok) {
        toast('Site created!'+(r.note?' '+r.note:''),'success');
        this.showAdd=false;
        this.form={domain:'',path:'',type:'static',php:'8.3',proxy_target:''};
        await this.loadSites();
      } else toast(r.error||'Failed','error');
    },

    async del(domain) {
      if (!confirm(`Delete site ${domain}?`)) return;
      const r = await del(`/api/caddy/sites/${domain}`);
      if (r.ok) { toast('Deleted','success'); await this.loadSites(); }
      else toast(r.error||'Delete failed','error');
    },

    async sslInfo(domain) {
      // Referenced by the SSL badge in the Caddy sites table but never
      // defined (clicking it threw "sslInfo is not defined").
      const r = await get(`/api/caddy/sites/${domain}/ssl`);
      if (r.ok) alert('SSL certificate for '+domain+(r.path?'\n'+r.path:'')+'\n\n'+(r.info||'Caddy manages this certificate automatically.'));
      else toast(r.error||'Could not read certificate info','error');
    },

    async openDrawer(s) {
      this.drawerSite=s; this.drawerShow=true;
      const r = await get(`/api/caddy/sites/${s.domain}/config`);
      if (r.ok) this.drawerConf=r.content;
      else { this.drawerConf=''; toast(r.error||'Could not load the site config','error'); }
    },

    async saveDrawerConf() {
      const r = await put(`/api/caddy/sites/${this.drawerSite.domain}/config`, {content:this.drawerConf});
      toast(r.ok?'Saved & reloaded':('Error: '+(r.error||'')), r.ok?'success':'error');
    },

    async openCaddyfile() {
      const r = await get('/api/caddy/caddyfile');
      if (r.ok) { this.caddyfileContent=r.content; this.caddyfilePath=r.path; this.showCaddyfile=true; }
    },

    async saveCaddyfile() {
      const r = await put('/api/caddy/caddyfile', {content:this.caddyfileContent});
      if (r.ok) { toast('Saved & Caddy reloaded','success'); this.showCaddyfile=false; await this.loadSites(); }
      else toast('Error: '+(r.error||''),'error');
    },

    async control(action) {
      if (action==='stop' && !confirm('Stop Caddy? All sites it serves go offline.')) return;
      const r = await post('/api/caddy/control', {action});
      if (r.ok) { this.status.status=r.status; toast(`${action} Caddy`,'success'); }
      else toast(r.error||`${action} failed`,'error');
    },

    async loadLogs() {
      const r = await get('/api/caddy/logs?lines=150');
      if (r.ok) this.logContent=r.logs;
    },
  };
}

// --- CDN ------------------------------------------------------------------------
function cdnPage() {
  return {
    providers: [], activeCdn: '',
    selectedProvider: null, view: 'grid',
    form: {}, showPw: {},
    testing: false, testResult: null, saving: false,
    cf:     {zones:[], selZone:'', settings:{}, dns:[], analytics:{}, purgeUrl:'', loading:false},
    bunny:  {zones:[], selZone:'', stats:{}, purgeUrl:'', loading:false},
    generic:{testUrl:'', domain:'', applyResult:''},
    sites:  [],

    async init() {
      await this.load();
      const ws = await get('/api/websites');
      if (ws.ok) this.sites=ws.sites||[];
      if (!vpOnce(this, 'init')) return;
      document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="cdn") this.load(); });
    },

    async load() {
      const r = await get('/api/cdn/providers');
      if (r.ok) { this.providers=r.providers||[]; this.activeCdn=r.active||''; }
    },

    selectProvider(p) {
      this.selectedProvider=p; this.form={}; this.showPw={}; this.testResult=null; this.view='settings';
    },

    async testConnection() {
      this.testing=true; this.testResult=null;
      let r;
      if (this.selectedProvider.id==='cloudflare')     r=await post('/api/cdn/cloudflare/test', this.form);
      else if (this.selectedProvider.id==='bunnycdn')  r=await post('/api/cdn/bunnycdn/test', this.form);
      else r=await post('/api/cdn/generic/test', {...this.form, provider:this.selectedProvider.id, test_url:this.generic.testUrl});
      this.testing=false; this.testResult=r;
      toast(r.ok?'Connection successful!':'Failed: '+(r.error||''), r.ok?'success':'error');
    },

    async saveConfig() {
      this.saving=true;
      const r = await put('/api/cdn/config', {...this.form, provider:this.selectedProvider.id});
      this.saving=false;
      if (r.ok) { toast(this.selectedProvider.name+' connected!','success'); this.activeCdn=this.selectedProvider.id; await this.load(); this.openDashboard(this.selectedProvider); }
      else toast(r.error||'Failed','error');
    },

    async disconnect(p) {
      if (!confirm(`Disconnect ${p.name}?`)) return;
      const r = await del('/api/cdn/config', {provider:p.id});
      if (!r.ok) { toast(r.error||'Failed','error'); return; }
      toast('Disconnected','success');
      if (this.activeCdn===p.id) { this.activeCdn=''; this.view='grid'; }
      await this.load();
    },

    async openDashboard(p) {
      this.selectedProvider=p; this.view='dashboard';
      if (p.id==='cloudflare') await this.loadCfZones();
      if (p.id==='bunnycdn')   await this.loadBunnyZones();
    },

    async loadCfZones() {
      this.cf.loading=true;
      const r=await get('/api/cdn/cloudflare/zones');
      this.cf.loading=false;
      if (r.ok) { this.cf.zones=r.zones||[]; if(r.zones?.length){this.cf.selZone=r.zones[0].id; await this.loadCfSettings();} }
      else toast(r.error||'Failed','error');
    },

    async loadCfSettings() {
      if (!this.cf.selZone) return;
      this.cf.loading=true;
      const [s,a]=await Promise.all([
        get(`/api/cdn/cloudflare/zone/${this.cf.selZone}/settings`),
        get(`/api/cdn/cloudflare/zone/${this.cf.selZone}/analytics`),
      ]);
      this.cf.loading=false;
      if (s.ok) this.cf.settings=s.settings||{};
      if (a.ok) this.cf.analytics=a.totals||{};
    },

    async cfUpdateSetting(key, val) {
      // The backend route is PATCH-only; PUT always got 405.
      const r=await api('PATCH', `/api/cdn/cloudflare/zone/${this.cf.selZone}/settings`, {settings:{[key]:val}});
      if (r.ok) { toast(`${key} updated`,'success'); this.cf.settings[key]=val; }
      else toast(r.error||'Failed to update '+key,'error');
    },

    async cfPurge() {
      const urls=this.cf.purgeUrl?[this.cf.purgeUrl]:[];
      if (!urls.length && !confirm('Purge the ENTIRE Cloudflare cache for this zone?')) return;
      const r=await post(`/api/cdn/cloudflare/zone/${this.cf.selZone}/purge`, {urls});
      if (r.ok) { toast(urls.length?'URL purged':'All cache purged!','success'); this.cf.purgeUrl=''; }
      else toast((r.errors||[]).map(e=>e&&e.message?e.message:String(e)).join(', ')||r.error||'Purge failed','error');
    },

    async loadCfDns() {
      const r=await get(`/api/cdn/cloudflare/zone/${this.cf.selZone}/dns`);
      if (r.ok) this.cf.dns=r.records||[];
      else toast(r.error||'Could not load DNS records','error');
    },

    async loadBunnyZones() {
      this.bunny.loading=true;
      const r=await get('/api/cdn/bunnycdn/zones');
      this.bunny.loading=false;
      if (r.ok) { this.bunny.zones=r.zones||[]; if(r.zones?.length){this.bunny.selZone=r.zones[0].id; await this.loadBunnyStats();} }
      else toast(r.error||'Failed','error');
    },

    async loadBunnyStats() {
      if (!this.bunny.selZone) return;
      const r=await get(`/api/cdn/bunnycdn/stats/${parseInt(this.bunny.selZone,10)}`);
      if (r.ok) this.bunny.stats=r;
      else toast(r.error||'Could not load zone stats','error');
    },

    async bunnyPurge() {
      if (!this.bunny.purgeUrl && !confirm('Purge the entire cache of this pull zone?')) return;
      if (!this.bunny.selZone) { toast('Select a pull zone','error'); return; }
      const r=await post(`/api/cdn/bunnycdn/purge/${parseInt(this.bunny.selZone,10)}`, {url:this.bunny.purgeUrl});
      if (r.ok) { toast(this.bunny.purgeUrl?'URL purged':'Zone purged!','success'); this.bunny.purgeUrl=''; }
      else toast(r.error||('Purge failed'+(r.status?' (HTTP '+r.status+')':'')),'error');
    },

    async applyNginxHeaders() {
      if (!this.generic.domain) { toast('Select a domain','error'); return; }
      const r=await post('/api/cdn/nginx-headers', {domain:this.generic.domain, provider:this.selectedProvider.id});
      if (r.ok) { toast('Cache headers applied!','success'); this.generic.applyResult=r.snippet||''; }
      else toast(r.error||'Failed','error');
    },

    fmtBytes,
  };
}

// --- UPDATE MODAL ---------------------------------------------------------------
function updateModalData() {
  return {
    show: false, current: '', latest: '', name: '', body: '', published: '',
    checkState: 'checking',
    updating: false, updateDone: false, updateSuccess: false,
    updateError: '', updateLines: [], updateProgress: 0,
    errorMsg: '', _pollTimer: null, allowUnsigned: false,

    async init() {
      if (vpOnce(this, 'init')) {
        document.addEventListener('vortex-open-update-modal', ()=>{ this.show=true; this.checkForUpdates(); });
        document.addEventListener('vortex-check-update', ()=>this.checkForUpdates());
      }
      await this.checkForUpdates();
    },

    async checkForUpdates() {
      this.checkState='checking'; this.updating=false; this.errorMsg='';
      try {
        const r = await get('/api/update/check');

        this.current   = r.current   || '';
        this.latest    = r.latest    || r.current || '';
        this.allowUnsigned = !!r.allow_unsigned;
        this.name      = r.name      || 'VortexPanel';
        this.body      = r.body      || '';
        this.published = r.published || '';

        // Sync updateAvailable to rootApp -- that flag drives the topbar
        // button's glow/badge, which genuinely lives in rootApp's own scope
        // (unlike this modal, which sits in the disconnected portal).
        try {
          const appEl = document.querySelector('[x-data="rootApp()"]');
          const app   = appEl ? Alpine.$data(appEl) : null;
          if (app && r.has_update) app.updateAvailable = true;
        } catch {}

        if (r.error && !r.current) { this.errorMsg=r.error; this.checkState='error'; return; }
        if (r.note || (!r.has_update && !r.error)) { this.checkState='uptodate'; return; }
        this.checkState = r.has_update ? 'available' : 'uptodate';
      } catch(e) {
        this.errorMsg = 'Network error: '+(e.message||'Cannot reach server');
        this.checkState = 'error';
      }
    },

    async setAllowUnsigned(v) {
      const r = await post('/api/update/settings', {allow_unsigned_updates: !!v});
      if (r.ok) this.allowUnsigned = !!r.allow_unsigned;
      else toast(r.error || 'Could not save', 'error');
    },

    async startUpdate() {
      const version = this.latest || '';
      this.updating=true; this.updateDone=false; this.updateSuccess=false;
      this.updateLines=[`Starting update to ${version}…`]; this.updateProgress=5;
      const r = await post('/api/update/start', {version});
      if (!r.ok) { this.updateLines.push('Failed: '+(r.error||'')); this.updateDone=true; this.updateSuccess=false; this.updating=false; return; }
      clearInterval(this._pollTimer);
      let misses = 0;
      this._pollTimer = setInterval(async ()=>{
        try {
          const s = await get('/api/update/status');
          if (!s.ok) {
            // The panel restarts during an update, so short gaps are normal;
            // give up only after ~5 minutes without an answer.
            if (++misses > 500) {
              clearInterval(this._pollTimer);
              this.updateDone=true; this.updateSuccess=false;
              this.updateError='Lost contact with the panel. Reload the page to see whether the update finished.';
            }
            return;
          }
          misses = 0;
          this.updateLines=s.lines||[];
          this.updateProgress=Math.min(90, 5+(s.lines||[]).length*5);
          this.$nextTick(()=>{ if(this.$refs.terminal) this.$refs.terminal.scrollTop=this.$refs.terminal.scrollHeight; });
          if (s.done) {
            clearInterval(this._pollTimer);
            this.updateProgress=100; this.updateDone=true;
            this.updateSuccess=s.success; this.updateError=s.error||'';
            if (s.success) {
              try { const appEl=document.querySelector('[x-data="rootApp()"]'); if(appEl) Alpine.$data(appEl).updateAvailable=false; } catch {}
            }
          }
        } catch {}
      }, 600);
    },
  };
}

function logsPage() {
  return {
    sources: [], source: 'vortexpanel', search: '', lines: 200,
    autoRefresh: false, output: '', _interval: null,
    async init() {
      const r = await get('/api/logs/sources');
      if (r.ok) this.sources = r.sources || [];
      await this.load();
      if (!vpOnce(this, 'init')) return;
      this._interval = setInterval(() => { if (this.autoRefresh && vpActivePage()==='logs' && !document.hidden) this.load(true); }, 5000);
      document.addEventListener("vortex-logged-in", () => { this.init(); }); window.addEventListener("vp:page", (e) => { if(e.detail==="logs") this.load(); });
    },
    async load(silent) {
      const params = new URLSearchParams({source:this.source, search:this.search, lines:this.lines});
      const r = await get('/api/logs/tail?'+params.toString());
      if (!r.ok && !silent) toast(r.error||'Could not read the log','error');
      if (r.ok) {
        this.output = r.lines;
        if (silent) {
          this.$nextTick(() => {
            const el = document.getElementById('log-viewer-output');
            if (el) el.scrollTop = el.scrollHeight;
          });
        }
      }
    },
  };
}

// ============================================================
// Node.js Project Manager
// ============================================================
// Scan & import: find apps already running on the server (PM2 apps, Go programs, Python
// apps) and take them over as panel projects. One component, used on the Node.js, Go and
// Python project pages (index.html macro project_import).
function projectImport(kind) {
  const PAGE = {pm2: 'node-projects', go: 'go-projects', python: 'python-projects'}[kind];
  return {
    kind, show: false, loading: false, error: '', cands: [], other: [], sel: null, busy: false, result: '',
    form: {name: '', port: '', domain: '', user: ''},
    intro() {
      return kind === 'pm2'
        ? 'Apps in the server\'s PM2 that are not a Node.js project yet. Importing adds them to this page; they keep running in PM2 as they are.'
        : (kind === 'go'
          ? 'Programs built with Go that run on this server but are not managed by the panel. Programs from the operating system packages, containers and panel services are not listed.'
          : 'Python web apps (gunicorn, uvicorn, hypercorn, python app.py) running on this server but not managed by the panel. System programs, containers and panel services are not listed.');
    },
    how(c) {
      if (kind === 'pm2') return 'PM2: ' + (c.status || '?');
      return c.how && c.how.unit ? 'Service: ' + c.how.unit : 'Started by hand';
    },
    note() {
      if (kind === 'pm2') return 'The PM2 app is not restarted. Removing the project later only removes it from the panel; the app stays in PM2.';
      const c = this.sel || {};
      const stop = c.how && c.how.unit ? 'The service ' + c.how.unit + ' is stopped and disabled (kept, so you can switch it back on)'
                                       : 'The running process is ended';
      return stop + ', and the same command starts again as a VortexPanel service with the same folder, user and environment: a few seconds of downtime. If the new service does not start and listen, the original is started again.';
    },
    async open() { this.show = true; this.sel = null; this.result = ''; await this.scan(); },
    close() { if (!this.busy) this.show = false; },
    async scan() {
      this.loading = true; this.error = ''; this.cands = [];
      const r = await get('/api/projects/scan/' + kind).catch(() => ({ok: false, error: 'Scan failed'}));
      this.loading = false;
      if (!r.ok) { this.error = r.error || 'Scan failed'; return; }
      this.cands = r.candidates || []; this.other = r.other_pm2 || [];
    },
    pick(c) {
      this.sel = c; this.result = '';
      this.form = {name: c.name || '', port: String(c.port || ((c.ports || [])[0] || '')), domain: '', user: c.user === 'root' ? '' : ''};
    },
    async doImport() {
      const c = this.sel; if (!c) return;
      this.busy = true; this.result = '';
      const body = {name: this.form.name.trim(), domain: this.form.domain.trim(), port: this.form.port,
                    user: this.form.user.trim(), pid: c.pid, start: c.start, pm2_name: c.pm2_name};
      const r = await post('/api/projects/import/' + kind, body).catch(() => ({ok: false, error: 'Request failed'}));
      this.busy = false;
      this.result = [...(r.log || []), r.ok ? '' : 'Not imported: ' + (r.error || 'failed'), r.proxy_warning ? 'Reverse proxy: ' + r.proxy_warning : '']
                      .filter(Boolean).join('\n');
      if (r.ok) {
        toast('Imported as project ' + r.id, 'success');
        window.dispatchEvent(new CustomEvent('vp:page', {detail: PAGE}));
        this.sel = null; await this.scan();
      } else {
        toast(r.error ? r.error.split('\n')[0] : 'Import failed', 'error');
      }
    },
  };
}

// All Projects: every website and app project on this server in one list (PHP, static and
// WordPress websites, Node.js, Go and Python projects, Docker containers), each linking to
// the page that manages it.
function allProjectsPage() {
  return {
    rows: [], counts: {}, errors: [], loading: false, q: '', type: '',
    TYPES: {php: 'PHP site', static: 'Static site', wordpress: 'WordPress', node: 'Node.js', go: 'Go', python: 'Python', docker: 'Docker'},
    async init() {
      await this.load();
      if (!vpOnce(this, 'init')) return;
      window.addEventListener('vp:page', e => { if (e.detail === 'all-projects') this.load(); });
    },
    async load() {
      this.loading = true;
      const r = await get('/api/projects/all').catch(() => ({ok: false}));
      this.loading = false;
      if (r.ok) { this.rows = r.projects || []; this.counts = r.counts || {}; this.errors = r.errors || []; }
    },
    filtered() {
      const q = this.q.trim().toLowerCase();
      return this.rows.filter(r => (!this.type || r.type === this.type) &&
        (!q || [r.name, r.domain, r.path, r.detail, r.port].join(' ').toLowerCase().includes(q)));
    },
    active() { return this.rows.filter(r => r.status === 'active').length; },
    open(r) { window.dispatchEvent(new CustomEvent('nav', {detail: {page: r.page}})); },
  };
}

function nodeProjectsPage() {
  return {
    projects:[], tab:'projects', loading:false, search:'', wsInfo:null,
    // Version manager
    versions:[], availableVersions:[], versionLoading:false,
    // PM2 monitor
    pm2Procs:[], pm2Total:{cpu:0,memory:0,count:0},
    // Add project modal
    addModal:{show:false, mode:'default', // 'default' or 'pm2'
      name:'',path:'/www/wwwroot',startup_file:'',run_opt:'',run_cmd:'',
      port:'',user:'www',node_version:'',domain:'',remark:'',
      package_manager:'npm',clusters:1,memory_limit:1024,
      auto_restart:true,no_pkg_install:false,env_vars:'',
      show_more:false, scripts:[]
    },
    // Logs modal
    logsModal:{show:false, name:'', logs:''},
    // Edit modal
    editModal:{show:false, project:null, port:'', domain:'', remark:''},

    get filteredProjects(){ return this.projects.filter(p => p.name.toLowerCase().includes(this.search.toLowerCase())); },

    async init(){
      await this.load();
      if (!vpOnce(this, 'init')) return;
      document.addEventListener('vortex-logged-in', ()=>{ this.init(); });
      window.addEventListener("vp:page", (e) => { if(e.detail==="node-projects") this.load(); });
    },

    async load(){
      this.loading=true;
      const r = await get('/api/nodejs/projects');
      if(r.ok) this.projects = r.projects||[];
      this.loading=false;
    },

    async loadVersions(){
      this.versionLoading=true;
      const r = await get('/api/nodejs/versions');
      if(r.ok) this.versions=r.installed||[];
      const av = await get('/api/nodejs/versions/available');
      if(av.ok) this.availableVersions=av.versions||[];
      this.versionLoading=false;
    },

    async loadPM2Monitor(){
      const r = await get('/api/nodejs/pm2/list');
      if(r.ok){
        this.pm2Procs=r.processes||[];
        this.pm2Total={
          count:this.pm2Procs.length,
          cpu:this.pm2Procs.reduce((s,p)=>s+p.cpu,0).toFixed(1),
          memory:this.pm2Procs.reduce((s,p)=>s+p.memory_mb,0).toFixed(1),
        };
      }
    },

    async loadScripts(){
      if(!this.addModal.path) return;
      const r = await get('/api/nodejs/projects');
      // Fetch scripts from package.json path
      try {
        const resp = await fetch('/api/nodejs/pkg-scripts?path='+encodeURIComponent(this.addModal.path));
        const d = await resp.json();
        if(d.ok) this.addModal.scripts = d.scripts||[];
      } catch(e){}
    },

    openAddModal(mode='default'){
      const s = Alpine.store('vp').nodeAdd;
      s.show       = true;
      s.mode       = mode || 'default';
      s.name       = '';
      s.path       = '/www/wwwroot';
      s.startup_file = 'app.js';
      s.run_cmd    = '';
      s.port       = '3000';
      s.user       = 'www';
      s.node_version = '';
      s.domain     = '';
      s.pkg_mgr    = 'npm';
      s.clusters   = 1;
      s.mem_limit  = 1024;
      s.auto_restart = true;
      s.no_pkg_install = false;
      s.env_vars   = '';
      s.remark     = '';
      s.show_more  = false;
      s.loading    = false;
      s.scripts    = [];
      s.wsInfo     = null;
      get('/api/nodejs/webserver').then(d=>{ s.wsInfo = d; });
    },

    async submitAdd(){
      if(!this.addModal.name || !this.addModal.path){
        toast('Name and path are required','error'); return;
      }
      this.addModal.loading=true;
      const r = await post('/api/nodejs/projects', {
        name:            this.addModal.name,
        path:            this.addModal.path,
        pm2:             this.addModal.mode==='pm2',
        port:            this.addModal.port,
        user:            this.addModal.user,
        node_version:    this.addModal.node_version,
        domain:          this.addModal.domain,
        startup_file:    this.addModal.startup_file,
        run_cmd:         this.addModal.run_cmd,
        run_opt:         this.addModal.run_opt,
        package_manager: this.addModal.package_manager,
        clusters:        this.addModal.clusters,
        memory_limit:    this.addModal.memory_limit,
        auto_restart:    this.addModal.auto_restart,
        no_pkg_install:  this.addModal.no_pkg_install,
        env_vars:        this.addModal.env_vars,
        remark:          this.addModal.remark,
      });
      this.addModal.loading=false;
      if(r.ok){
        toast('Project created successfully','success');
        this.addModal.show=false;
        await this.load();
      } else {
        toast(r.error||'Failed to create project','error');
      }
    },

    async control(p, action){
      const r = await post(`/api/nodejs/projects/${p.id}/control`,{action});
      if(r.ok) toast(`${action} OK`,'success');
      else toast(r.error||`${action} failed`,'error');
      await this.load();
    },

    async remove(p){
      if(!confirm(`Delete project "${p.name}"? The files will NOT be deleted.`)) return;
      const r = await del(`/api/nodejs/projects/${encodeURIComponent(p.id)}`);
      if(r.ok) toast('Project deleted','success');
      else toast(r.error||'Delete failed','error');
      await this.load();
    },

    async showLogs(p){
      Alpine.store('vp').nodeLogs = {show:true, name:p.name, logs:'Loading...'};
      const r = await get(`/api/nodejs/projects/${p.id}/logs`);
      Alpine.store('vp').nodeLogs.logs = r.logs||'No logs available';
    },

    async gitPull(p){
      toast('Pulling from git...','info');
      const r = await post(`/api/nodejs/projects/${p.id}/git-pull`,{});
      if(r.ok) toast('Git pull successful: '+(r.output||'').substring(0,100),'success');
      else toast('Git pull failed: '+(r.output||r.error||'').substring(0,150),'error');
    },

    async installVersion(ver){
      toast('Installing Node.js '+ver+' via nvm...','info');
      const r = await post('/api/nodejs/versions/install',{version:ver});
      if(r.ok) toast('Node.js '+ver+' installed','success');
      else toast('Install failed: '+(r.error||r.output||'unknown error'),'error');
      await this.loadVersions();
    },

    async useVersion(ver){
      const r = await post('/api/nodejs/versions/use',{version:ver});
      if(r.ok) toast('Switched to '+ver,'success');
      else toast('Failed: '+(r.error||'unknown error'),'error');
      await this.loadVersions();
    },

    async uninstallVersion(ver){
      if(!confirm('Uninstall '+ver+'?')) return;
      const r = await post('/api/nodejs/versions/uninstall',{version:ver});
      if(r.ok) toast(ver+' uninstalled','success');
      else toast('Failed: '+(r.error||'unknown error'),'error');
      await this.loadVersions();
    },

    statusColor(s){ return s==='online'||s==='active'?'var(--green)':s==='stopped'?'var(--text-muted)':'var(--red)'; },
    statusDot(s){   return s==='online'||s==='active'?'dot-green':s==='stopped'?'dot-gray':'dot-red'; },
    formatBytes(mb){ mb = Number(mb)||0; return mb>=1024 ? (mb/1024).toFixed(1)+' GB' : mb.toFixed(0)+' MB'; },
  };
}

// ============================================================
// Go Project Manager
// ============================================================
function goProjectsPage() {
  return {
    projects:[], tab:'projects', loading:false, search:'',
    sdkInstalled:[], sdkVersions:[], sdkLoading:false,
    activeGoVer:'', goproxy:'',
    wsInfo:null,
    logsModal:{show:false, name:'', logs:''},
    addModal:{show:false, loading:false,
      name:'', exec_file:'', port:'', exec_cmd:'',
      user:'www', domain:'', env_vars:'', remark:'',
      release_port:false, show_more:false
    },
    editModal:{show:false, project:null, port:'', exec_cmd:'',
               domain:'', env_vars:'', user:'www', release_port:false},

    get filteredProjects(){ return this.projects.filter(p => p.name.toLowerCase().includes(this.search.toLowerCase())); },

    async init(){
      await this.load();
      get('/api/go/webserver').then(r=>{ this.wsInfo = r; });
      // The listeners below were re-added on every init() (once more per
      // login), so one click on "Create" posted the project several times.
      if (!vpOnce(this, 'init')) return;
      window.addEventListener("vp:page", (e) => { if(e.detail==="go-projects") this.load(); });
      document.addEventListener('vortex-logged-in', ()=>{ this.init(); });
      // Listen for submit from global portal modal
      window.addEventListener('vp-submit-go-add', async () => {
        const s = Alpine.store('vp').goAdd;
        if(s.loading) return;
        if(!s.name){ toast('Project name required','error'); return; }
        if(!s.exec_file){ toast('Executable file path required','error'); return; }
        s.loading = true;
        const r = await post('/api/go/projects', {
          name:s.name, exec_file:s.exec_file, port:s.port,
          exec_cmd:s.exec_cmd, user:s.user, domain:s.domain,
          env_vars:s.env_vars, remark:s.remark, release_port:s.release_port,
        });
        s.loading = false;
        if(r.ok){ s.show=false; toast('Go project created','success'); await this.load(); }
        else toast(r.error||'Failed to create project','error');
      });
    },

    async load(){
      this.loading=true;
      const r = await get('/api/go/projects');
      if(r.ok) this.projects=r.projects||[];
      this.loading=false;
    },

    async loadSDK(){
      this.sdkLoading=true;
      const r = await get('/api/go/sdk');
      if(r.ok){
        this.sdkInstalled  = r.installed||[];
        this.activeGoVer   = r.active_version||'';
        this.goproxy       = r.goproxy||'';
      }
      const av = await get('/api/go/sdk/versions');
      if(av.ok) this.sdkVersions = av.versions||[];
      this.sdkLoading=false;
    },

    openAdd(){
      const s = Alpine.store('vp').goAdd;
      s.show         = true;
      s.loading      = false;
      s.name         = '';
      s.exec_file    = '';
      s.port         = '3000';
      s.exec_cmd     = '';
      s.user         = 'www';
      s.domain       = '';
      s.env_vars     = '';
      s.remark       = '';
      s.release_port = false;
      s.show_more    = false;
      s.wsInfo       = null;
      get('/api/go/webserver').then(d=>{ s.wsInfo = d; });
    },

    async submitAdd(){
      const s = Alpine.store('vp').goAdd;
      if(!s.name){ toast('Project name required','error'); return; }
      if(!s.exec_file){ toast('Executable file path required','error'); return; }
      s.loading=true;
      const r = await post('/api/go/projects', {
        name:s.name, exec_file:s.exec_file, port:s.port, exec_cmd:s.exec_cmd,
        user:s.user, domain:s.domain, env_vars:s.env_vars, remark:s.remark,
        release_port:s.release_port,
      });
      s.loading=false;
      if(r.ok){ s.show=false; toast('Go project created and started','success'); await this.load(); }
      else toast(r.error||'Failed to create project','error');
    },

    settingsModal:{show:false, project:null, tab:'service'},
    sslStatus:{enabled:false, checked:false, days_left:null}, sslEmail:'', sslIssuing:false, sslResult:'', sslResultOk:false,
    healthResult:null, versions:[],

    openSettings(p){
      this.settingsModal={show:true, project:p, tab:'service'};
      this.sslStatus={enabled:false, checked:false, days_left:null};
      this.sslResult=''; this.healthResult=null; this.versions=[];
      this.openEdit(p);
    },

    openEdit(p){
      this.editModal={show:true, project:p,
        port: p.port||'', exec_cmd: p.exec_cmd||'',
        domain: p.domain||'', user: p.user||'www',
        env_vars: Object.entries(p.env||{}).map(([k,v])=>k+'='+v).join('\n'),
        release_port: p.release_port||false,
        mem_limit: p.mem_limit||'', cpu_quota: p.cpu_quota||'',
      };
    },

    async checkSSL(){
      const p = this.settingsModal.project;
      const r = await get(`/api/go/projects/${p.id}/ssl`);
      if(r.ok) this.sslStatus = {enabled:r.enabled, checked:true, days_left:r.days_left};
      else toast(r.error||'Could not check SSL','error');
    },

    async issueSSL(){
      const p = this.settingsModal.project;
      this.sslIssuing = true;
      const r = await post(`/api/go/projects/${p.id}/ssl`, {email:this.sslEmail});
      this.sslIssuing = false;
      this.sslResultOk = r.ok;
      this.sslResult = r.message || (r.ok ? 'Certificate issued successfully' : (r.error||'Failed to issue certificate'));
      if(r.ok) await this.checkSSL();
    },

    async checkHealth(){
      const p = this.settingsModal.project;
      const r = await get(`/api/go/projects/${p.id}/health`);
      if(r.ok) this.healthResult = r;
      else toast(r.error||'Health check failed','error');
    },

    async loadVersions(){
      const p = this.settingsModal.project;
      const r = await get(`/api/go/projects/${p.id}/versions`);
      if(r.ok) this.versions = r.versions||[];
    },

    async rollback(file){
      const p = this.settingsModal.project;
      if(!confirm('Roll back to this version? The current binary will be replaced and the app restarted.')) return;
      const r = await post(`/api/go/projects/${p.id}/rollback`, {file});
      if(r.ok){ toast('Rolled back to '+file,'success'); await this.load(); await this.loadVersions(); }
      else toast(r.error||'Rollback failed','error');
    },

    async submitEdit(){
      const p = this.editModal.project;
      const env = {};
      for(const line of (this.editModal.env_vars||'').split('\n')){
        const [k,...rest]=line.split('='); if(k.trim()) env[k.trim()]=rest.join('=').trim();
      }
      const r = await post(`/api/go/projects/${p.id}/update`, {
        port:         this.editModal.port,
        exec_cmd:     this.editModal.exec_cmd,
        domain:       this.editModal.domain,
        user:         this.editModal.user,
        env:          env,
        release_port: this.editModal.release_port,
        mem_limit:    this.editModal.mem_limit,
        cpu_quota:    this.editModal.cpu_quota,
      });
      if(r.ok){ toast('Project updated','success'); this.editModal.show=false; await this.load(); }
      else toast(r.error||'Update failed','error');
      return !!r.ok;
    },

    async control(p, action){
      const r = await post(`/api/go/projects/${p.id}/control`,{action});
      if(r.ok) toast(`${p.name} ${action}ed`,'success');
      else toast(r.error||`${action} failed`,'error');
      await this.load();
    },

    async remove(p){
      if(!confirm(`Delete project "${p.name}"? Files will NOT be deleted.`)) return;
      const r = await del(`/api/go/projects/${p.id}`);
      if(r.ok) toast('Project deleted','success');
      else toast(r.error||'Delete failed','error');
      await this.load();
    },

    async showLogs(p){
      this.logsModal={show:true, name:p.name, logs:'Loading...'};
      const r = await get(`/api/go/projects/${p.id}/logs`);
      this.logsModal.logs=r.logs||'No logs';
    },

    async installSDK(ver){
      toast('Downloading Go '+ver+' from golang.org...','info');
      const r = await post('/api/go/sdk/install',{version:ver});
      if(r.ok) toast('Go '+ver+' installed','success');
      else toast('Install failed: '+(r.error||'unknown error'),'error');
      await this.loadSDK();
    },

    async activateSDK(ver){
      const r = await post('/api/go/sdk/activate',{version:ver});
      if(r.ok) toast('Go '+ver+' is now active','success');
      else toast(r.error||'Failed','error');
      await this.loadSDK();
    },

    async removeSDK(ver){
      if(!confirm('Remove Go '+ver+'?')) return;
      const r = await post('/api/go/sdk/remove',{version:ver});
      if(r.ok) toast('Go '+ver+' removed','success');
      else toast(r.error||'Failed','error');
      await this.loadSDK();
    },

    async setGoproxy(proxy){
      const r = await post('/api/go/sdk/goproxy',{proxy});
      if(r.ok) toast('GOPROXY updated','success');
      else toast(r.error||'Failed','error');
    },

    statusColor(s){ return s==='active'?'var(--green)':s==='inactive'||s==='stopped'?'var(--text-muted)':'var(--red)'; },
    statusDot(s){   return s==='active'?'dot-green':'dot-gray'; },
  };
}

// ============================================================
// File Picker (reusable for Node.js/Go project path selection)
// ============================================================
function filePickerModal() {
  return {
    show: false, mode: 'dir', // 'dir' or 'file'
    path: '/', items: [], loading: false, selected: '',
    callback: null,

    async open(currentPath, mode, cb) {
      this.mode    = mode || 'dir';
      this.path    = currentPath && currentPath !== '' ? (currentPath.includes('/') ? currentPath.substring(0, currentPath.lastIndexOf('/')) || '/' : '/') : '/www/wwwroot';
      this.callback= cb;
      this.selected= currentPath || '';
      this.show    = true;
      await this.browse(this.path);
    },

    async browse(dir) {
      this.loading=true;
      const r = await get('/api/files/list?path='+encodeURIComponent(dir));
      if(r.ok){
        this.path  = dir;
        this.items = r.items||[];
        if(this.mode==='dir') this.selected = dir;
      }
      this.loading=false;
    },

    select(item) {
      if(item.type==='dir'){
        if(this.mode==='dir') this.selected=item.path;
        else this.browse(item.path);
      } else {
        if(this.mode==='file') this.selected=item.path;
      }
    },

    dblclick(item) {
      if(item.type==='dir') this.browse(item.path);
    },

    confirm() {
      if(this.callback) this.callback(this.selected);
      this.show=false;
    },

    pathParts() {
      const parts = this.path.split('/').filter(Boolean);
      const result = [{label:'/', path:'/'}];
      let cur = '';
      for(const p of parts){ cur += '/'+p; result.push({label:p, path:cur}); }
      return result;
    },
  };
}

// ============================================================
// Alpine.store: Global modal state - initialized at top of file in alpine:init
// ============================================================


// --- First-run setup guide (v3.6.0) -------------------------------------------
// Opens by itself after the first login on a server with no websites, and
// from Settings > Setup guide at any time. It only drives existing APIs: App
// Store installs, the security score / firewall / fail2ban controls and
// website creation, so everything it does can also be done by hand.
function onboardingWizard() {
  return {
    show: false, step: 0, busy: false, running: false,
    steps: [
      {id:'welcome',  short:'Welcome',  title:'Welcome to VortexPanel'},
      {id:'stack',    short:'Software', title:'Install your web stack'},
      {id:'security', short:'Security', title:'Secure the server'},
      {id:'site',     short:'Website',  title:'Create your first website'},
      {id:'done',     short:'Done',     title:'All set'},
    ],
    server: {}, modules: [], modulesLoaded: false, phpInstalled: [],
    pick: {web:'nginx', db:'mysql', php:[], extras:['phpmyadmin','fail2ban']},
    queue: [], done: [],
    secChecks: [], secLoaded: false, secBusy: false,
    site: {domain:'', php:'static', createDb:false}, sitePhp: [], siteErr: '', siteResult: null,

    init() {
      document.addEventListener('vortex-logged-in', () => this.checkAuto());
      window.addEventListener('vp:onboarding-open', () => this.open());
    },
    async checkAuto() {
      const r = await get('/api/onboarding/status');
      if (r && r.ok && r.show) { this.server = r.server || {}; this.open(true); }
    },
    async open(fromAuto) {
      if (!fromAuto) {
        const r = await get('/api/onboarding/status');
        if (r && r.ok) this.server = r.server || {};
      }
      this.step = 0; this.queue = []; this.done = []; this.siteResult = null; this.siteErr = '';
      this.show = true;
      this.loadModules();
    },
    async loadModules() {
      this.modulesLoaded = false;
      const [m, p] = await Promise.all([get('/api/modules'), get('/api/php/installed')]);
      this.modules = (m && m.ok) ? m.modules : [];
      this.phpInstalled = (p && p.ok) ? (p.versions || []) : [];
      // Preselect sensible defaults around what is already on the server.
      const inst = id => (this.modules.find(x => x.id === id) || {}).installed;
      const web = ['nginx','apache2','openlitespeed','caddy'].find(inst);
      this.pick.web = web || 'nginx';
      const db = ['mysql','mariadb','postgresql','mongodb'].find(inst);
      this.pick.db = db || 'mysql';
      const php = this.phpVersions();
      const want = (php.find(v => v.recommended) || php[0] || {}).value;
      this.pick.php = this.phpInstalled.length ? [] : (want ? [want] : []);
      this.pick.extras = ['phpmyadmin','fail2ban'].filter(id => this.modules.find(x => x.id === id && !x.installed));
      this.modulesLoaded = true;
    },
    mod(id) { return this.modules.find(m => m.id === id); },
    groupMods(ids) { return ids.map(id => this.mod(id)).filter(Boolean); },
    get webInstalled() { return ['nginx','apache2','openlitespeed','caddy'].some(id => (this.mod(id)||{}).installed); },
    get dbInstalled() { return ['mysql','mariadb','postgresql','mongodb'].some(id => (this.mod(id)||{}).installed); },
    get phpMod() { return this.mod('php'); },
    phpVersions() {
      const m = this.mod('php');
      if (!m) return [];
      return (m.versions || []).map(v => ({value: v.value, label: v.label, recommended: !!v.recommended, eol: !!v.eol,
                                           installed: this.phpInstalled.includes(v.value)}));
    },
    // The items "Install" will run, in dependency order.
    plan() {
      const out = [];
      const add = (id, ver, label) => { const m = this.mod(id); if (m && !(id !== 'php' && m.installed)) out.push({id, ver, label: label || m.name}); };
      // The recommended track (an LTS where the app has one), never simply
      // the first/newest entry.
      const rec = id => { const vs = (this.mod(id)||{}).versions || []; return ((vs.find(v => v.recommended) || vs[0]) || {}).value || ''; };
      if (this.pick.web && !this.webInstalled) add(this.pick.web, rec(this.pick.web));
      if (this.pick.db && !this.dbInstalled) add(this.pick.db, rec(this.pick.db));
      this.pick.php.filter(v => !this.phpInstalled.includes(v)).forEach(v => add('php', v, 'PHP ' + v));
      ['redis','pure-ftpd','fail2ban','phpmyadmin'].filter(id => this.pick.extras.includes(id))
        .forEach(id => add(id, rec(id)));
      return out;
    },
    pendingCount() { return this.modulesLoaded ? this.plan().length : 0; },

    async installSelected() {
      const plan = this.plan();
      if (!plan.length) return this.next();
      this.running = true; this.busy = true;
      this.queue = plan.map((p, i) => Object.assign({key: p.id + ':' + p.ver + ':' + i, state:'wait', last:'', message:'Waiting'}, p));
      for (const q of this.queue) {
        q.state = 'running'; q.last = '';
        const r = await post(`/api/modules/${q.id}/install`, {version: q.ver});
        if (!r || !r.ok) { q.state = 'fail'; q.message = (r && r.error) || 'Could not start the install'; continue; }
        const res = await new Promise(resolve => {
          vpPollJob(`/api/modules/job/${r.job_id}/status`, j => {
            const ls = j.lines || [];
            if (ls.length) q.last = String(ls[ls.length - 1]).slice(0, 160);
          }, j => resolve(j), {interval: 1500, maxMisses: 120});
        });
        q.state = res && res.success ? 'ok' : 'fail';
        q.message = (res && (res.message || res.error)) || (q.state === 'ok' ? 'Installed' : 'Failed');
        if (q.state === 'ok') this.done.push('Installed ' + q.label);
      }
      this.running = false; this.busy = false;
      await this.loadModules();
      window.dispatchEvent(new CustomEvent('vp:module-changed', {detail:{id:'onboarding', action:'install'}}));
      const failed = this.queue.filter(q => q.state === 'fail').length;
      if (!failed) toast('Software installed', 'success');
      else toast(failed + ' item(s) failed - see the messages, or retry from the App Store', 'error');
    },

    async loadSecurity() {
      this.secLoaded = false;
      const r = await get('/api/security/score');
      this.secChecks = (r && r.ok) ? r.checks.filter(c => !/^SSH /.test(c.label)) : [];
      this.secLoaded = true;
    },
    secAction(c) {
      const l = c.label;
      if (l.startsWith('Firewall')) return {label:'Turn on', kind:'firewall'};
      if (l.startsWith('Fail2ban')) return (this.mod('fail2ban')||{}).installed ? {label:'Start', kind:'f2b-start'} : {label:'Install', kind:'f2b-install'};
      if (l.includes('Default Password')) return {label:'Change password', kind:'password'};
      if (l.includes('Two-Factor')) return {label:'Set up 2FA', kind:'2fa'};
      return null;
    },
    async runSecAction(c) {
      const a = this.secAction(c); if (!a) return;
      if (a.kind === 'password') { Alpine.store('vp').security.showPw = true; return; }
      if (a.kind === '2fa') { await openSecurityModal('2FA'); return; }
      this.secBusy = true;
      let r;
      if (a.kind === 'firewall') {
        r = await post('/api/firewall/install', {});          // no-op when ufw/firewalld exists
        if (r && r.ok) r = await post('/api/firewall/toggle', {enable: true});
      }
      else if (a.kind === 'f2b-start') r = await post('/api/modules/fail2ban/control', {action: 'start'});
      else if (a.kind === 'f2b-install') {
        const fv = (this.mod('fail2ban')||{}).versions || [];
        r = await post('/api/modules/fail2ban/install', {version: ((fv.find(v => v.recommended) || fv[0]) || {}).value || ''});
        if (r && r.ok) r = await new Promise(res => vpPollJob(`/api/modules/job/${r.job_id}/status`, null, j => res({ok: !!j.success, error: j.message || j.error}), {interval: 1500, maxMisses: 120}));
      }
      if (r && r.ok) { toast('Done', 'success'); this.done.push(a.kind === 'firewall' ? 'Turned on the firewall' : 'Enabled fail2ban'); }
      else toast((r && r.error) || 'Failed', 'error');
      this.secBusy = false;
      await this.loadModules();
      await this.loadSecurity();
    },

    webReady() { return this.webInstalled; },
    mysqlReady() { return ['mysql','mariadb'].some(id => (this.mod(id)||{}).installed); },
    async prepareSite() {
      const r = await get('/api/websites/php-versions');
      this.sitePhp = (r && r.ok) ? (r.versions || []).map(v => v.version) : [];
      if (this.site.php === 'static' && this.sitePhp.length) this.site.php = [...this.sitePhp].sort((a,b)=>b.localeCompare(a,undefined,{numeric:true}))[0];
      this.site.createDb = this.mysqlReady() && this.site.php !== 'static';
    },
    async createSite() {
      const d = (this.site.domain || '').toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
      if (!/^(\*\.)?[a-z0-9]([a-z0-9-]*[a-z0-9])?(\.[a-z0-9]([a-z0-9-]*[a-z0-9])?)+$/.test(d)) { this.siteErr = 'Enter a domain such as example.com'; return; }
      this.busy = true; this.siteErr = '';
      const r = await post('/api/websites', {domain: d, php: this.site.php, createDb: this.site.createDb});
      this.busy = false;
      if (!r || !r.ok) { this.siteErr = (r && r.error) || 'Could not create the website'; return; }
      this.siteResult = Object.assign({domain: d}, r);
      this.done.push('Created the website ' + d);
      window.dispatchEvent(new CustomEvent('vp:page', {detail: 'websites'}));
    },

    async next() {
      if (this.step >= this.steps.length - 1) return;
      this.step++;
      const id = this.steps[this.step].id;
      if (id === 'security') await this.loadSecurity();
      if (id === 'site') await this.prepareSite();
    },
    summary() {
      return this.done.length ? this.done : ['Nothing was changed. Everything can be set up later from the App Store, Security and Websites pages.'];
    },
    async finish() {
      await post('/api/onboarding/complete', {steps: this.done});
      this.show = false;
      window.dispatchEvent(new CustomEvent('nav', {detail: {page: 'dashboard'}}));
    },
    async skipAll() {
      await post('/api/onboarding/complete', {skipped: true});
      this.show = false;
    },
    // Closing the window mid-way leaves the guide unfinished; it reopens on
    // the next login while the server still has no websites.
    closeLater() { if (!this.running) this.show = false; },
  };
}


// --- Disk usage analyzer (v3.6.0) -------------------------------------------------
function migrationPage() {
  return {
    recv: {enabled:false, url:'', token:'', expires:0, migrated:{sites:{}, databases:{}}, busy:false},
    token: '', connecting: false, target: null, connectError: '',
    sites: [], dbs: [], pickSites: {}, pickDbs: {}, loadingLocal: false,
    opts: {ssl:true, vhost:true, cron:true, resync:false, limit_mb:0},
    job: null, jobId: '', running: false, migratedRows: [],

    async init() {
      if (!vpOnce(this, 'init')) return;
      document.addEventListener('vortex-logged-in', () => this.refresh());
      window.addEventListener('vp:page', (e) => { if (e.detail === 'migration') this.refresh(); });
      this.refresh();
    },
    async refresh() {
      const r = await get('/api/migration/receive');
      if (r.ok) {
        Object.assign(this.recv, {enabled:r.enabled, url:r.url||r.suggested_url||this.recv.url, token:r.token||'',
                                  expires:r.expires||0, migrated:r.migrated||{sites:{},databases:{}}});
        this.migratedRows = this.migratedList('sites').map(x=>({...x, kind:'Website'}))
          .concat(this.migratedList('databases').map(x=>({...x, kind:'Database'})));
      }
      if (!this.jobId) {
        const l = await get('/api/migration/last');
        if (l.ok && l.job_id) { this.jobId = l.job_id; this.poll(); }
      }
    },
    async setReceive(on) {
      if (!on && !confirm('Turn off receiving? The key stops working at once.')) return;
      this.recv.busy = true;
      const r = await post('/api/migration/receive', {enable:on, url:this.recv.url});
      this.recv.busy = false;
      if (!r.ok) { toast(r.error||'Failed','error'); return; }
      toast(on ? 'Receiving is on - copy the key to the old server' : 'Receiving is off', 'success');
      this.refresh();
    },
    expiresText() { return this.recv.expires ? new Date(this.recv.expires*1000).toLocaleString() : ''; },
    migratedList(kind) { return Object.entries((this.recv.migrated||{})[kind]||{}).map(([n,v]) => ({id:kind+':'+n, name:n.replace(/^(mysql|postgresql):/,''), from:v.from, time:v.time})); },

    async connect() {
      this.connecting = true; this.connectError = ''; this.target = null;
      const r = await post('/api/migration/connect', {token:this.token.trim()});
      this.connecting = false;
      if (!r.ok) { this.connectError = r.error||'Could not connect'; return; }
      this.target = r.target;
      this.loadingLocal = true;
      const l = await get('/api/migration/local');
      this.loadingLocal = false;
      if (l.ok) { this.sites = l.sites; this.dbs = l.databases; }
    },
    siteState(s) {
      if (!this.target) return '';
      const copied = (this.target.migrated?.sites||{})[s.domain];
      if (copied) return 'copied';
      if ((this.target.sites||[]).includes(s.domain)) return 'exists';
      return '';
    },
    dbState(d) {
      if (!this.target) return '';
      if ((this.target.migrated?.databases||{})[d.engine+':'+d.name]) return 'copied';
      if (((this.target.databases||{})[d.engine]||[]).includes(d.name)) return 'exists';
      const eng = this.target.engines||[];
      if (d.engine==='mysql' && !eng.includes('mysql') && !eng.includes('mariadb')) return 'noengine';
      if (d.engine==='postgresql' && !eng.includes('postgresql')) return 'noengine';
      return '';
    },
    phpMissing(s) { return this.target && s.php && s.php!=='static' && !(this.target.php||[]).includes(s.php); },
    toggleSite(s) {
      const on = !this.pickSites[s.domain];
      this.pickSites = {...this.pickSites, [s.domain]: on};
      if (on) (s.dbs||[]).forEach(n => { if (this.dbs.find(d=>d.engine==='mysql'&&d.name===n)) this.pickDbs = {...this.pickDbs, ['mysql:'+n]: true}; });
    },
    selectedSites() { return this.sites.filter(s => this.pickSites[s.domain]); },
    selectedDbs() { return this.dbs.filter(d => this.pickDbs[d.engine+':'+d.name]); },
    totalSize() { return this.selectedSites().reduce((a,s)=>a+(s.size||0),0); },
    async start() {
      const sites = this.selectedSites().map(s=>s.domain);
      const databases = this.selectedDbs().map(d=>({engine:d.engine, name:d.name}));
      if (!sites.length && !databases.length) { toast('Choose at least one website or database','error'); return; }
      const r = await post('/api/migration/start', {token:this.token.trim(), sites, databases, ssl:this.opts.ssl, vhost:this.opts.vhost,
        cron:this.opts.cron, resync:this.opts.resync, limit_kbps: Math.round((+this.opts.limit_mb||0)*1024)});
      if (!r.ok) { toast(r.error||'Failed','error'); return; }
      this.jobId = r.job_id; this.job = null; this.poll();
    },
    async poll() {
      if (this.running) return;
      this.running = true;
      while (this.jobId) {
        const r = await get('/api/migration/job/'+this.jobId);
        if (!r.ok) { this.running = false; return; }
        this.job = r;
        this.$nextTick(() => { const el = this.$refs.miglog; if (el) el.scrollTop = el.scrollHeight; });
        if (r.done) break;
        await new Promise(res => setTimeout(res, 2000));
      }
      this.running = false;
      if (this.job?.done && this.target) this.connect();
    },
    async cancel() {
      if (!confirm('Stop the transfer? What is already complete on the new server stays there.')) return;
      await del('/api/migration/job/'+this.jobId);
    },
    statusClass(st) { return ({done:'badge-green', failed:'badge-red', skipped:'badge-gray', cancelled:'badge-gray', sending:'badge-blue', installing:'badge-blue'})[st] || 'badge-gray'; },
    statusText(st) { return ({waiting:'Waiting', sending:'Sending', installing:'Setting up', done:'Done', failed:'Failed', skipped:'Skipped', cancelled:'Cancelled'})[st] || st; },
  };
}

function diskPage() {
  return {
    mounts: [], root: '/', path: '/', tree: null, scanning: false, scanState: null, largest: [],
    view: 'folders', loading: false,
    colors: ['#0ea5e9','#8b5cf6','#f59e0b','#10b981','#ef4444','#ec4899','#14b8a6','#6366f1','#84cc16','#f97316'],

    async init() {
      await this.loadMounts();
      if (!vpOnce(this, 'init')) return;
      document.addEventListener('vortex-logged-in', () => this.init());
      window.addEventListener('vp:page', (e) => { if (e.detail === 'disk') this.loadMounts(); });
    },
    async loadMounts() {
      const r = await get('/api/disk/mounts');
      if (!r.ok) return;
      this.mounts = r.mounts || [];
      if (!this.tree && this.mounts.length) {
        const first = this.mounts.find(m => m.scanned) || this.mounts.find(m => m.mount === '/') || this.mounts[0];
        this.root = first.mount; this.path = first.mount;
        if (first.scanned) await this.open(first.mount);
      }
    },
    pick(m) { this.root = m.mount; this.path = m.mount; this.tree = null; this.largest = []; if (m.scanned) this.open(m.mount); },
    async scan() {
      this.scanning = true; this.scanState = {phase:'folders', folders:0};
      const r = await post('/api/disk/scan', {path: this.root});
      if (!r.ok) { this.scanning = false; toast(r.error || 'Scan failed', 'error'); return; }
      vpPollJob('/api/disk/scan/' + r.job_id, j => { this.scanState = j; }, async j => {
        this.scanning = false;
        if (!j.success) { toast(j.error || 'Scan failed', 'error'); return; }
        await this.loadMounts();
        await this.open(this.root);
      }, {interval: 1500, maxMisses: 200});
    },
    async open(path) {
      this.loading = true;
      const r = await get('/api/disk/tree?root=' + encodeURIComponent(this.root) + '&path=' + encodeURIComponent(path));
      this.loading = false;
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      if (!r.scanned) { this.tree = null; return; }
      this.tree = r; this.path = r.path;
      if (this.view === 'files') this.loadLargest();
    },
    async loadLargest() {
      const r = await get('/api/disk/largest?root=' + encodeURIComponent(this.root));
      if (r.ok) this.largest = r.files || [];
    },
    segs() {
      if (!this.tree || !this.tree.size) return [];
      const items = this.tree.items.slice(0, 10);
      const out = items.map((it, i) => ({name: it.name, size: it.size, path: it.path, dir: it.dir, color: this.colors[i % this.colors.length],
                                          pct: it.size * 100 / this.tree.size}));
      const rest = this.tree.size - items.reduce((a, b) => a + b.size, 0);
      if (rest > 0) out.push({name: 'Everything else', size: rest, color: 'var(--track)', pct: rest * 100 / this.tree.size, rest: true});
      return out.filter(s => s.pct >= 0.4);
    },
    pct(n) { return this.tree && this.tree.size ? Math.max(0.5, n * 100 / this.tree.size) : 0; },
    pctText(n) { if (!this.tree || !this.tree.size) return ''; const v = n * 100 / this.tree.size; return v < 0.1 ? '<0.1%' : v.toFixed(1) + '%'; },
    async remove(it) {
      if (!it.deletable) { toast(it.why, 'error'); return; }
      const what = it.dir ? 'the folder ' + it.path + ' and everything in it' : 'the file ' + it.path;
      if (!confirm('Delete ' + what + ' (' + fmtBytes(it.size) + ')? This cannot be undone.')) return;
      const r = await post('/api/disk/delete', {root: this.root, path: it.path});
      if (!r.ok) { toast(r.error || 'Delete failed', 'error'); return; }
      toast('Deleted - ' + fmtBytes(r.freed || 0) + ' freed', 'success');
      await this.loadMounts();
      await this.open(this.path);
      if (this.view === 'files') await this.loadLargest();
    },
    openInFiles(path) {
      window.__vpFilesOpen = path;
      window.dispatchEvent(new CustomEvent('nav', {detail: {page: 'files'}}));
      window.dispatchEvent(new CustomEvent('vp:files-open', {detail: path}));
    },
    ago(t) {
      const s = Math.max(0, Math.floor(Date.now() / 1000) - t);
      if (s < 60) return 'just now'; if (s < 3600) return Math.floor(s / 60) + ' min ago';
      if (s < 86400) return Math.floor(s / 3600) + ' h ago'; return Math.floor(s / 86400) + ' days ago';
    },
    fmtBytes, fmtDate,
  };
}


// --- Users & API keys (v3.7.0) ---------------------------------------------------
function vpRandomPassword() {
  const a = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789';
  const r = new Uint32Array(16); crypto.getRandomValues(r);
  return Array.from(r, x => a[x % a.length]).join('');
}

function usersPage() {
  return {
    tab: 'users', users: [], keys: [], roles: {}, allSites: [], busy: false, newToken: '',
    userForm: {show:false}, keyForm: {show:false},
    init() {
      if (!vpOnce(this, 'init')) return;
      window.addEventListener('vp:page', e => { if (e.detail === 'users') this.load(); });
      if (vpActivePage() === 'users') this.load();
    },
    roleName(r) { return {admin:'Administrator', site:'Site manager', viewer:'Viewer', provisioning:'Hosting provisioning (WHMCS)'}[r] || r; },
    async keyRoleChanged() {
      if (this.keyForm.role !== 'provisioning' || this.keyForm.whmcs) return;
      const r = await get('/api/hosting/whmcs/info').catch(() => null);
      this.keyForm = {...this.keyForm, whmcs: r && r.ok ? r : {missing: true}};
    },
    async load() {
      const r = await get('/api/users');
      if (r.ok) { this.users = r.users; this.roles = r.roles; }
      if (this.tab === 'keys') await this.loadKeys();
    },
    async loadKeys() { const r = await get('/api/apikeys'); if (r.ok) this.keys = r.keys; },
    async openUser(u) {
      const s = await get('/api/websites').catch(() => ({ok:false}));
      this.allSites = (s.ok ? s.sites : []).map(x => x.domain).sort();
      this.userForm = u ? {show:true, id:u.id, username:u.username, password:'', role:u.role, sites:[...(u.sites||[])],
                           note:u.note||'', disabled:u.disabled, twofa:u.twofa, reset_2fa:false}
                        : {show:true, id:'', username:'', password:vpRandomPassword(), role:'site', sites:[], note:'', disabled:false};
    },
    async saveUser() {
      const f = this.userForm; this.busy = true;
      const body = {role:f.role, sites:f.sites, note:f.note};
      let r;
      if (f.id) {
        Object.assign(body, {disabled:f.disabled, reset_2fa:f.reset_2fa});
        if (f.password) body.password = f.password;
        r = await put('/api/users/' + f.id, body);
      } else {
        r = await post('/api/users', Object.assign(body, {username:f.username, password:f.password}));
      }
      this.busy = false;
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      if (!f.id) copyText(`Panel: ${location.origin}\nUsername: ${f.username}\nPassword: ${f.password}`);
      toast(f.id ? 'User saved' : 'User created - sign-in details copied to the clipboard', 'success', 5000);
      this.userForm.show = false; await this.load();
    },
    async removeUser(u) {
      if (!confirm(`Delete the user ${u.username}? They are signed out immediately.`)) return;
      const r = await del('/api/users/' + u.id);
      toast(r.ok ? 'User deleted' : (r.error || 'Failed'), r.ok ? 'success' : 'error'); await this.load();
    },
    async createKey() {
      const f = this.keyForm; this.busy = true;
      const r = await post('/api/apikeys', {name:f.name, role:f.role, allowed_ips:f.allowed_ips, expires_days:f.expires_days});
      this.busy = false;
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      this.newToken = r.token; this.keyForm.show = false; await this.loadKeys();
    },
    async toggleKey(k) { const r = await put('/api/apikeys/' + k.id, {disabled: !k.disabled}); if (r.ok) await this.loadKeys(); },
    async removeKey(k) {
      if (!confirm(`Delete the API key "${k.name}"? Scripts using it stop working.`)) return;
      const r = await del('/api/apikeys/' + k.id); if (r.ok) await this.loadKeys();
    },
  };
}

// --- Alerts (v3.7.0) ---------------------------------------------------------------
function alertsPage() {
  return {
    cfg: {enabled:false, channels:{email:{}, telegram:{}, webhook:{}}, rules:{cpu:{},mem:{},disk:{},services:{},sites:{},ssl:{},backups:{},logins:{},ssh:{},deploy:{},malware:{}}, repeat_minutes:180},
    history: [], busy: false, isAdmin: true,
    init() {
      if (!vpOnce(this, 'init')) return;
      window.addEventListener('vp:page', e => { if (e.detail === 'alerts') this.load(); });
      if (vpActivePage() === 'alerts') this.load();
    },
    async load() {
      const r = await get('/api/alerts');
      if (r.ok) { this.cfg = r.settings; this.history = r.history || []; this.isAdmin = true; return; }
      this.isAdmin = false;
      const h = await get('/api/alerts/history'); if (h.ok) this.history = h.history || [];
    },
    async save() {
      this.busy = true;
      const r = await put('/api/alerts', this.cfg);
      this.busy = false;
      if (r.ok) { this.cfg = r.settings; toast('Alert settings saved', 'success'); }
      else toast(r.error || 'Failed', 'error');
    },
    async test(ch) {
      const s = await put('/api/alerts', this.cfg);
      if (!s.ok) { toast(s.error || 'Save failed', 'error'); return; }
      this.cfg = s.settings;
      const r = await post('/api/alerts/test', {channel: ch});
      toast(r.ok ? 'Test sent - check that it arrived' : ('Not sent: ' + (r.error || 'unknown error')), r.ok ? 'success' : 'error', 7000);
    },
    deliveryText(res) {
      if (!res) return '';
      const e = Object.entries(res);
      if (!e.length) return 'No channel enabled';
      return e.map(([k, v]) => k + ': ' + (v ? 'failed (' + v + ')' : 'sent')).join(', ');
    },
  };
}


// --- Python Projects ----------------------------------------------------------
function pythonProjectsPage() {
  const blank = () => ({show:false, id:'', name:'', python:'', path:'', git_url:'', git_branch:'', mode:'gunicorn', app:'',
                        command:'', port:'', workers:2, user:'', domain:'', env_vars:'', mem_limit:'', cpu_quota:'', saving:false});
  return {
    tab:'projects', loading:true, projects:[], runtimes:[], installable:[], installVer:'3.13', installJob:{},
    webUser:'www-data', form:blank(), logs:{show:false, name:'', text:'', p:null}, job:{show:false, name:'', id:'', data:{}},
    _poll:null,
    async init() {
      window.addEventListener('vp:page', e => { if (e.detail === 'python-projects') { this.load(); this.loadRuntimes(); } });
      if (vpOnce(this, 'init')) document.addEventListener('vortex-logged-in', () => {});
    },
    async load() {
      const r = await get('/api/python/projects'); this.loading = false;
      if (r.ok) { this.projects = r.projects; this.webUser = r.web_user || 'www-data'; }
      if (this.projects.some(p => p.job?.running)) this._schedule();
    },
    _schedule() { clearTimeout(this._poll); this._poll = setTimeout(() => { if (Alpine.store('vp') && document.querySelector('[x-data="pythonProjectsPage()"]')?.offsetParent) this.load(); }, 3000); },
    async loadRuntimes() {
      const r = await get('/api/python/runtimes');
      if (r.ok) { this.runtimes = r.runtimes; this.installable = r.installable; this.installJob = r.install_job || {};
        if (this.installJob.running) setTimeout(() => this.loadRuntimes(), 4000); }
    },
    async installRuntime() {
      const r = await post('/api/python/runtimes/install', {version: this.installVer});
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      toast('Installing Python ' + this.installVer + ' in the background', 'success');
      this.installJob = {running: true}; setTimeout(() => this.loadRuntimes(), 3000);
    },
    async openForm(p) {
      if (!this.runtimes.length) await this.loadRuntimes();
      this.form = blank();
      if (p) Object.assign(this.form, p, {env_vars: p.env_vars || '', workers: p.workers || 1});
      else { this.form.python = (this.runtimes[0] || {}).version || ''; this.form.path = '/www/wwwroot/'; }
      this.form.show = true;
    },
    async save() {
      const f = {...this.form}; delete f.show; delete f.saving;
      this.form.saving = true;
      const r = f.id ? await put('/api/python/projects/' + encodeURIComponent(f.id), f) : await post('/api/python/projects', f);
      this.form.saving = false;
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      this.form.show = false;
      toast('Deploying ' + f.name + '...', 'success');
      await this.load();
      const p = this.projects.find(x => x.id === (r.id || f.id)); if (p) this.showJob(p);
    },
    async showJob(p) {
      this.job = {show: true, name: p.name, id: p.id, data: p.job || {}};
      const tick = async () => {
        if (!this.job.show || this.job.id !== p.id) return;
        const r = await get('/api/python/projects/' + encodeURIComponent(p.id) + '/job');
        if (r.ok) this.job.data = r;
        if (r.running) setTimeout(tick, 2000); else this.load();
      };
      tick();
    },
    async control(p, action) {
      const r = await post('/api/python/projects/' + encodeURIComponent(p.id) + '/control', {action});
      toast(r.ok ? (p.name + ': ' + r.status) : (r.error || 'Failed'), r.ok ? 'success' : 'error');
      if (r.ok) p.status = r.status;
    },
    async showLogs(p) {
      this.logs = {show: true, name: p.name, text: 'Loading...', p};
      const r = await get('/api/python/projects/' + encodeURIComponent(p.id) + '/logs?lines=300');
      this.logs.text = r.ok ? r.logs : (r.error || 'Failed');
    },
    async gitPull(p) {
      const r = await post('/api/python/projects/' + encodeURIComponent(p.id) + '/git-pull', {});
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      this.showJob(p);
    },
    async remove(p) {
      if (!confirm('Delete ' + p.name + '? The service and its reverse proxy are removed.')) return;
      const files = confirm('Also delete the project folder ' + p.path + ' and all its files?\n\nCancel keeps the files.');
      const r = await del('/api/python/projects/' + encodeURIComponent(p.id), {delete_files: files});
      toast(r.ok ? 'Deleted' : (r.error || 'Failed'), r.ok ? 'success' : 'error');
      this.load();
    },
  };
}

// --- Hosting Module (licence, buying, installing) ------------------------------
function hostingModulePage() {
  return {
    st: null, loading: false, err: '',
    email: '', buying: false, keyInput: '', move: false, activating: false, actErr: '', actCode: '',
    sideMode: 'buy', tracking: false, lastKind: '', buyMonths: 12, buyQty: 1, buyIps: [], renewMonths: 12,
    checking: false, pollTimer: null, claimMsg: '',
    async init() {
      if (!vpOnce(this, 'init')) return;
      window.addEventListener('vp:page', (e) => { if (e.detail === 'hosting-module') this.load(); });
      if (location.hash === '#hosting-module') this.load();
    },
    async load() {
      this.loading = true;
      const r = await get('/api/licence/status').catch(() => null);
      this.loading = false;
      if (!r || !r.ok) {
        // the panel restarts during a module install: keep polling until it answers again
        if (this.st && (this.st.install_running || this.st.install?.state === 'running')) {
          clearTimeout(this.pollTimer); this.pollTimer = setTimeout(() => this.load(), 3000); return;
        }
        this.err = (r && r.error) || 'Could not load the licence status'; return;
      }
      this.err = ''; this.st = r;
      if (r.linked_now) {
        this.tracking = !r.installed_version;
        toast('The licence linked to this server\'s IP is active' + (r.installed_version ? '.' : '. Installing the Hosting Module...'), 'success');
      }
      if (r.installed_version && r.plugin_status === 'loaded' && !this.installBusy()) this.ensureModulePages();
      if (this.tracking && r.licence?.licensed && !this.pending() && !this.installBusy()
          && (r.installed_version || this.orderKind() === 'renew') && r.install?.state !== 'failed') {
        this.tracking = false;
        toast(this.orderKind() === 'renew' ? 'Licence renewed: ' + this.endText() + '.' : 'The Hosting Module is ready. Open Hosting Accounts to add your first customer.', 'success');
        this.lastKind = '';
      }
      const ps = this.periods();
      if (ps.length && !ps.some(p => p.months === this.buyMonths)) this.buyMonths = ps[ps.length - 1].months;
      if (ps.length && !ps.some(p => p.months === this.renewMonths)) this.renewMonths = ps[ps.length - 1].months;
      if (!this.available()) this.sideMode = 'key';
      this.schedule();
    },
    lic() { return this.st?.licence || {}; },
    licTitle() {
      return {revoked: 'Licence revoked', refunded: 'Licence refunded', expired: 'Licence expired',
              lost: 'Licence no longer on this server', on_hold: 'Licence on hold', past_due: 'Licence payment overdue',
              offline_expired: 'Licence check-in needed'}[this.lic().status] || 'Licence not active';
    },
    lockedHint() {
      const s = this.lic().status;
      if (s === 'revoked') return 'The licence was revoked on the licence server. Contact support if you think this is a mistake.';
      if (s === 'refunded') return 'The licence was refunded. Buy a new licence to unlock it.';
      if (s === 'lost') return 'Activate a licence key below, or open your licence account to see where the licence is now.';
      if (s === 'offline_expired') return 'Allow the panel to reach the licence server, then press Check licence now.';
      return this.canRenew() ? 'Renew below to unlock it.' : 'Renew in your licence account, then press Check licence now.';
    },
    offer() { return this.st?.offer || {}; },
    periods() { return (this.offer().periods || []).map(p => ({months: +p.months, label: p.label, price: +p.price})); },
    period(m) { return this.periods().find(p => p.months === m); },
    periodPrice(m) { return (this.period(m) || {}).price || 0; },
    available() { return !!this.offer().available && this.periods().length > 0; },
    maxQty() { return Math.max(1, +this.offer().max_quantity || 50); },
    setQty(n) { n = parseInt(n, 10); this.buyQty = Math.min(this.maxQty(), Math.max(1, isNaN(n) ? 1 : n)); },
    ipRowCount() { return Math.max(0, Math.min(this.buyQty - 1, 9)); },
    total() { return Math.round(this.periodPrice(this.buyMonths) * 100) * this.buyQty / 100; },
    addMonths(d, n) {
      const x = new Date(d.getTime()), day = x.getDate();
      x.setDate(1); x.setMonth(x.getMonth() + n);
      x.setDate(Math.min(day, new Date(x.getFullYear(), x.getMonth() + 1, 0).getDate()));
      return x;
    },
    renewEnd() {
      const end = (this.lic().period_end || 0) * 1000;
      const base = end > Date.now() ? new Date(end) : new Date();
      return this.addMonths(base, this.renewMonths).getTime() / 1000;
    },
    endText() {
      const t = this.lic().period_end; if (!t) return '';
      if (t * 1000 < Date.now()) return 'ended ' + this.fmtDate(t);
      if (this.lic().source === 'dodo' && ['active', 'past_due'].includes(this.lic().status)) return 'renews ' + this.fmtDate(t);
      return 'paid until ' + this.fmtDate(t);
    },
    daysLeft() { const t = this.lic().period_end; return t ? (t * 1000 - Date.now()) / 86400000 : Infinity; },
    // prepaid (PayPal) and manual licences of this server are renewed here: shown 30 days before the end
    canRenew() {
      const l = this.lic();
      return this.available() && !!l.has_key && ['paypal', 'manual'].includes(l.source) && !!l.period_end
        && !['revoked', 'refunded', 'other_server', 'invalid', 'lost'].includes(l.status) && this.daysLeft() <= 30;
    },
    showOrder() {
      if (this.pending() || this.tracking) return true;
      if (this.failedOrder() || this.lic().licensed || this.canRenew()) return false;
      return !(this.lic().has_key && ['on_hold', 'offline_expired', 'past_due'].includes(this.lic().status));
    },
    orderKind() { return this.lic().checkout?.kind || this.lastKind || 'new'; },
    approveUrl() { return this.lic().checkout?.approve_url || ''; },
    failedOrder() { return ['failed', 'cancelled', 'refunded'].includes(this.lic().checkout?.status); },
    pending() { return !!this.lic().checkout && !this.failedOrder(); },
    rootApp() { const el = document.querySelector('[x-data="rootApp()"]'); return el ? Alpine.$data(el) : null; },
    // the module's pages are added to the menu when the panel loads; after an install in this
    // browser session they are loaded here, so the menu entry appears without a page reload
    async ensureModulePages() {
      const root = this.rootApp();
      if (root && !root.pluginPages.some(p => p.id === 'hosting-accounts')) await root.loadPluginPages();
      return root;
    },
    async openAccounts() {
      const root = await this.ensureModulePages();
      if (root && root.pluginPages.some(p => p.id === 'hosting-accounts')) { this.tracking = false; root.go('hosting-accounts'); }
      else toast('The Hosting Module is installed but its page did not load. Reload the panel (Ctrl+F5); if it stays missing, check Settings > Plugins.', 'error');
    },
    schedule() {
      clearTimeout(this.pollTimer);
      if (!this.st) return;
      if (this.pending()) this.pollTimer = setTimeout(() => this.claim(), 6000);
      else if (this.installBusy()) this.pollTimer = setTimeout(() => this.load(), 3000);
    },
    async buy(kind) {
      if (this.buying) return;
      this.buying = true; this.claimMsg = '';
      const w = window.open('', '_blank');   // opened now, while the click still counts, so it is not blocked
      const body = kind === 'renew'
        ? {kind: 'renew', months: this.renewMonths}
        : {kind: 'new', months: this.buyMonths, quantity: this.buyQty, email: this.email.trim(),
           ips: this.buyIps.slice(0, this.ipRowCount()).map(x => (x || '').trim())};
      const r = await post('/api/licence/order', body).catch(() => null);
      this.buying = false;
      if (!r || !r.ok) { if (w) w.close(); toast((r && r.error) || 'Could not open PayPal. Try again.', 'error'); return; }
      this.tracking = true; this.lastKind = kind;
      if (w) w.location = r.approve_url; else window.open(r.approve_url, '_blank');
      await this.load();
    },
    async claim() {
      const r = await post('/api/licence/claim', {}).catch(() => null);
      if (r && r.ok && r.paid) {
        if (r.bound) toast(r.kind === 'renew' ? 'Payment received. The licence is renewed.' : 'Payment received. The licence is active' + (r.install_started ? ' and the Hosting Module is being installed.' : '.'), 'success');
        else { this.tracking = false; this.claimMsg = r.key ? 'Payment confirmed. This server already has a licence, so the new key was kept: ' + r.key : 'Payment received. The licences are in your licence account; this server already had one.'; }
        await this.load(); return;
      }
      if (r && r.ok && ['failed', 'cancelled', 'refunded'].includes(r.status)) { this.tracking = false; await this.load(); return; }
      if (r && r.ok && this.st?.licence?.checkout && (r.status !== this.st.licence.checkout.status || (r.note || '') !== (this.st.licence.checkout.note || ''))) {
        this.st.licence.checkout = Object.assign({}, this.st.licence.checkout, {status: r.status || '', note: r.note || ''});
      }
      this.schedule();
    },
    async cancelCheckout() { await post('/api/licence/checkout/cancel', {}); this.tracking = false; this.lastKind = ''; await this.load(); },
    async activate() {
      if (this.activating) return;
      this.activating = true; this.actErr = ''; this.actCode = '';
      const r = await post('/api/licence/activate', {key: this.keyInput.trim(), move: this.move});
      this.activating = false;
      if (!r.ok) { this.actErr = r.error || 'Activation failed'; this.actCode = r.code || ''; return; }
      toast('Licence activated' + (r.install_started ? '. Installing the Hosting Module...' : ''), 'success');
      this.keyInput = ''; this.move = false;
      await this.load();
    },
    async checkNow() {
      this.checking = true;
      const r = await post('/api/licence/check', {});
      this.checking = false;
      if (!r.ok) toast(r.error || 'Check failed', 'error');
      else { this.st = r; toast(r.install_started ? 'Licence active. Installing the Hosting Module...' : 'Licence checked', 'success'); if (r.install_started) this.tracking = true; }
      this.schedule();
    },
    async install() {
      const r = await post('/api/licence/install', {});
      if (!r.ok) { toast(r.error || 'Could not start the install', 'error'); return; }
      toast('Installing the Hosting Module...', 'success');
      await this.load();
    },
    async deactivate() {
      if (!confirm('Free this licence so it can be activated on another server?\n\nThe Hosting Module stays installed here, but adding accounts and changing packages is locked until a licence is active again. Customer websites, mail and the portal keep running.')) return;
      const r = await post('/api/licence/deactivate', {});
      if (!r.ok) { toast(r.error || 'Failed', 'error'); return; }
      toast('The licence is free. Activate it on the new server.', 'success');
      await this.load();
    },
    validEmail() { return /^[^@\s]+@[^@\s]+\.[A-Za-z]{2,}$/.test(this.email.trim()); },
    installBusy() { return !!(this.st?.install_running || this.st?.install?.state === 'running'); },
    trackSteps() {
      const co = this.lic().checkout || {}, licd = !!this.lic().licensed, inst = this.st?.install || {};
      const paid = !this.pending() && licd, held = co.status === 'pending';
      const busy = this.installBusy(), failed = inst.state === 'failed', done = !!this.st?.installed_version && !busy && !failed;
      const ip = this.lic().linked_ip || this.offer().your_ip || 'this server';
      const steps = [
        {title: 'PayPal window opened', note: co.started ? new Date(co.started * 1000).toLocaleTimeString() : '', state: 'done'},
        {title: held ? 'PayPal is holding the payment' : (paid ? 'Payment received' : 'Waiting for the payment'),
         note: held ? 'Some payments are checked by PayPal first; the licence follows as soon as PayPal releases it.' : (paid ? 'Thank you.' : (co.note || 'Checking every few seconds.')),
         state: paid ? 'done' : 'now'},
      ];
      if (this.orderKind() === 'renew' && !this.pending()) {
        steps.push({title: 'Licence renewed', note: licd ? this.endText() : '', state: licd ? 'done' : 'now'});
        return steps;
      }
      steps.push({title: 'Licence linked to ' + ip, note: licd ? 'Your licence account and the receipt are in your email.' : '', state: licd ? 'done' : (paid ? 'now' : 'next')});
      steps.push({title: 'Hosting Module installed', note: failed ? (inst.message || 'The install failed; try again in the Module card.') : (busy ? 'Installing. The panel restarts once, this page reconnects.' : (done ? 'Ready to use.' : '')),
                  state: failed ? 'fail' : (done && licd ? 'done' : (licd ? 'now' : 'next'))});
      return steps;
    },
    money(v) {
      const cur = this.offer().currency || this.st?.currency || 'USD';
      try { return new Intl.NumberFormat(undefined, {style: 'currency', currency: cur}).format(v || 0); } catch (e) { return cur + ' ' + (v || 0).toFixed(2); }
    },
    fmtDate(t) { return t ? new Date(t * 1000).toLocaleDateString(undefined, {year: 'numeric', month: 'short', day: 'numeric'}) : ''; },
    fmtTime(t) { return t ? new Date(t * 1000).toLocaleString() : ''; },
    accountUrl() { return this.offer().account_url || ((this.st?.server || '') + '/account'); },
    updateAvailable() {
      const a = this.st?.installed_version, b = this.st?.module_latest;
      if (!a || !b) return false;
      const p = v => v.split(/[.-]/).slice(0, 3).map(x => parseInt(x) || 0);
      const x = p(a), y = p(b);
      for (let i = 0; i < 3; i++) { if (y[i] > x[i]) return true; if (y[i] < x[i]) return false; }
      return false;
    },
  };
}
