"""Barber and salon tri-fold v9 (Brochure Studio rebuild): photo-led, ink + cream + brass, drawn components, real proof line."""
from studio import *
SLUG = "barbers-salons"
INK="#0e0d0c"; INK2="#1a1815"; CREAM="#f3ece0"; BRASS="#d4a24c"; BRASS_D="#8a5d10"; MUTE="#b9b0a2"
B = lambda n: IMG("barber-" + n + ".jpg")
DEMO,_ = styled_qr("https://barber.onesimplesite.co.uk/?utm_source=brochure&utm_medium=barbers", fg=INK, bg="#ffffff", ecc="q")
START,_ = styled_qr("https://onesimplesite.co.uk/start?utm_source=brochure&utm_medium=barbers", fg=INK, bg="#ffffff", ecc="q")
def sec(bg, fg, extra="", cls="p"): return f'<section class="{cls}" style="background:{bg};color:{fg};{extra}">'
def H(txt, pt=29, color="inherit", extra=""): return f'<div style="font-weight:800;font-size:{pt}pt;line-height:.97;letter-spacing:-.045em;color:{color};{extra}">{txt}</div>'

# ---------------- COVER: photo-led ----------------
cover = f"""<section class="p" style="padding:0;background:{INK};color:#fff">
<div style="position:absolute;inset:0;background:url({IMG('people/p1836983.jpg')}) 38% 40%/cover"></div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(14,13,12,.66) 0,rgba(14,13,12,0) 26%,rgba(14,13,12,0) 42%,rgba(14,13,12,.94) 76%)"></div>
<div style="position:absolute;left:11mm;top:12mm">{WM(WM_ON_DARK,6)}</div>
<div style="position:absolute;left:11mm;right:11mm;bottom:13mm">
{H("Take bookings", 31, "#fff")}{H("while you cut.", 31, BRASS, "margin-top:1.2mm")}
<div style="font-size:11.4pt;font-weight:600;letter-spacing:-.02em;line-height:1.2;margin-top:3.4mm;color:{CREAM}">Your own website with online booking built in.</div>
<div style="display:inline-flex;align-items:center;gap:2mm;margin-top:4mm;background:{BRASS};color:{INK};border-radius:99mm;padding:1.6mm 4.2mm;font-weight:800;font-size:9.6pt;letter-spacing:-.02em">£29 a month for the whole shop</div>
<div style="margin-top:3.4mm;display:flex;gap:3mm;align-items:center;background:rgba(255,255,255,.12);border:.25mm solid rgba(255,255,255,.3);border-radius:3mm;padding:2mm 2.6mm"><div style="flex:none;width:19mm;background:#fff;border-radius:1.4mm;padding:.4mm"><img src="{DEMO}" style="display:block;width:100%"></div><div style="font-weight:800;font-size:9.6pt;letter-spacing:-.03em;line-height:1.1">Scan. Book a cut in the demo shop.</div></div>
</div></section>"""

# ---------------- FLAP: pain, then relief ----------------
def row(ic, pain, ans):
    return f"""<div style="display:flex;gap:3.4mm;align-items:flex-start;padding:3.6mm 0;border-top:.3mm solid #34302a">{token(ic,9,BRASS,.22)}<div><div style="font-weight:700;font-size:10.6pt;letter-spacing:-.02em;line-height:1.1;color:{MUTE};text-decoration:line-through;text-decoration-thickness:.4mm">{pain}</div><div style="font-weight:800;font-size:12pt;letter-spacing:-.03em;line-height:1.1;margin-top:1mm;color:#fff">{ans}</div></div></div>"""
flap = f"""<section class="p" style="padding:0;background:{INK};color:#fff">
<div style="height:58mm;background:url({IMG('people/p2076930.jpg')}) 50% 22%/cover;flex:none"></div>
<div style="padding:7mm 11mm 12mm;display:flex;flex-direction:column;flex:1">
{H("Sound familiar?", 28, "#fff")}
<div style="margin-top:3mm">
{row(lucide('armchair' if False else 'calendar-off','#0e0d0c',2.2),"An empty chair, no warning.","Set your own notice and no-show rules.")}
{row(lucide('phone-call','#0e0d0c',2.2),"The phone rings mid-fade.","Clients book themselves, any hour.")}
{row(lucide('messages-square','#0e0d0c',2.2),"Bookings in DMs, texts and a notebook.","One diary for all of it.")}
{row(lucide('user-round-x','#0e0d0c',2.2),"Your best barber leaves.","Your clients stay with the shop.")}
</div><div style="margin-top:auto;font-weight:800;font-size:15pt;letter-spacing:-.04em;line-height:1;color:{BRASS}">Less phone.<br>More cutting.</div></div></section>"""

