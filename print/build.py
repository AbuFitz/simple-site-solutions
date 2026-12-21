"""Builds the OneSimpleSite tri-fold brochures: print/out/<slug>.html, then render.mjs turns each into a two-page A4 landscape PDF.
Every claim comes from docs/fact-ledger.md or src/data/packages.ts. Prices and the phone number are the verified ones; nothing is invented."""
import random, base64, os, segno, io
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
OUT = os.path.join(os.path.dirname(__file__), "out"); os.makedirs(OUT, exist_ok=True)
A = lambda p: "file://" + os.path.join(ROOT, p)
PHONE = "07732 420976"
FONTS = f"""
@font-face {{ font-family: "Fraunces"; src: url("{A('node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-normal.woff2')}") format("woff2"); font-weight: 100 900; }}
@font-face {{ font-family: "Fraunces"; font-style: italic; src: url("{A('node_modules/@fontsource-variable/fraunces/files/fraunces-latin-opsz-italic.woff2')}") format("woff2"); font-weight: 100 900; }}
@font-face {{ font-family: "Geist"; src: url("{A('node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2')}") format("woff2"); font-weight: 100 900; }}
"""

def torn(seed, n=26, amp=1.6):
    """A hand-torn edge: polygon points in percent, ragged along all four sides."""
    r = random.Random(seed); pts = []
    for i in range(n): pts.append((i * 100 / n, r.uniform(0, amp)))
    for i in range(n): pts.append((100 - r.uniform(0, amp), i * 100 / n))
    for i in range(n): pts.append((100 - i * 100 / n, 100 - r.uniform(0, amp)))
    for i in range(n): pts.append((r.uniform(0, amp), 100 - i * 100 / n))
    return "polygon(" + ",".join(f"{x:.2f}% {y:.2f}%" for x, y in pts) + ")"

def qr(url, fg):
    b = io.BytesIO(); segno.make(url, error="m").save(b, kind="svg", scale=1, border=0, dark=fg, light=None, xmldecl=False, svgns=True)
    return "data:image/svg+xml;base64," + base64.b64encode(b.getvalue()).decode()

CSS = FONTS + """
@page { size: 297mm 210mm; margin: 0; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
body { font-family: "Geist", sans-serif; color: var(--ink); }
.page { width: 297mm; height: 210mm; display: flex; page-break-after: always; overflow: hidden; }
.p { width: 99mm; height: 210mm; position: relative; padding: 13mm 11mm; overflow: hidden; display: flex; flex-direction: column; }
.serif { font-family: "Fraunces", serif; font-variation-settings: "opsz" 144, "SOFT" 50; }
h1 { font-family: "Fraunces", serif; font-weight: 500; font-size: 33pt; line-height: 1.02; letter-spacing: -.01em; }
h2 { font-family: "Fraunces", serif; font-weight: 600; font-size: 19pt; line-height: 1.08; margin-bottom: 4mm; }
p { font-size: 9.6pt; line-height: 1.45; }
.dark { background: var(--deep); color: var(--cream); } .dark h2 { color: var(--accent); }
.light { background: var(--cream); color: var(--ink); } .light h2 { color: var(--deep); }
.mid { background: var(--mid); color: var(--cream); } .mid h2 { color: var(--cream); }
.logo { height: 8.5mm; align-self: flex-start; }
.tag { font-size: 8pt; letter-spacing: .14em; text-transform: uppercase; font-weight: 600; opacity: .8; margin-bottom: 3mm; }
.photo { position: absolute; background-size: cover; background-position: center; }
.shadow { filter: drop-shadow(0 1.2mm 1.6mm rgba(0,0,0,.28)); }
ul.ticks { list-style: none; display: grid; gap: 3.2mm; }
ul.ticks li { position: relative; padding-left: 7mm; font-size: 9.8pt; line-height: 1.35; }
ul.ticks li::before { content: ""; position: absolute; left: 0; top: .1em; width: 4.2mm; height: 4.2mm; background: var(--accent); -webkit-mask: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M4 12.5l5 5L20 6.5' fill='none' stroke='black' stroke-width='3.2' stroke-linecap='round' stroke-linejoin='round'/></svg>") center/contain no-repeat; }
.step { display: grid; grid-template-columns: 15mm 1fr; gap: 2mm; align-items: start; margin-bottom: 5.5mm; }
.step b.n { font-family: "Fraunces", serif; font-size: 34pt; line-height: .9; font-weight: 500; color: var(--accent); }
.step h3 { font-size: 11.5pt; font-weight: 650; margin-bottom: 1mm; } .step p { font-size: 9pt; opacity: .88; }
.price { border-top: .35mm solid currentColor; padding: 3.2mm 0 3.6mm; } .price:first-of-type { border-top: 0; padding-top: 0; }
.price .nm { font-size: 10pt; font-weight: 650; letter-spacing: .04em; text-transform: uppercase; }
.price .amt { font-family: "Fraunces", serif; font-size: 30pt; line-height: 1; font-weight: 500; margin: 1mm 0 1.6mm; } .price .amt s { font-size: 12pt; opacity: .55; margin-left: 2mm; font-family: "Geist"; } .price .amt small { font-size: 11pt; font-family: "Geist"; font-weight: 500; opacity: .8; }
.price p { font-size: 8.8pt; line-height: 1.38; opacity: .92; }
.cta { margin-top: auto; background: var(--accent); color: var(--deepink); border-radius: 3mm; padding: 4.2mm 5mm; display: flex; gap: 4mm; align-items: center; }
.cta img { width: 20mm; height: 20mm; background: #fff; padding: 1.4mm; border-radius: 1.6mm; } .cta b { display: block; font-size: 11.5pt; line-height: 1.15; } .cta span { font-size: 8.6pt; line-height: 1.3; display: block; margin-top: 1mm; }
.fine { font-size: 7.4pt; line-height: 1.35; opacity: .72; margin-top: 3mm; }
.big-phone { font-family: "Fraunces", serif; font-size: 25pt; font-weight: 500; line-height: 1; margin: 1.6mm 0 5mm; }
.rule { height: .35mm; background: currentColor; opacity: .3; margin: 5mm 0; }
.fold { position: absolute; top: 0; bottom: 0; width: 0; border-left: .2mm dashed rgba(0,0,0,.12); }
"""

