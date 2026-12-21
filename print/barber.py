"""Barber and salon tri-fold v4: real product frames (client website + studio portal), short copy, modest pricing."""
from lib import *
SLUG = "barbers-salons"
DEMO = qr("https://barber.onesimplesite.co.uk/?utm_source=brochure&utm_medium=print&utm_campaign=barbers-salons-demo")
B = lambda n: IMG("barber-" + n + ".jpg")

flap = f"""<section class="p dk2">
 <p class="cap">Sound familiar?</p>
 <h2 class="h" style="margin:3mm 0 5mm">Fix the chair, <em>not the admin.</em></h2>
 <div class="pair"><div class="q">Gaps in the diary.</div><div class="a">Clients book and rebook themselves, any hour.</div></div>
 <div class="pair"><div class="q">Two clients, one slot.</div><div class="a">A taken slot closes for everyone.</div></div>
 <div class="pair"><div class="q">A website that cannot book.</div><div class="a">Your own site, with booking built in.</div></div>
 <div class="pair" style="border-bottom:.25mm solid rgba(255,255,255,.16)"><div class="q">Clients on someone else's app.</div><div class="a">Your own list, yours to export.</div></div>
</section>"""

back = back_panel(SLUG, "Let's fill <em>your chairs.</em>", "See it working, or tell us about your shop.", DEMO)

cover = f"""<section class="p dk" style="padding:0;background:radial-gradient(120% 60% at 80% 100%,rgba(38,176,125,.38),transparent 62%),#0a0a0a">
 <div style="position:absolute;left:11mm;top:13mm">{WM(WM_ON_DARK,7)}</div>
 <div style="position:absolute;left:11mm;right:11mm;top:30mm">
  <p class="cap">Website + booking for barbers and salons</p>
  <h1 class="h" style="font-size:36pt;margin-top:3.4mm">Every chair <em style="color:#fff">booked.</em><br><em>Every client yours.</em></h1>
 </div>
 <div style="position:absolute;left:20mm;top:100mm">{desk(B('home-d'),86,'yourshop.co.uk')}</div>
 <div style="position:absolute;left:9mm;top:120mm">{phone(B('services-m'),38)}</div>
</section>"""

in1 = f"""<section class="p pp">
 <p class="cap">1 · Your website</p>
 <h2 class="h" style="margin-top:3mm">A site that <em>books for you.</em></h2>
 <div style="position:relative;margin:7mm -3mm 0 -3mm;height:84mm">
  <div style="position:absolute;right:0;top:0">{desk(B('services-d'),66,'yourshop.co.uk/services')}</div>
  <div style="position:absolute;left:0;top:18mm">{phone(B('home-m'),30)}</div>
  <div style="position:absolute;right:6mm;top:44mm">{phone(B('book-m'),25)}</div>
 </div>
 <div style="margin-top:auto">
  {feat('page','Your name on it','Your photos, services and prices.')}
  {feat('cal','Book a cut, any hour','Pick a barber, a service, a time.')}
  {feat('phone','Right on every phone','Built for the screen in their hand.')}
 </div>
</section>"""

in2 = f"""<section class="p dk">
 <p class="cap">2 · Your studio</p>
 <h2 class="h" style="margin-top:3mm">Run the shop <em>anywhere.</em></h2>
 <div style="position:relative;margin:7mm -3mm 0 -3mm;height:84mm">
  <div style="position:absolute;left:0;top:0">{desk(B('diary-d'),66,'yourshop.co.uk/studio')}</div>
  <div style="position:absolute;right:0;top:18mm">{phone(B('today-m'),30)}</div>
  <div style="position:absolute;left:4mm;top:44mm">{phone(B('diary-m'),25)}</div>
 </div>
 <div style="margin-top:auto">
  {feat('chairs','A diary for every chair','Walk-ins and time off go in too.')}
  {feat('list','Your client list','Everyone in one place, with export.')}
  {feat('mail','Reminders that send themselves','Optional texts and emails.')}
 </div>
</section>"""

in3 = f"""<section class="p gn">
 <p class="cap">Why shops pick us</p>
 <h2 class="h" style="margin-top:3mm">Your shop. <br>Not a marketplace.</h2>
 <div style="margin-top:6mm">
  {feat('page','Your own website','Not a page on another app.')}
  {feat('list','Your clients stay yours','Your list, with export.')}
  {feat('bolt','One monthly price','No commission, no surprises.')}
  {feat('off','Moved across, no gap','Your old setup runs until you are live.')}
 </div>
 <div style="margin-top:5mm;background:rgba(0,0,0,.1);border-radius:3mm;padding:3.6mm 4mm"><b style="font-size:12pt;letter-spacing:-.03em">Website and booking, £29 a month.</b><span style="display:block;font-size:8.6pt;margin-top:.8mm;color:#0a2a1e">Deposits and text reminders are optional extras. Texts are charged per message by the SMS provider. Confirmed in writing before you start.</span></div>
 <div class="cta" style="margin-top:auto"><img src="{start_qr(SLUG)}"><div><b>Tell us about your shop</b><span>Scan, or call {PHONE}</span></div></div>
 <p style="font-size:7.2pt;margin-top:2.6mm;color:#0a2a1e">Prices as at December 2026.</p>
</section>"""
write(SLUG, "OneSimpleSite: website and booking for barbers and salons", flap, back, cover, in1, in2, in3)
print("ok")
