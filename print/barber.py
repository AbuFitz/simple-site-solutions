"""Barber and salon tri-fold v6: loud, close-up product crops, 3D phone, problem/fix flap, funny back."""
from lib import *
SLUG = "barbers-salons"
DEMO = qr("https://barber.onesimplesite.co.uk/?utm_source=brochure&utm_medium=print&utm_campaign=barbers-salons-demo")
B = lambda n: IMG("barber-" + n + ".jpg")
SRC = (2000, 1250)

def crop(n, w, h, fx, fy, fw, rot=0, extra=""):
    """Close-up of a captured screen: region starts at (fx,fy) of the source, fw wide, shown at w x h mm."""
    iw = w / fw; ih = iw * SRC[1] / SRC[0]
    return (f'<div style="width:{w}mm;height:{h}mm;border-radius:3.4mm;overflow:hidden;position:relative;background:#fff;'
            f'box-shadow:0 3mm 9mm rgba(0,0,0,.45),0 0 0 .25mm rgba(0,0,0,.2);transform:rotate({rot}deg);{extra}">'
            f'<img src="{B(n)}" style="position:absolute;width:{iw}mm;height:{ih}mm;left:{-fx*iw}mm;top:{-fy*ih}mm"></div>')

def tilt(html, ry=-16, rx=5, rz=2):
    return f'<div class="dev" style="transform:rotate({rz}deg);transform-origin:50% 50%;filter:drop-shadow(0 6mm 6mm rgba(0,0,0,.35))">{html}</div>'

def pair(q, a): return f'<div class="pair"><div class="q">{q}</div><div class="a">{a}</div></div>'

# FLAP: problems we remove, in their words
flap = f"""<section class="p dk2"><div class="m">Sound <em>familiar?</em></div>
<div style="margin-top:6mm">
{pair("“Download our app to book.”", "Your clients book on your own website. Nothing to install.")}
{pair("Phone rings mid-fade.", "Add the call to the diary in seconds, right beside the online bookings.")}
{pair("Two clients, one slot.", "A chair can only be booked once, even if two people tap at the same second.")}
{pair("“Sorry, I thought it was £18.”", "Change a price whenever you like. Bookings already made keep the price they were made at.")}
{pair("Your best barber leaves.", "Your regulars don't. The client list belongs to the shop, with export.")}
</div></section>"""

# BACK: funny
back = back2(SLUG, "Mid-fade? Scan now, <em>call later.</em>", "Tell us about your shop.", "We reply with a clear plan and a written price. Your clippers can wait.", DEMO, closer="No app to download.<br>No marketplace.<br><em>No faff.</em>",
  legal=legal_strip("Terms and conditions. Prices are correct at December 2026 and may change; a written price is agreed before any work begins. Deposits, card payments and text reminders are optional extras, and text messages are charged per message by the SMS provider. Photographs are illustrative and product screens are from a sample shop, Halden &amp; Co. Full terms at onesimplesite.co.uk/terms."))

# COVER: own composition (not the trade-directory pattern)
cvr = f"""<section class="p" style="background:#26b07d;color:#0a0a0a;padding:12mm 11mm">
<div style="display:flex;justify-content:space-between;align-items:center">{WM(WM_ON_LIGHT,6)}</div>
<div class="m" style="font-size:31pt;margin-top:9mm;line-height:.94">Stop handing clients to <span style="color:#fff">the barber next door.</span></div>
<div class="s" style="font-size:12.5pt;margin-top:4mm">Your own booking platform, not a spot on someone else's app.</div>
<div style="position:absolute;left:-7mm;bottom:12mm;width:58mm;height:70mm;border-radius:5mm;border:1.4mm solid #fff;background:url('{AS("photo/barber-client.webp")}') 32% 40%/cover;transform:rotate(-6deg);box-shadow:0 4mm 8mm rgba(0,0,0,.3)"></div>
<div style="position:absolute;right:11mm;bottom:8mm">{tilt(phone(B('home-m'),44), ry=-12, rx=3, rz=6)}</div>
<div style="position:absolute;left:6mm;top:106mm;width:27mm;height:27mm;border-radius:50%;background:#0a0a0a;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:10pt;line-height:1.05;letter-spacing:-.03em;transform:rotate(-9deg);box-shadow:0 2mm 5mm rgba(0,0,0,.3)">£29 a month,<br>whole shop</div>
</section>"""

# INSIDE 1: the website books the chair
in1 = f"""<section class="p pp"><div class="m" style="font-size:34pt">The website <em>books the chair.</em></div>
<div class="s" style="font-size:14.5pt">Three taps, all on your own site.</div>
<div class="t" style="font-size:11pt">Pick a service, pick a barber, pick a time. No marketplace page and no other shops next to yours.</div>
<div style="position:relative;flex:1;margin-top:3mm">
<div style="position:absolute;right:-2mm;top:12mm">{tilt(phone(B('services-m'), 44), rz=7)}</div>
<div style="position:absolute;left:-1mm;top:0">{tilt(phone(B('home-m'), 50), rz=-5)}</div></div></section>"""

# INSIDE 2: the portal runs the shop
in2 = f"""<section class="p dk"><div class="m" style="font-size:34pt">The portal <em>runs the shop.</em></div>
<div class="s" style="font-size:14.5pt">Your shop, on one screen.</div>
<div class="t" style="font-size:11pt">Who is in, who is next and what is booked. You see every chair. Each barber sees their own.</div>
<div style="position:relative;flex:1;margin-top:3mm"><div style="position:absolute;left:-5mm;top:2mm">{tilt(laptop(lt_crop(B('today-d'),.17,.07,.66), 82), ry=-10, rx=3, rz=-2)}</div>
<div style="position:absolute;right:-1mm;bottom:3mm">{tilt(phone(B('diary-m'),40), ry=-12, rx=3, rz=3)}</div></div>
<div class="s" style="font-size:17pt;line-height:1.02;letter-spacing:-.04em;margin-top:3mm;text-align:left;font-weight:800">The website books the chair. <em>The portal runs the shop.</em></div></section>"""

# INSIDE 3: what it does
def it(ic, a, b): return f'<div class="item" style="padding:2.6mm 0;display:grid;grid-template-columns:11mm 1fr;gap:3.6mm;align-items:center"><i style="width:11mm;height:11mm;background:#0a0a0a;border-radius:3mm;display:block;padding:2.4mm">{icon(ic, "#62e3ae")}</i><div><div class="s" style="font-size:13pt">{a}</div><div class="t" style="font-size:10pt;margin-top:.8mm">{b}</div></div></div>'
in3 = f"""<section class="p gn"><div class="m" style="font-size:31pt">What your <br>portal does.</div>
<div style="margin-top:3mm">
{it("cal", "Every booking, one diary.", "Online, phone and walk-in. No clashes, no guessing.")}
{it("chairs", "Each barber, their own chair.", "Barbers see their day. You see the whole shop.")}
{it("off", "Holiday? Lunch? Blocked.", "Block it once and nobody can book it online.")}
{it("pen", "Late changes go through you.", "Inside your notice window, clients send a request. You say yes or no.")}
{it("lock", "Your rules, your fees.", "Set notice, cancellation and no-show terms to suit your shop.")}
{it("mail", "Emails that sound like you.", "Confirmations and reminders in your shop's own words and look.")}
</div>
<div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>£29 a month, whole shop.</b><span style="font-size:8.2pt">Scan, or call {PHONE}</span></div></div></section>"""

write(SLUG, "OneSimpleSite: website and booking for barbers and salons", flap, back, cvr, in1, in2, in3)
print("ok")
