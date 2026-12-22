"""Shared print components for the OneSimpleSite brochures: type system, browser frame, phone frame, feature row, QR, logo.
All imagery is real: captures of the live barber demo (print/img) and the site's own work/portal screenshots (src/assets)."""
import os, base64, io, segno
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(os.path.dirname(__file__), "out"); os.makedirs(OUT, exist_ok=True)
A = lambda p: "file://" + os.path.join(ROOT, p)
PHONE = "07732 420976"
def qr(url, fg="#0a0a0a"):
    b = io.BytesIO(); segno.make(url, error="m").save(b, kind="svg", scale=1, border=0, dark=fg, light=None, xmldecl=False, svgns=True)
    return "data:image/svg+xml;base64," + base64.b64encode(b.getvalue()).decode()
def start_qr(slug): return qr(f"https://onesimplesite.co.uk/start?utm_source=brochure&utm_medium=print&utm_campaign={slug}")
IMG = lambda n: A("print/img/" + n)
AS = lambda n: A("src/assets/" + n)
WM_ON_DARK = A("public/brand/onesimplesite-wordmark-light.svg"); WM_ON_LIGHT = A("public/brand/onesimplesite-wordmark-dark.svg")
WM = lambda src, h: f'<img src="{src}" style="height:{h}mm;width:auto;display:block" alt="OneSimpleSite">'

def icon(name, color="#0a0a0a"):
    d = {
     "page": '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
     "cal": '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
     "chairs": '<rect x="3" y="4" width="5" height="16" rx="1.2"/><rect x="9.5" y="4" width="5" height="16" rx="1.2"/><rect x="16" y="4" width="5" height="16" rx="1.2"/>',
     "off": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
     "list": '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.4 3-5 5.5-5s4.9 1.6 5.5 5M17 6.5a3 3 0 0 1 0 5.5M20.5 19c-.3-2-1.3-3.3-2.8-4"/>',
     "phone": '<rect x="7" y="2.5" width="10" height="19" rx="2.4"/><path d="M11 18.5h2"/>',
     "search": '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
     "pen": '<path d="M4 20l1-4L16.5 4.5a2.1 2.1 0 0 1 3 3L8 19z"/>',
     "mail": '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3.5 7l8.5 6 8.5-6"/>',
     "bolt": '<path d="M13 3L5 13.500h6L10 21l8-10.500h-6z"/>',
     "bag": '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.500a3 3 0 0 1 6 0V8"/>',
     "box": '<path d="M3.5 7.500L12 3l8.500 4.500v9L12 21l-8.500-4.500z"/><path d="M3.500 7.500L12 12l8.500-4.500M12 12v9"/>',
     "card": '<rect x="3" y="5.500" width="18" height="13" rx="2"/><path d="M3 10h18"/>',
     "truck": '<path d="M3 6h11v10H3zM14 9.500h4l3 3.500v3h-7z"/><circle cx="7" cy="17.500" r="1.800"/><circle cx="17" cy="17.500" r="1.800"/>',
     "chart": '<path d="M4 20V5M4 20h16M8 16v-4M13 16V8M18 16v-6"/>',
     "lock": '<rect x="5" y="10.500" width="14" height="10" rx="2"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500"/>',
    }[name]
    return f'<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="{color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{d}</svg>'

