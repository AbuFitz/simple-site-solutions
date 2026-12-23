"""Websites tri-fold v13 (Brochure Studio rebuild): photo cover, real client proof, drawn components, ink + bone + green."""
from studio import *
SLUG = "websites"
INK="#0b0d0c"; INK2="#161a18"; BONE="#f4f2ec"; G="#26b07d"; GL="#62e3ae"; GD="#0f7a55"; MUTE="#a9b3ad"
M = lambda n: AS("marquee/" + n + ".webp")
START,_ = styled_qr("https://onesimplesite.co.uk/start?c=w", fg=INK, bg="#ffffff", ecc="q")
def H(txt, pt=29, color="inherit", extra=""): return f'<div style="font-weight:800;font-size:{pt}pt;line-height:.97;letter-spacing:-.045em;color:{color};{extra}">{txt}</div>'
def chip(ic, t): return f'<div style="display:flex;align-items:center;gap:1.4mm;background:rgba(11,13,12,.62);border:.25mm solid rgba(255,255,255,.28);border-radius:99mm;padding:.8mm 2.2mm .8mm 1mm;font-weight:800;font-size:7.6pt;white-space:nowrap;color:#fff"><i style="display:block;width:5mm;height:5mm;border-radius:50%;background:{G};padding:1mm">{lucide(ic,INK,2.6)}</i>{t}</div>'

# ---------------- COVER ----------------
cover = f"""<section class="p" style="padding:0;background:{INK};color:#fff">
<div style="position:absolute;inset:0;background:url({IMG('people/p7154641.jpg')}) 64% 35%/cover"></div>
<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(11,13,12,.7) 0,rgba(11,13,12,0) 28%,rgba(11,13,12,0) 40%,rgba(11,13,12,.95) 76%)"></div>
<div style="position:absolute;left:11mm;top:12mm">{WM(WM_ON_DARK,6)}</div>
<div style="position:absolute;right:8mm;top:9mm;width:20mm;height:20mm;border-radius:50%;background:{G};color:{INK};display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:8.6pt;line-height:1.05;letter-spacing:-.03em;transform:rotate(9deg)">From<br>£189</div>
<div style="position:absolute;left:11mm;right:11mm;bottom:13mm">
<div style="font-weight:800;font-size:13pt;letter-spacing:-.03em;color:#fff">Before they ring you, they</div>
{big("look you up.",40,GL,-.06,"margin-top:2mm")}
<div style="font-size:11pt;font-weight:600;letter-spacing:-.02em;line-height:1.2;margin-top:5mm;color:{BONE}">We design, write and build your website. You fill in one short form.</div>
<div style="display:flex;gap:1mm;margin-top:4.4mm">{chip('pen-line','Done for you')}{chip('pound-sterling','Fixed price')}{chip('clock','Live in days')}</div>
</div></section>"""

# ---------------- FLAP: proof ----------------
def proof(img, name, trade, extra=""):
    return f"""<div style="display:flex;gap:4.4mm;align-items:center;background:{INK2};border:.3mm solid #2b312e;border-radius:4mm;padding:4mm;margin-top:4.6mm"><div style="flex:none;{extra}">{tilt(phone(M(img),29), rz=0)}</div><div><div style="font-weight:800;font-size:13.5pt;letter-spacing:-.04em;line-height:1.02">{name}</div><div style="font-size:9pt;font-weight:600;color:{MUTE};margin-top:1.4mm;line-height:1.25">{trade}</div><div style="margin-top:2.6mm;display:inline-block;background:{G};color:{INK};border-radius:99mm;padding:.7mm 2.6mm;font-weight:800;font-size:7.4pt">Live website</div></div></div>"""
