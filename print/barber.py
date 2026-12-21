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
    return f'<div style="transform:perspective(260mm) rotateY({ry}deg) rotateX({rx}deg) rotateZ({rz}deg);transform-origin:50% 50%;filter:drop-shadow(0 6mm 6mm rgba(0,0,0,.35))">{html}</div>'

def pair(q, a): return f'<div class="pair"><div class="q">{q}</div><div class="a">{a}</div></div>'

# FLAP: problems we remove, in their words
flap = f"""<section class="p dk2"><div class="m">Sound <em>familiar?</em></div>
<div style="margin-top:6mm">
{pair("“Download our app to book.”", "Your clients book on your own website. No app.")}
{pair("Phone rings mid-fade.", "Staff add calls and walk-ins to the same diary.")}
{pair("Two clients, one slot.", "A chair can only be booked once, even if two tap at the same second.")}
{pair("Prices go up, old bookings change.", "Booked appointments keep the price they were booked at.")}
{pair("Staff move on, so do clients.", "Your client list stays yours, with export.")}
</div></section>"""

# BACK: funny
back = back2(SLUG, "Mid-fade? Scan now, <em>call later.</em>", "Tell us about your shop.", "We reply with a clear plan and a written price. Your clippers can wait.", DEMO, closer="No app to download.<br>No marketplace.<br><em>No faff.</em>")

# COVER
cvr = cover(AS("photo/barber-client.webp"), "Stop handing clients to the barber next door.", "Your own booking platform, not a spot on someone else's app.",
            "", "£29<br>a month,<br>whole shop", pos="30% 40%")

# INSIDE 1: the website books the chair
phone_big = tilt(phone(B('home-m'), 50), ry=-18, rx=4, rz=1.5)
barber_card = crop('services-d', 52, 40, .58, .60, .38, rot=2.5)
in1 = f"""<section class="p pp"><div class="m" style="font-size:34pt">The website <em>books the chair.</em></div>
<div class="s" style="font-size:14.5pt">Service, barber, time, done.</div>
<div class="t" style="font-size:11pt">Clients stay on your brand the whole way. No marketplace page, no other shops beside you.</div>
<div style="position:relative;flex:1;margin-top:4mm"><div style="position:absolute;left:-1mm;top:0">{phone_big}</div>
<div style="position:absolute;right:-9mm;bottom:10mm">{barber_card}</div></div>
<div class="s" style="font-size:12.5pt;margin-top:0;text-align:center">Instagram <em>&rarr;</em> your brand <em>&rarr;</em> next free chair <em>&rarr;</em> booked.</div></section>"""

# INSIDE 2: the portal runs the shop
in2 = f"""<section class="p dk"><div class="m" style="font-size:34pt">The portal <em>runs the shop.</em></div>
<div class="s" style="font-size:14.5pt">Your own barbershop operating system.</div>
<div class="t" style="font-size:11pt">Today at a glance, every chair, every booking.</div>
<div style="display:flex;flex-direction:column;gap:5mm;margin-top:6mm;align-items:center">{crop('today-d', 79, 54, .2, .15, .55, rot=-1.4)}{crop('diary-d', 79, 34, .2, .5, .76, rot=1.2)}</div>
<div class="s" style="font-size:12pt;margin-top:auto;text-align:center;margin-bottom:0">The website books the chair. <em>The portal runs the shop.</em></div></section>"""

# INSIDE 3: what it does
def it(a, b): return f'<div class="item" style="padding:3.4mm 0"><div class="s" style="font-size:13pt">{a}</div><div class="t" style="font-size:10pt;margin-top:1mm">{b}</div></div>'
in3 = f"""<section class="p gn"><div class="m" style="font-size:31pt">What your <br>portal does.</div>
<div style="margin-top:4mm">
{it("One diary for every booking.", "Online, phone calls and walk-ins, all in one place.")}
{it("Each barber sees their own chair.", "Owners see the whole shop.")}
{it("Holidays block the diary.", "Time off and lunch disappear from online booking.")}
{it("Late changes need your OK.", "Clients send a request. The old booking stays put until you approve.")}
{it("Your rules, built in.", "Notice periods, no-shows and gaps between cuts.")}
</div>
<div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>£29 a month, whole shop.</b><span style="font-size:8.2pt">Scan, or call {PHONE}</span></div></div></section>"""

write(SLUG, "OneSimpleSite: website and booking for barbers and salons", flap, back, cvr, in1, in2, in3)
print("ok")
