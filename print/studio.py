"""Brochure Studio helpers: styled QR (verified by decoding), original icon set on a 24 grid, shared components."""
import base64, io, segno
from lib import *

# ---------- styled QR: round modules, solid rounded finder eyes, ECC H, 4-module quiet zone ----------
def styled_qr(url, fg="#0e0d0c", bg="#ffffff", eye=None, quiet=4, rx=0.28, eye_rx=0.9, ecc="h"):
    """Rounded-square modules that still touch, solid finder eyes with soft corners. Verified by decoding (cv2) in the build."""
    q = segno.make(url, error=ecc, micro=False)
    m = [list(r) for r in q.matrix]; n = len(m); eye = eye or fg
    N = n + quiet * 2
    def in_finder(r, c): return (r < 7 and c < 7) or (r < 7 and c >= n - 7) or (r >= n - 7 and c < 7)
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {N} {N}" shape-rendering="crispEdges"><rect width="{N}" height="{N}" fill="{bg}"/>']
    for r in range(n):
        for c in range(n):
            if m[r][c] and not in_finder(r, c):
                out.append(f'<rect x="{c+quiet}" y="{r+quiet}" width="1.02" height="1.02" rx="{rx}" fill="{fg}"/>')
    for (r, c) in ((0, 0), (0, n - 7), (n - 7, 0)):
        x, y = c + quiet, r + quiet
        out.append(f'<path fill-rule="evenodd" fill="{eye}" d="M{x+eye_rx} {y}h{7-2*eye_rx}a{eye_rx} {eye_rx} 0 0 1 {eye_rx} {eye_rx}v{7-2*eye_rx}a{eye_rx} {eye_rx} 0 0 1 -{eye_rx} {eye_rx}h-{7-2*eye_rx}a{eye_rx} {eye_rx} 0 0 1 -{eye_rx} -{eye_rx}v-{7-2*eye_rx}a{eye_rx} {eye_rx} 0 0 1 {eye_rx} -{eye_rx}z M{x+1} {y+1}v5h5v-5z"/>')
        out.append(f'<rect x="{x+2}" y="{y+2}" width="3" height="3" rx="0.7" fill="{eye}"/>')
    out.append('</svg>')
    svg = "".join(out)
    return "data:image/svg+xml;base64," + base64.b64encode(svg.encode()).decode(), svg

# ---------- original icons: 24 grid, 2px stroke, round caps/joins, 2px safe area ----------
ICONS = {
 "pole": '<rect x="7" y="3" width="10" height="3" rx="1"/><rect x="8" y="6" width="8" height="12"/><rect x="7" y="18" width="10" height="3" rx="1"/><path d="M8 9l8-3M8 13.500 16 9.500M8 17.500l8-4"/>',
 "chair": '<rect x="7" y="3" width="10" height="9" rx="2.500"/><rect x="5" y="12" width="14" height="4" rx="1.500"/><path d="M5 14V9h2M19 14V9h-2M12 16v3M8 21h8"/>',
 "clippers": '<path d="M8 3h8v9l-1.500 3h-5L8 12z"/><path d="M12 6v3"/><rect x="8" y="15" width="8" height="5" rx=".8"/><path d="M10 17v3M12 17v3M14 17v3"/>',
}
def oicon(name, color="currentColor", sw=2):
    return f'<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{ICONS[name]}</svg>'

# ---------- shared components ----------
def tilt(html, rz=2):
    return f'<div class="dev" style="transform:rotate({rz}deg);transform-origin:50% 50%;filter:drop-shadow(0 6mm 6mm rgba(0,0,0,.35))">{html}</div>'
def token(svg, size, bg, pad=.22): return f'<i style="display:block;flex:none;width:{size}mm;height:{size}mm;border-radius:50%;background:{bg};padding:{size*pad:.2f}mm">{svg}</i>'
def big(txt, pt, color="inherit", ls=-.06, extra=""): return f'<div style="font-weight:800;font-size:{pt}pt;line-height:.88;letter-spacing:{ls}em;color:{color};{extra}">{txt}</div>'
def browser(img, w, bar="#e9e6de"):
    return f'<div class="dev" style="width:{w}mm;background:#fff;border-radius:2.2mm;overflow:hidden;box-shadow:0 2mm 5mm rgba(0,0,0,.3)"><div style="height:4.2mm;background:{bar};display:flex;gap:1mm;align-items:center;padding-left:1.8mm"><i style="width:1.2mm;height:1.2mm;border-radius:50%;background:#b9b6ae"></i><i style="width:1.2mm;height:1.2mm;border-radius:50%;background:#b9b6ae"></i><i style="width:1.2mm;height:1.2mm;border-radius:50%;background:#b9b6ae"></i></div><img src="{img}" style="display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top"></div>'
def photo(name, w, h, pos="50% 50%", radius=3, extra=""):
    return f'<div style="width:{w};height:{h}mm;border-radius:{radius}mm;background:url({IMG("people/"+name)}) {pos}/cover;{extra}"></div>'