def panel_cover(b):
    return f"""<section class="p dark" style="padding:0">
  <div class="photo shadow" style="inset:0 0 auto 0;height:96mm;background-image:url('{b['photo']}');clip-path:{torn(b['seed'])}"></div>
  <div style="position:absolute;left:11mm;right:11mm;top:104mm">
    <p class="tag">{b['tag']}</p>
    <h1 style="color:var(--cream)">{b['title']}</h1>
    <p style="font-size:11.5pt;margin-top:4.5mm;max-width:80mm;opacity:.95">{b['sub']}</p>
  </div>
  <img class="logo" src="{A('public/brand/onesimplesite-logo-light.svg')}" style="position:absolute;left:11mm;bottom:12mm;height:8mm" alt="">
  <div style="position:absolute;right:11mm;bottom:12.5mm;font-size:9pt;font-weight:600;color:var(--accent)">onesimplesite.co.uk</div>
</section>"""

def panel_back(b):
    return f"""<section class="p light">
  <p class="tag" style="color:var(--deep)">Ready when you are</p>
  <h2 style="font-size:24pt">{b['back_h']}</h2>
  <p style="max-width:76mm;font-size:10.4pt">{b['back_p']}</p>
  <div class="rule" style="color:var(--deep)"></div>
  <p class="tag" style="color:var(--deep);margin:0">Call or text</p>
  <div class="big-phone" style="color:var(--deep)">{PHONE}</div>
  <p class="tag" style="color:var(--deep);margin:0">Or tell us about your business</p>
  <div style="display:flex;gap:5mm;align-items:center;margin-top:3mm">
    <img src="{b['qr_deep']}" style="width:30mm;height:30mm;background:#fff;padding:2mm;border-radius:2mm" alt="">
    <p style="font-size:9.4pt"><b>Scan to start.</b><br>A short form: what you do, where you work and what you want customers to do.</p>
  </div>
  <div style="margin-top:auto;display:flex;justify-content:space-between;align-items:flex-end">
    <img src="{A('public/brand/onesimplesite-logo-dark.svg')}" style="height:8mm" alt=""><span style="font-size:9pt;font-weight:600;color:var(--deep)">onesimplesite.co.uk</span>
  </div>
</section>"""

def panel_flap(b):
    items = "".join(f"<li>{x}</li>" for x in b["flap_list"])
    return f"""<section class="p mid">
  <p class="tag">{b['flap_tag']}</p>
  <h2 style="font-size:22pt">{b['flap_h']}</h2>
  <p style="font-size:10.4pt;margin-bottom:6mm">{b['flap_p']}</p>
  <ul class="ticks" style="--accent:var(--cream)">{items}</ul>
  <div class="photo shadow" style="left:11mm;right:11mm;bottom:12mm;height:50mm;background-image:url('{b['shot']}');background-size:cover;background-position:top left;border-radius:2mm;transform:rotate(-1.4deg)"></div>
</section>"""

