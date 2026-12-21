"""Barber and salon tri-fold v2. One type system: Geist display (800), one lead size, one body size, mono only for tiny captions.
Content is short on purpose. Facts only from docs/fact-ledger.md and src/pages/BarbersSalons.tsx. Component names (Booking card, Diary, Pair, Feature, Price) are reusable."""
import os, base64, io, segno
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(os.path.dirname(__file__), "out"); os.makedirs(OUT, exist_ok=True)
A = lambda p: "file://" + os.path.join(ROOT, p)
PHONE = "07732 420976"
def qr(url, fg="#0a0a0a"):
    b = io.BytesIO(); segno.make(url, error="m").save(b, kind="svg", scale=1, border=0, dark=fg, light=None, xmldecl=False, svgns=True)
    return "data:image/svg+xml;base64," + base64.b64encode(b.getvalue()).decode()
START = qr("https://onesimplesite.co.uk/start?utm_source=brochure&utm_medium=print&utm_campaign=barbers-salons")
DEMO = qr("https://barber.onesimplesite.co.uk/?utm_source=brochure&utm_medium=print&utm_campaign=barbers-salons-demo")

def icon(name, color="#0a0a0a"):
    d = {
     "page": '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
     "chairs": '<rect x="3" y="4" width="5" height="16" rx="1.2"/><rect x="9.5" y="4" width="5" height="16" rx="1.2"/><rect x="16" y="4" width="5" height="16" rx="1.2"/>',
     "off": '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
     "list": '<circle cx="9" cy="8" r="3.2"/><path d="M3.5 20c.6-3.4 3-5 5.5-5s4.9 1.600 5.500 5M17 6.500a3 3 0 0 1 0 5.500M20.500 19c-.3-2-1.300-3.300-2.800-4"/>',
     "cal": '<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
     "both": '<path d="M5 19L19 5M5 5l5.500 5.500M13.500 13.500L19 19"/><circle cx="6" cy="6" r="2.200"/><circle cx="6" cy="18" r="2.200"/>',
    }[name]
    return f'<svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="{color}" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">{d}</svg>'

