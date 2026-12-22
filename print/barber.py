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


# ---------- FLAP: the five things a barber actually puts up with ----------
def row(pain, ans):
    return f"""<div style="margin-top:11mm">
<div style="font-weight:800;font-size:16.5pt;letter-spacing:-.04em;line-height:1.02;text-decoration:line-through;text-decoration-thickness:.65mm;text-decoration-color:#62e3ae">{pain}</div>
<div style="display:flex;align-items:flex-start;gap:2.6mm;margin-top:2.4mm">{tk('check',6,'#62e3ae','#0a0a0a',3.2,.16)}<div style="font-weight:650;font-size:10.6pt;letter-spacing:-.02em;line-height:1.18;color:#62e3ae">{ans}</div></div></div>"""
flap = f"""<section class="p dk2"><div class="m" style="font-size:30pt;line-height:.98">Sound <em>familiar?</em></div>
{row("An empty chair and no warning.", "Set your own notice and fee rules. Add reminders or deposits if you want them.")}
{row("Phone rings mid-fade.", "Clients book themselves. Add the odd call in seconds.")}
{row("Their app. Their name. Rivals next to you.", "Your website. Your name. Only your shop.")}
{row("Bookings in DMs, texts and a notebook.", "One diary for all of it.")}
{row("Your best barber leaves.", "Your clients stay with the shop, not the chair.")}
</section>"""

# ---------- BACK: try it, then start, in a clear order ----------
legal = legal_strip("Terms and conditions. Prices are correct at December 2026 and may change; a written price is agreed before any work begins. Deposits, card payments and text reminders are optional extras, and text messages are charged per message by the SMS provider. Photographs are illustrative and product screens are from a sample shop, Halden &amp; Co. Full terms at onesimplesite.co.uk/terms.")
def no(t, last=False):
    return f'<div style="display:flex;align-items:center;justify-content:space-between;padding:2.4mm 0;border-top:.3mm solid rgba(0,0,0,.2);{"border-bottom:.3mm solid rgba(0,0,0,.2);" if last else ""}"><span style="font-weight:800;font-size:15pt;letter-spacing:-.04em;{"color:#0f7a55" if last else ""}">{t}</span><i style="display:block;width:6mm;height:6mm;color:#0f7a55">{lucide("circle-x" if not last else "circle-check","#0f7a55",2.2)}</i></div>'
back = f"""<section class="p pp">
<div class="m" style="font-size:26pt;line-height:.98">Mid-fade? Scan now, <em>call later.</em></div>
<div style="margin-top:6mm;background:#0a0a0a;color:#fff;border-radius:4mm;padding:4mm;display:flex;gap:4mm;align-items:center">
<img src="{DEMO}" style="width:29mm;height:29mm;background:#fff;padding:1.6mm;border-radius:2mm">
<div><div style="font-weight:800;font-size:17pt;letter-spacing:-.04em;line-height:1">Try it first.</div><div style="font-size:8.8pt;color:#c9d0cb;margin-top:1.8mm;line-height:1.25">Scan, book a cut in our sample shop, then see the diary behind it.</div></div></div>
<div style="margin-top:5mm;display:flex;align-items:center;justify-content:space-between;gap:3mm">
<div><div style="font-weight:700;font-size:9pt;color:#0f7a55">Ready? Call or text</div><div style="font-weight:800;font-size:23pt;letter-spacing:-.05em;line-height:1.05">{PHONE}</div></div>
<div style="text-align:center"><img src="{start_qr(SLUG)}" style="width:19mm;height:19mm;display:block"><div style="font-size:7pt;font-weight:700;margin-top:.8mm">Start online</div></div></div>
<div style="margin-top:6mm">{no("No app to download.")}{no("No marketplace.")}{no("No faff.", True)}</div>
<div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding-top:4mm">{WM(WM_ON_LIGHT,6.4)}<span class="pill" style="background:var(--ink);color:#fff;padding:1.4mm 4mm;font-size:9pt">onesimplesite.co.uk</span></div>{legal}</section>"""

