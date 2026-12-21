"""Online stores tri-fold v3."""
from lib import *
SLUG = "online-stores"
M = lambda n: AS("marquee/" + n + ".webp"); C = lambda n: AS("commerce/" + n + ".webp")
flap = steps_panel("Simple <em>to start.</em>", [
  ("Tell us what you sell.", "Your products, brand and delivery."),
  ("We build your store.", "Storefront, dashboard, payments and delivery."),
  ("You start selling.", "Orders arrive in one queue.")], bottom=phone(C('m-orders'),34))
back = back2(SLUG, "Ready to <em>sell online?</em>", "Tell us what you sell.", "We reply with a clear plan and a written price.")
cvr = cover(AS("photo/ceramics.webp"), "Ready to sell online?", "Your own store, run from your phone.", "Storefront, dashboard, payments and delivery, set up for you.", "£0<br>platform fee", pos="40% 50%")
in1 = vis_panel("pp", "Your <em>storefront.</em>", "A store that sells for you.", "Designed around your brand, with a proper checkout and card payments ready to go.",
  stage(desk(M('pokepiece-tcg-d'),74,'yourstore.co.uk'), phone(M('graceful-divine-melts-m'),44)))
in2 = vis_panel("dk", "Your <em>dashboard.</em>", "Run it from anywhere.", "Every order in one queue, products and stock in one place. On your phone or your desk.",
  stage(desk(C('d-orders'),74,'dashboard'), phone(C('m-overview'),44), flip=True))
in3 = f"""<section class="p gn"><div class="m">Your store. <br>Your sales.</div>
 <div style="margin-top:5mm">
  <div class="item"><div class="s">£0 platform fee.</div><div class="t">You keep what you sell.</div></div>
  <div class="item"><div class="s">Looked after for you.</div><div class="t">Hosting, security and updates.</div></div>
 </div>
 <div style="margin-top:4mm;background:rgba(0,0,0,.1);border-radius:4mm;padding:4.4mm;display:grid;grid-template-columns:1fr 1fr;gap:3mm">
  <div>{money('479',size=34)}<div class="s" style="margin-top:1.4mm">to build</div></div>
  <div>{money('39',size=34)}<div class="s" style="margin-top:1.4mm">a month</div></div>
  <div class="t" style="grid-column:1/3;margin:0;font-size:9.4pt">Card processing is charged by Stripe.</div>
 </div>
 <div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>Plan my store</b><span>Scan, or call {PHONE}</span></div></div>
</section>"""
write(SLUG, "OneSimpleSite: online stores", flap, back, cvr, in1, in2, in3)
print("ok")
