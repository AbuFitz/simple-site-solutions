"""Websites tri-fold v5: black cover about the 'they look you up' moment, three-ways comparison, proof across trades."""
exec(open('barber.py').read().split('# ---------- FLAP')[0].replace('SLUG = "barbers-salons"','SLUG = "websites"'))
M = lambda n: AS("marquee/" + n + ".webp")

# ---------- COVER (black): the moment a customer looks you up ----------
def dchip(n, t): return f'<div style="display:flex;align-items:center;gap:1.4mm;background:#1d211e;border:.25mm solid #333a35;border-radius:99mm;padding:.8mm 2mm .8mm 1mm;font-weight:800;font-size:7.6pt;white-space:nowrap;letter-spacing:-.03em;color:#fff">{tk(n,4.6,"#26b07d","#0a0a0a",2.4,.2)}{t}</div>'
bar = lambda w, c="#d8d5cc": f'<div style="height:2mm;width:{w}%;background:{c};border-radius:1mm;margin-top:1.6mm"></div>'
search = f"""<div style="width:50mm;background:#fff;border-radius:4mm;padding:3mm;color:#0a0a0a;box-shadow:0 4mm 8mm rgba(0,0,0,.5)">
<div style="display:flex;align-items:center;gap:2mm;background:#efebe3;border-radius:99mm;padding:1.8mm 3mm;font-weight:700;font-size:8.6pt"><i style="display:block;width:4.2mm;height:4.2mm">{lucide('search','#0a0a0a',2.6)}</i>mechanic near me</div>
<div style="margin-top:3mm">{bar(55,'#0a0a0a')}{bar(90)}{bar(70)}</div>
<div style="margin-top:3mm">{bar(48,'#0a0a0a')}{bar(86)}{bar(64)}</div>
<div style="margin-top:3.4mm;border:.6mm dashed #26b07d;border-radius:2.4mm;padding:2.2mm 2.6mm;font-weight:800;font-size:8.4pt;color:#0f7a55;letter-spacing:-.02em">Your business?</div></div>"""
cvr = f"""<section class="p" style="background:#0a0a0a;color:#fff;padding:12mm 11mm">
<div>{WM(WM_ON_DARK,6)}</div>
<div style="margin-top:12mm">{W("Before they ring you, they", 13.5, "#fff", -.02, "margin-bottom:3mm")}{W("look", 70, "#fff", -.07)}{W("you up.", 62, "#26b07d", -.07, "margin-top:1mm")}</div>
<div style="font-size:11.4pt;font-weight:650;letter-spacing:-.02em;line-height:1.16;margin-top:5mm;color:#e8e6df">Make sure there is a proper website to find. Designed, written and built for you.</div>
<div style="display:flex;gap:1mm;margin-top:4mm">{dchip('pen-line','Done for you')}{dchip('pound-sterling','Fixed price')}{dchip('clock','Live in days')}</div>
<div style="position:absolute;left:6mm;bottom:16mm;transform:rotate(-5deg)">{search}</div>
<div style="position:absolute;right:9mm;bottom:10mm">{tilt(phone(M('fixnow-mechanics-m'),34), rz=6)}</div>
<div style="position:absolute;right:8mm;top:8mm;width:20mm;height:20mm;border-radius:50%;background:#26b07d;color:#0a0a0a;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:8.6pt;line-height:1.05;letter-spacing:-.03em;transform:rotate(9deg);box-shadow:0 2mm 5mm rgba(0,0,0,.4)">From<br>£189</div>
</section>"""

# ---------- FLAP (green): three ways to get a website ----------
def way(ic, title, body, hero=False):
    bg, fg, sub = ("#0a0a0a", "#fff", "#c9d0cb") if hero else ("rgba(0,0,0,.12)", "#0a0a0a", "#0a0a0a")
    tag = f'<div style="display:inline-block;background:#26b07d;color:#0a0a0a;border-radius:99mm;padding:.8mm 2.6mm;font-weight:800;font-size:7.4pt;margin-bottom:2mm">OneSimpleSite</div>' if hero else ''
    icn = tk(ic, 11 if hero else 9.5, "#26b07d" if hero else "#0a0a0a", "#0a0a0a" if hero else "#62e3ae", 2.1, .24)
    return f'<div style="background:{bg};color:{fg};border-radius:4mm;padding:{"5.6mm" if hero else "4.6mm"} 5mm;margin-top:4.4mm;display:flex;gap:4mm;align-items:flex-start">{icn}<div>{tag}<div style="font-weight:800;font-size:{"20" if hero else "15"}pt;letter-spacing:-.04em;line-height:1.03">{title}</div><div style="font-size:{"10.8" if hero else "10"}pt;font-weight:600;letter-spacing:-.015em;line-height:1.22;color:{sub};margin-top:1.4mm">{body}</div></div></div>'