# ---------- COVER ----------
def chip(n, t): return f'<div style="display:flex;align-items:center;gap:1.6mm;background:#fff;border-radius:99mm;padding:1.3mm 3.2mm 1.3mm 1.6mm;font-weight:800;font-size:9pt;white-space:nowrap;letter-spacing:-.03em">{tk(n,5.6,"#0a0a0a","#62e3ae",2.4,.2)}{t}</div>'
cvr = f"""<section class="p" style="background:#26b07d;color:#0a0a0a;padding:12mm 11mm">
<div>{WM(IMG("wordmark-cream.svg"),6)}</div>
<div style="margin-top:9mm">{W("For barbers and salons", 12, "#0a0a0a", -.02, "margin-bottom:3mm")}{W("Clients book", 25, "#0a0a0a", -.05, "margin-bottom:1mm")}{W("you.", 88, "#fff", -.07, "margin-top:-5mm")}{W("Not the shop down the road.", 17.5, "#0a0a0a", -.04, "margin-top:2.5mm")}</div>
<div class="s" style="font-size:11.2pt;margin-top:4mm;line-height:1.12">Your own website with online booking built in.</div>
<div style="display:flex;gap:1.6mm;margin-top:4mm">{chip('calendar-check','Booking')}{chip('globe','Website')}{chip('users','Walk-ins')}</div>
<div style="position:absolute;left:-7mm;bottom:12mm;width:56mm;height:66mm;border-radius:5mm;border:1.4mm solid #fff;background:url('{AS("photo/barber-client.webp")}') 32% 40%/cover;transform:rotate(-6deg);box-shadow:0 4mm 8mm rgba(0,0,0,.3)"></div>
<div style="position:absolute;right:10mm;bottom:8mm">{tilt(phone(B('home-m'),40), rz=6)}</div>
<div style="position:absolute;left:3mm;top:114mm;width:26mm;height:26mm;border-radius:50%;background:#0a0a0a;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:10pt;line-height:1.05;letter-spacing:-.03em;transform:rotate(-9deg);box-shadow:0 2mm 5mm rgba(0,0,0,.3)">£29 a month,<br>whole shop</div>
</section>"""

# ---------- INSIDE 1: the website ----------
in1 = f"""<section class="p pp"><div style="transform:rotate(-3deg);transform-origin:left top">{W("Clients book at", 19, "#0a0a0a", -.03, "margin-bottom:1mm")}{W("2am.", 82, GD)}{W("You're asleep.", 28, "#0a0a0a", -.05, "margin-top:1.5mm")}</div>
<div class="s" style="font-size:13pt;margin-top:4mm;line-height:1.12">They pick a cut, a barber and a time. It lands in your diary.</div>
<div style="position:relative;flex:1;margin-top:3mm">
<div style="position:absolute;right:-2mm;top:10mm">{tilt(phone(B('services-m'), 47), rz=7)}</div>
<div style="position:absolute;left:-1mm;top:0">{tilt(phone(B('home-m'), 53), rz=-5)}</div></div></section>"""

# ---------- INSIDE 2: the portal ----------
in2 = f"""<section class="p dk"><div class="m" style="font-size:29pt;line-height:1">See your day <em>before it starts.</em></div>
<div class="s" style="font-size:13pt;margin-top:4mm;line-height:1.12">Who's in, who's next, and what the day is worth.</div>
<div style="position:relative;flex:1;margin-top:3mm"><div style="position:absolute;left:-6mm;top:6mm">{tilt(laptop(lt_crop(B('today-d'),.17,.07,.66), 90), rz=-3)}</div>
<div style="position:absolute;right:-1mm;bottom:2mm">{tilt(phone(B('diary-m'),46), rz=4)}</div></div></section>"""

# ---------- INSIDE 3: the shop rules ----------
def tile(n, t, line):
    return f"""<div style="background:#0a0a0a;color:#fff;border-radius:4mm;padding:3.4mm;height:33mm;display:flex;flex-direction:column;justify-content:space-between">
{tk(n,10,'#26b07d','#0a0a0a',2.2,.24)}<div><div style="font-weight:800;font-size:10.4pt;letter-spacing:-.035em;line-height:1.05;hyphens:none">{t}</div><div style="font-size:7.8pt;color:#c9d0cb;margin-top:1mm;line-height:1.2">{line}</div></div></div>"""
in3 = f"""<section class="p gn"><div class="m" style="font-size:29pt;line-height:.98">Run the shop <span style="color:#fff">from your phone.</span></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:3.2mm;margin-top:6mm">
{tile('calendar-days','Walk-ins and calls','Add them to the same diary.')}{tile('book-user','Barbers\' own diaries','They see their day, not the whole shop.')}
{tile('calendar-off','Time off, blocked','Lunch or holiday. Nobody can book it.')}{tile('reply','Late changes','Clients ask. You say yes or no.')}
{tile('sliders-horizontal','No-show rules','Set your notice and fee policy.')}{tile('mail','Emails in your words','Confirmations that sound like your shop.')}
</div>
<div class="cta" style="margin-top:auto"><img src="{DEMO}"><div><b>Try it on your phone.</b><span style="font-size:8.6pt">Scan to play with a real shop. £29 a month, whole shop. Or call {PHONE}</span></div></div></section>"""

write(SLUG, "OneSimpleSite: website and booking for barbers and salons", flap, back, cvr, in1, in2, in3)
print("ok")
