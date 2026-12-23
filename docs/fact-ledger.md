# Fact ledger

Status of every business fact the site relies on. Accessed 2026-10-14. Research sources and URLs: `docs/research-notes.md`.

- **VERIFIED**: supported by this repository's own live code/data or a primary source, and safe to ship.
- **INFERRED**: a reversible design or copy decision.
- **PROVISIONAL**: owner-supplied in the code but not independently confirmed; ships, but must be confirmed before launch.
- **BLOCKED**: unknown; the site does not state it, and the related feature stays off.

## Offer and prices

| Fact | Status | Source / note |
|---|---|---|
| Packages Launch £189 (was £249, up to 3 pages), Growth £489 (was £649, up to 10 pages), Enterprise by tailored quotation, and their inclusions | PROVISIONAL | Supplied by the owner on 17 October 2026 and entered in `src/data/packages.ts`. Replaces the earlier Starter/Sorted/Works £199/£399/£649 list. Pricing review (`docs/pricing-review.md`) predates this and is out of date. |
| Estimated delivery 5–7 / 7–10 / 10–14 days, counted from receipt of content | PROVISIONAL | Same file. Shown as an estimate, never a guarantee. The old blanket "5–10 days" was removed. |
| Add-ons (£19–£59) and their one-sentence explainers on the project brief | PROVISIONAL | Prices unchanged. The explainers are Claude-written plain-language descriptions; the owner has not confirmed exactly what each add-on delivers (especially Booking System Setup and Legal Pages Pack). |
| One optional monthly rolling plan "Hosting & Care", £29/month, 30 days' notice, alongside Launch and Growth | PROVISIONAL | Supplied by the owner on 17 October 2026. Replaces "Keep It Running" at £19/month. Whether a customer can self-host is not stated; the form offers "No monthly plan for now" only. |
| Payment: Launch £189 before work begins; Growth £244.50 to begin and £244.50 before launch; Enterprise per quotation | PROVISIONAL | Supplied by the owner. Drives the expected Stripe amounts (£189.00 and £244.50). Enterprise cannot be paid online. |
| "First month free" hosting | BLOCKED | Appeared once, unconfirmed. Removed. |
| Prices include or exclude VAT | BLOCKED | Not stated anywhere. Needed before taking payment. |
| What the customer owns (domain, files, design) and how files are handed over on leaving | BLOCKED | Not stated anywhere. Research shows buyers look for it. The FAQ says it is "to be confirmed in writing". |
| Satisfaction guarantee | BLOCKED | Never defined; removed. Terms say deposits are non-refundable once work starts. |
| Reply-time promise (was "within 24 hours") | BLOCKED | Unconfirmed; removed everywhere (site, emails, forms). Copy now says "we'll reply by email". |
| Refunds: deposit non-refundable once work starts | PROVISIONAL | `Terms.tsx`, `FAQ.tsx`. Needs legal review against the Consumer Contracts Regulations (see research notes §4). |

## OneSimpleCommerce

| Fact | Status | Source / note |
|---|---|---|
| OneSimpleCommerce is a standalone product with one plan: £479 one-time build and £39/month | VERIFIED as the accepted product decision | `osscommerce` ADR 0008 and contracts package, checked 23 November 2026. |
| Bespoke storefront, merchant dashboard, payments setup, delivery configuration, hosting, security and platform updates | VERIFIED in the current product repository | Marketing app, portal and deployment documentation. Production integrations still have separate launch gates. |
| No platform transaction fee; merchant pays Stripe processing only | VERIFIED as an accepted decision | `osscommerce` ADR 0012 (accepted 28 Nov 2026) supersedes the earlier 0.5% fee. The portal rejects payments carrying an application fee. Stripe rates are not quoted on the site. Commerce site is not yet live (DNS and Stripe production gates open), so no claim of live merchants. |
| VAT treatment, exact Commerce build scope and delivery time | BLOCKED | Must be settled in the written order form before checkout or a public promise. |
| Production customer outcomes, reviews and revenue claims | BLOCKED | No launch evidence; none are claimed. |

## Business identity and contact

| Fact | Status | Note |
|---|---|---|
| Support/contact address hello@onesimplesite.co.uk | PROVISIONAL | Used by forms and footer. The old support@ address was merged into it. Confirm the mailbox is monitored and that Resend's sender `noreply@onesimplesite.co.uk` is verified. |
| Legal entity, registered number, registered office, VAT number | BLOCKED | Not in the repo. If the business is a limited company these must appear on the site (GOV.UK, research notes §1). |
| Team, founding year, number of sites built, client count | BLOCKED | The old "500+ sites since 2019" and invented team were removed. About page makes no such claims. |
| Reviews, ratings, testimonials | BLOCKED | None exist. The invented `aggregateRating` (4.9 / 100) and the four invented case studies were removed. |