CSS = f"""
@font-face {{ font-family: Geist; src: url("{A('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')}"); font-weight: 100 900; }}
@font-face {{ font-family: "Geist Mono"; src: url("{A('node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')}"); font-weight: 100 900; }}
@page {{ size: 297mm 210mm; margin: 0; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
:root {{ --ink:#0a0a0a; --ink2:#131513; --g:#26b07d; --gl:#62e3ae; --gd:#0f7a55; --paper:#f4f2ec; --acc:#26b07d; --acc-l:#62e3ae; --acc-d:#0f7a55; }}
html {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
body {{ font-family: Geist, sans-serif; letter-spacing: -.01em; }}
.page {{ width:297mm; height:210mm; display:flex; page-break-after:always; overflow:hidden; }}
.p {{ width:99mm; height:210mm; position:relative; padding:14mm 11mm 12mm; overflow:hidden; display:flex; flex-direction:column; }}
.dk {{ background:var(--ink); color:#fff; }} .dk2 {{ background:var(--ink2); color:#fff; }} .pp {{ background:var(--paper); color:var(--ink); }} .gn {{ background:var(--acc); color:var(--ink); }}
.h {{ font-weight:800; font-size:27pt; line-height:.97; letter-spacing:-.04em; }}
.h em {{ font-style:normal; color:var(--acc-l); }} .pp .h em {{ color:var(--acc-d); }}
.lead {{ font-size:10.6pt; line-height:1.38; font-weight:450; margin-top:3.5mm; }} .dk .lead, .dk2 .lead {{ color:#c9d0cb; }} .pp .lead {{ color:#3c443e; }}
.cap {{ font-family:"Geist Mono",monospace; font-size:6.8pt; letter-spacing:.1em; text-transform:uppercase; font-weight:500; color:var(--acc-l); }} .pp .cap {{ color:var(--acc-d); }} .gn .cap {{ color:var(--ink); }}
.feat {{ display:grid; grid-template-columns:10mm 1fr; gap:3.6mm; align-items:center; padding:2.5mm 0; border-top:.25mm solid rgba(0,0,0,.14); }}
.dk .feat, .dk2 .feat {{ border-color:rgba(255,255,255,.16); }}
.feat:first-of-type {{ border-top:0; }}
.feat i {{ width:10mm; height:10mm; background:var(--acc); border-radius:2.8mm; display:block; padding:2.2mm; }}
.feat b {{ display:block; font-size:11.4pt; font-weight:700; letter-spacing:-.025em; line-height:1.1; }} .feat span {{ display:block; font-size:8.8pt; opacity:.72; line-height:1.3; margin-top:.6mm; }}
.pair {{ padding:6mm 0; border-top:.25mm solid rgba(255,255,255,.16); }}
.pair .q {{ font-size:18pt; font-weight:700; letter-spacing:-.04em; line-height:1.02; color:#fff; }}
.pair .a {{ margin-top:2mm; font-size:10pt; color:var(--acc-l); font-weight:550; display:flex; gap:2mm; }} .pair .a::before {{ content:"\\2192"; }}
.cta {{ display:flex; gap:4mm; align-items:center; background:var(--ink); color:#fff; border-radius:3.2mm; padding:3.8mm; }}
.cta img {{ width:21mm; height:21mm; background:#fff; padding:1.4mm; border-radius:1.8mm; }} .cta b {{ display:block; font-size:12pt; letter-spacing:-.025em; line-height:1.1; }} .cta span {{ display:block; font-size:9pt; color:#c9d0cb; margin-top:1mm; }}
.chip {{ background:rgba(0,0,0,.09); border-radius:2.8mm; padding:2.8mm 3.6mm; }} .chip b {{ font-size:10.6pt; letter-spacing:-.02em; }} .chip span {{ font-size:8.6pt; opacity:.82; }}
"""
CSS += """
/* browser frame: full image, natural aspect */
.bw { background:#fff; border-radius:2.4mm; overflow:hidden; box-shadow:0 2.4mm 7mm rgba(0,0,0,.42), 0 0 0 .22mm rgba(0,0,0,.22); position:relative; }
.bw .bar { height:4.6mm; background:#ecece8; display:flex; align-items:center; gap:1.1mm; padding:0 2mm; }
.bw .bar i { width:1.5mm; height:1.5mm; border-radius:50%; background:#c9c9c4; } .bw .bar i:nth-child(1) { background:#ff6b5e; } .bw .bar i:nth-child(2) { background:#f5be2f; } .bw .bar i:nth-child(3) { background:#38c24a; }
.bw .bar u { text-decoration:none; margin-left:2mm; flex:1; height:2.6mm; border-radius:1.4mm; background:#fff; font:500 5pt/2.6mm "Geist Mono",monospace; color:#6b716c; padding:0 2mm; letter-spacing:0; }
.bw img { display:block; width:100%; height:auto; }
/* phone frame: whole screen visible, island, home bar, side keys */
.ph { background:#0b0b0b; border-radius:6mm; padding:1.25mm; box-shadow:0 2.4mm 7mm rgba(0,0,0,.5), 0 0 0 .25mm rgba(255,255,255,.3), inset 0 0 0 .3mm #3a3a3a; position:relative; }
.ph img { display:block; width:100%; height:auto; border-radius:4.8mm; background:#fff; }
.ph::before { content:""; position:absolute; top:2.5mm; left:50%; width:8mm; height:2mm; margin-left:-4mm; background:#050505; border-radius:2mm; z-index:2; }
.ph::after { content:""; position:absolute; bottom:2.3mm; left:50%; width:11mm; height:.8mm; margin-left:-5.5mm; background:rgba(255,255,255,.85); border-radius:1mm; mix-blend-mode:difference; z-index:2; }
.ph .key { position:absolute; right:-.5mm; top:22mm; width:.5mm; height:9mm; background:#2a2a2a; border-radius:.3mm; }
/* stage: desktop top-right, whole phone bottom-left, never overlapping copy */
.stage { position:relative; height:118mm; margin-top:3mm; }
.stage .d { position:absolute; right:0; top:0; } .stage .m { position:absolute; left:0; top:20mm; }
.stage.flip .d { right:auto; left:0; } .stage.flip .m { left:auto; right:0; }
/* price component: pound sign as a real glyph */
.price { display:flex; align-items:flex-start; font-weight:800; letter-spacing:-.06em; line-height:.9; }
.price em { font-style:normal; } .price .pound { font-size:.5em; margin:.14em .06em 0 0; letter-spacing:0; }
.price s { font-weight:600; opacity:.55; font-size:.34em; margin:.55em 0 0 .5em; letter-spacing:-.02em; }
"""
def desk(img, w, url="yourshop.co.uk", pos=None):
    return f'<div class="bw" style="width:{w}mm"><div class="bar"><i></i><i></i><i></i><u>{url}</u></div><img src="{img}"></div>'
