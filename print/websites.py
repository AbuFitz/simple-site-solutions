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
def grey(w1,w2): return f'<div style="padding:2.4mm 3.2mm;opacity:.55"><div style="height:1.6mm;width:30%;background:#cfcbc1;border-radius:1mm"></div><div style="height:2.4mm;width:{w1}%;background:#9aa3ff;border-radius:1mm;margin-top:1.4mm"></div><div style="height:1.6mm;width:{w2}%;background:#d8d5cc;border-radius:1mm;margin-top:1.4mm"></div></div>'
serp = f"""<div style="position:absolute;left:8mm;right:8mm;bottom:9mm"><div style="background:#fff;color:#0a0a0a;border-radius:4mm;box-shadow:0 4mm 9mm rgba(0,0,0,.55);overflow:hidden">
<div style="display:flex;align-items:center;gap:2.4mm;margin:3mm 3mm 2mm;background:#efebe3;border-radius:99mm;padding:2.2mm 3.4mm"><i style="display:block;width:4.4mm;height:4.4mm;flex:none">{lucide('search','#0a0a0a',2.4)}</i><span style="font-weight:700;font-size:9.6pt;letter-spacing:-.02em">mobile mechanic near me</span></div>
<div style="margin:0 3mm;border:.5mm solid #26b07d;background:#effaf5;border-radius:3mm;padding:2.6mm 3mm;display:flex;gap:3mm;align-items:flex-start">
<div style="flex:1;min-width:0"><div style="font-size:6.8pt;color:#0f7a55;font-weight:700">fixnowmechanics.co.uk</div><div style="font-weight:800;font-size:10.2pt;letter-spacing:-.025em;color:#1a3fd1;line-height:1.08;margin-top:.6mm">FixNow Mechanics | Mobile Mechanic, Hertfordshire</div><div style="font-size:7.8pt;font-weight:600;color:#3a403c;line-height:1.2;margin-top:1mm">Car trouble? We bring the garage to your driveway. No trip needed.</div></div>
<img src="{M('fixnow-mechanics-m')}" style="width:15mm;height:21mm;object-fit:cover;object-position:top;border-radius:2mm;flex:none;border:.3mm solid #cfcbc1"></div>
<div style="margin:1.6mm 3mm 0;display:inline-block;background:#26b07d;color:#0a0a0a;border-radius:99mm;padding:.7mm 2.6mm;font-weight:800;font-size:7.4pt">A site we built</div>
{grey(62,80)}{grey(48,70)}</div>
<div style="text-align:center;margin-top:3mm;font-weight:800;font-size:10.4pt;letter-spacing:-.03em;color:#fff">Make sure it is <span style="color:#62e3ae">your site they find.</span></div></div>"""
cvr = f"""<section class="p" style="background:#0a0a0a;color:#fff;padding:12mm 11mm">
<div>{WM(WM_ON_DARK,6)}</div>
<div style="margin-top:12mm">{W("Before they ring you, they", 13.5, "#fff", -.02, "margin-bottom:3mm")}{W("look", 70, "#fff", -.07)}{W("you up.", 62, "#26b07d", -.07, "margin-top:1mm")}</div>
<div style="font-size:11.4pt;font-weight:650;letter-spacing:-.02em;line-height:1.16;margin-top:5mm;color:#e8e6df">A proper website, designed, written and built for you. You fill in one form.</div>
<div style="display:flex;gap:1mm;margin-top:4mm">{dchip('pen-line','Done for you')}{dchip('pound-sterling','Fixed price')}{dchip('clock','Live in days')}</div>
{serp}
<div style="position:absolute;right:8mm;top:8mm;width:20mm;height:20mm;border-radius:50%;background:#26b07d;color:#0a0a0a;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:8.6pt;line-height:1.05;letter-spacing:-.03em;transform:rotate(9deg);box-shadow:0 2mm 5mm rgba(0,0,0,.4)">From<br>£189</div>
</section>"""

# ---------- FLAP (dark): what owners say, what we say back (from the research) ----------
def frame(img, label, side):
    pos = "margin-left:auto" if side=="r" else ""
    return f"""<div style="width:54mm;{pos};margin-top:3.6mm"><div style="background:#fff;border-radius:2.4mm;overflow:hidden;box-shadow:0 2mm 5mm rgba(0,0,0,.28)"><div style="height:4.4mm;background:#e9e6de;display:flex;gap:1.1mm;align-items:center;padding-left:2mm"><i style="width:1.3mm;height:1.3mm;border-radius:50%;background:#bbb"></i><i style="width:1.3mm;height:1.3mm;border-radius:50%;background:#bbb"></i><i style="width:1.3mm;height:1.3mm;border-radius:50%;background:#bbb"></i></div><img src="{img}" style="display:block;width:100%;aspect-ratio:16/10;object-fit:cover;object-position:top"></div><div style="display:inline-block;margin-top:1.4mm;background:#0a0a0a;color:#fff;border-radius:99mm;padding:.8mm 2.8mm;font-weight:800;font-size:8pt;letter-spacing:-.02em">{label}</div></div>"""
flap = f"""<section class="p dk2" style="background:#26b07d;color:#0a0a0a"><div class="m" style="font-size:28pt;line-height:.98">Built by us.<br><em style="color:#fff">Like yours.</em></div>
<div style="margin-top:1mm">{frame(M('readysold-d'),'Car selling service','l')}{frame(M('graceful-divine-melts-d'),'Handmade shop','r')}{frame(M('pokepiece-tcg-d'),'Online store','l')}</div>
<div style="margin-top:auto;font-weight:800;font-size:11pt;letter-spacing:-.03em;line-height:1.1">Each one designed and written for the business it belongs to.</div>
</section>"""