CSS = f"""
@font-face {{ font-family: Geist; src: url("{A('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')}"); font-weight: 100 900; }}
@font-face {{ font-family: "Geist Mono"; src: url("{A('node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')}"); font-weight: 100 900; }}
@page {{ size: 297mm 210mm; margin: 0; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
:root {{ --ink:#0a0a0a; --ink2:#131513; --g:#26b07d; --gl:#62e3ae; --gd:#0f7a55; --paper:#f4f2ec; --mute:#9ba39d; --mute-p:#566059; }}
html {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
body {{ font-family: Geist, sans-serif; letter-spacing: -.01em; }}
.page {{ width:297mm; height:210mm; display:flex; page-break-after:always; overflow:hidden; }}
.p {{ width:99mm; height:210mm; position:relative; padding:14mm 11mm 12mm; overflow:hidden; display:flex; flex-direction:column; }}
.dk {{ background:var(--ink); color:#fff; }} .dk2 {{ background:var(--ink2); color:#fff; }} .pp {{ background:var(--paper); color:var(--ink); }} .gn {{ background:var(--g); color:var(--ink); }}
/* type system: display / lead / body / caption */
.h {{ font-weight:800; font-size:28pt; line-height:.96; letter-spacing:-.04em; }}
.h em {{ font-style:normal; color:var(--gl); }} .pp .h em {{ color:var(--gd); }}
.lead {{ font-size:11pt; line-height:1.38; font-weight:450; margin-top:4mm; }} .dk .lead, .dk2 .lead {{ color:#c9d0cb; }} .pp .lead {{ color:#3c443e; }}
.cap {{ font-family:"Geist Mono",monospace; font-size:6.8pt; letter-spacing:.1em; text-transform:uppercase; font-weight:500; color:var(--gl); }} .pp .cap {{ color:var(--gd); }} .gn .cap {{ color:var(--ink); }}
.logo {{ height:7.4mm; }}
/* component: Feature (icon + title + one line) */
.feat {{ display:grid; grid-template-columns:11mm 1fr; gap:4mm; align-items:center; padding:3.3mm 0; border-top:.25mm solid rgba(0,0,0,.14); }}
.feat:first-of-type {{ border-top:0; }}
.feat i {{ width:11mm; height:11mm; background:var(--g); border-radius:3mm; display:block; padding:2.4mm; }}
.feat b {{ display:block; font-size:12pt; font-weight:700; letter-spacing:-.025em; line-height:1.1; }} .feat span {{ display:block; font-size:9pt; color:var(--mute-p); line-height:1.3; margin-top:.7mm; }}
/* component: Pair (problem to answer) */
.pair {{ padding:7.5mm 0; border-top:.25mm solid rgba(255,255,255,.16); }}
.pair .q {{ font-size:19pt; font-weight:700; letter-spacing:-.04em; line-height:1.02; color:#fff; }}
.pair .a {{ margin-top:2mm; font-size:10pt; color:var(--gl); font-weight:550; display:flex; gap:2mm; }} .pair .a::before {{ content:"\\2192"; }}
/* component: Booking card */
.card {{ background:#fff; color:var(--ink); border-radius:3.4mm; padding:4mm 4.4mm; box-shadow:0 3mm 8mm rgba(0,0,0,.45); display:flex; gap:3.4mm; align-items:center; }}
.card .tick {{ width:9mm; height:9mm; border-radius:50%; background:var(--g); flex:none; display:grid; place-items:center; }}
.card b {{ display:block; font-size:11pt; letter-spacing:-.02em; }} .card span {{ font-size:8.6pt; color:#566059; }}
/* component: Diary */
.diary {{ background:#fff; color:var(--ink); border-radius:3mm; padding:3.4mm; position:relative; }}
.diary .hd {{ display:grid; grid-template-columns:8mm 1fr 1fr 1fr; gap:1.4mm; font-size:7.4pt; font-weight:650; padding-bottom:2mm; }}
.diary .grid {{ position:relative; height:62mm; display:grid; grid-template-columns:8mm 1fr 1fr 1fr; gap:1.4mm; }}
.diary .t {{ font-family:"Geist Mono"; font-size:6.4pt; color:#7a837c; display:grid; grid-template-rows:repeat(6,1fr); }}
.diary .col {{ position:relative; border-left:.2mm solid #e3e5e0; }}
.diary .ap {{ position:absolute; left:.8mm; right:.4mm; border-radius:1.2mm; padding:1mm 1.4mm; font-size:6.6pt; font-weight:600; line-height:1.15; }}
.ap.k {{ background:var(--ink); color:#fff; }} .ap.g {{ background:#d6f3e7; color:#0a4a34; }} .ap.o {{ background:#eceee9; color:#222; }}
.toast {{ position:absolute; right:-3mm; bottom:-6mm; background:var(--g); color:var(--ink); border-radius:2.4mm; padding:2.4mm 3.6mm; font-size:8.4pt; font-weight:700; box-shadow:0 2mm 5mm rgba(0,0,0,.4); line-height:1.2; transform:rotate(-2deg); }}
.toast span {{ display:block; font-weight:500; font-size:7.4pt; }}
/* component: Compare */
.cmp {{ display:grid; grid-template-columns:1fr 1fr; gap:0; margin-top:6mm; }}
.cmp .c {{ padding:2.8mm 0; border-top:.25mm solid rgba(255,255,255,.16); font-size:12pt; letter-spacing:-.03em; font-weight:700; }}
.cmp .c:nth-child(odd) {{ color:#6f776f;  }} .cmp .c:nth-child(even) {{ color:#fff; }}
.cmp .c.hd {{ font-family:"Geist Mono"; font-size:6.6pt; letter-spacing:.1em; text-transform:uppercase; font-weight:500; text-decoration:none; padding-top:0; border:0; }} .cmp .c.hd:nth-child(even) {{ color:var(--gl); }}
/* component: Chip card */
.chip {{ background:rgba(0,0,0,.09); border-radius:2.8mm; padding:3mm 3.6mm; }} .chip b {{ display:block; font-size:11pt; letter-spacing:-.02em; }} .chip span {{ font-size:8.8pt; opacity:.85; line-height:1.3; display:block; margin-top:.6mm; }}
/* component: CTA */
.cta {{ display:flex; gap:4mm; align-items:center; background:var(--ink); color:#fff; border-radius:3.2mm; padding:3.8mm; }}
.cta img {{ width:21mm; height:21mm; background:#fff; padding:1.4mm; border-radius:1.8mm; }} .cta b {{ display:block; font-size:12pt; letter-spacing:-.025em; line-height:1.1; }} .cta span {{ display:block; font-size:9pt; color:#c9d0cb; margin-top:1mm; }}
"""
BR = lambda p: A("src/assets/" + p)
# The exact site logo: the wordmark the header uses (public/brand/onesimplesite-wordmark-*.svg, viewBox 13062x2645).
WM_ON_DARK = A("public/brand/onesimplesite-wordmark-light.svg"); WM_ON_LIGHT = A("public/brand/onesimplesite-wordmark-dark.svg")
WM = lambda src, h: f'<img src="{src}" style="height:{h}mm;width:auto;display:block" alt="OneSimpleSite">'
TICK = '<svg viewBox="0 0 24 24" width="55%" height="55%" fill="none" stroke="#0a0a0a" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg>'

