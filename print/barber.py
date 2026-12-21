"""Dedicated tri-fold for the barber and salon booking system. Brand type: Geist (display + text) with Geist Mono labels.
Facts from docs/fact-ledger.md and src/pages/BarbersSalons.tsx only. No stats, reviews, or invented outcomes."""
import os, base64, io, segno
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(os.path.dirname(__file__), "out"); os.makedirs(OUT, exist_ok=True)
A = lambda p: "file://" + os.path.join(ROOT, p)
PHONE = "07732 420976"
def qr(url, fg):
    b = io.BytesIO(); segno.make(url, error="m").save(b, kind="svg", scale=1, border=0, dark=fg, light=None, xmldecl=False, svgns=True)
    return "data:image/svg+xml;base64," + base64.b64encode(b.getvalue()).decode()
START = qr("https://onesimplesite.co.uk/start?utm_source=brochure&utm_medium=print&utm_campaign=barbers-salons", "#0a0a0a")
DEMO = qr("https://barber.onesimplesite.co.uk/?utm_source=brochure&utm_medium=print&utm_campaign=barbers-salons-demo", "#0a0a0a")
CSS = f"""
@font-face {{ font-family: Geist; src: url("{A('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')}"); font-weight: 100 900; }}
@font-face {{ font-family: "Geist Mono"; src: url("{A('node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')}"); font-weight: 100 900; }}
@page {{ size: 297mm 210mm; margin: 0; }}
* {{ box-sizing: border-box; margin: 0; padding: 0; }}
:root {{ --ink:#0a0a0a; --ink2:#141714; --line:rgba(255,255,255,.14); --g:#26b07d; --gl:#5fe0aa; --paper:#f4f2ec; --mute:#a8afa9; }}
html {{ -webkit-print-color-adjust: exact; print-color-adjust: exact; }}
body {{ font-family: Geist, sans-serif; letter-spacing: -.005em; }}
.page {{ width:297mm; height:210mm; display:flex; page-break-after:always; overflow:hidden; }}
.p {{ width:99mm; height:210mm; position:relative; padding:13mm 11mm 12mm; overflow:hidden; display:flex; flex-direction:column; }}
.dk {{ background:var(--ink); color:#fff; }} .dk2 {{ background:var(--ink2); color:#fff; }} .pp {{ background:var(--paper); color:var(--ink); }} .gn {{ background:var(--g); color:var(--ink); }}
.lab {{ font-family:"Geist Mono",monospace; font-size:7.2pt; letter-spacing:.12em; text-transform:uppercase; font-weight:500; color:var(--gl); margin-bottom:3.5mm; }}
.pp .lab {{ color:#14805a; }} .gn .lab {{ color:var(--ink); opacity:.75; }}
h1 {{ font-weight:700; font-size:35pt; line-height:.98; letter-spacing:-.035em; }}
h2 {{ font-weight:700; font-size:21pt; line-height:1.02; letter-spacing:-.03em; margin-bottom:4.5mm; }}
h2 em, h1 em {{ font-style:normal; color:var(--gl); }} .pp h2 em {{ color:#14805a; }}
p {{ font-size:9.2pt; line-height:1.48; }} .mute {{ color:var(--mute); }} .pp .mute {{ color:#4d554f; }}
.logo {{ height:7.6mm; }}
.photo {{ position:absolute; background-size:cover; background-position:center; }}
.row {{ display:grid; grid-template-columns:9mm 1fr; gap:3mm; padding:3.4mm 0; border-top:.25mm solid var(--line); }}
.pp .row {{ border-color:rgba(0,0,0,.16); }}
.row .n {{ font-family:"Geist Mono",monospace; font-size:8pt; color:var(--gl); padding-top:.6mm; }} .pp .row .n {{ color:#14805a; }}
.row b {{ display:block; font-size:10.4pt; font-weight:650; margin-bottom:.8mm; letter-spacing:-.01em; }} .row span {{ font-size:8.8pt; line-height:1.4; color:var(--mute); display:block; }} .pp .row span {{ color:#4d554f; }}
.shot {{ border-radius:2.2mm; box-shadow:0 2mm 6mm rgba(0,0,0,.35), 0 0 0 .25mm rgba(255,255,255,.14); background-size:cover; background-position:top left; position:absolute; }}
.btn {{ display:flex; align-items:center; gap:4mm; background:var(--g); color:var(--ink); border-radius:3mm; padding:4mm; }}
.btn img {{ width:21mm; height:21mm; background:#fff; padding:1.5mm; border-radius:1.8mm; }} .btn b {{ display:block; font-size:11pt; letter-spacing:-.015em; line-height:1.15; }} .btn span {{ font-size:8.4pt; display:block; margin-top:1mm; line-height:1.3; }}
.cmp {{ width:100%; border-collapse:collapse; font-size:8.3pt; }} .cmp td, .cmp th {{ text-align:left; padding:2.1mm 1.6mm 2.1mm 0; border-top:.25mm solid rgba(0,0,0,.18); vertical-align:top; line-height:1.3; }} .cmp th {{ font-family:"Geist Mono"; font-size:6.6pt; letter-spacing:.08em; text-transform:uppercase; font-weight:500; color:#4d554f; border:0; }} .cmp td:last-child {{ font-weight:650; color:#0c6a49; }}
"""
BR = lambda p: A("src/assets/" + p)
LOGO_D = A("public/brand/onesimplesite-logo-light.svg")   # white wordmark, for dark backgrounds
LOGO_L = A("public/brand/onesimplesite-logo-dark.svg")    # dark wordmark, for light backgrounds

