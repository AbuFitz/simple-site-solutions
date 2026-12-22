"""Barber and salon tri-fold v7: tilted headers, different structure per panel, less writing, real Lucide icons."""
from lib import *
SLUG = "barbers-salons"
DEMO = qr("https://barber.onesimplesite.co.uk/?utm_source=brochure&utm_medium=print&utm_campaign=barbers-salons-demo")
B = lambda n: IMG("barber-" + n + ".jpg")

def tilt(html, ry=0, rx=0, rz=2):
    # 2D tilt only: 3D transforms blur in PDF. The 'dev' class makes render.mjs rasterise the device crisply.
    return f'<div class="dev" style="transform:rotate({rz}deg);transform-origin:50% 50%;filter:drop-shadow(0 6mm 6mm rgba(0,0,0,.35))">{html}</div>'

def tk(n, size, bg, fg, sw=2.2, pad=.2):
    return f'<i style="display:block;flex:none;width:{size}mm;height:{size}mm;border-radius:50%;background:{bg};padding:{size*pad:.2f}mm">{lucide(n, fg, sw)}</i>'
def hd(text, deg=-3, size=33, extra=""):
    return f'<div class="m" style="font-size:{size}pt;transform:rotate({deg}deg);transform-origin:left top;{extra}">{text}</div>'

def W(txt, pt, color="inherit", ls=-.065, extra=""):
    return f'<div style="font-weight:800;font-size:{pt}pt;line-height:.86;letter-spacing:{ls}em;color:{color};{extra}">{txt}</div>'
G="#62e3ae"; GD="#0f7a55"; WH="#fff"

# FLAP: pains struck through, answers with a check
def row(pain, ans, deg):
    return f"""<div style="margin-top:9mm;transform:rotate({deg}deg);transform-origin:left center">
<div style="font-weight:800;font-size:19pt;letter-spacing:-.045em;line-height:1.02;text-decoration:line-through;text-decoration-thickness:.7mm;text-decoration-color:#62e3ae">{pain}</div>
<div style="display:flex;align-items:center;gap:2.6mm;margin-top:2.2mm">{tk('check',6.2,'#62e3ae','#0a0a0a',3.2,.16)}<div style="font-weight:700;font-size:12pt;letter-spacing:-.025em;color:#62e3ae">{ans}</div></div></div>"""
flap = f"""<section class="p dk2">{W("Sound", 17, "#fff", -.03, "margin-bottom:1mm")}{W("familiar?", 47, G)}
<div style="margin-top:2mm">
{row("“Download our app to book.”", "Clients book on your website.", 0)}
{row("Phone rings mid-fade.", "Add it to the diary in seconds.", 0)}
{row("Two clients, one slot.", "One chair, one booking. Always.", 0)}
{row("“Sorry, I thought it was £18.”", "Old bookings keep their price.", 0)}
{row("Your best barber leaves.", "Your client list stays yours.", 0)}
</div></section>"""

back = back2(SLUG, '<span style="display:block;white-space:nowrap;font-size:41pt;line-height:.86;letter-spacing:-.07em">Mid-fade?</span><span style="display:block;font-size:20pt;line-height:1;margin-top:2.5mm;letter-spacing:-.04em">Scan now, <em>call later.</em></span>', "Tell us about your shop.", "We reply with a plan and a written price.", DEMO,
  closer="No app to download.<br>No marketplace.<br><em>No faff.</em>",
  legal=legal_strip("Terms and conditions. Prices are correct at December 2026 and may change; a written price is agreed before any work begins. Deposits, card payments and text reminders are optional extras, and text messages are charged per message by the SMS provider. Photographs are illustrative and product screens are from a sample shop, Halden &amp; Co. Full terms at onesimplesite.co.uk/terms."))

# COVER: says what it is, in your face
def chip(n, t): return f'<div style="display:flex;align-items:center;gap:1.6mm;background:#fff;border-radius:99mm;padding:1.3mm 3.2mm 1.3mm 1.6mm;font-weight:800;font-size:9.4pt;letter-spacing:-.03em">{tk(n,5.6,"#0a0a0a","#62e3ae",2.4,.2)}{t}</div>'
cvr = f"""<section class="p" style="background:#26b07d;color:#0a0a0a;padding:12mm 11mm">
<div>{WM(WM_ON_LIGHT,6)}</div>
<div style="margin-top:9mm">{W("Stop handing clients to the", 14.5, "#0a0a0a", -.03, "margin-bottom:2mm")}{W("barber", 66, "#fff", -.07)}{W("next door.", 45, "#0a0a0a", -.06, "margin-top:1.5mm")}</div>
<div class="s" style="font-size:11.5pt;margin-top:4mm">The website and booking system for barbers and salons.</div>
<div style="display:flex;gap:1.8mm;margin-top:4.5mm">{chip('globe','Website')}{chip('calendar-check','Booking')}{chip('users','Clients')}</div>
<div style="position:absolute;left:-7mm;bottom:12mm;width:56mm;height:66mm;border-radius:5mm;border:1.4mm solid #fff;background:url('{AS("photo/barber-client.webp")}') 32% 40%/cover;transform:rotate(-6deg);box-shadow:0 4mm 8mm rgba(0,0,0,.3)"></div>
<div style="position:absolute;right:10mm;bottom:8mm">{tilt(phone(B('home-m'),40), rz=6)}</div>
<div style="position:absolute;left:3mm;top:116mm;width:26mm;height:26mm;border-radius:50%;background:#0a0a0a;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:10pt;line-height:1.05;letter-spacing:-.03em;transform:rotate(-9deg);box-shadow:0 2mm 5mm rgba(0,0,0,.3)">£29 a month,<br>whole shop</div>
</section>"""

