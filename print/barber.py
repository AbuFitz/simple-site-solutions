"""Barber and salon tri-fold v5: main header, sub header, description only. Real product frames, full phones."""
from lib import *
SLUG = "barbers-salons"
DEMO = qr("https://barber.onesimplesite.co.uk/?utm_source=brochure&utm_medium=print&utm_campaign=barbers-salons-demo")
B = lambda n: IMG("barber-" + n + ".jpg")
flap = steps_panel("Simple <em>to start.</em>", [
  ("Tell us about your shop.", "A short form."),
  ("We build your site and booking.", "Set up around your shop."),
  ("You go live, with no gap.", "Moving from another app? Your old setup keeps running until you are live.")], bottom=phone(B('book-m'),34))
back = back2(SLUG, "Ready to fill <em>your chairs?</em>", "Tell us about your shop.", "We reply with a clear plan and a written price.", DEMO)
cvr = cover(AS("photo/barber-client.webp"), "Every chair booked.", "Website and booking for barbers and salons.", "Your own site, a diary for every chair and your client list.", "Website<br>+ booking", pos="30% 40%")
in1 = vis_panel("pp", "Your <em>website.</em>", "Built to book.", "Your name, your photos and your prices. Clients pick a barber and a time in a few taps.",
  stage(desk(B('services-d'),74,'yourshop.co.uk'), phone(B('home-m'),44)))
in2 = vis_panel("dk", "Your <em>studio.</em>", "Run the shop from your pocket.", "A diary for every chair, your client list and optional reminders. On your phone or your desk.",
  stage(desk(B('diary-d'),74,'yourshop.co.uk/studio'), phone(B('today-m'),44), flip=True))
in3 = f"""<section class="p gn"><div class="m">Why shops <br>pick us.</div>
 <div style="margin-top:5mm">
  <div class="item"><div class="s">Your own website.</div><div class="t">Not a page on someone else's app.</div></div>
  <div class="item"><div class="s">Your clients stay yours.</div><div class="t">Your list, with export.</div></div>
  <div class="item"><div class="s">One monthly price.</div><div class="t">No commission, no surprises.</div></div>
 </div>
 <div style="margin-top:4mm;background:rgba(0,0,0,.1);border-radius:4mm;padding:4mm 4.6mm;display:flex;gap:4mm;align-items:center"><div>{money('29',size=38)}</div><div><div class="s" style="margin:0">a month</div><div class="t" style="margin-top:1mm;font-size:9.4pt">Website and booking. Deposits and text reminders are optional extras, texts charged per message by your SMS provider.</div></div></div>
 <div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>Scan to get started</b><span>Or call {PHONE}</span></div></div>
</section>"""
write(SLUG, "OneSimpleSite: website and booking for barbers and salons", flap, back, cvr, in1, in2, in3)
print("ok")