def panel_get(b):
    items = "".join(f"<li>{x}</li>" for x in b["get"])
    return f"""<section class="p light">
  <p class="tag" style="color:var(--deep)">{b['get_tag']}</p>
  <h2 style="font-size:23pt">{b['get_h']}</h2>
  <ul class="ticks" style="--accent:var(--deep)">{items}</ul>
  <p class="fine" style="margin-top:auto">{b['get_fine']}</p>
</section>"""

def panel_steps(b):
    s = "".join(f'<div class="step"><b class="n">{i+1}</b><div><h3>{h}</h3><p>{t}</p></div></div>' for i, (h, t) in enumerate(b["steps"]))
    return f"""<section class="p dark">
  <p class="tag">How it works</p>
  <h2 style="font-size:23pt;color:var(--cream)">{b['steps_h']}</h2>
  <div style="margin-top:2mm">{s}</div>
  <div class="photo shadow" style="right:-8mm;bottom:-4mm;width:70mm;height:46mm;background-image:url('{b['shot']}');background-size:cover;background-position:top left;border-radius:2mm;transform:rotate(3deg)"></div>
</section>"""

def panel_price(b):
    pr = "".join(f"""<div class="price"><div class="nm">{p['nm']}</div><div class="amt">{p['amt']}</div><p>{p['p']}</p></div>""" for p in b["prices"])
    return f"""<section class="p light" style="background:var(--sand)">
  <p class="tag" style="color:var(--deep)">Pricing</p>
  <h2 style="font-size:23pt">{b['price_h']}</h2>
  <div style="color:var(--deep)">{pr}</div>
  <div class="cta" style="--deepink:var(--deep)"><img src="{b['qr_plain']}" alt=""><div><b>{b['cta']}</b><span>Scan, or call {PHONE}</span></div></div>
  <p class="fine" style="color:var(--deep)">{b['price_fine']}</p>
</section>"""

def build(b):
    css = CSS + f":root {{ --deep:{b['deep']}; --mid:{b['mid']}; --cream:{b['cream']}; --sand:{b['sand']}; --accent:{b['accent']}; --ink:#101713; }} .dark {{ --accent:{b['accent']}; }}"
    url = f"https://onesimplesite.co.uk/start?utm_source=brochure&utm_medium=print&utm_campaign={b['slug']}"
    b["qr_deep"] = qr(url, b["deep"]); b["qr_plain"] = qr(url, b["deep"])
    html = f"""<!doctype html><html lang="en-GB"><meta charset="utf-8"><title>OneSimpleSite: {b['name']} brochure</title><style>{css}</style><body>
<div class="page">{panel_flap(b)}{panel_back(b)}{panel_cover(b)}</div>
<div class="page">{panel_get(b)}{panel_steps(b)}{panel_price(b)}</div></body></html>"""
    open(os.path.join(OUT, b["slug"] + ".html"), "w").write(html)