# ---------------- BACK: try it, then start ----------------
def no(t, last=False):
    return f'<div style="display:flex;align-items:center;gap:3mm;padding:2.6mm 0;border-top:.3mm solid rgba(14,13,12,.22);{"border-bottom:.3mm solid rgba(14,13,12,.22);" if last else ""}"><i style="display:block;width:5.6mm;height:5.6mm;flex:none">{lucide("circle-check",BRASS_D,2.4)}</i><span style="font-weight:800;font-size:11.4pt;letter-spacing:-.03em">{t}</span></div>'
legal = legal_strip("Terms and conditions. Prices are correct at December 2026 and may change; a written price is agreed before any work begins. Deposits, card payments and text reminders are optional extras; text messages are charged per message by the provider. Screens shown are from a demonstration shop. Photographs are illustrative. Full terms at onesimplesite.co.uk/terms.")
back = f"""<section class="p" style="background:{CREAM};color:{INK}">
{H("Mid-fade? Scan now, <span style='color:"+BRASS_D+"'>call later.</span>", 26)}
<div style="margin-top:6mm;background:{INK};color:#fff;border-radius:4mm;padding:3.6mm;display:flex;gap:4mm;align-items:center"><div style="flex:none;width:34mm;background:#fff;border-radius:2mm;padding:.6mm"><img src="{DEMO}" style="display:block;width:100%"></div><div><div style="font-weight:800;font-size:14.5pt;letter-spacing:-.04em;line-height:1.04">Try the demo shop.</div><div style="font-size:8.6pt;color:{MUTE};margin-top:1.6mm;line-height:1.25">Book a cut, then see the diary, all on your phone.</div></div></div>
<div style="margin-top:5mm;font-size:8.6pt;font-weight:700;color:{BRASS_D}">Ready to start? Call or text</div>
<div style="font-weight:800;font-size:23pt;letter-spacing:-.05em;line-height:1;margin-top:.6mm">{PHONE}</div>
<div style="margin-top:4.4mm">{no("No app to download.")}{no("No marketplace taking your clients.")}{no("No faff.", True)}</div>
<div style="margin-top:4mm;font-size:8.2pt;line-height:1.3;font-weight:600;color:#4a443b">Local businesses already run their websites with us, including FixNow Mechanics and True to Detail.</div>
<div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding-top:3mm">{WM(WM_ON_LIGHT,6.2)}<span style="background:{INK};color:#fff;border-radius:99mm;padding:1.3mm 3.6mm;font-weight:800;font-size:8.6pt">onesimplesite.co.uk</span></div>
{legal}</section>"""

# ---------------- INSIDE 1: bookings while you sleep ----------------
in1 = f"""<section class="p" style="background:{CREAM};color:{INK}">
{H("Clients book at 2am.<br><span style='color:"+BRASS_D+"'>You&#8217;re asleep.</span>", 25)}
<div style="position:relative;margin-top:6mm">
{photo('p4952625.jpg','100%',92,'50% 30%',3)}
<div style="position:absolute;right:-2mm;bottom:-22mm">{tilt(phone(B('services-m'),40), rz=4)}</div></div>
<div style="margin-top:auto;font-weight:700;font-size:11pt;letter-spacing:-.025em;line-height:1.2;max-width:46mm">Pick a barber, a service and a time. It lands in your diary.</div></section>"""