flap = f"""<section class="p gn"><div class="m" style="font-size:29pt;line-height:.98">Three ways to <span style="color:#fff">get a website.</span></div>
<div style="margin-top:3mm">{way("hourglass","Do it yourself", "You design it, write it and build it. Usually in the evenings.")}{way("briefcase","Hire an agency", "Briefs, meetings and a quote to wait for.")}{way("mouse-pointer-click","Fill in one form.", "We design, write and build it for you. Fixed price from £189, live in 5 to 7 working days.", True)}</div>
<div style="margin-top:auto;font-weight:800;font-size:19pt;letter-spacing:-.045em;line-height:1">Which would <span style="color:#fff">you pick?</span></div>
</section>"""

# ---------- BACK (beige): what happens after you scan ----------
legal = legal_strip("Terms and conditions. Prices are correct at December 2026 and may change; a written price is agreed before any work begins. Launch and Growth are described at onesimplesite.co.uk. Example sites and photographs are illustrative. Full terms at onesimplesite.co.uk/terms.")
def stp(n, t, s, last=False):
    return f'<div style="display:flex;align-items:flex-start;gap:4mm;padding:3mm 0;border-top:.3mm solid rgba(0,0,0,.2);{"border-bottom:.3mm solid rgba(0,0,0,.2);" if last else ""}"><b style="font-size:22pt;letter-spacing:-.05em;color:#0f7a55;width:7mm;line-height:1">{n}</b><div><div style="font-weight:800;font-size:12.4pt;letter-spacing:-.035em;line-height:1.06">{t}</div><div style="font-size:8.6pt;font-weight:600;color:#444;margin-top:.8mm;line-height:1.2">{s}</div></div></div>'
back = f"""<section class="p pp">
<div class="m" style="font-size:27pt;line-height:.98">Your site, <em>in three steps.</em></div>
<div style="margin-top:5mm">{stp("1","Tell us about your business.","A short form. A few minutes.")}{stp("2","We design and write your draft.","Your colours, your wording, your photos.")}{stp("3","You review it. Then it goes live.","Launch: 5 to 7 working days. Growth: 10 to 14.", True)}</div>
<div style="margin-top:5mm;background:#0a0a0a;color:#fff;border-radius:4mm;padding:4mm;display:flex;gap:4mm;align-items:center">
<img src="{start_qr(SLUG)}" style="width:27mm;height:27mm;background:#fff;padding:1.6mm;border-radius:2mm">
<div><div style="font-weight:800;font-size:16pt;letter-spacing:-.04em;line-height:1">Start now.</div><div style="font-size:8.6pt;color:#c9d0cb;margin-top:1.6mm;line-height:1.25">Scan, fill in the form and we reply with a plan and a written price.</div></div></div>
<div style="margin-top:4.5mm"><div style="font-weight:700;font-size:9pt;color:#0f7a55">Or call or text</div><div style="font-weight:800;font-size:24pt;letter-spacing:-.05em;line-height:1.05">{PHONE}</div></div>
<div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding-top:3mm">{WM(WM_ON_LIGHT,6.4)}<span class="pill" style="background:var(--ink);color:#fff;padding:1.4mm 4mm;font-size:9pt">onesimplesite.co.uk</span></div>{legal}</section>"""

# ---------- INSIDE 1: proof across trades ----------
def lab(t): return f'<div style="text-align:center;font-weight:800;font-size:9pt;letter-spacing:-.02em;margin-top:2mm">{t}</div>'
def cap(t, sub): return f'<div style="text-align:center;width:27mm"><div style="font-weight:800;font-size:8.6pt;letter-spacing:-.02em;line-height:1.05">{t}</div><div style="font-size:7pt;font-weight:600;color:#555;margin-top:.4mm">{sub}</div></div>'
in1 = f"""<section class="p pp"><div class="m" style="font-size:29pt;line-height:.98">Every trade. <em>Its own look.</em></div>
<div class="s" style="font-size:12.2pt;margin-top:3.5mm;line-height:1.12">Your colours, your photos, wording written for you.</div>
<div style="position:relative;flex:1;margin-top:2mm">
<div style="position:absolute;left:-8mm;top:30mm">{tilt(phone(M('brightlearn-m'),42), rz=-8)}</div>
<div style="position:absolute;right:-8mm;top:30mm">{tilt(phone(M('true-to-detail-m'),42), rz=8)}</div>
<div style="position:absolute;left:16mm;top:0">{tilt(phone(M('wedsent-m'),46), rz=0)}</div></div>
<div style="display:flex;justify-content:space-between;padding-top:2mm">{cap("Maths tutoring","Calm and clear")}{cap("Wedding invitations","Dark and dramatic")}{cap("Mobile valeting","Bold and direct")}</div></section>"""