# ---------- BACK (beige): what happens after you scan ----------
legal = legal_strip("Terms and conditions. Prices are correct at December 2026 and may change; a written price is agreed before any work begins. Launch and Growth are described at onesimplesite.co.uk. Example sites and photographs are illustrative. Full terms at onesimplesite.co.uk/terms.")
def stp(n, t, s, last=False):
    return f'<div style="display:flex;align-items:flex-start;gap:4mm;padding:3mm 0;border-top:.3mm solid rgba(0,0,0,.2);{"border-bottom:.3mm solid rgba(0,0,0,.2);" if last else ""}"><b style="font-size:22pt;letter-spacing:-.05em;color:#0f7a55;width:7mm;line-height:1">{n}</b><div><div style="font-weight:800;font-size:12.4pt;letter-spacing:-.035em;line-height:1.06">{t}</div><div style="font-size:8.6pt;font-weight:600;color:#444;margin-top:.8mm;line-height:1.2">{s}</div></div></div>'
back = f"""<section class="p pp">
<div class="m" style="font-size:27pt;line-height:.98">How it works. <em>Three steps.</em></div>
<div style="margin-top:5mm">{stp("1","Tell us about your business.","A short form. A few minutes.")}{stp("2","We design and write your draft.","Your colours, your wording, your photos.")}{stp("3","You review it. Then it goes live.","Launch: 5 to 7 working days. Growth: 10 to 14.", True)}</div>
<div style="margin-top:5mm;background:#0a0a0a;color:#fff;border-radius:4mm;padding:4mm;display:flex;gap:4mm;align-items:center">
<img src="{start_qr(SLUG)}" style="width:27mm;height:27mm;background:#fff;padding:1.6mm;border-radius:2mm">
<div><div style="font-weight:800;font-size:16pt;letter-spacing:-.04em;line-height:1">Start now.</div><div style="font-size:8.6pt;color:#c9d0cb;margin-top:1.6mm;line-height:1.25">Scan and fill in the short form. We come back to you with a written price.</div></div></div>
<div style="margin-top:4.5mm"><div style="font-weight:700;font-size:9pt;color:#0f7a55">Or call or text</div><div style="font-weight:800;font-size:24pt;letter-spacing:-.05em;line-height:1.05">{PHONE}</div></div>
<div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding-top:3mm">{WM(WM_ON_LIGHT,6.4)}<span class="pill" style="background:var(--ink);color:#fff;padding:1.4mm 4mm;font-size:9pt">onesimplesite.co.uk</span></div>{legal}</section>"""

# ---------- INSIDE 1: proof across trades ----------
def lab(t): return f'<div style="text-align:center;font-weight:800;font-size:9pt;letter-spacing:-.02em;margin-top:2mm">{t}</div>'
def cap(t, sub): return f'<div style="text-align:center;width:27mm"><div style="font-weight:800;font-size:8.6pt;letter-spacing:-.02em;line-height:1.05">{t}</div><div style="font-size:7pt;font-weight:600;color:#555;margin-top:.4mm">{sub}</div></div>'
in1 = f"""<section class="p pp"><div class="m" style="font-size:29pt;line-height:.98">Whatever you sell, <em>we build the site.</em></div>
<div class="s" style="font-size:12.2pt;margin-top:3.5mm;line-height:1.12">Each one looks like its own business: your colours, your photos, your words.</div>
<div style="position:relative;flex:1;margin-top:2mm">
<div style="position:absolute;left:-8mm;top:30mm">{tilt(phone(M('brightlearn-m'),42), rz=-8)}</div>
<div style="position:absolute;right:-8mm;top:30mm">{tilt(phone(M('true-to-detail-m'),42), rz=8)}</div>
<div style="position:absolute;left:16mm;top:0">{tilt(phone(M('wedsent-m'),46), rz=0)}</div></div>
<div style="display:flex;justify-content:space-between;padding-top:2mm">{cap("Online tutoring","Calm and clear")}{cap("Wedding invitations","Dark and dramatic")}{cap("Mobile valeting","Bold and direct")}</div></section>"""

# ---------- INSIDE 2: what you are spared ----------
def lbl(ic, t): return f'<div style="display:flex;align-items:center;gap:2.2mm;background:#1d211e;border:.25mm solid #333a35;border-radius:3mm;padding:2.2mm 2.6mm">{tk(ic,6.4,"#26b07d","#0a0a0a",2.4,.2)}<span style="font-weight:800;font-size:8.8pt;letter-spacing:-.025em;line-height:1.05">{t}</span></div>'
def chk(t): return f'<div style="display:flex;gap:2.4mm;align-items:center;padding:2.3mm 0;border-top:.3mm solid #2c322e"><i style="display:block;flex:none;width:5mm;height:5mm">{lucide("circle-check","#62e3ae",2.6)}</i><span style="font-weight:700;font-size:10pt;letter-spacing:-.02em">{t}</span></div>'
in2 = f"""<section class="p dk"><div class="m" style="font-size:29pt;line-height:.98">A website that&#8217;s <em>ready for customers.</em></div>
<div style="position:relative;height:60mm;margin-top:5mm"><div style="position:absolute;left:-6mm;top:0">{tilt(laptop(lt_crop(M('true-to-detail-d'),.0,.0,1.0), 92), rz=-2)}</div></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:2.4mm;margin-top:3mm">{lbl('pen-line','Wording written for you')}{lbl('inbox','Enquiries to your inbox')}{lbl('smartphone','Works on every screen')}{lbl('search','Set up to be found')}</div>
<div style="margin-top:4mm">{chk("Design built around your brand")}{chk("A draft to review before it goes live")}{chk("Business email set up (Growth)")}{chk("Changes included after your first draft")}</div>
</section>"""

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