def appt(t, who, svc, top, h, col): return f'<div style="position:absolute;left:1mm;right:1mm;top:{top}mm;height:{h}mm;background:{col};border-radius:1.6mm;padding:1.2mm 1.6mm;overflow:hidden;color:{INK}"><div style="font-weight:800;font-size:6.4pt;letter-spacing:-.01em;line-height:1.1">{t} {who}</div><div style="font-weight:600;font-size:5.8pt;line-height:1.1;margin-top:.3mm">{svc}</div></div>'
def diary():
    cols=[("Marcus",[("09:00","Ali R.","Men&#8217;s haircut",0,10,"#f1d9a6"),("10:30","Stefan N.","Hot towel shave",15,14,BRASS),("12:00","Ben H.","Beard trim",36,8,"#f1d9a6")]),
          ("Theo",[("09:30","Walk-in","Head shave",5,12,"#cfe6d8"),("11:00","Sam K.","Men&#8217;s haircut",22,10,"#f1d9a6")]),
          ("Jonah",[("09:00","Dev P.","Men&#8217;s haircut",0,10,"#f1d9a6"),("10:00","Lee M.","Beard trim",12,8,"#f1d9a6"),("11:30","Tom W.","Hot towel shave",28,14,BRASS)])]
    hours="".join(f'<div style="position:absolute;left:0;right:0;top:{i*12}mm;border-top:.2mm solid #e4ddd0"></div><div style="position:absolute;left:.6mm;top:{i*12+.4}mm;font-size:5.4pt;font-weight:700;color:#8a8275">{9+i}:00</div>' for i in range(4))
    cs="".join(f'<div style="flex:1;border-left:.2mm solid #e4ddd0"><div style="height:6.4mm;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:7pt;background:{INK};color:#fff">{n}</div><div style="position:relative;height:48mm">{"".join(appt(*a) for a in aa)}</div></div>' for n,aa in cols)
    return f'<div style="width:77mm;background:#fff;border-radius:3mm;overflow:hidden;box-shadow:0 2mm 5mm rgba(0,0,0,.35);color:{INK}"><div style="display:flex;justify-content:space-between;align-items:center;padding:2.4mm 3mm;border-bottom:.2mm solid #e4ddd0"><div><div style="font-weight:800;font-size:9pt;letter-spacing:-.03em">Today</div><div style="font-size:5.8pt;font-weight:600;color:#8a8275">Halden &amp; Co. demo shop</div></div><div style="background:{INK};color:#fff;border-radius:99mm;padding:.8mm 2.4mm;font-size:6pt;font-weight:800">New booking</div></div><div style="position:relative"><div style="position:absolute;left:0;right:0;top:6.4mm;bottom:0">{hours}</div><div style="display:flex;position:relative;padding-left:0">{cs}</div></div></div>'

# ---------------- INSIDE 2: see the day ----------------
in2 = f"""<section class="p" style="background:{INK};color:#fff">
{H("See your day <span style='color:"+BRASS+"'>before it starts.</span>", 28)}
<div style="position:relative;margin-top:7mm;height:100mm">
<div style="position:absolute;left:0;top:0">{tilt(diary(), rz=-2.5)}</div>
<div style="position:absolute;right:-3mm;top:56mm">{tilt(phone(B('today-m'),37), rz=4)}</div></div>
<div style="margin-top:auto;font-weight:700;font-size:11pt;letter-spacing:-.025em;line-height:1.2;color:{CREAM}">Every barber&#8217;s chair, walk-ins and calls in one diary, on the shop screen or your phone.</div></section>"""

# ---------------- INSIDE 3: what runs the shop ----------------
def tile(ic, t, sub): return f'<div style="background:{INK};color:#fff;border-radius:3mm;padding:4.2mm 3.4mm"><div style="display:flex;align-items:center;gap:2.4mm">{token(ic,7.4,BRASS,.22)}<div style="font-weight:800;font-size:9.4pt;letter-spacing:-.025em;line-height:1.05">{t}</div></div><div style="font-size:8.2pt;font-weight:600;color:{MUTE};margin-top:2.2mm;line-height:1.2">{sub}</div></div>'
L = lambda n: lucide(n, INK, 2.2)
in3 = f"""<section class="p" style="background:{BRASS};color:{INK}">
{H("Run the shop <span style='color:#fff'>from your phone.</span>", 28)}
<div style="display:grid;grid-template-columns:1fr 1fr;gap:2.8mm;margin-top:6.4mm">
{tile(L('calendar-days'),"Walk-ins and calls","Add them in seconds.")}{tile(L('book-user'),"Own diaries","One per barber.")}
{tile(L('calendar-off'),"Time off","Blocked automatically.")}{tile(L('reply'),"Late changes","Clients move or cancel.")}
{tile(L('sliders-horizontal'),"No-show rules","Your notice, your fee.")}{tile(L('mail'),"Emails in your words","Confirmations and reminders.")}
</div>
<div style="margin-top:5mm;font-size:8.6pt;font-weight:700;line-height:1.3;color:{INK}">Optional extras: deposits, card payments and text reminders.</div>
<div style="margin-top:auto;background:{INK};color:#fff;border-radius:4mm;padding:4mm;display:flex;gap:4mm;align-items:center"><div style="flex:none;width:30mm;background:#fff;border-radius:2mm;padding:.5mm"><img src="{DEMO}" style="display:block;width:100%"></div><div>{token(oicon('pole',INK,2),8,BRASS,.2)}<div style="font-weight:800;font-size:13pt;letter-spacing:-.04em;line-height:1.04;margin-top:2mm">Try it on your phone.</div><div style="font-size:8pt;color:{MUTE};margin-top:1mm">Scan to open the demo shop.</div></div></div></section>"""

write(SLUG, "OneSimpleSite for barbers and salons", flap, back, cover, in1, in2, in3)
print("ok")