flap = f"""<section class="p dk2">
 <p class="lab">Why shops switch</p>
 <h2>The three things that cost a shop <em>money.</em></h2>
 <div class="row"><span class="n">01</span><div><b>Empty chairs</b><span>Clients book and change their own slot, any hour, so chairs get refilled instead of wasted.</span></div></div>
 <div class="row"><span class="n">02</span><div><b>A diary that is wrong</b><span>A slot that is taken is closed for everyone, even if two people tap it at once.</span></div></div>
 <div class="row"><span class="n">03</span><div><b>Chasing the details</b><span>See who is up next, how full each chair is and what is still open, from your pocket.</span></div></div>
 <div class="shot" style="left:11mm;right:11mm;bottom:12mm;height:54mm;background-image:url('{BR('barber/today.webp')}');"></div>
</section>"""

back = f"""<section class="p pp">
 <p class="lab">See it. Then start it.</p>
 <h2 style="font-size:24pt">Fill your chairs. <em>Keep your clients.</em></h2>
 <p class="mute" style="margin-bottom:6mm">Tell us how your shop runs. We set booking up around it and confirm everything in writing before you start.</p>
 <div class="btn" style="background:#fff;border:.3mm solid rgba(0,0,0,.2);margin-bottom:3mm"><img src="{DEMO}" style="background:#fff;padding:0"><div><b>Try the live demo</b><span>Scan to open a working barbershop and hair studio demo.</span></div></div>
 <div class="btn"><img src="{START}"><div><b>Tell us about your shop</b><span>A short form: your chairs, services and hours.</span></div></div>
 <p class="lab" style="margin-top:7mm;margin-bottom:1mm">Call or text</p>
 <div style="font-size:25pt;font-weight:700;letter-spacing:-.03em;line-height:1">{PHONE}</div>
 <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end"><img class="logo" src="{LOGO_L}"><span style="font-family:'Geist Mono';font-size:8pt;font-weight:600">onesimplesite.co.uk</span></div>
</section>"""

cover = f"""<section class="p dk" style="padding:0">
 <div class="photo" style="inset:0;background-image:url('{BR('photo/barbershop.webp')}');background-position:62% 50%"></div>
 <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(10,10,10,.55) 0%,rgba(10,10,10,.05) 28%,rgba(10,10,10,.82) 62%,#0a0a0a 84%)"></div>
 <img class="logo" src="{LOGO_D}" style="position:absolute;left:11mm;top:12mm">
 <div style="position:absolute;left:11mm;right:11mm;bottom:12mm">
  <p class="lab">Booking for barbers and salons</p>
  <h1>Every chair booked. <em>Every client yours.</em></h1>
  <p style="font-size:10.6pt;margin-top:4.5mm;color:#d6dbd7;max-width:78mm">Online booking, a diary for every chair and a customer list, set up around your shop.</p>
  <div style="display:inline-block;margin-top:5mm;background:var(--g);color:var(--ink);border-radius:99mm;padding:2mm 4.4mm;font-weight:700;font-size:11pt;letter-spacing:-.01em">£29 a month</div>
 </div>
</section>"""

feat = f"""<section class="p pp">
 <p class="lab">What it does</p>
 <h2>Run the whole shop from one place.</h2>
 <div class="row"><span class="n">A</span><div><b>Your own booking page</b><span>Your services, prices, team and wording, on a page built for your shop.</span></div></div>
 <div class="row"><span class="n">B</span><div><b>A diary for every chair</b><span>One column per barber, with walk-ins going in the same diary.</span></div></div>
 <div class="row"><span class="n">C</span><div><b>Time off and blocked slots</b><span>Close lunch, a holiday or a day with a few taps.</span></div></div>
 <div class="row"><span class="n">D</span><div><b>Your customer list</b><span>Every client in one list that belongs to you, with export.</span></div></div>
 <div class="row"><span class="n">E</span><div><b>Works for salons too</b><span>Barbershop or hair studio, one platform.</span></div></div>
 <div class="shot" style="right:-14mm;bottom:-14mm;width:58mm;height:62mm;background-image:url('{BR('barber/m-today.webp')}');background-size:cover;background-position:top;border-radius:5mm;transform:rotate(3deg)"></div>
 <div class="shot" style="left:11mm;bottom:-2mm;width:44mm;height:50mm;background-image:url('{BR('barber/m-diary.webp')}');background-size:cover;background-position:top;border-radius:5mm;transform:rotate(-2.5deg)"></div>
</section>"""