def phone(img, w, pos=None):
    return f'<div class="ph" style="width:{w}mm"><img src="{img}"><i class="key"></i></div>'
CSS += """
/* three text styles only: main header, sub header, description */
.m { font-weight:800; font-size:29pt; line-height:.96; letter-spacing:-.045em; }
.s { font-weight:700; font-size:13.5pt; line-height:1.12; letter-spacing:-.03em; margin-top:3mm; }
.t { font-weight:450; font-size:10.6pt; line-height:1.4; margin-top:2mm; opacity:.86; }
.m em, .s em { font-style:normal; color:var(--acc-l); } .pp .m em, .pp .s em { color:var(--acc-d); }
.item { padding:4.2mm 0; border-top:.3mm solid rgba(0,0,0,.2); } .item:first-of-type { border-top:0; } .dk .item, .dk2 .item { border-color:rgba(255,255,255,.18); }
.item .s { margin-top:0; }
.step { display:grid; grid-template-columns:13mm 1fr; align-items:start; padding:5mm 0; border-top:.3mm solid rgba(255,255,255,.18); }
.step b.n { font-size:34pt; font-weight:800; letter-spacing:-.06em; line-height:.85; color:var(--acc-l); }
.step .s { margin-top:0; } 
.pill { display:inline-flex; align-items:center; background:#fff; color:var(--ink); border-radius:99mm; padding:1.8mm 5mm; font-weight:800; letter-spacing:-.02em; }
.cv { position:absolute; inset:0; background:var(--cv); color:#fff; }
.cv .frame { position:absolute; inset:5mm; border:.7mm solid rgba(255,255,255,.9); border-radius:5mm; }
.cv .ph-photo { position:absolute; left:5mm; right:5mm; bottom:5mm; height:100mm; background-size:cover; background-position:center; border-radius:55mm 0 4mm 4mm; }
.badge { position:absolute; right:10mm; top:94mm; width:25mm; height:25mm; border-radius:50%; background:#fff; color:var(--cv); display:flex; align-items:center; justify-content:center; text-align:center; font-weight:800; font-size:9.6pt; line-height:1.05; letter-spacing:-.03em; padding:2mm; box-shadow:0 1.4mm 4mm rgba(0,0,0,.3); z-index:2; }
"""

