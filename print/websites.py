"""Websites tri-fold v4: pain-led, one explosive price panel, plans as cards."""
import re
exec(open('barber.py').read().split('# ---------- FLAP')[0].replace('from lib import *','from lib import *').replace('SLUG = "barbers-salons"','SLUG = "websites"'))
M = lambda n: AS("marquee/" + n + ".webp")

# FLAP: objections a small-business owner actually has, answered
def obj(q, a):
    return f"""<div style="margin-top:10mm"><div style="font-weight:800;font-size:15.5pt;letter-spacing:-.04em;line-height:1.04">“{q}”</div>
<div style="display:flex;align-items:flex-start;gap:2.6mm;margin-top:2.4mm">{tk('check',6,'#62e3ae','#0a0a0a',3.2,.16)}<div style="font-weight:650;font-size:10.6pt;letter-spacing:-.02em;line-height:1.18;color:#62e3ae">{a}</div></div></div>"""
flap = f"""<section class="p dk2"><div class="m" style="font-size:30pt;line-height:.98">Still putting it <em>off?</em></div>
{obj("I haven't got the time.", "Fill in one short form. We do the rest.")}
{obj("I don't know what to write.", "We write it for you.")}
{obj("I don't want a surprise bill.", "Fixed price, agreed before we start.")}
{obj("Will it work on a phone?", "Built to work on every screen.")}
{obj("What if I don't like it?", "You see it before it goes live.")}
</section>"""

# BACK: steps, then contact
legal = legal_strip("Terms and conditions. Prices are correct at December 2026 and may change; a written price is agreed before any work begins. Launch and Growth packages are described at onesimplesite.co.uk. Example sites and photographs are illustrative. Full terms at onesimplesite.co.uk/terms.")
def stp(n, t, last=False):
    return f'<div style="display:flex;align-items:center;gap:4mm;padding:2.8mm 0;border-top:.3mm solid rgba(0,0,0,.2);{"border-bottom:.3mm solid rgba(0,0,0,.2);" if last else ""}"><b style="font-size:21pt;letter-spacing:-.05em;color:#0f7a55;width:7mm">{n}</b><span style="font-weight:800;font-size:12.6pt;letter-spacing:-.035em;line-height:1.08">{t}</span></div>'
back = f"""<section class="p pp">
<div class="m" style="font-size:26pt;line-height:.98">Ready? Tell us <em>about your business.</em></div>
<div style="margin-top:6mm;background:#0a0a0a;color:#fff;border-radius:4mm;padding:4mm;display:flex;gap:4mm;align-items:center">
<img src="{start_qr(SLUG)}" style="width:29mm;height:29mm;background:#fff;padding:1.6mm;border-radius:2mm">
<div><div style="font-weight:800;font-size:17pt;letter-spacing:-.04em;line-height:1">Start here.</div><div style="font-size:8.8pt;color:#c9d0cb;margin-top:1.8mm;line-height:1.25">Scan and fill in a short form. We reply with a plan and a written price.</div></div></div>
<div style="margin-top:5mm"><div style="font-weight:700;font-size:9pt;color:#0f7a55">Prefer to talk? Call or text</div><div style="font-weight:800;font-size:25pt;letter-spacing:-.05em;line-height:1.05">{PHONE}</div></div>
<div style="margin-top:6mm">{stp("1","You tell us about your business.")}{stp("2","We design and write your draft.")}{stp("3","You review it. Then it goes live.", True)}</div>
<div style="margin-top:auto;display:flex;justify-content:space-between;align-items:center;padding-top:4mm">{WM(WM_ON_LIGHT,6.4)}<span class="pill" style="background:var(--ink);color:#fff;padding:1.4mm 4mm;font-size:9pt">onesimplesite.co.uk</span></div>{legal}</section>"""