flap = f"""<section class="p dk2">
 <p class="cap">Sound familiar?</p>
 <h2 class="h" style="margin:3mm 0 5mm">Fix the chair, <em>not the admin.</em></h2>
 <div class="pair"><div class="q">Gaps in the diary.</div><div class="a">Clients book and rebook themselves, any hour.</div></div>
 <div class="pair"><div class="q">Two clients, one slot.</div><div class="a">A taken slot closes for everyone.</div></div>
 <div class="pair"><div class="q">A website that cannot book.</div><div class="a">Your own site, with booking built in.</div></div>
 <div class="pair" style="border-bottom:.25mm solid rgba(255,255,255,.16)"><div class="q">Clients on someone else's app.</div><div class="a">Your own list, yours to export.</div></div>
</section>"""

back = f"""<section class="p pp">
 <p class="cap">Ready when you are</p>
 <h2 class="h" style="margin-top:3mm">Let's fill <em>your chairs.</em></h2>
 <p class="lead">See it working, or tell us about your shop.</p>
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:3mm;margin-top:11mm">
  <div style="background:#fff;border:.25mm solid rgba(0,0,0,.14);border-radius:3mm;padding:3.4mm"><img src="{DEMO}" style="width:100%;display:block"><b style="display:block;font-size:11pt;letter-spacing:-.02em;margin-top:2.4mm">Try the demo</b></div>
  <div style="background:var(--g);border-radius:3mm;padding:3.4mm"><div style="background:#fff;padding:1.4mm;border-radius:1.6mm"><img src="{START}" style="width:100%;display:block"></div><b style="display:block;font-size:11pt;letter-spacing:-.02em;margin-top:2.4mm">Start your shop</b></div>
 </div>
 <p class="cap" style="margin-top:14mm">Call or text</p>
 <div style="font-size:27pt;font-weight:800;letter-spacing:-.04em;line-height:1.05">{PHONE}</div>
 <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end">{WM(WM_ON_LIGHT,6.4)}<span style="font-family:'Geist Mono';font-size:8pt;font-weight:600">onesimplesite.co.uk</span></div>
</section>"""

cover = f"""<section class="p dk" style="padding:0">
 <div style="position:absolute;inset:0;background:url('{BR('photo/barbershop.webp')}') 62% 50%/cover"></div>
 <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,10,.6),rgba(10,10,10,0) 26%,rgba(10,10,10,.55) 52%,#0a0a0a 76%)"></div>
 <div style="position:absolute;left:11mm;top:13mm">{WM(WM_ON_DARK,7)}</div>
 <div class="card" style="position:absolute;left:11mm;right:16mm;top:92mm;transform:rotate(-2deg)"><div class="tick">{TICK}</div><div><b>You're booked</b><span>Skin fade with Theo · Sat 13:00</span></div></div>
 <div style="position:absolute;left:11mm;right:11mm;bottom:14mm">
  <h1 class="h" style="font-size:38pt">Every chair <em style="color:#fff">booked.</em><br><em>Every client yours.</em></h1>
  <p class="lead" style="margin-top:5mm;max-width:76mm">Your website and online booking, built for barbers and salons.</p>
 </div>
</section>"""

feat = f"""<section class="p pp">
 <p class="cap">What you get</p>
 <h2 class="h" style="margin:3mm 0 6mm">Everything a chair needs.</h2>
 <div class="feat"><i>{icon('page')}</i><div><b>Your own website</b><span>Designed and built around your shop.</span></div></div>
 <div class="feat"><i>{icon('cal')}</i><div><b>Booking, any hour</b><span>Clients book and change their own slot.</span></div></div>
 <div class="feat"><i>{icon('chairs')}</i><div><b>A diary for every chair</b><span>One column per barber. Walk-ins go in too.</span></div></div>
 <div class="feat"><i>{icon('off')}</i><div><b>Time off in a tap</b><span>Block lunch, a holiday or a day.</span></div></div>
 <div class="feat"><i>{icon('list')}</i><div><b>Your client list</b><span>Everyone in one place, with export.</span></div></div>
 <div style="margin-top:auto;background:var(--ink);color:#fff;border-radius:3mm;padding:4mm 4.4mm"><b style="font-size:12pt;letter-spacing:-.025em;display:block">Already on another app?</b><span style="font-size:9pt;color:#c9d0cb">We move you across with no gap. Your old setup keeps running until the new one is live.</span></div>
</section>"""