# INSIDE 1: phones and three icon steps
def step(n, t): return f'<div style="display:flex;align-items:center;gap:1.8mm;background:#0a0a0a;color:#fff;border-radius:99mm;padding:1.4mm 3.4mm 1.4mm 1.6mm;font-weight:800;font-size:10pt;letter-spacing:-.03em">{tk(n,6,"#26b07d","#0a0a0a",2.4,.2)}{t}</div>'
chev = f'<i style="display:block;width:8mm;height:8mm">{lucide("chevrons-right","#0f7a55",3)}</i>'
in1 = f"""<section class="p pp"><div style="transform:rotate(-3deg);transform-origin:left top">{W("The website", 17, "#0a0a0a", -.03, "margin-bottom:1mm")}{W("books", 60, GD)}{W("the chair.", 33, "#0a0a0a", -.05, "margin-top:1mm")}</div>
<div class="s" style="font-size:14.5pt;margin-top:4mm">Three taps. Your own site.</div>
<div style="position:relative;flex:1;margin-top:3mm">
<div style="position:absolute;right:-2mm;top:12mm">{tilt(phone(B('services-m'), 44), rz=7)}</div>
<div style="position:absolute;left:-1mm;top:0">{tilt(phone(B('home-m'), 50), rz=-5)}</div></div>
<div style="display:flex;align-items:center;justify-content:space-between">{step('scissors','Service')}{chev}{step('users','Barber')}{chev}{step('clock','Time')}</div></section>"""

# INSIDE 2: portal
in2 = f"""<section class="p dk">{W("The portal runs the", 17, "#fff", -.03, "margin-bottom:1mm")}{W("shop.", 74, G, -.07)}
<div class="s" style="font-size:14pt;margin-top:3mm">Your shop, on one screen.</div>
<div style="position:relative;flex:1;margin-top:3mm"><div style="position:absolute;left:-5mm;top:2mm">{tilt(laptop(lt_crop(B('today-d'),.17,.07,.66), 82), rz=-3)}</div>
<div style="position:absolute;right:-1mm;bottom:3mm">{tilt(phone(B('diary-m'),40), rz=4)}</div></div>
<div class="s" style="font-size:17pt;line-height:1.02;letter-spacing:-.04em;margin-top:3mm;font-weight:800;">The website books the chair. <em>The portal runs the shop.</em></div></section>"""

# INSIDE 3: tile grid, titles only
def tile(n, t, deg):
    return f"""<div style="background:#0a0a0a;color:#fff;border-radius:4mm;padding:3.4mm;height:29.5mm;display:flex;flex-direction:column;justify-content:space-between;transform:rotate({deg}deg);box-shadow:0 1.6mm 3mm rgba(0,0,0,.25)">
{tk(n,10,'#26b07d','#0a0a0a',2.2,.24)}<div style="font-weight:800;font-size:11.4pt;letter-spacing:-.035em;line-height:1.06">{t}</div></div>"""
in3 = f"""<section class="p gn">{W("What your", 17, "#0a0a0a", -.03, "margin-bottom:1mm")}{W("portal", 52, "#fff", -.07)}{W("does.", 52, "#0a0a0a", -.07)}
<div style="display:grid;grid-template-columns:1fr 1fr;gap:3.4mm;margin-top:5mm">
{tile('calendar-days','Every booking in one diary',-1)}{tile('armchair','Each barber sees their chair',1)}
{tile('calendar-off','Time off blocks online booking',1)}{tile('reply','Late changes need your OK',-1)}
{tile('sliders-horizontal','Your notice and fee rules',-1)}{tile('mail','Emails in your own words',1)}
</div>
<div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>£29 a month, whole shop.</b><span style="font-size:8.2pt">Scan, or call {PHONE}</span></div></div></section>"""

write(SLUG, "OneSimpleSite: website and booking for barbers and salons", flap, back, cvr, in1, in2, in3)
print("ok")