flap = f"""<section class="p" style="background:{INK};color:#fff">
{H("Already live for <span style='color:"+GL+"'>local businesses.</span>", 27)}
{proof('fixnow-mechanics-m','FixNow Mechanics','Mobile mechanic serving Hertfordshire and beyond.')}
{proof('true-to-detail-m','True to Detail','Mobile car valeting, delivered to your driveway.')}
<div style="margin-top:auto;font-weight:700;font-size:9.6pt;letter-spacing:-.02em;line-height:1.25;color:{BONE}">Both designed, written and built by OneSimpleSite.</div></section>"""

# ---------------- BACK ----------------
def step(n, t, sub): return f'<div style="display:flex;gap:4mm;align-items:flex-start;padding:3.4mm 0;border-top:.3mm solid rgba(11,13,12,.22)"><b style="font-size:24pt;letter-spacing:-.06em;line-height:.9;color:{GD};width:7mm;flex:none">{n}</b><div><div style="font-weight:800;font-size:12pt;letter-spacing:-.035em;line-height:1.05">{t}</div><div style="font-size:9pt;font-weight:600;color:#3d443f;margin-top:.8mm;line-height:1.22">{sub}</div></div></div>'
legal = legal_strip("Terms and conditions. Prices are correct at December 2026 and may change; a written price is agreed before any work begins. Launch and Growth are described at onesimplesite.co.uk. Example sites and photographs are illustrative. Full terms at onesimplesite.co.uk/terms.")
back = f"""<section class="p" style="background:{BONE};color:{INK}">
{H("Form in.<br><span style='color:"+GD+"'>Website out.</span>", 27)}
<div style="margin-top:5mm">{step(1,"Tell us about your business.","A short form. A few minutes.")}{step(2,"We design and write your draft.","Built around your colours and photos. We write the wording.")}{step(3,"You review it. Then it goes live.","Launch: 5 to 7 working days. Growth: 10 to 14.")}<div style="border-top:.3mm solid rgba(11,13,12,.22)"></div></div>
<div style="margin-top:5mm;background:{INK};color:#fff;border-radius:4mm;padding:3.6mm;display:flex;gap:4mm;align-items:center"><div style="flex:none;width:32mm;background:#fff;border-radius:2mm;padding:.5mm"><img src="{START}" style="display:block;width:100%"></div><div><div style="font-weight:800;font-size:15pt;letter-spacing:-.04em;line-height:1.02">Start now.</div><div style="font-size:8.6pt;color:{MUTE};margin-top:1.4mm;line-height:1.25">Scan and fill in the short form. We come back to you with a written price.</div></div></div>
<div style="margin-top:4mm;font-size:8.6pt;font-weight:700;color:{GD}">Prefer to talk? Call or text</div>
<div style="font-weight:800;font-size:23pt;letter-spacing:-.05em;line-height:1;margin-top:.4mm">{PHONE}</div>
<div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding-top:3mm">{WM(WM_ON_LIGHT,6.2)}<span style="background:{INK};color:#fff;border-radius:99mm;padding:1.3mm 3.6mm;font-weight:800;font-size:8.6pt">onesimplesite.co.uk</span></div>
{legal}</section>"""

# ---------------- INSIDE 1 ----------------
in1 = f"""<section class="p" style="background:{BONE};color:{INK}">
{H("Whatever you sell,<br><span style='color:"+GD+"'>we build the site.</span>", 23.5)}
<div style="font-size:10.4pt;font-weight:600;letter-spacing:-.02em;line-height:1.22;margin-top:3.4mm;color:#2c332e">Mechanics, valeters, tutors, shops. Each site is designed around the business.</div>
<div style="position:relative;margin-top:5mm">{photo('p8470679.jpg','100%',88,'50% 40%',3)}
<div style="position:absolute;right:-2mm;bottom:-24mm">{tilt(phone(M('true-to-detail-m'),40), rz=4)}</div></div>
</section>"""