CSS += """
/* realistic devices: titanium-edged phone with island and keys, laptop with notch and base */
.ph2 { position:relative; background:linear-gradient(145deg,#6a6d72 0%,#1b1c1e 28%,#050505 50%,#2a2b2e 74%,#74777c 100%); box-shadow:0 0 0 .18mm rgba(0,0,0,.55), 0 5mm 9mm rgba(0,0,0,.38), 0 1mm 2mm rgba(0,0,0,.3); }
.ph2 .bz { background:#000; position:relative; overflow:hidden; }
.ph2 .bz img { display:block; width:100%; height:auto; background:#fff; }
.ph2 .bz::after { content:""; position:absolute; inset:0; background:linear-gradient(120deg,rgba(255,255,255,.10) 0%,rgba(255,255,255,0) 32%); pointer-events:none; }
.ph2 .isl { position:absolute; left:50%; background:#000; border-radius:99mm; z-index:3; box-shadow:0 0 0 .12mm rgba(255,255,255,.06); }
.ph2 .btn { position:absolute; width:.7mm; background:linear-gradient(90deg,#3a3c40,#0c0c0d); border-radius:.4mm; }
.lt { position:relative; }
.lt .lid { background:linear-gradient(160deg,#2b2c2f,#050505 40%,#1a1b1d); border-radius:2.6mm 2.6mm .6mm .6mm; padding:1.5mm 1.5mm 1.8mm; box-shadow:0 0 0 .18mm rgba(0,0,0,.6); position:relative; }
.lt .lid::before { content:""; position:absolute; top:.55mm; left:50%; width:.9mm; height:.9mm; margin-left:-.45mm; border-radius:50%; background:#1f2f45; }
.lt .scr { position:relative; aspect-ratio:16/10; overflow:hidden; background:#fff; border-radius:.6mm; }
.lt .scr img.f { position:absolute; display:block; }
.lt .base { height:2.4mm; margin:0 -5%; background:linear-gradient(#dfe0e3,#9a9ca1); border-radius:0 0 3mm 3mm; position:relative; box-shadow:0 3mm 5mm rgba(0,0,0,.4); }
.lt .base::before { content:""; position:absolute; left:50%; top:0; width:18%; height:.9mm; margin-left:-9%; background:#7c7e83; border-radius:0 0 1.2mm 1.2mm; }
"""
def phone(img, w, pos=None):
    R = .17*w; b = .034*w; m = .5
    isl = f'<i class="isl" style="top:{.03*w:.2f}mm;width:{.30*w:.2f}mm;height:{.088*w:.2f}mm;margin-left:{-.15*w:.2f}mm"></i>'
    btns = "".join(f'<i class="btn" style="left:-.55mm;top:{y*w:.2f}mm;height:{h*w:.2f}mm"></i>' for y,h in ((.30,.045),(.40,.085),(.52,.085)))
    btns += f'<i class="btn" style="right:-.55mm;left:auto;top:{.46*w:.2f}mm;height:{.13*w:.2f}mm"></i>'
    try:
        from PIL import Image
        im = Image.open(img.replace("file://", "")).convert("RGB"); px = im.crop((0, 0, im.width, 6)).resize((1, 1)).getpixel((0, 0))
        bar = "#%02x%02x%02x" % px
    except Exception: bar = "#fff"
    band = .08*w
    return (f'<div class="ph2" style="width:{w}mm;border-radius:{R}mm;padding:{m}mm">{btns}'
            f'<div class="bz" style="border-radius:{R-m}mm;padding:{b}mm;"><div style="border-radius:{R-m-b}mm;overflow:hidden;position:relative;background:{bar}"><div style="height:{band:.2f}mm"></div><img src="{img}">{isl}</div></div></div>')
def laptop(inner, w):
    return f'<div class="lt" style="width:{w}mm"><div class="lid"><div class="scr">{inner}</div></div><div class="base"></div></div>'
def lt_crop(img, fx=0, fy=0, fw=1):
    # source aspect 16:10, so a square fraction (fw by fw) fills the 16:10 screen exactly
    return f'<img class="f" src="{img}" style="width:{100/fw:.3f}%;left:{-fx/fw*100:.3f}%;top:{-fy/fw*100:.3f}%">'
def desk(img, w, url="yourshop.co.uk", pos=None):
    return laptop(f'<img src="{img}" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:top">', w)

def cover(photo, main, sub, desc, badge, pos="center", cv="#0f7a55"):
    return f'''<section class="p" style="padding:0;--cv:{cv}"><div class="cv"><div class="frame"></div>
 <div style="position:absolute;left:0;right:0;top:12mm;display:flex;justify-content:center"><span class="pill" style="padding:2mm 6mm">{WM(WM_ON_LIGHT,5.6)}</span></div>
 <div style="position:absolute;left:12mm;right:12mm;top:30mm;text-align:center"><div class="m" style="font-size:33pt">{main}</div><div class="s" style="font-size:14pt;margin-top:3.4mm">{sub}</div><div class="t" style="margin-top:2mm">{desc}</div></div>
 <div class="ph-photo" style="background-image:url('{photo}');background-position:{pos}"></div><div class="badge">{badge}</div></div></section>'''
