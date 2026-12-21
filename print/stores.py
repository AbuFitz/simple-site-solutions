"""Online stores tri-fold v2: the real storefronts and the real dashboard."""
from lib import *
SLUG = "online-stores"
M = lambda n: AS("marquee/" + n + ".webp"); C = lambda n: AS("commerce/" + n + ".webp")
flap = f"""<section class="p dk2">
 <p class="cap">What is included</p>
 <h2 class="h" style="margin:3mm 0 6mm">Everything to <em>start selling.</em></h2>
 {feat('bag','A storefront for your brand','Designed around what you sell.')}
 {feat('chart','A dashboard you run it from','Orders, products and stock.')}
 {feat('card','Payments set up','Card payments through Stripe.')}
 {feat('truck','Delivery set up','Rates and rules ready to go.')}
 {feat('lock','Hosting and updates','Looked after for you.')}
</section>"""
back = back_panel(SLUG, "Ready to <em>sell online?</em>", "Tell us what you sell. We send a clear plan and a written price.")
cover = f"""<section class="p dk" style="padding:0;background:radial-gradient(120% 60% at 80% 100%,rgba(38,176,125,.38),transparent 62%),#0a0a0a">
 <div style="position:absolute;left:11mm;top:13mm">{WM(WM_ON_DARK,7)}</div>
 <div style="position:absolute;left:11mm;right:11mm;top:30mm">
  <p class="cap">Online stores</p>
  <h1 class="h" style="font-size:36pt;margin-top:3.4mm">Your own store. <em>Run from your phone.</em></h1>
 </div>
 <div style="position:absolute;left:11mm;top:98mm">{desk(C('d-overview'),78,'dashboard')}</div>
 <div style="position:absolute;right:8mm;top:112mm">{phone(C('m-orders'),38)}</div>
</section>"""
in1 = f"""<section class="p pp">
 <p class="cap">1 · Your storefront</p>
 <h2 class="h" style="margin-top:3mm">A store that <em>sells for you.</em></h2>
 {stage(desk(M('pokepiece-tcg-d'),70,'yourstore.co.uk'), phone(M('graceful-divine-melts-m'),36))}
 <div style="margin-top:auto">
  {feat('bag','Designed around your brand','Not a template with your logo on.')}
  {feat('card','A proper checkout','Card payments, ready to go.')}
  {feat('phone','Right on every phone','Built for the screen in their hand.')}
 </div>
</section>"""
in2 = f"""<section class="p dk">
 <p class="cap">2 · Your dashboard</p>
 <h2 class="h" style="margin-top:3mm">Run it from <em>anywhere.</em></h2>
 {stage(desk(C('d-orders'),70,'dashboard'), phone(C('m-overview'),36), flip=True)}
 <div style="margin-top:auto">
  {feat('box','Every order in one queue','Fulfil from your phone.')}
  {feat('bag','Products and stock','Variants, stock and delivery rules.')}
  {feat('chart','Sales at a glance','Orders, average order and top products.')}
 </div>
</section>"""
in3 = f"""<section class="p gn">
 <p class="cap">Why OneSimpleSite</p>
 <h2 class="h" style="margin-top:3mm">Your store. <br>Your sales.</h2>
 <div style="margin-top:6mm">
  {feat('bolt','£0 platform fee on your sales','You keep what you sell.')}
  {feat('page','Built around your brand','Not a one-size template.')}
  {feat('lock','Looked after for you','Hosting, security and updates.')}
 </div>
 <div style="margin-top:5mm;background:rgba(0,0,0,.1);border-radius:3mm;padding:4mm;display:grid;grid-template-columns:1fr 1fr;gap:3mm">
  <div>{money('479',size=30)}<span style="display:block;font-size:9pt;margin-top:1.2mm;font-weight:600">to build</span></div>
  <div>{money('39',size=30)}<span style="display:block;font-size:9pt;margin-top:1.2mm;font-weight:600">a month</span></div>
  <span style="grid-column:1/3;font-size:8pt;color:#0a2a1e">Card processing is charged by Stripe.</span>
 </div>
 <div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>Plan my store</b><span>Scan, or call {PHONE}</span></div></div>
 <p style="font-size:7.2pt;margin-top:2.6mm;color:#0a2a1e">Prices as at December 2026.</p>
</section>"""
write(SLUG, "OneSimpleSite: online stores", flap, back, cover, in1, in2, in3)
print("ok")