# ---------- INSIDE 2: what you are spared ----------
def pill(t, style): return f'<div style="position:absolute;{style};background:#26b07d;color:#0a0a0a;border-radius:99mm;padding:1.3mm 3mm;font-weight:800;font-size:8.2pt;letter-spacing:-.02em;white-space:nowrap;box-shadow:0 1.4mm 3mm rgba(0,0,0,.4)">{t}</div>'
def chk(t): return f'<div style="display:flex;gap:2.4mm;align-items:center;padding:2.1mm 0;border-top:.3mm solid #2c322e"><i style="display:block;flex:none;width:5mm;height:5mm">{lucide("circle-check","#62e3ae",2.6)}</i><span style="font-weight:700;font-size:10pt;letter-spacing:-.02em">{t}</span></div>'
in2 = f"""<section class="p dk"><div class="m" style="font-size:29pt;line-height:.98">You do one thing. <em>We do the rest.</em></div>
<div style="position:relative;height:76mm;margin-top:6mm">
<div style="position:absolute;left:-6mm;top:6mm">{tilt(laptop(lt_crop(M('wedsent-d'),.0,.0,1.0), 92), rz=-2)}</div>
{pill("Wording written for you","left:2mm;top:-1mm")}
{pill("Enquiry form, to your inbox","right:-3mm;top:30mm")}
{pill("Looks right on phones","left:0;top:64mm")}
{pill("Set up to be found","right:0;top:64mm")}
</div>
<div style="margin-top:4mm">
{chk("Your design, built to your brand")}{chk("Pages written for your customers")}{chk("A draft to review before it goes live")}{chk("Business email set up (Growth)")}
</div>
<div style="margin-top:auto;padding-top:3mm;font-weight:800;font-size:12pt;letter-spacing:-.03em;color:#62e3ae">Your one job: fill in a short form.</div></section>"""

# ---------- INSIDE 3: the price ----------
def pc(t): return f'<span style="display:inline-block;background:#1d211e;border:.25mm solid #333a35;border-radius:99mm;padding:.7mm 2.2mm;font-size:7.6pt;font-weight:700;margin:.7mm .5mm 0 0">{t}</span>'
def plan(name, price, was, line, pages):
    return f"""<div style="background:#0a0a0a;color:#fff;border-radius:4mm;padding:4.6mm 5mm"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-weight:800;font-size:16pt;letter-spacing:-.04em">{name}</div>{money(price,was=was,size=26)}</div><div style="font-size:9.8pt;font-weight:600;color:#c9d0cb;margin-top:1.8mm;line-height:1.24">{line}</div><div style="margin-top:2.4mm;font-size:7.4pt;font-weight:700;color:#62e3ae">Example pages</div><div>{''.join(pc(p) for p in pages)}</div></div>"""
in3 = f"""<section class="p gn"><div style="transform:rotate(-3deg);transform-origin:left top">{W("A proper website from", 15, "#0a0a0a", -.03, "margin-bottom:1mm")}{W("£189.", 80, "#fff", -.07)}{W("Fixed. Agreed before we start.", 15, "#0a0a0a", -.04, "margin-top:2mm")}</div>
<div style="display:grid;gap:3.6mm;margin-top:7mm">
{plan('Launch','189','249','Up to 3 main pages. Live in 5 to 7 working days. 1 round of changes. Essential SEO.',['Home','Services','Contact'])}
{plan('Growth','489','649','Up to 10 pages. Live in 10 to 14 working days. 3 rounds of changes. Advanced SEO, business email, basic analytics.',['Home','About','Services','Gallery','Pricing','FAQ','Contact','+3 more'])}
</div>
<div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>Start with a short form.</b><span style="font-size:8.6pt">Scan, or call {PHONE}</span></div></div></section>"""

write(SLUG, "OneSimpleSite: websites for small businesses", flap, back, cvr, in1, in2, in3)
print("ok")