def vis_panel(cls, main, sub, desc, stage_html):
    return f'''<section class="p {cls}"><div class="m" style="font-size:33pt">{main}</div><div class="s" style="font-size:15pt;margin-top:3.6mm">{sub}</div><div class="t" style="font-size:11.4pt">{desc}</div><div style="margin-top:auto">{stage_html}</div></section>'''
def steps_panel(main, steps, bottom=""):
    rows = "".join(f'<div class="step"><b class="n">{i+1}</b><div><div class="s">{a}</div><div class="t">{b}</div></div></div>' for i,(a,b) in enumerate(steps))
    return f'''<section class="p dk2"><div class="m">{main}</div><div style="margin-top:7mm">{rows}</div><div style="margin-top:auto;display:flex;justify-content:center">{bottom}</div></section>'''
def back2(slug, main, sub, desc, demo_qr=None, closer='', legal=''):
    first = f'<div style="background:#fff;border:.3mm solid rgba(0,0,0,.18);border-radius:3mm;padding:3.4mm"><img src="{demo_qr}" style="width:100%;display:block"><div class="s" style="font-size:11pt;margin-top:2mm">Try the demo</div></div>' if demo_qr else ''
    cols = "1fr 1fr" if demo_qr else "1fr"
    return f'''<section class="p pp"><div class="m" style="transform:rotate(-2.5deg);transform-origin:left top">{main}</div><div class="s" style="margin-top:5mm">{sub}</div><div class="t">{desc}</div>
 <div style="display:grid;grid-template-columns:{cols};gap:3mm;margin-top:6mm;{'max-width:44mm' if not demo_qr else ''}">{first}<div style="background:var(--acc);border-radius:3mm;padding:3.4mm"><div style="background:#fff;padding:1.4mm;border-radius:1.6mm"><img src="{start_qr(slug)}" style="width:100%;display:block"></div><div class="s" style="font-size:11pt;margin-top:2mm">Get started</div></div></div>
 <div style="margin-top:5mm;background:var(--ink);color:#fff;border-radius:4mm;padding:3.4mm 5mm;text-align:center"><div class="t" style="margin:0;font-size:9.6pt">Call or text</div><div style="font-size:25pt;font-weight:800;letter-spacing:-.045em;line-height:1.05">{PHONE}</div></div>
 <div class="m" style="margin-top:auto;padding-top:5mm;margin-bottom:4mm;font-size:23pt">{closer}</div><div style="display:flex;justify-content:space-between;align-items:center">{WM(WM_ON_LIGHT,6.4)}<span class="pill" style="background:var(--ink);color:#fff;padding:1.4mm 4mm;font-size:9pt">onesimplesite.co.uk</span></div>{legal}</section>'''
def stage(d, m, flip=False):
    return f'<div class="stage{" flip" if flip else ""}"><div class="d">{d}</div><div class="m">{m}</div></div>'
def money(amount, was=None, size=40):
    w = f'<s>£{was}</s>' if was else ''
    return f'<div class="price" style="font-size:{size}pt"><em class="pound">£</em><em>{amount}</em>{w}</div>'
def feat(ic, title, line):
    return f'<div class="feat"><i>{icon(ic)}</i><div><b>{title}</b><span>{line}</span></div></div>'