## Work / portfolio

| Fact | Status | Source |
|---|---|---|
| 8 projects (FixNow Mechanics, FixNow Shop, ReadySold, Stonebridge, True To Detail, BrightLearn, Quantum BioTesting, ARF Mods): what was built, stack, status, URL | VERIFIED (by the previous session against each project's repository and live site) | `src/data/work.ts` header. Screenshots in `src/assets/work/` are captures of those sites. |
| Whether each is a third-party client, our own, or a sister project | BLOCKED | Deliberately not stated; the word "client" is not used. |
| Outcomes (traffic, enquiries, revenue) | BLOCKED | None claimed. Detail pages say so explicitly. |
| FixNow Track | removed | Owner request. |
| Quantum BioTesting is a preview build with no public URL | VERIFIED | Shown as "Preview build". |

## Technical and compliance

| Fact | Status | Note |
|---|---|---|
| Site sets no analytics/marketing cookies; uses localStorage `oss_cookie_consent`, `oss_brief_draft_v1` (7 days), sessionStorage `oss_preview_input` | VERIFIED | Listed in the cookie policy. Cookie banner is informational because nothing non-essential is set. Re-assess before adding any analytics (ICO guidance, research notes §4). |
| Privacy policy, Terms, Cookie policy text | PROVISIONAL | The "working draft" banner was removed at the owner's request (the site is live). Text matches what the site actually does (forms, chat, maps, local storage). Still BLOCKED and not stated: legal entity details and whether prices include VAT; a solicitor review is still advisable. |
| Accessibility statement | PROVISIONAL | Draft. Automated axe checks pass (see README); no manual screen-reader audit has been done. |
| Core Web Vitals thresholds, WCAG 2.2 AA | VERIFIED | web.dev and W3C (research notes §5). |
| Stripe flow design (hosted Checkout, signed webhook, idempotent fulfilment) | VERIFIED | Stripe docs (research notes §4). |

## Preview generator

Recommendation thresholds (`recommendPackage()`) are INFERRED business rules awaiting owner approval (`docs/pricing-review.md` §4).

## Website preview (updated)

| Fact | Status | Note |
|---|---|---|
| Preview maps are live OpenStreetMap views of the town/postcode entered, looked up with Nominatim and postcodes.io | VERIFIED | Open data services reachable from the browser; no keys. Disclosed in the cookie and privacy pages and under the preview. |
| A pin is shown only when the visitor opts in, and only for a valid postcode | INFERRED | Design choice to avoid publishing a home address by accident. |
| Template wording (headlines, service names, process steps, about text) | PROVISIONAL | Generic sample copy per trade in `src/lib/preview/categories.ts`; the preview says it is sample wording. |
| The previews contain no photographs | INFERRED | Owner decision: no images unless they are genuinely good. Openly licensed trade photos found on Wikimedia Commons were not of a standard worth shipping. |

## Local pages (/web-design)

- Verified in the repository: positioning line, package names and prices (from `src/data/packages.ts`), the fact that work is done online and replies come by email.
- Inferred from public knowledge, to be spot-checked before wide promotion: the local context lines (county, new-town dates for Hemel Hempstead 1947, Stevenage 1946, Milton Keynes 1967, Welwyn Garden City 1920, named landmarks and nearby towns).
- Not claimed anywhere: local office or address, local clients, reviews, rankings, response times.

## Rebuild: solutions positioning (added)
- Footer company line (OneSimpleSite Ltd, England and Wales, company number 17552675, registered office 3f Foxhill, Watford WD24 6SX) was taken from the OneSimpleCommerce site. Legal entity row above remains BLOCKED until the owner confirms it.
- Barber demo (`demos/barber`): fictional shop "Halden & Co.", stock Unsplash photos (credits in `demos/barber/public/assets/stock/CREDITS.md`), type-only wordmark, seeded synthetic data in its own Supabase project. Deposits and SMS are simulated; sample no-show figures are invented and labelled in the demo. Not to be quoted as results.
- Case studies PokePieceTCG (IONOS-hosted shop revamp) and Graceful Divine Melts (Shopify revamp) are descriptive only. No outcomes claimed.
- "OneSimpleGarage" is a working name; the page says in development, grounded in the FixNow OS build.
- Systems/CRM pricing is by quotation. OneSimpleCommerce £479 build + £39/month comes from the commerce site.
- `DEMO_URL` (`src/data/site.ts`) points to barber.onesimplesite.co.uk, which is live once the DNS CNAME is added (see docs/deployment.md).
- Barber and salon booking system: £29 a month (stated by the owner, 16 Dec 2026). Whether there is any set-up fee is not stated, so none is claimed.

## Reviews and platform support (added 16 December 2026)

| Fact | Status | Source / note |
|---|---|---|
| Google review from Tamara for the Graceful Divine Melts store, quoted on `/solutions/shopify` | VERIFIED | Text supplied by the owner from a screenshot of the Google listing (review marked "not verified" by Google). Shown as a quote only; no star rating or review count is claimed. Reviewer confirmed happy to be quoted (owner, 16 December 2026). |
| We back up before changes and show a demo before launch (Shopify and IONOS pages) | PROVISIONAL | Process supplied by the owner on 16 December 2026. |
| Deposits and text reminders are optional extras, not part of the £29 a month | PROVISIONAL | Owner instruction, 16 December 2026. SMS is charged per message by the provider. |
| Business phone number | VERIFIED | 07732 420976, supplied by the owner. Set as `SITE.phone`; shown on the contact page, in the footer and in organisation structured data. |
| Social profile links (Instagram, Facebook, TikTok, LinkedIn) in `src/data/site.ts` | VERIFIED | Confirmed correct by the owner, 16 December 2026. Supersedes earlier "provisional" notes. |
| About page quote: "The best part of what we do is making something complicated feel easy for the person actually running the business." attributed to Abukar S, Product & Operations Director | VERIFIED | Wording and job title supplied by the owner, 18 December 2026. Individual team pages were removed at the owner's request. |

## Barber brochure (added 21 December 2026)

| Fact | Status | Source / note |
|---|---|---|
| Barber and salon customers also get their own website, built alongside the booking system | PROVISIONAL | Owner instruction, 21 December 2026. Whether the £29 a month covers the website or it is quoted separately is not stated; the brochure says "Your website and booking system for £29 a month". Confirm before printing. |
| "Commission and fees" as how booking apps charge, against "One monthly price" for us | PROVISIONAL | Generalised from the comparison already on `/solutions/barbers-salons` (marketplaces take commission, subscription apps often charge per team member). No competitor is named. |
| Brochure logo | VERIFIED | The same wordmark SVGs the site header uses (`public/brand/onesimplesite-wordmark-*.svg`). |

## Barber brochure v6 (added 21 December 2026)
- Owner-stated from the repo, not independently verified for print: single-slot protection against simultaneous bookings; booked appointments keep the price and duration they were booked at; late changes become requests approved by staff; time off removes online availability; barbers can be restricted to their own chair; client list export. Status: PROVISIONAL until demonstrated in the live demo.
- "£29 a month, whole shop" (not per barber): PROVISIONAL, owner instruction; does not name competitors in print.
- Competitor research (Trustpilot/Capterra reviews) used only for themes (forced app download, fees, support), never quoted or named in print.

## Brochure back panel (added 21 December 2026)
- "Please recycle me after use" and the small-print terms: owner request. Terms text avoids VAT, company name and registered details because those are still BLOCKED above.
- FSC and carbon-balanced marks: NOT printed. Two blank 14 x 17 mm slots are reserved on the back panel; the printer must supply the marks, the FSC licence code and any carbon-balanced claim. Do not add either mark without the printer's certificate.

## Websites brochure draft (22 Dec 2026)

| Claim in print | Status | Note |
|---|---|---|
| Launch £189 (was £249), 3 pages, 5 to 7 working days, 1 round of changes; Growth £489 (was £649), 10 pages, 10 to 14 working days, 3 rounds, advanced SEO, business email, basic analytics | PROVISIONAL | Owner-supplied package data (see packages row above). |
| "We write it for you", "built to work on every screen", "you see it before it goes live", enquiry form to inbox | PROVISIONAL | Carried from earlier brochure copy and the process described by the owner; confirm before print. |
| Example sites shown (FixNow Mechanics, BrightLearn, Wedsent, True to Detail) | NEEDS OWNER CONFIRMATION | Confirm each client agrees to appear in print. Legal strip says only "illustrative". |
| Hosting & Care £29/month | Not printed | Still provisional. |

### Websites brochure v7 (22 Dec 2026), objections panel
- Flap objections ("too small", "no time", "too expensive", "don't know where to start") come from published UK/US surveys on why small businesses lack a website (GoDaddy UK, Forbes Advisor, vendor guides). Used as themes only. No statistics printed.
- Replies are PROVISIONAL claims: "Customers look you up before they call" is general behaviour, not a measured stat; "We reply with a plan" depends on the reply-time promise, which is BLOCKED and not printed.
- Example sites shown: FixNow Mechanics (own), BrightLearn, Wedsent, True to Detail. Client permission still needed for the last three.

### Websites brochure v8 (23 Dec 2026), wording pass
- Flap is now a "To do" list scene (illustrative, no claims beyond "customers look you up before they call", a general behaviour claim; no statistic printed).
- Headlines replaced: "Whatever you sell, we build the site." and "A website that's ready for customers." Removed "You do one thing" and "Your one job" lines.
- "Changes included after your first draft" reflects 1 round (Launch) / 3 rounds (Growth), PROVISIONAL.

### Websites brochure v9 (23 Dec 2026)
- Cover: single FixNow Mechanics phone (own business), captioned "A site we built". Search-card mock removed.
- Flap "What it takes from you": 1 short form, 1 written price (agreed before work begins), 5-7 working days (Launch; Growth 10-14), draft reviewed before going live. All PROVISIONAL package claims, as above; "No surprises later" is tone, not a guarantee.

### Websites brochure v10 (23 Dec 2026)
- Cover: search-results component. Top result is FixNow Mechanics (own business; title/snippet taken from its live site), tagged "A site we built". Grey results are placeholders, no competitors named.
- Flap: "Built by us. Like yours." with ReadySold, Graceful Divine Melts, PokePiece TCG desktop frames. Client permission NEEDS OWNER CONFIRMATION for any not owned by us.

### Websites brochure v11 (23 Dec 2026)
- Cover: drawn phone UI (search result with Call button, incoming-call card). Illustrative; "Your Business Name" is a placeholder, no real brand or review.
- Flap: drawn enquiry form and inbox notification ("Sam", 07700 900123 are placeholders). Depends on the enquiry-form-to-inbox claim, PROVISIONAL.
- No site screenshots used on the flap any more.

### Websites brochure v12 (23 Dec 2026), copy edit
- Rewrote headlines and lines; removed duplicated claims. "Search basics set up" = Essential SEO (Launch). "Basic analytics" and "business email" are Growth only. "Priced in writing first" matches the written-price-before-work term. "Servicing and repairs at your door" is placeholder phone UI copy.

## Brochures v9 (barber/salon) and v13 (websites), 23 Dec 2026: Brochure Studio rebuild

Rebuilt from scratch with the `print/skills/brochure-studio/SKILL.md` method. Palette, structure and imagery changed (barber: ink, cream, brass; websites: ink, bone, green). The online-stores brochure is not being produced.

**Imagery (people photos, Pexels free licence: commercial use allowed, no attribution required, must not imply endorsement; files in `print/img/people/`)**
- p1836983 (barber cover), p2076930 (barber flap), p4952625 (barber inside 1): photographer Th2city Santana on Pexels for p1836983/p2076930; p4952625 photographer to confirm on the Pexels page before print.
- p7154641 (websites cover, detailer): Torque Detail. p8470679 (websites inside 1, mechanic): photographer to confirm.
- Photos are illustrative only. They are not clients and not testimonials. Printed note: "Photographs are illustrative."

**Client proof**
- FixNow Mechanics and True to Detail: VERIFIED as OneSimpleSite clients (owner confirmation in session). Their live sites are shown as screenshots and named. PROVISIONAL: written permission to print their names/screens, and no quotes are used. Get approval before print.

**Claims**
- "Take bookings while you cut", £29 a month for the whole shop: PROVISIONAL (price; whether it includes the website).
- Launch £189 (was £249) and Growth £489 (was £649), page counts, 5 to 7 / 10 to 14 working days, revision rounds: as previous ledger entries.
- "Local businesses already run their websites with us, including FixNow Mechanics and True to Detail": VERIFIED per the above, subject to permission.
- Barber flap lines (notice and no-show rules, own diaries per barber, time off, late changes, emails in your words) describe the demo app features; the demo is the source.
- No guarantee, reply-time promise, VAT, company or address details printed.

**QR codes**: custom rounded renderer in `print/studio.py` (ECC Q, 4-module quiet zone, dark on white). Decoded successfully from the rendered PNG with OpenCV. Barber demo QR: barber.onesimplesite.co.uk/?c=b-demo. Start QRs: onesimplesite.co.uk/start?c=b (barbers) and ?c=w (websites). The `c` tag needs reading on the site's side to track scans (PROVISIONAL: confirm the pages ignore or log it). Test on 3 phones from the printed proof.

## Brochures, tracking and copy fix (23 Dec 2026)
- QR links now use `utm_source=brochure&utm_medium=websites` (start form) and `utm_medium=barbers` (demo shop). VERIFIED in code: `src/lib/attribution.ts` records utm_source/utm_medium and sends them with the Start form (X-OSS-Source header), so the owner's email shows the brochure source. The barber demo app does not record them (PROVISIONAL: add if scans of the demo need counting). Campaign/batch tags are not read; use utm_medium variants per print batch if needed.
- QR decode re-verified from the 300 dpi PDF render for both brochures (OpenCV).
- Copy corrected to match the product: `/start` is a four-step online wizard (package, add-ons, hosting plan, details), so the brochure says "a few quick questions", not "one short form" or "two minutes".
