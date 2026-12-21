"""Websites tri-fold v2: real client sites in browser and phone frames."""
from lib import *
SLUG = "websites"
M = lambda n: AS("marquee/" + n + ".webp")
flap = f"""<section class="p dk2">
 <p class="cap">How it works</p>
 <h2 class="h" style="margin:3mm 0 6mm">Four steps. <em>No jargon.</em></h2>
 {feat('pen','Tell us about your business','A short form. Five minutes.')}
 {feat('page','We build your draft','Design and wording, done for you.')}
 {feat('mail','You review it','Ask for changes until it is right.')}
 {feat('bolt','It goes live','Customers can find you and get in touch.')}
 <div style="margin-top:auto;background:var(--acc);color:var(--ink);border-radius:3mm;padding:4mm 4.4mm"><b style="font-size:13pt;letter-spacing:-.03em;display:block">Fixed prices, up front.</b><span style="font-size:9pt;color:#0a2a1e">Launch £189. Growth £489. Agreed before work begins.</span></div>
</section>"""
back = back_panel(SLUG, "Let's build <em>yours.</em>", "Tell us about your business. We reply with a clear plan and a written price.")
cover = f"""<section class="p dk" style="padding:0;background:radial-gradient(120% 60% at 80% 100%,rgba(38,176,125,.38),transparent 62%),#0a0a0a">
 <div style="position:absolute;left:11mm;top:13mm">{WM(WM_ON_DARK,7)}</div>
 <div style="position:absolute;left:11mm;right:11mm;top:30mm">
  <p class="cap">Websites for UK small businesses</p>
  <h1 class="h" style="font-size:36pt;margin-top:3.4mm">A website that gets <em>customers to call.</em></h1>
 </div>
 <div style="position:absolute;left:18mm;top:100mm">{desk(M('stonebridge-d'),88,'yourbusiness.co.uk')}</div>
 <div style="position:absolute;left:9mm;top:120mm">{phone(M('fixnow-mechanics-m'),37)}</div>
 <div style="position:absolute;left:54mm;top:136mm">{phone(M('true-to-detail-m'),30)}</div>
</section>"""
in1 = f"""<section class="p pp">
 <p class="cap">1 · Designed around you</p>
 <h2 class="h" style="margin-top:3mm">A site that <em>looks the part.</em></h2>
 <div style="position:relative;margin:7mm -3mm 0 -3mm;height:84mm">
  <div style="position:absolute;right:0;top:0">{desk(M('true-to-detail-d'),66,'yourbusiness.co.uk')}</div>
  <div style="position:absolute;left:0;top:18mm">{phone(M('stonebridge-m'),30)}</div>
  <div style="position:absolute;right:6mm;top:44mm">{phone(M('brightlearn-m'),25)}</div>
 </div>
 <div style="margin-top:auto">
  {feat('page','Design around your business','Your colours, images and layout.')}
  {feat('pen','Wording written for you','We turn your notes into clear copy.')}
  {feat('phone','Right on every screen','Phone, tablet and desktop.')}
 </div>
</section>"""
in2 = f"""<section class="p dk">
 <p class="cap">2 · Built to be found</p>
 <h2 class="h" style="margin-top:3mm">Customers find you. <em>Then get in touch.</em></h2>
 <div style="position:relative;margin:7mm -3mm 0 -3mm;height:84mm">
  <div style="position:absolute;left:0;top:0">{desk(M('readysold-d'),66,'yourbusiness.co.uk')}</div>
  <div style="position:absolute;right:0;top:18mm">{phone(M('wedsent-m'),30)}</div>
  <div style="position:absolute;left:4mm;top:44mm">{phone(M('arf-mods-m'),25)}</div>
 </div>
 <div style="margin-top:auto">
  {feat('mail','An enquiry form that works','Straight to your inbox.')}
  {feat('search','Essential SEO','Titles, descriptions and a sitemap.')}
  {feat('bolt','Fast to load','Speed optimised, cookie controls included.')}
 </div>
</section>"""
in3 = f"""<section class="p gn">
 <p class="cap">Pricing</p>
 <h2 class="h" style="margin-top:3mm">Two packages. <br>Fixed prices.</h2>
 <div style="margin-top:6mm;display:grid;gap:3mm">
  <div class="chip"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:13pt">Launch</b><b style="font-size:20pt;letter-spacing:-.04em">£189</b></div><span>Up to 3 main pages. Live in 5 to 7 working days. 1 revision round.</span></div>
  <div class="chip"><div style="display:flex;justify-content:space-between;align-items:baseline"><b style="font-size:13pt">Growth</b><b style="font-size:20pt;letter-spacing:-.04em">£489</b></div><span>Up to 10 pages. Advanced on-page SEO, business email setup and basic analytics. 10 to 14 working days. 3 revision rounds.</span></div>
 </div>
 <p class="cap" style="margin:7mm 0 1mm">Every site includes</p>
 {feat('page','Design and wording','Built around your business.')}
 {feat('mail','Enquiry form and contact links','Easy for customers to reach you.')}
 <div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>Tell us about your business</b><span>Scan, or call {PHONE}</span></div></div>
 <p style="font-size:7.2pt;margin-top:2.6mm;color:#0a2a1e">Prices as at December 2026.</p>
</section>"""
write(SLUG, "OneSimpleSite: websites for small businesses", flap, back, cover, in1, in2, in3)
print("ok")