mid = f"""<section class="p dk">
 <p class="cap">Why OneSimpleSite</p>
 <h2 class="h" style="margin-top:3mm">Your shop. <em>Not a marketplace.</em></h2>
 <div class="cmp"><div class="c hd">Booking apps</div><div class="c hd">OneSimpleSite</div>
  <div class="c">Their page</div><div class="c">Your own website</div>
  <div class="c">Their list</div><div class="c">Your list</div>
  <div class="c">Their rules</div><div class="c">Your rules</div>
  <div class="c">Commission and fees</div><div class="c">One monthly price</div></div>
 <div class="diary" style="margin-top:auto;margin-bottom:6mm">
  <div class="hd"><span></span><span>Marcus</span><span>Theo</span><span>Jonah</span></div>
  <div class="grid" style="height:46mm"><div class="t"><span>10:00</span><span>10:30</span><span>11:00</span><span>11:30</span><span>12:00</span><span>12:30</span></div>
   <div class="col"><div class="ap k" style="top:0;height:12mm">Sam<br>Skin fade</div><div class="ap g" style="top:22mm;height:11mm">Mo<br>Beard</div></div>
   <div class="col"><div class="ap o" style="top:7mm;height:14mm">Callum<br>Cut and beard</div><div class="ap k" style="top:30mm;height:10mm">Dan<br>Trim</div></div>
   <div class="col"><div class="ap k" style="top:15mm;height:11mm">Ali<br>Fade</div></div></div>
  <div class="toast">11:30 with Marcus<span>Just taken</span></div>
 </div>
 <p class="cap" style="color:#7d857e">A taken slot closes for everyone</p>
</section>"""

price = f"""<section class="p gn">
 <p class="cap">Simple pricing</p>
 <h2 class="h" style="margin-top:3mm">One price. <br>No surprises.</h2>
 <p class="lead" style="color:#0a2a1e">Your website and booking system for <b>£29 a month</b>. Confirmed in writing before you start.</p>
 <p class="cap" style="margin:7mm 0 2.4mm">Add if you want</p>
 <div style="display:grid;gap:2.2mm">
  <div class="chip"><b>Deposits</b><span>Set per service.</span></div>
  <div class="chip"><b>Text reminders</b><span>Confirmation, reminder and thank-you. Texts are charged per message by the SMS provider.</span></div>
 </div>
 <p class="cap" style="margin:8mm 0 1mm">How it starts</p>
 <div style="display:grid;gap:0">
  <div style="display:grid;grid-template-columns:11mm 1fr;align-items:baseline;border-top:.25mm solid rgba(0,0,0,.25);padding:2.4mm 0"><b style="font-size:20pt;letter-spacing:-.05em">1</b><span style="font-size:11pt;font-weight:700;letter-spacing:-.02em">Tell us about your shop</span></div>
  <div style="display:grid;grid-template-columns:11mm 1fr;align-items:baseline;border-top:.25mm solid rgba(0,0,0,.25);padding:2.4mm 0"><b style="font-size:20pt;letter-spacing:-.05em">2</b><span style="font-size:11pt;font-weight:700;letter-spacing:-.02em">We build your site and booking</span></div>
  <div style="display:grid;grid-template-columns:11mm 1fr;align-items:baseline;border-top:.25mm solid rgba(0,0,0,.25);padding:2.4mm 0"><b style="font-size:20pt;letter-spacing:-.05em">3</b><span style="font-size:11pt;font-weight:700;letter-spacing:-.02em">You go live, with no gap</span></div>
 </div>
 <div class="cta" style="margin-top:auto"><img src="{START}"><div><b>Tell us about your shop</b><span>Scan, or call {PHONE}</span></div></div>
 <p style="font-size:7.4pt;margin-top:3mm;color:#0a2a1e">Prices as at December 2026.</p>
</section>"""

html = f"""<!doctype html><html lang="en-GB"><meta charset="utf-8"><title>OneSimpleSite: website and booking for barbers and salons</title><style>{CSS}</style><body>
<div class="page">{flap}{back}{cover}</div><div class="page">{feat}{mid}{price}</div></body></html>"""
open(os.path.join(OUT, "barbers-salons.html"), "w").write(html)
print("ok")
