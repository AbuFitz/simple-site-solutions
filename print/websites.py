"""Websites tri-fold v2: real client sites in browser and phone frames."""
from lib import *
SLUG = "websites"
M = lambda n: AS("marquee/" + n + ".webp")
flap = f"""<section class="p dk2">
 <p class="cap">How it works</p>
 <h2 class="h" style="margin:3mm 0 6mm">Four steps. <em>No jargon.</em></h2>
 {feat('pen','Tell us about your business','A short form.')}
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
 <div style="position:absolute;left:11mm;top:98mm">{desk(M('stonebridge-d'),78,'yourbusiness.co.uk')}</div>
 <div style="position:absolute;right:8mm;top:112mm">{phone(M('fixnow-mechanics-m'),38)}</div>
</section>"""
in1 = f"""<section class="p pp">
 <p class="cap">1 · Designed around you</p>
 <h2 class="h" style="margin-top:3mm">A site that <em>looks the part.</em></h2>
 {stage(desk(M('true-to-detail-d'),70,'yourbusiness.co.uk'), phone(M('stonebridge-m'),36))}
 <div style="margin-top:auto">
  {feat('page','Design around your business','Your colours, images and layout.')}
  {feat('pen','Wording written for you','We turn your notes into clear copy.')}
  {feat('phone','Right on every screen','Phone, tablet and desktop.')}
 </div>
</section>"""
in2 = f"""<section class="p dk">
 <p class="cap">2 · Built to be found</p>
 <h2 class="h" style="margin-top:3mm">Found. <em>Then contacted.</em></h2>
 {stage(desk(M('readysold-d'),70,'yourbusiness.co.uk'), phone(M('brightlearn-m'),36), flip=True)}
 <div style="margin-top:auto">
  {feat('mail','An enquiry form that works','Straight to your inbox.')}
  {feat('search','Essential SEO','Titles, descriptions and a sitemap.')}
  {feat('bolt','Fast to load','Speed optimised, cookie controls included.')}
 </div>
</section>"""
in3 = f"""<section class="p gn">
 <p class="cap">Pricing</p>
 <h2 class="h" style="margin-top:3mm">Fixed prices. <br>Agreed up front.</h2>
 <div style="margin-top:6mm;display:grid;gap:3mm">
  <div class="chip"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:13pt">Launch</b>{money('189',was='249',size=30)}</div><span style="display:block;margin-top:1.4mm">Up to 3 main pages. Live in 5 to 7 working days. 1 revision round.</span></div>
  <div class="chip"><div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:13pt">Growth</b>{money('489',was='649',size=30)}</div><span style="display:block;margin-top:1.4mm">Up to 10 pages, advanced on-page SEO, business email setup and basic analytics. 10 to 14 working days. 3 revision rounds.</span></div>
 </div>
 <div style="margin-top:4mm">
  {feat('page','Design and wording','Built around your business.')}
  {feat('mail','Enquiry form and contact links','Easy for customers to reach you.')}
 </div>
 <div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>Scan to get started</b><span>Or call {PHONE}</span></div></div>
 <p style="font-size:7.2pt;margin-top:2.6mm;color:#0a2a1e">Prices as at December 2026.</p>
</section>"""
write(SLUG, "OneSimpleSite: websites for small businesses", flap, back, cover, in1, in2, in3)
print("ok")