S = lambda p: A("src/assets/" + p)
BROCHURES = [
 dict(slug="websites", name="Websites", seed=11, deep="#0f4a37", mid="#6f8d63", cream="#f3ecd6", sand="#e6dcb8", accent="#e9d49a",
  photo=S("photo/sites-collage.webp"), shot=S("photo/sites-collage.webp"),
  tag="Websites for UK small businesses", title="A website that gets customers to call.", sub="Written, designed and built for you. Fixed prices from £189.",
  flap_tag="Built around you", flap_h="You run the business. We do the website.", flap_p="Tell us what you do and where you work. We turn it into a clear website, you review it, and it goes live.",
  flap_list=["Looks right on a phone", "An enquiry form that lands in your inbox", "Set up so customers can find you"],
  get_tag="What you get", get_h="Everything a working website needs.",
  get=["Design around your business: your colours, your images, your layout", "Mobile-friendly layouts, checked on phone, tablet and desktop", "Website copywriting: we turn your notes into clear wording", "An enquiry form, connected and tested with your inbox", "Phone and email links, plus your location or service area", "Essential SEO: page titles, descriptions and a sitemap", "Speed optimisation and appropriate cookie controls"],
  get_fine="Both packages include all of this. Growth adds more pages and a stronger search setup.",
  steps_h="Four steps, no jargon.", steps=[("Tell us about your business", "A short form: what you do, where you work and what you want customers to do."), ("We build your draft", "Design and wording around your business."), ("You review it", "Ask for changes. Launch includes 1 revision round, Growth includes 3."), ("It goes live", "Customers can find you and get in touch.")],
  price_h="Fixed prices, up front.", prices=[
   dict(nm="Launch", amt="£189 <s>£249</s>", p="Up to 3 main pages. 5 to 7 working days, 1 revision round. £189 before work begins."),
   dict(nm="Growth", amt="£489 <s>£649</s>", p="Up to 10 main pages, advanced on-page SEO, business email setup and basic analytics. 10 to 14 working days, 3 revision rounds. £244.50 to begin and £244.50 before launch.")],
  cta="Tell us about your business", price_fine="Prices as at December 2026. Check onesimplesite.co.uk for current packages.",
  back_h="Let's build yours.", back_p="Tell us how your business runs. We'll say honestly whether we are the right people, and what it would take."),
 dict(slug="barbers-salons", name="Barbers and salons", seed=23, deep="#101614", mid="#2b3a33", cream="#f1ece1", sand="#d9c9a6", accent="#4fd9a0",
  photo=S("photo/barbershop.webp"), shot=S("barber/diary.webp"),
  tag="Booking for barbers and salons", title="Every chair booked. Every client yours.", sub="Online booking, a diary for every chair and a customer list. £29 a month.",
  flap_tag="Your own, not a marketplace", flap_h="Your name on the booking page.", flap_p="Clients book on a page built for your shop and sit in your customer list, not on someone else's platform.",
  flap_list=["Your services, prices and team", "A diary for every chair", "Walk-ins in the same diary"],
  get_tag="What you get", get_h="The three things that cost a shop money, fixed.",
  get=["Clients book and change their own slot, any hour", "No double bookings: a taken slot closes for everyone, even if two people tap at once", "Busy chairs at a glance: who is up next, how full each chair is", "Run the shop from your pocket: block time for lunch or a day off", "Your client list, yours, with export"],
  get_fine="Deposits and text reminders are optional extras. Text messages are charged per message by the provider.",
  steps_h="Set up around your shop.", steps=[("Tell us about your shop", "Your chairs, services, prices and opening hours."), ("We build and import", "Your services and team set up, with customers brought across."), ("You check it", "Try a booking from your own phone."), ("Switch the link", "Your bio points to the new page. Old bookings are honoured.")],
  price_h="One simple monthly price.", prices=[
   dict(nm="Booking system", amt="£29 <small>a month</small>", p="Online booking page, a diary for every chair and a customer list."),
   dict(nm="Optional extras", amt="Deposits <small>and</small> text reminders", p="Add them if you want them. Text messages are charged per message by the provider.")],
  cta="Try the demo, then tell us about your shop", price_fine="Try the live demo at onesimplesite.co.uk/demo. Card processing fees apply with any provider.",
  back_h="Fill your chairs.", back_p="Tell us how your shop runs. We'll set up booking around it, and say honestly what it would take."),
 dict(slug="online-stores", name="Online stores", seed=37, deep="#0e3b36", mid="#35695f", cream="#f2ecdd", sand="#e5d7b3", accent="#efc476",
  photo=S("photo/store-collage.webp"), shot=S("commerce/d-overview.webp"),
  tag="OneSimpleCommerce online stores", title="Your own store. Run from your phone.", sub="£479 to build, then £39 a month. £0 platform fee on your sales.",
  flap_tag="Built in", flap_h="Everything your store needs, in one place.", flap_p="A store built around your brand, and a dashboard to run it from a desk or a pocket.",
  flap_list=["Products, orders and stock", "Payments and delivery set up", "Hosting and updates looked after"],
  get_tag="What you get", get_h="From product to parcel.",
  get=["A storefront designed for your brand, with a proper checkout", "A dashboard for products, variants, stock and delivery rules", "Every order in one queue, with status updates for your customer", "Sales, products and customers you can see without stitching reports together", "Hosting, security and updates looked after"],
  get_fine="Card processing is charged by Stripe. Your store, your customers, your orders.",
  steps_h="From idea to first order.", steps=[("Tell us what you sell", "Your products, your brand and how you deliver."), ("We build your store", "Storefront, dashboard, payments and delivery set up."), ("You check it", "Look over everything before it goes live."), ("Start selling", "Orders arrive in one queue and we keep it running.")],
  price_h="Pay once to build. Then £39 a month.", prices=[
   dict(nm="Build", amt="£479 <small>one time</small>", p="Your store designed and set up: storefront, dashboard, payments and delivery."),
   dict(nm="Running it", amt="£39 <small>a month</small>", p="Hosting, updates and care. £0 platform fee on your sales.")],
  cta="Plan my store", price_fine="Card processing is charged by Stripe. Prices as at December 2026.",
  back_h="Ready to sell online?", back_p="Tell us what you sell. We'll send a clear plan and a written price."),
]
for b in BROCHURES:
    if b["slug"] != "barbers-salons": build(b)  # barbers has its own file: print/barber.py
print("built", [b["slug"] for b in BROCHURES])