def back_panel(slug, h, lead, demo_qr=None, demo_label="Try the demo"):
    s = start_qr(slug)
    first = f'<div style="background:#fff;border:.25mm solid rgba(0,0,0,.14);border-radius:3mm;padding:3.4mm"><img src="{demo_qr}" style="width:100%;display:block"><b style="display:block;font-size:11pt;letter-spacing:-.02em;margin-top:2.4mm">{demo_label}</b></div>' if demo_qr else ''
    cols = "1fr 1fr" if demo_qr else "1fr"
    return f"""<section class="p pp">
 <p class="cap">Ready when you are</p>
 <h2 class="h" style="margin-top:3mm">{h}</h2>
 <p class="lead">{lead}</p>
 <div style="display:grid;grid-template-columns:{cols};gap:3mm;margin-top:10mm;{'max-width:44mm' if not demo_qr else ''}">
  {first}
  <div style="background:var(--acc);border-radius:3mm;padding:3.4mm"><div style="background:#fff;padding:1.4mm;border-radius:1.6mm"><img src="{s}" style="width:100%;display:block"></div><b style="display:block;font-size:11pt;letter-spacing:-.02em;margin-top:2.4mm">Get started</b></div>
 </div>
 <p class="cap" style="margin-top:12mm">Call or text</p>
 <div style="font-size:27pt;font-weight:800;letter-spacing:-.04em;line-height:1.05">{PHONE}</div>
 <div style="margin-top:12mm;border-top:.25mm solid rgba(0,0,0,.16)">
  <div style="display:grid;grid-template-columns:8mm 1fr;padding:2.6mm 0;border-bottom:.25mm solid rgba(0,0,0,.16);align-items:baseline"><b style="font-size:16pt;letter-spacing:-.04em;color:var(--acc-d)">1</b><span style="font-size:10pt;font-weight:650">Scan or call us</span></div>
  <div style="display:grid;grid-template-columns:8mm 1fr;padding:2.6mm 0;border-bottom:.25mm solid rgba(0,0,0,.16);align-items:baseline"><b style="font-size:16pt;letter-spacing:-.04em;color:var(--acc-d)">2</b><span style="font-size:10pt;font-weight:650">We reply with a clear plan</span></div>
  <div style="display:grid;grid-template-columns:8mm 1fr;padding:2.6mm 0;align-items:baseline"><b style="font-size:16pt;letter-spacing:-.04em;color:var(--acc-d)">3</b><span style="font-size:10pt;font-weight:650">You approve it, we build it</span></div>
 </div>
 <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end">{WM(WM_ON_LIGHT,6.4)}<span style="font-family:'Geist Mono';font-size:8pt;font-weight:600">onesimplesite.co.uk</span></div>
</section>"""
def write(slug, title, left_out, mid_out, right_out, left_in, mid_in, right_in, accent=("#26b07d","#62e3ae","#0f7a55")):
    a, al, ad = accent
    css = CSS + f":root {{ --acc:{a}; --acc-l:{al}; --acc-d:{ad}; }}"
    html = f"""<!doctype html><html lang="en-GB"><meta charset="utf-8"><title>{title}</title><style>{css}</style><body>
<div class="page">{left_out}{mid_out}{right_out}</div><div class="page">{left_in}{mid_in}{right_in}</div></body></html>"""
    open(os.path.join(OUT, slug + ".html"), "w").write(html)

RECYCLE = '<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5"/><path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12"/><path d="m14 16-3 3 3 3"/><path d="M8.293 13.596 7.196 9.5 3.1 10.598"/><path d="m9.344 5.811 1.093-1.892A1.83 1.83 0 0 1 11.985 3a1.784 1.784 0 0 1 1.546.888l3.943 6.843"/><path d="m13.378 9.633 4.096 1.098 1.097-4.096"/></svg>'  # Lucide 'recycle' icon (ISC licence)
def legal_strip(terms):
    return f'''<div style="margin-top:5mm;border-top:.3mm solid rgba(0,0,0,.25);padding-top:3mm">
<div style="display:flex;align-items:center;justify-content:space-between;gap:3mm"><div style="display:flex;align-items:center;gap:2mm;font-weight:700;font-size:8pt;letter-spacing:-.01em"><span style="width:7mm;height:7mm;display:block">{RECYCLE}</span>Please recycle me<br>after use.</div>
<div style="display:flex;gap:2mm"><div style="width:14mm;height:17mm"></div><div style="width:14mm;height:17mm"></div></div></div>
<div style="font-size:5.4pt;line-height:1.35;color:#555;margin-top:2mm;letter-spacing:0">{terms}</div></div>'''

import re as _re
def lucide(name, color="currentColor", sw=2):
    """Inline a Lucide icon (ISC licence) from node_modules, so icons are a real set, not hand-drawn."""
    js = open(os.path.join(ROOT, "node_modules/lucide-react/dist/esm/icons", name + ".js")).read()
    body = js[js.index("createLucideIcon("):]
    out = ""
    for tag, props in _re.findall(r'\[\s*"(\w+)"\s*,\s*\{([^}]*)\}\s*\]', body):
        attrs = " ".join(f'{k}="{v}"' for k, v in _re.findall(r'([\w-]+):\s*"([^"]*)"', props) if k != "key")
        out += f"<{tag} {attrs}/>"
    return f'<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="{color}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">{out}</svg>'