# ---------------- INSIDE 2 ----------------
def lbl(ic, t): return f'<div style="display:flex;align-items:center;gap:2.2mm;background:{INK2};border:.25mm solid #2b312e;border-radius:3mm;padding:2.2mm 2.6mm">{token(lucide(ic,INK,2.4),6.6,G,.2)}<span style="font-weight:800;font-size:8.8pt;letter-spacing:-.025em;line-height:1.05">{t}</span></div>'
def chk(t): return f'<div style="display:flex;gap:2.4mm;align-items:center;padding:2.3mm 0;border-top:.3mm solid #2b312e"><i style="display:block;flex:none;width:5mm;height:5mm">{lucide("circle-check",GL,2.6)}</i><span style="font-weight:700;font-size:10pt;letter-spacing:-.02em">{t}</span></div>'
in2 = f"""<section class="p" style="background:{INK};color:#fff">
{H("A website that&#8217;s <span style='color:"+GL+"'>ready for customers.</span>", 27)}
<div style="position:relative;height:64mm;margin-top:6mm"><div style="position:absolute;left:-6mm;top:0">{tilt(laptop(lt_crop(M('true-to-detail-d'),0,0,1.0),92), rz=-2)}</div></div>
<div style="display:grid;grid-template-columns:1fr 1fr;gap:2.4mm;margin-top:4mm">{lbl('pen-line','Wording written for you')}{lbl('inbox','Enquiries to your inbox')}{lbl('smartphone','Works on every screen')}{lbl('search','Search basics set up')}</div>
<div style="margin-top:7mm">{chk("Changes included after your first draft")}{chk("Business email set up (Growth)")}{chk("Basic analytics (Growth)")}</div></section>"""

# ---------------- INSIDE 3 ----------------
def pc(t): return f'<span style="display:inline-block;background:#1d211e;border:.25mm solid #333a35;border-radius:99mm;padding:.7mm 2.2mm;font-size:7.6pt;font-weight:700;margin:.7mm .5mm 0 0">{t}</span>'
def plan(name, price, was, line, pages):
    return f"""<div style="background:{INK};color:#fff;border-radius:4mm;padding:4.6mm 5mm"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-weight:800;font-size:16pt;letter-spacing:-.04em">{name}</div>{money(price,was=was,size=26)}</div><div style="font-size:9.8pt;font-weight:600;color:#c9d0cb;margin-top:1.8mm;line-height:1.24">{line}</div><div style="margin-top:2.4mm;font-size:7.4pt;font-weight:700;color:{GL}">Example pages</div><div>{''.join(pc(p) for p in pages)}</div></div>"""
in3 = f"""<section class="p" style="background:{G};color:{INK}"><div style="transform:rotate(-3deg);transform-origin:left top">{big("Websites from",15,INK,-.03,"margin-bottom:1mm")}{big("£189.",80,"#fff",-.07)}{big("Priced in writing first.",15,INK,-.04,"margin-top:2mm")}</div>
<div style="display:grid;gap:3.6mm;margin-top:7mm">
{plan('Launch','189','249','Up to 3 main pages. Live in 5 to 7 working days. 1 round of changes. Essential SEO.',['Home','Services','Contact'])}
{plan('Growth','489','649','Up to 10 pages. Live in 10 to 14 working days. 3 rounds of changes. Advanced SEO, business email, basic analytics.',['Home','About','Services','Gallery','Pricing','FAQ','Contact','+3 more'])}
</div>
<div style="margin-top:auto;background:{INK};color:#fff;border-radius:4mm;padding:3.6mm;display:flex;gap:4mm;align-items:center"><div style="flex:none;width:28mm;background:#fff;border-radius:2mm;padding:.5mm"><img src="{START}" style="display:block;width:100%"></div><div><div style="font-weight:800;font-size:13pt;letter-spacing:-.04em;line-height:1.04">Start with a short form.</div><div style="font-size:8.4pt;color:{MUTE};margin-top:1.2mm">Scan, or call {PHONE}</div></div></div></section>"""

write(SLUG, "OneSimpleSite websites for small businesses", flap, back, cover, in1, in2, in3)
print("ok")