# COVER
def chip(n, t): return f'<div style="display:flex;align-items:center;gap:1.6mm;background:#fff;border-radius:99mm;padding:1mm 2.6mm 1mm 1.2mm;font-weight:800;font-size:8.4pt;white-space:nowrap;letter-spacing:-.03em">{tk(n,5,"#0a0a0a","#62e3ae",2.4,.2)}{t}</div>'
cvr = f"""<section class="p" style="background:#26b07d;color:#0a0a0a;padding:12mm 11mm">
<div>{WM(IMG("wordmark-cream.svg"),6)}</div>
<div style="margin-top:9mm">{W("For UK small businesses", 12, "#0a0a0a", -.02, "margin-bottom:3mm")}{W("They Googled you.", 22, "#0a0a0a", -.05, "margin-bottom:1mm")}{W("Nothing.", 56, "#fff", -.07, "margin-top:1mm")}</div>
<div class="s" style="font-size:11.2pt;margin-top:4mm;line-height:1.12">A website designed, written and built for you.</div>
<div style="display:flex;gap:1.2mm;margin-top:4mm">{chip('pen-line','Done for you')}{chip('pound-sterling','Fixed price')}{chip('clock','Live in days')}</div>
<div style="position:absolute;left:-7mm;bottom:12mm;width:56mm;height:66mm;border-radius:5mm;border:1.4mm solid #fff;background:url('{AS("photo/mechanic.webp")}') 50% 30%/cover;transform:rotate(-6deg);box-shadow:0 4mm 8mm rgba(0,0,0,.3)"></div>
<div style="position:absolute;right:10mm;bottom:8mm">{tilt(phone(M('fixnow-mechanics-m'),40), rz=6)}</div>
<div style="position:absolute;left:3mm;top:114mm;width:26mm;height:26mm;border-radius:50%;background:#0a0a0a;color:#fff;display:flex;align-items:center;justify-content:center;text-align:center;font-weight:800;font-size:10pt;line-height:1.05;letter-spacing:-.03em;transform:rotate(-9deg);box-shadow:0 2mm 5mm rgba(0,0,0,.3)">From<br>£189</div>
</section>"""

# INSIDE 1: the price is the hook
in1 = f"""<section class="p pp"><div style="transform:rotate(-3deg);transform-origin:left top">{W("A proper website from", 16, "#0a0a0a", -.03, "margin-bottom:1mm")}{W("£189.", 80, GD)}{W("Fixed. Agreed upfront.", 22, "#0a0a0a", -.05, "margin-top:1.5mm")}</div>
<div class="s" style="font-size:13pt;margin-top:4mm;line-height:1.12">Designed around your business, then written for you.</div>
<div style="position:relative;flex:1;margin-top:3mm">
<div style="position:absolute;left:-6mm;top:4mm">{tilt(laptop(lt_crop(M('true-to-detail-d'),.0,.0,1.0), 84), rz=-3)}</div>
<div style="position:absolute;right:-1mm;bottom:2mm">{tilt(phone(M('stonebridge-m'),44), rz=5)}</div></div></section>"""

# INSIDE 2: enquiries
in2 = f"""<section class="p dk"><div class="m" style="font-size:29pt;line-height:1">Enquiries land <em>in your inbox.</em></div>
<div class="s" style="font-size:13pt;margin-top:4mm;line-height:1.12">Customers fill in the form. You get the email.</div>
<div style="position:relative;flex:1;margin-top:3mm"><div style="position:absolute;right:-6mm;top:6mm">{tilt(laptop(lt_crop(M('readysold-d'),.0,.0,1.0), 88), rz=3)}</div>
<div style="position:absolute;left:-1mm;bottom:2mm">{tilt(phone(M('brightlearn-m'),46), rz=-4)}</div></div></section>"""

# INSIDE 3: two plans
def li(t): return f'<div style="display:flex;gap:2mm;align-items:center;margin-top:1.8mm"><i style="display:block;flex:none;width:4.2mm;height:4.2mm">{lucide("circle-check","#26b07d",2.6)}</i><span style="font-size:8.8pt;font-weight:650;letter-spacing:-.015em">{t}</span></div>'
def plan(name, price, was, items):
    return f"""<div style="background:#0a0a0a;color:#fff;border-radius:4mm;padding:4mm 4.4mm"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-weight:800;font-size:15pt;letter-spacing:-.04em">{name}</div>{money(price,was=was,size=30)}</div>{''.join(li(i) for i in items)}</div>"""
in3 = f"""<section class="p gn"><div class="m" style="font-size:29pt;line-height:.98">Pick a plan. <span style="color:#fff">The price is fixed.</span></div>
<div style="display:grid;gap:3.4mm;margin-top:6mm">
{plan('Launch','189','249',['Up to 3 main pages','Live in 5 to 7 working days','Enquiry form to your inbox','Essential SEO','1 round of changes'])}
{plan('Growth','489','649',['Up to 10 pages','Live in 10 to 14 working days','Advanced on-page SEO','Business email set up','Basic analytics','3 rounds of changes'])}
</div>
<div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>Start with a short form.</b><span style="font-size:8.6pt">Scan, or call {PHONE}</span></div></div></section>"""

write(SLUG, "OneSimpleSite: websites for small businesses", flap, back, cvr, in1, in2, in3)
print("ok")