mid = f"""<section class="p dk">
 <p class="lab">Your own, not a marketplace</p>
 <h2>Your name on the booking page. <em>Your clients in your list.</em></h2>
 <div style="background:#f4f2ec;color:var(--ink);border-radius:2.6mm;padding:3.6mm 4mm 2mm">
 <table class="cmp"><tr><th></th><th>Booking apps</th><th>OneSimpleSite</th></tr>
 <tr><td>Where clients book</td><td>On a page hosted by the app</td><td>On a page built for your shop</td></tr>
 <tr><td>Your client list</td><td>On their platform</td><td>Yours, with export</td></tr>
 <tr><td>Look and rules</td><td>Their layout and policies</td><td>Yours</td></tr></table></div>
<p class="lab" style="margin:6mm 0 1mm">Switching is simple</p>
 <div class="row" style="padding:2.6mm 0"><span class="n">01</span><div><b>Tell us about your shop</b><span>Chairs, services, prices and hours.</span></div></div>
 <div class="row" style="padding:2.6mm 0"><span class="n">02</span><div><b>We plan the move</b><span>We check what your current app lets you export, such as customers, services and upcoming bookings.</span></div></div>
 <div class="row" style="padding:2.6mm 0"><span class="n">03</span><div><b>No gap</b><span>Your old setup keeps running until the new one is live.</span></div></div>
 <div class="row" style="padding:2.6mm 0"><span class="n">04</span><div><b>Confirmed in writing</b><span>Everything agreed before you start.</span></div></div>
</section>"""

how = f"""<section class="p dk2">
 <p class="lab">Switching is simple</p>
 <h2>Set up around your shop, <em>with no gap.</em></h2>
 <div class="row"><span class="n">01</span><div><b>Tell us about your shop</b><span>Your chairs, services, prices and opening hours.</span></div></div>
 <div class="row"><span class="n">02</span><div><b>We plan the move</b><span>Already on a booking app? We check what it lets you export, such as customers, services and upcoming bookings, and plan the switch so there is no gap.</span></div></div>
 <div class="row"><span class="n">03</span><div><b>Your old setup keeps running</b><span>Until the new one is live. Nothing is switched off early.</span></div></div>
 <div class="row"><span class="n">04</span><div><b>Go live, confirmed in writing</b><span>Everything is agreed before you start. No surprises.</span></div></div>
</section>"""

price = f"""<section class="p gn">
 <p class="lab">Pricing</p>
 <h2 style="font-size:23pt">One simple monthly price.</h2>
 <div style="font-size:60pt;font-weight:700;letter-spacing:-.05em;line-height:.9">£29<span style="font-size:15pt;letter-spacing:-.01em;font-weight:600"> a month</span></div>
 <p style="margin:3mm 0 6mm;font-size:10pt">Online booking, a diary for every chair and your customer list.</p>
 <div style="border-top:.3mm solid rgba(0,0,0,.35);padding-top:4mm">
  <p class="lab" style="opacity:.9">Optional extras</p>
  <p style="margin-bottom:2.4mm"><b>Deposits.</b> Set per service. Many shops take one for longer or high-value appointments and none for a quick trim.</p>
  <p style="margin-bottom:2.4mm"><b>Text reminders.</b> A confirmation, a reminder before and a thank-you after. If a client moves or cancels, the scheduled texts move or stop.</p>
  <p style="font-size:8.2pt;opacity:.85">Texts are charged per message by the SMS provider. We agree the provider and tell you the rate before you commit.</p>
 </div>
 <div class="btn" style="background:var(--ink);color:#fff;margin-top:auto"><img src="{START}"><div><b>Tell us about your shop</b><span style="color:#cfd6d1">Scan, or call {PHONE}</span></div></div>
 <p style="font-size:7.2pt;margin-top:3mm;opacity:.8">Prices as at December 2026. Card processing fees apply with any provider.</p>
</section>"""

html = f"""<!doctype html><html lang="en-GB"><meta charset="utf-8"><title>OneSimpleSite: booking for barbers and salons</title><style>{CSS}</style><body>
<div class="page">{flap}{back}{cover}</div><div class="page">{feat}{mid}{price}</div></body></html>"""
html = html.replace(feat, feat).replace(price, price)
# swap inside order: what it does | switching steps | pricing; the comparison panel replaces the flap role on the outside spread
html = html.replace(f'<div class="page">{feat}{mid}{price}</div>', f'<div class="page">{feat}{mid}{price}</div>')
open(os.path.join(OUT, "barbers-salons.html"), "w").write(html)
print("ok")
