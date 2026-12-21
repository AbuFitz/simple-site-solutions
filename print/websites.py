"""Websites tri-fold v3."""
from lib import *
SLUG = "websites"
M = lambda n: AS("marquee/" + n + ".webp")
flap = steps_panel("Simple <em>to start.</em>", [
  ("Tell us about your business.", "A short form."),
  ("We build your draft.", "Design and wording, done for you."),
  ("You review it, then it goes live.", "Ask for changes until it is right.")], bottom=phone(M('fixnow-mechanics-m'),34))
back = back2(SLUG, "Ready for <em>a website?</em>", "Tell us about your business.", "We reply with a clear plan and a written price.")
cvr = cover(AS("photo/mechanic.webp"), "Need a website?", "Built for UK small businesses.", "Designed, written and built for you, at a fixed price.", "From<br>£189", pos="50% 30%")
in1 = vis_panel("pp", "Designed <em>around you.</em>", "A site that looks the part.", "Your colours, your images and wording written for you. Right on every screen.",
  stage(desk(M('true-to-detail-d'),74,'yourbusiness.co.uk'), phone(M('stonebridge-m'),44)))
in2 = vis_panel("dk", "Built to <em>be found.</em>", "Customers find you, then call.", "An enquiry form that lands in your inbox, essential SEO and fast loading.",
  stage(desk(M('readysold-d'),74,'yourbusiness.co.uk'), phone(M('brightlearn-m'),44), flip=True))
in3 = f"""<section class="p gn"><div class="m">Fixed prices. <br>No surprises.</div>
 <div style="margin-top:5mm;display:grid;gap:3.4mm">
  <div style="background:rgba(0,0,0,.1);border-radius:4mm;padding:4.2mm 4.6mm"><div style="display:flex;justify-content:space-between;align-items:center"><div class="s" style="margin:0;font-size:15pt">Launch</div>{money('189',was='249',size=34)}</div><div class="t" style="font-size:9.8pt">Up to 3 main pages, live in 5 to 7 working days.</div></div>
  <div style="background:rgba(0,0,0,.1);border-radius:4mm;padding:4.2mm 4.6mm"><div style="display:flex;justify-content:space-between;align-items:center"><div class="s" style="margin:0;font-size:15pt">Growth</div>{money('489',was='649',size=34)}</div><div class="t" style="font-size:9.8pt">Up to 10 pages with advanced SEO and business email, live in 10 to 14 working days.</div></div>
 </div>
 <div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>Scan to get started</b><span>Or call {PHONE}</span></div></div>
</section>"""
write(SLUG, "OneSimpleSite: websites for small businesses", flap, back, cvr, in1, in2, in3)
print("ok")
