# OneSimpleSite — Commercial Intelligence & SEO Growth Playbook
**17 December 2026 | Internal strategy | UK market**

## Executive decisions
1. Position OneSimpleSite as a technology partner for independent businesses: branded websites, managed commerce, booking platforms and bespoke operations software. Do not let £189 define the entire brand.
2. Use a repeatable Studio product for barbers and salons rather than rebuilding the booking engine for every customer. Keep the £29 subscription as a deliberately narrow booking-only tier, not a full custom CRM and website.
3. Proposed flagship price: £695 implementation + £49/month, single location, up to five bookable staff, agreed website scope. Founding offer £495 + £39/month for first three suitable shops, subject to scope and production readiness. SMS and processing separate. Premium £1,195 + £79/month for complex single-location businesses. Multi-location quote only until supported.
4. The existing demo is a real engineering foundation, not a production-certified payments or messaging service. Launch gates are mandatory.
5. Win early organic demand by connecting four differentiated search clusters: small business/local websites, CRM and portals, commerce, and niche operational software. Publish proof-led guides, comparisons and calculators.
6. Use data to allocate effort. The 60 sitemap entries are NOT 60 confirmed indexed pages. Search Console, GA4, keyword and backlink baselines are outstanding.

## Research method and confidence
This compilation combines the [completed multi-source research run](https://agent.tinyfish.ai/research/01a2843f-a707-7517-bc14-4e7720f45d03), earlier direct live-site inspection, Companies House financial statements, current vendor pricing, documented competitor search estimates, two GitHub projects and cost/scenario modelling. Prices and facts are dated to this compilation wherever possible. Third-party keyword/traffic numbers are estimates, not audited figures; no unavailable domain metrics are invented. Competitor marketing pages are useful evidence of propositions and advertised prices, not independent proof of performance. Recommendations, test conditions and assumptions are not observed business results.

Important corrections to the earlier automated report: sitemap coverage is not indexing; Booksy branded-search share is not customer/market share; the five-answer AI sample is not reliable market-wide evidence; ShopWired £34.95 is cheaper than £39/month, not dearer; Google historical logging errors do not prevent us from using December 2026 data or require waiting until 2027. CTI and One Beyond turnover were independently found in financial accounts in the earlier public research. Treatwell brand-volume claims were not adopted because of implausible results and unverifiable coverage.

## 1. Product portfolio and offer architecture
| Offer | Existing public pricing | Purpose | Recommendation |
|---|---:|---|---|
| Launch website | £189 | Basic small business website up to three pages | Retain as tightly scoped entry offer; no bespoke software promise |
| Growth website | £489 | Up to ten pages and stronger on-page SEO | Preserve margin through scope, revision and content limits |
| Hosting & Care | £29/mo | Web hosting, backups, small changes | Separate brochure-site care from platform operations |
| Booking | £29/mo | Booking software | Keep a narrow booking-only plan, separately identify activation and SMS |
| Studio platform | Proposed £695 + £49/mo | Branded site, booking engine, CRM/diary, support | Flagship one-location product after production gates |
| OneSimpleCommerce | £479 + £39/mo | Done-for-you commerce site and merchant management | Explain included build, recurring services and third-party processing |
| Bespoke CRM & portals | Quoted | Higher-complexity business systems | Paid discovery, documented scope, implementation and recurring support |
| Garage/mobile mechanic | Coming soon/quoted | Jobs, estimates, vehicle/customer records and tracking | Pilot based on FixNow; no unsupported product claims |
Source: [live homepage](https://onesimplesite.co.uk/), [pricing](https://onesimplesite.co.uk/pricing), [packages](https://onesimplesite.co.uk/packages), [booking](https://onesimplesite.co.uk/solutions/barbers-salons), [commerce](https://onesimplesite.co.uk/solutions/commerce), [garage](https://onesimplesite.co.uk/solutions/garages). Existing offers are distinct from proposed prices.

## 2. Size and segment economics
The UK Department for Business and Trade estimates 5.6m private-sector businesses at the beginning of 2026, 5.54m classed as small, and 1.5m employing staff. [Government release](https://www.gov.uk/government/statistics/business-population-estimates-2026/business-population-estimates-for-the-uk-and-regions-2026-statistical-release). NHBF has reported £5.8bn hair and beauty industry turnover in 2023–24 and its 2024 industry statistics put premises/businesses above 63,800; definitions differ from registered enterprises and do not equal addressable software buyers. [NHBF](https://www.nhbf.co.uk/about-the-nhbf/campaigning-for-you/industry-research-reports-and-statistics/nhbf-industry-statistics/); [ONS registered enterprises by area](https://www.ons.gov.uk/businessindustryandtrade/business/activitysizeandlocation/adhocs/3091hairdressingandbeautysalons2025).
Illustrative market penetration, not forecast: 25 Studio shops on £49/month = £1,225 MRR (£14,700 ARR run rate); 100 = £4,900 MRR (£58,800 ARR); 250 = £12,250 MRR (£147,000 ARR), excluding setup, churn, taxes, support and overages. The reachable market is independent owners willing to change booking workflows; neither premises count nor consumer app searches equals that segment.

Target profiles:
- 2–5 chair appointment-led barbershops: strong first market; existing audience, multiple calendars, branded direct channel, no-show pain.
- Walk-in dominant shops: sell optional appointments + walk-in diary, not forced online booking.
- Solo barber/salon: cost-sensitive; sell booking-only or website-only instead of expensive full suite.
- Hair salons: higher service complexity (colour processing, patch tests, consultation, multiple resources, assistants, longer treatments). Do not claim suitability for every workflow until tested.
- Multi-location: workforce management, location-specific services, reporting, and tenant/data isolation increase complexity. Quote only until verified.
- Ecommerce: independents needing managed hosting and storefront operations rather than DIY.
- Mobile mechanics/detailers: recurring jobs, quote approvals, invoices, customer tracking. Distinct industry pages and pilot.

## 3. What the code actually establishes
Repositories inspected: [MEMZ](https://github.com/AbuFitz/memz-barbers-demo), [REPHAIR](https://github.com/AbuFitz/aquestiontestingclient). Both default branches are claude/determined-noether-kdcavq at inspection. MEMZ README, engineering/deploy docs, app routes, server actions, schema, tests and outbox inspected; REPHAIR README, engineering docs and package manifest corroborate architecture; no tests executed and no production environments audited.

| Capability | Evidence in MEMZ repository | Commercial status |
|---|---|---|
| Website/landing pages | app/(site): home, services, team, about, visit, work, contact, legal, booking; /links | Demo implemented, real content approval required |
| Availability, service or barber first, any available | app/api/availability, pick-any; lib/actions/booking.ts; DB tests | Code/test coverage present, validate deployment |
| Customer accounts | Supabase Auth, account routes, own appointments, reschedule/cancel, dependant bookings | Code evident, production auth/email required |
| Owner & staff | app/studio pages: today, customer list, settings, emails, time off; diary grid | Code evident |
| Desk/phone/walk-in booking | createBookingAction and E2E case | Code evident |
| Customer history/private notes | staff notes table, customer scope in diary | Code evident |
| Staff schedules | working periods, exceptions, blocks, time off conflict preview | Code evident |
| Cancellation and no-show policy | snapshots, audit, simulated fee/waiver; tests | Simulation only; never represent as actual collection |
| Appointment emails | queued confirmation/reminder/change/cancel, outbox, branded templates | Sandbox only; durable real sender and scheduled worker needed |
| Double booking | Postgres tsrange exclusion constraint, advisory locks, concurrent attempts test | Strong design; rerun regression/load tests |
| Roles and permissions | RLS, authenticated narrowly granted mutations, owner/staff/customer scopes | Design and test cases present; external security review before real data |
| SMS | No SMS provider established in inspected actions/dependencies/schema | Not production-proven; new integration |
| Deposits/card-on-file | README explicitly says no payments; no Stripe SDK in inspected package manifests | Not production-proven |
| Stock, POS, payroll, commissions, marketing automation, live financial accounting | Not evidenced in inspected barber code | Do not sell as included |
| Multi-location/tenant isolation | Schema designed around a studio; no verified multi-tenant product | Not production-proven |
| Analytics | appointment and value counts per product brief; actual settled revenue not proven | Distinguish scheduled value vs paid receipts |

REPHAIR explicitly calls for a speculative acquisition concept and synthetic operations; MEMZ states placeholder names, timings, most prices and cancellation policy. Demo code must not be treated as real customer data or proof of signed customers. Both projects share considerable architecture: consolidate a core, then configure site branding, hours, booking rules, staff and menu. Do not copy customer-specific data or third-party content between businesses.
Key code links: [MEMZ engineering](https://github.com/AbuFitz/memz-barbers-demo/blob/claude/determined-noether-kdcavq/docs/ENGINEERING.md), [deployment](https://github.com/AbuFitz/memz-barbers-demo/blob/claude/determined-noether-kdcavq/docs/DEPLOY.md), [booking actions](https://github.com/AbuFitz/memz-barbers-demo/blob/claude/determined-noether-kdcavq/lib/actions/booking.ts), [studio actions](https://github.com/AbuFitz/memz-barbers-demo/blob/claude/determined-noether-kdcavq/lib/actions/studio.ts), [schema](https://github.com/AbuFitz/memz-barbers-demo/blob/claude/determined-noether-kdcavq/supabase/migrations/20261203000001_schema.sql), [rules tests](https://github.com/AbuFitz/memz-barbers-demo/blob/claude/determined-noether-kdcavq/tests/db/rules.test.mjs), [REPHAIR brief](https://github.com/AbuFitz/aquestiontestingclient/blob/claude/determined-noether-kdcavq/README.md).

## 4. Competitive landscape: pricing and commercial model
All figures are advertised, December 2026 research snapshot; fees, taxes, payment method and inclusions differ. No unsupported claims that competitors lack features.
| Competitor | Entry pricing | Core appeal | Implication |
|---|---:|---|---|
| Booksy | £40 + £5/additional user, ex VAT | Booking/marketplace, reminders included, reporting | Do not claim cheaper for all customers; compete on owned website and controlled experience |
| Slick Essential | £22 + £14/additional column, ex VAT | Salon software, free unlimited reminders stated | Strong competition even at £29–£49; full branded site is differentiation |
| Slick Advanced | £37 + £21/additional column, ex VAT | More advanced salon management | Good comparison for 3–5 chairs |
| Square Appointments | £0 / £29 / £69 per location | Mature payment ecosystem | Free tier is tough for solo users |
| Fresha | £14.95 solo, £9.95 per bookable team member reported; check locally | Marketplace and direct links; new-client fee conditional; messaging allowance | Lower-cost solo, strong reach. Do not imply commission applies to direct bookings |
| Nearcut | £0 shop plan with client booking fee; subscription quoted | Barber-focused, reminders and deposits | Compare customer vs business total cost; quoted plan may be suitable |
| FadeFoundry | £149 + £12/mo founding (one page) | Connects booking provider rather than own software | Entry website competition; third-party subscription extra |
| My Webby | £29.99/mo incl VAT, no upfront | Managed barber website | Emphasise depth vs button-only sites |
| Design to Scale | £999 upfront for year 1, ex VAT; or £99/mo, 12-month min | 5 custom pages, links to existing booking tool | £695 + £49 is credible for more integrated service |
| Stratford Digital | £1,049+ fixed | Booking-first website, code ownership | Useful direct benchmark; scope and ongoing costs differ |
| Augustova | £8k–£30k quoted range for custom business software | Independent bespoke builds | Do not sell unlimited bespoke coding for £695 |
Sources: [Booksy](https://biz.booksy.com/en-gb/pricing), [Slick](https://www.getslick.com/solution/salon-management), [Square](https://squareup.com/gb/en/appointments/pricing), [Fresha](https://www.fresha.com/en-GB/pricing), [Fresha messaging allowance](https://www.fresha.com/en-GB/help-center/knowledge-base/billing-and-fees/412-manage-your-communication-balance), [Nearcut](https://nearcut.com/en-GB/pricing), [FadeFoundry](https://fadefoundry.co.uk/pricing/), [My Webby](https://mywebby.co.uk/barbers), [Design to Scale](https://websites.designtoscale.co.uk/industries/salons-barbers/), [Stratford](https://stratford.digital/for/barbers), [Augustova](https://www.augustova.co.uk/custom-software-development). Fresha GBP amounts corroborated by vendor-comparison research but their official page can render USD depending on locale; recheck before publishing.

### Total cost comparison by chair count (monthly subscription only, excl VAT for vendor prices quoted excl VAT)
| Chairs | Booksy | Slick Essential | Slick Advanced | Proposed Studio |
|---:|---:|---:|---:|---:|
| 1 | £40 | £22 | £37 | £49 |
| 3 | £50 | £50 | £79 | £49 |
| 5 | £60 | £78 | £121 | £49 |
| 8 | £75 | £120 | £184 | £79 proposed premium tier if supported |

Studio includes a full website; competitors may include booking pages, reminder allowances, marketplaces or other benefits. Setup £695 not included in table, and OSS SMS extra. Year one Studio = £1,283 before SMS and payment fees, vs £600 for three-person Booksy subscription alone, £600 Slick Essential, £948 Slick Advanced. A £489 Growth site and £29/month care added to three-chair Booksy costs £1,437 in year one if bought separately; that is an illustrative OSS site + Booksy alternative, not Booksy's own fee. Comparisons must account for VAT on both sides and actual scope. Years two onward Studio £588 subscription at unchanged pricing; no setup again.

### Booking website proposal and pricing tiers
| Tier | Build/onboarding | Monthly | Intended scope |
|---|---:|---:|---|
| Website only | £189 or £489 | £29 care optional | Marketing website; existing third-party booking link |
| Booking-only | £149 | £29 | Standard hosted branded booking experience, 1–2 staff (proposed), no custom site, fixed onboarding |
| Studio Founding | £495 | £39 | First 3 qualified shops, standard single site, fixed scope; use written pilot agreement |
| Studio | £695 | £49 | Up to five staff; custom branded marketing site within agreed 5-page scope; booking, accounts, diary, core CRM, core transactional email, routine support |
| Studio Plus | £1,195 | £79 | Larger website/agreed richer implementation and up to 10 staff only after capacity/feature validation; enhanced onboarding/support |
| Bespoke/multi-location | From £2,500 quote | From £99 quote | Discovery and separately priced integrations; no promised advanced functionality until scoped |

These are suggested prices, not current listings. Price setup 50% upfront/50% signoff; monthly from launch; specify hosting/backup scope, support response hours, 30 minutes/month small changes in Studio, separately bill major changes, domains/website source ownership and platform licensing/data export separately. Confirm VAT status and display consistently. Keep baseline SMS unbundled or as deliberately sized credits; avoid artificial “unlimited” promises.
Do not promise no contracts while amortising labour over a minimum term; choose either upfront recovery/month-to-month or explicitly disclosed commitment. No guaranteed SEO outcomes. Offer a 90-second, synthetic-data demo with permission, then 20-min discovery.

## 5. SMS, payments and cost-to-serve
Official sources: [SMS Works](https://thesmsworks.co.uk/pricing) advertises from 3.1p + VAT per UK text (volume tier dependent); [Twilio](https://www.twilio.com/en-us/sms/pricing/gb) lists US$0.056 per UK mobile/alphanumeric outbound segment and possible other fees; [Esendex](https://www.esendex.co.uk/pricing/) 500 for £54, 2,500 for £143, 10,000 for £468 (bundle prices). Shop-facing retail proposal 8p per UK SMS segment, 100 for £8, 500 for £40, 1,000 for £80. Use provider quotation and VAT before launch. At 4.5p assumed landed cost (not an actual invoice), contribution per segment 3.5p (43.75% before operations). If provider lands at 6p, margin falls to 25%. Bill by segments and disclose international messages, Unicode/long-message split, failures/refunds and any sender fee. Use cap/auto-top-up opt-in, balance alerts, monthly message report, transactional email fallback. Do not send bulk marketing disguised as reminders. [ICO service vs marketing guidance](https://ico.org.uk/for-organisations/direct-marketing-and-privacy-and-electronic-communications/direct-marketing-guidance/identify-direct-marketing/).

| Monthly appointments | One reminder each: customer price at 8p | Two SMS per appointment: customer price | Provider assumed 4.5p per segment (2 msgs) |
|---:|---:|---:|---:|
| 150 | £12 | £24 | £13.50 |
| 400 | £32 | £64 | £36 |
| 800 | £64 | £128 | £72 |
| 1,200 | £96 | £192 | £108 |

For a 3-chair shop 400 bookings, Studio £49 + £32 for one SMS each = £81/month, more than £50 Booksy before VAT. Therefore recommend email confirmations plus one optional SMS reminder or targeted SMS on first-time clients, high-value appointments, no-show risk; do not compete solely on claims of lower subscription.
Payment: [Stripe UK](https://stripe.com/gb/pricing) lists 1.5% + 20p standard UK online card; premium/international and Connect charges differ. £5 deposit costs about £0.275 (5.5%), £10 £0.35, £25 full appointment £0.575. 400 £5 deposits cost ~£110 processing at this rate. Businesses bear card fees, not hidden in £49/month. Confirm connected-account model and obligation before launch. No platform commission unless explicitly agreed.
Actual payment implementation should support webhook signature verification, idempotency, paid/failed/refunded states, refund handling, documented cancellation policy, reconciliation, merchant ownership, no stored raw card data and dispute support boundaries.

### Infrastructure
[Supabase](https://supabase.com/pricing): Pro $25/month incl $10 compute credit; additional projects from $10/month. [Vercel](https://vercel.com/pricing) Pro $20/month base, usage/seat extras. [Resend](https://resend.com/pricing) Pro $20/50,000 emails, 10 domains, overage/extra domain terms. Currency and tax fluctuate. For scenario models only, assume £0.80/USD; shared base = £52/month equivalent ($65), before usage, domains, monitoring, VAT and backups. Separate Supabase project per studio increases cost by ~$10/project beyond first; strong isolation but maintenance overhead. Shared multi-tenant engine needs tenant IDs/RLS/constraints, per-tenant queue routing, export/deletion, tenant migration and isolation tests; cannot assume existing single-studio schema already supports it.
Model at 10 shops: shared £52 base / 10 = £5.20 each, plus £4 incremental infra allowance, £2 domain allocation, 20 min support at £30/hour = £10, total £21.20. £49 contribution £27.80 (56.7%) before sales, overhead, taxes and dev. Separate projects adds ~£7.20 each at 10 shops to £28.40 total, £20.60 contribution. At 3 shops, base £17.33 + other £16 = £33.33, £15.67 contribution shared; separate projects add ~£5.33 average. These are planning assumptions; measure actual provider invoices and minutes per client rather than treating as profit.
Setup margin at 18 hours × £25 plus £45 direct cost = £495: £695 gives £200 (29%); £495 breaks even. At 24 hours × £25 + £45 = £645, £695 gives £50. At £30/hour and 18 hours + £45 = £585, £695 gives £110. Aim for <12 hours after templates and automation before scaling. Charge custom work separately. Use time records and compare closed-won prices.
Scenario, no churn: 3 new Studio shops per month for 12 months = 36 × £695 = £25,020 setup revenue plus 3×49×78 = £11,466 subscriptions during year (assuming start of month), exit MRR £1,764; combined £36,486 gross. 6 shops/mo: 72 customers, £50,040 setup, £22,932 subscriptions, £3,528 exit MRR. Model capacity; 6 × 18 hours = 108 implementation hours monthly, plus growing support. Do not promise full-scale delivery without team capacity. Monthly cancellation and refunds reduce results.

## 6. Production release acceptance
P0 before selling live deposits/reminders: turn off demo clock/personas; isolate production data; secure credentials and least privilege; owner/staff/customer RLS tests; race and timezone tests; actual email sending domain and scheduler; SMS integration and message credit accounting; payment flow only once implemented; error monitoring and alerting; backup restoration rehearsal; privacy and retention controls; merchant onboarding and rights, approved brand/media; documented migration and customer data export. Separate client onboarding from all platform releases.
P1: audit logs visible to owner, consent and deletion workflow, export CSV, admin support dashboard, month-end payment reconciliation, staff permission matrix and a documented offboarding plan. Use uptime and incident response targets only when capable of meeting them.
P2: waitlist, resource constraints for salon colour/patch test, multi-location, marketing campaigns, stock, POS and richer staff reporting. Treat as backlog, not present feature list.
For data protection: verify controller/processor roles, data-processing terms, subprocessors, retention, security, and privacy notices with qualified advice. Pure reminders must not contain marketing unless marketing requirements are met. Consider special category data risks around allergies/health; collect only needed data. Get permission to showcase prospective businesses; demos should be noindex, synthetic and gated where appropriate. No real appointment records in demos.

## 7. Marketing and organic competition
Large businesses prove scale but not direct comparison. Filed Yell Holdco FY26 revenue £90.9m; Solutions £31.6m from £13m FY25. One Beyond Limited FY24 revenue £14.105m, support/hosting £1.828m. CTI Digital FY25 £14m vs £11.9m FY24; operating losses reported. Shopify FY25 global $11.556bn. Revenue is not profit, and none proves success from SEO. Sources: [Yell filing](https://find-and-update.company-information.service.gov.uk/company/12315720/filing-history), [One Beyond filings](https://find-and-update.company-information.service.gov.uk/company/04126477/filing-history), [CTI filings](https://find-and-update.company-information.service.gov.uk/company/04884651/filing-history), [Shopify 10-K](https://www.sec.gov/Archives/edgar/data/1594805/000159480526000007/shop-20251231.htm).

### Search competitors (not market share ranking)
| Segment | Competitors | Learn from | Counter-position |
|---|---|---|---|
| Local web | Stuffed Monkey, Rufus, Mint, Aeroy, WGD, Pacrose, Ron Studios, Buzzozo | Local service/location content, trust, transparent scope, actual portfolio | Genuine local case studies + web/system bundle |
| National web | DotGO, Haywood, Midlands Code Lab, SaySEO, The Web Studio | Fixed pricing, workflow, comparison pages, packages | Own site/code, transparent inclusions, not only lowest cost |
| Bespoke development | One Beyond, CTI, Digitav, Boolet, Augustova | Distinct portals, CRM, integrations, proof, higher project values | SME-sized scoped platform plus support |
| Ecommerce | Shopify, ShopWired, EKM, Vivaxo | Pricing, research/comparison guides, product detail | Managed custom storefront, total cost, platform control |
| Booking | Booksy, Fresha, Slick, Nearcut, Square, Limmere | Industry pages, pricing matrix, switching, booking fees, no-show articles | Branded website + first-party operational tools |
| Garage/detail | GarageDash, Garage Hive, TechMan, Garage Shift, Garage Desk, ValetBooker | Price tiers, feature pages, trials, vertical specificity | Real mechanic workflow and web + job system (once ready) |
Sources: [Stuffed Monkey](https://stuffedmonkeywebdesign.com/locations/hemel-hempstead/), [Rufus](https://www.rufusdesign.co.uk/where-we-operate/hemel-hempstead), [Mint](https://mintdesigns.uk/web-design/hemel-hempstead), [Aeroy](https://aeroy.co.uk/frequently-asked-questions), [DotGO](https://www.dotgo.uk/affordable-website-design), [Haywood](https://haywoodwebdesign.co.uk/small-business-web-design/), [Midlands](https://midlandscodelab.co.uk/web-design), [Digitav](https://www.digitav.com/), [Boolet](https://boolet.co.uk/services/bespoke-software-development), [ShopWired](https://www.shopwired.co.uk/pricing), [EKM](https://www.ekm.com/ecommerce/cost), [GarageDash](https://garagedash.co.uk/), [Garage Shift](https://garageshift.co.uk/mobile-mechanic-software), [Garage Desk](https://garagedesk.co/).
Semrush November 2026 estimates Fresha global visits 15.73m and UK 2.93m; Booksy global 13.34m and UK 1.32m. Those include consumer discovery/appointments, not solely software buyer traffic; Booksy's publicly shown US ranked queries include local consumer searches, which OSS should not chase. [Fresha traffic](https://www.semrush.com/website/fresha.com/overview/), [Booksy traffic](https://www.semrush.com/website/booksy.com/overview/). Public Semrush reports for several smaller domains could not be retrieved; no estimates invented.

### Evidence of demand
The KWS Trends London report 6 Dec 2026 estimates UK "web design London" 3,200/mo and KD 31; Google Planner data on same report 2,400. Related agency London 2,400; company London 1,600; designer London 1,500; bespoke web design London 210 KD37; affordable web design London 170 KD18; ecommerce web design London 140 KD23. The report's selected SERP includes Plug & Play, Create Designs and DotGO. [Source](https://www.kwstrends.com/keywords/uk/web-design-london). These are third-party estimates, not exact metrics; variants overlap.
A UK geo-modifier study reports web design UK 1,000/mo and 2,910 aggregate variants that explicitly name the country. [Source](https://hadalmedusa.com/areas/). Earlier deep report cites an agency's September 2026 Ahrefs pull for web design Hertfordshire 500, agency 200, freelance 150, responsive 150 and 1,400 across 11 terms; [source](https://clicksbracket.com/web-design/hertfordshire-uk), lower confidence/vendor report; verify in keyword platform. Do not combine overlapping variations. Small business web design range 260–1,600 monthly over Nov 2025–Oct 2026 is a vendor-reported DataForSEO series; lower confidence, not a stable monthly average. [Source](https://peakdigital.online/web-design/small-business-website-design).
No independently verified UK volumes, CPC or KD for most booking, CRM and garage keywords. All remaining targets in this report are candidate queries to validate, not measured search volumes. Prioritise commercial intent, proof, fit, delivery readiness and competition.

## 8. Website audit and architecture
Observed homepage canonical and index/follow; sitemap 60 URLs; 12 local pages; six DIY builder guides; relevant solution pages; robots allows public site, disallows api/onboard/checkout. Missing case-study sitemap entries for PokePieceTCG and Graceful Divine Melts observed, and empty extraction on PokePiece and True To Detail needs actual HTTP and rendering investigation. Homepage hides important commercial product detail behind a visual layout; ensure content accessible as HTML. /web-design presently a geographical directory rather than comprehensive national service page. Dedicated bespoke software and CRM hubs are absent. Legacy meta keywords have no Google ranking effect. Location page boilerplate repeats across towns; add genuine locally relevant data/proof or consolidate rather than create hundreds. Preview/demo/checkout/portal private utility paths should not be indexable if inappropriate; check HTTP, canonical, robots and sitemap alignment. Robots exclusion alone does not guarantee no indexing. Do not block Google from reading a necessary noindex directive.
Source: [sitemap](https://onesimplesite.co.uk/sitemap.xml), [robots](https://onesimplesite.co.uk/robots.txt), [web design](https://onesimplesite.co.uk/web-design), [Hemel](https://onesimplesite.co.uk/web-design/hemel-hempstead), [Watford](https://onesimplesite.co.uk/web-design/watford), [Google spam policies](https://developers.google.com/search/docs/essentials/spam-policies), [Google search meta tags](https://developers.google.com/search/docs/crawling-indexing/special-tags).

### Revenue-oriented site architecture and keyword ownership
| Destination | Primary and secondary demand candidates | Page job | Priority |
|---|---|---|---|
| /web-design | small business website design; small business websites UK; fixed price web design; affordable web design UK; website development for small businesses; professional business websites | National service hub; process, actual proof, clear packages | P0 |
| /web-design/hertfordshire | web design Hertfordshire; Hertfordshire web design agency; website design Hertfordshire; web development Hertfordshire | Local county hub; links to real coverage | P0 |
| /web-design/hemel-hempstead | web design Hemel Hempstead; website designer Hemel Hempstead; website development Hemel; small business website Hemel | Local proof; quote CTA | P0 |
| /web-design/watford | web design Watford; web designer Watford; web development Watford | Local proof | P1 |
| /web-design/st-albans | web design St Albans; website designer St Albans | Local proof | P1 |
| Existing other town routes | web design + Luton, Dunstable, Harpenden, Hatfield, Welwyn Garden City, Stevenage, Aylesbury, Milton Keynes, London | Audit uniqueness and performance; don't add thin variants | P1 |
| /services/bespoke-software-development | bespoke software development UK; custom business software; bespoke software for SMEs; custom software development company; software development for small businesses | Plain-language product/problem examples | P0 |
| /services/crm-development | custom CRM development; bespoke CRM system; CRM for small business; custom customer management software; CRM developer UK | Demo workflows, prospect qualification | P0 |
| /services/customer-portals | customer portal development; client portal software development; bespoke customer dashboard; customer self-service portal development | Showcase actual permissioned flows | P0 |
| /services/business-automation | business process automation UK; automate admin; spreadsheet replacement software; business workflow automation; API integration services | Operational symptom and discovery | P1 |
| /services/web-applications | web app development UK; custom web application development; business dashboard development; internal tools development | Distinct high-intent scope | P1 |
| /services/website-maintenance | website maintenance UK; website hosting and support; website care plans; website management for small businesses | Clearly scoped recurring service | P1 |
| /web-design/ecommerce | ecommerce website design UK; ecommerce website development; online shop design; ecommerce website for small business; custom ecommerce website | Services-led choice, link commerce | P0 |
| /solutions/commerce | managed ecommerce platform; ecommerce platform UK; done for you online shop; online store builder with support; no additional platform transaction fee ecommerce | Product-led, transparent pricing | P0 |
| /solutions/barbers-salons | barber booking system UK; barber booking software; salon booking software; hair salon appointment system; barber CRM; salon management system for small shops | Studio product hub with honest feature status and pricing | P0 |
| /industries/barbers | barber website design; barbershop website with booking system; website for barber shop; barber website UK; build a barber website | Website-led, use demo proof (labelled) and package | P0 |
| /industries/salons | salon website design; hair salon website with booking; beauty salon web design; salon website design UK | Different audience, specific services and proof | P1 |
| /solutions/barbers-salons/deposits | barber appointment deposits; salon booking system with deposits; no-show fee software; deposit booking system | Only publish product claims after payment live; educational first | P1 |
| /solutions/barbers-salons/reminders | barber SMS reminders; salon appointment reminders; appointment booking with SMS; reminder system for salon | Transparent charges, proof of delivery after integration | P1 |
| /solutions/garages | garage management software UK; garage job management software; garage CRM; garage website and booking system | Coming-soon clarity and enquiry | P1 |
| /solutions/mobile-mechanics | mobile mechanic software; mobile mechanic job management; mobile mechanic invoicing software; mobile mechanic scheduling | Existing workflow proof, tracking if verified | P1 |
| /solutions/car-detailing | car detailing booking software; car detailing CRM; valeting business software; car detailing website with booking | True To Detail permissioned example | P1 |
| /industries/events | event business website; event booking management system; 360 booth website; photo booth booking software | 360 Captures concept if consented | P2 |
| /industries/tutoring | tutor website design; tutoring business website; online tutoring booking system | BrightLearn proof | P2 |
| /industries/childcare | nursery website design; daycare website; childcare website design UK | Childcare-specific proof, no unsupported parent portal claim | P2 |
| /industries/trades | websites for tradespeople; plumber website design; electrician website design; builder websites | Proof, quote-driven flow | P2 |
All new routes are proposed, not already published. Consolidate overlapping terms onto one canonical page; feature page only where distinct intent and depth justify it.

### Decision-stage comparison and editorial content (priority queue)
| Content | Target search/decision | Conversion |
|---|---|---|
| Booksy alternative UK | own website booking vs marketplace | Studio demo |
| Fresha alternative UK | subscriptions, marketplace fees, messaging allowances | Studio cost demo |
| Nearcut alternative | customer fee vs shop subscription | Studio |
| Slick vs Booksy vs Studio | 1/3/5 chair cost scenarios | Studio |
| Best barber booking systems UK | independent comparison and limitations | Demo |
| Barber website cost UK | website vs linked booking vs own engine | Pricing |
| Salon website cost UK | website with booking and care | Pricing |
| How to switch booking software | import records, parallel launch and export | Migration call |
| No-show calculator | cost of missed appointments | Demo |
| Booking deposits guide | policy, card fee and workflow | Educational until live |
| Appointment SMS cost calculator | volume, segment, provider charges | Studio |
| How to manage a multi-chair diary | staff availability and exceptions | Demo |
| Shopify alternative UK | managed store, payment and platform fees | Commerce |
| WooCommerce alternative | managed updates and ownership | Commerce |
| ShopWired vs OneSimpleCommerce | UK store costs; accurate incl fees and build | Commerce |
| EKM alternative | service scope and cost | Commerce |
| Ecommerce website cost UK | build and recurring tradeoffs | Pricing |
| Ecommerce platform fee calculator | year-one vs recurring cost | Commerce |
| How to migrate stores without SEO loss | redirects, schema, index checks | Enquiry |
| Bespoke CRM vs HubSpot | process fit, licenses, switching, support | CRM |
| Custom CRM development cost | discovery, scope, integration | Quote |
| Customer portal development cost | roles, workflows, security | Quote |
| Replacing spreadsheets with software | operational triggers and alternatives | Quote |
| Small business website cost UK | package scope and total cost | Packages |
| Fixed price vs monthly website | code/domain ownership, cancellation | Packages |
| Best software for mobile mechanics UK | jobs, quotes, invoices, tracking | Garage pilot |
| Detailing business booking software | service duration, mobile vs fixed | Detailing |
| What to ask a website agency | scope, SEO, support and handover | Growth |
Topics should be written from product evidence and competitors' primary current pages. Never post promotional comparison as neutral independent ranking; disclose OSS authorship. Address both strengths and weaknesses, show fees and tax consistently, revise quarterly or when vendor pricing changes. Use real screenshots (approved), screenshots should supply evidence rather than stock filler, and embed relevant demo CTA.

## 9. Acquisition beyond conventional articles
- Programmatic only where unique data: anonymised, consented actual service workflows, local market case studies, original calculators, public documentation. Never generate hundreds of thin city × industry × service permutations.
- Original research: recruit consenting 25–50 shops, survey appointment volume, booking tool, no-show rates, deposit policies, software spend; publish methodology, sample limitations and anonymised aggregate; not representative national stats. Repeat quarterly.
- Interactive no-show calculator: appointments × no-show rate × average ticket × proportion recovered; label assumptions and avoid promising actual improvements. SMS calculator compares one/two segments, reminder count, fee and VAT. Ecommerce calculator separates build, subscription, processing, app fees and migration.
- First-person case studies: baseline, scope, target customer, screenshots, workflow, measured changes from GSC/GA4 and owner-approved testimonial. Do not claim demonstrated results for speculative demos.
- Local search: eligible GBP only, truthful service area/address, consistent business entity, genuine reviews, service links, UK company details. Partnerships: local business networks and directories, chambers, local trade suppliers, salon trainers/barber academies; avoid paid link networks, mass reciprocal links, fabricated reviews.
- Acquisition: segment prospects into no website, link-only site, marketplace-heavy and high-admin shops. Qualify actual decision maker, chair count and booking volume. Offer personalised 90-sec walkthrough; two respectful follow-ups then stop. Track demo to call, call to quote, quote to won, CAC and time. Seek permission for brand/content; avoid launching unapproved public client impersonation.
- AI search: entity clarity, useful answers, accurate pricing, cite source data, accessible text, verified projects; Google SEO fundamentals apply. No special magic schema or guarantees. [Google AI guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), [spam policies](https://developers.google.com/search/docs/essentials/spam-policies).
- Internal linking: guides → corresponding comparison → service; location → industry where relevant; case study → service and industry; no generic footer-only linking. Use descriptive anchor variants, breadcrumb schema, track orphan pages. Avoid brand cannibalisation between OneSimpleSite and separate commerce site by selecting ownership of each primary topic and crosslinking appropriately.

## 10. Measurement and experiments
Baseline GSC Domain property: UK web search last 90 days and prior comparison, page, query, device, date, clicks, impressions, CTR, position, indexing reasons, sitemap discovery, links. Export GA4 acquisition and landing pages and lead/quote quality; distinct discussion: GSC impressions are discovered via search vs GA4 sessions, do not expect equality. Use source/medium and first-touch/last-touch where useful, record business-level signed customer revenue. No personal data in analytics events.
Track generate_lead only successful submission; demo_request; click_call; click_whatsapp; qualified_lead; quote_sent; won_project (CRM); active_subscription; cancellation; gross contribution. Cross-domain attribution where booking/checkout/merchant domains require; verify consent setup and avoid double counting. 
Experiment budget and decision framework: 
- First 30 days: 30 targeted prospects by 3 segments, 10 each; qualitative feedback; do not infer statistical certainty.
- 60 days: test 2 hero propositions on meaningful traffic (brand website vs management system); measure qualified enquiries and conversion, not only clicks; if traffic insufficient run prospect interviews.
- Pricing discovery: quote standard £695 + £49 to qualified leads; offer founding discount transparently only where appropriate; record objections (price, SMS, migration, missing feature, payment, trust), setup hours and support hours. Test price increases after a handful of wins and proof; avoid comparing a pre/post time mix as causal.
- Organic scorecard monthly: non-branded UK clicks; indexed targeted pages; top-10 keyword count on fixed tracked list; qualified leads by cluster; signed revenue and MRR; trial/demo completion; cost per qualified lead; backlinks from relevant real domains and AI referrals. No fabricated current baseline or SEO ranking promise. 
- Keyword validation: pull GB search volume, 12-month trend, CPC, KD, SERP features and top 10 URLs from Keyword Planner and one SEO data provider. Add query intent, target URL, current GSC rank, page type, business value 1–5, readiness 1–5, effort 1–5, competitor content gap. Priority formula as a planning heuristic: (business value×2 + readiness + intent score + evidence/volume score) / effort; retain missing volume separately rather than assign false 0. Cluster close variants by shared SERP, one URL per intent. 
- Forecast sensitivity: for 3,000 organic visits/month at 2% enquiries, 20% close, £650 average setup = 12 customers, £7,800 project revenue/month; not a forecast. Track capacity and whether leads are really qualified.

## 11. 90-day milestones and 12-month roadmap
| Period | Ship | Measure | Release criterion |
|---|---|---|---|
| Week 1 | Index audit, GSC/GA4 tracking, product status matrix, repo consolidation plan | Baseline complete, page inventory | No invented indexed count, known tracking gaps |
| Weeks 2–4 | Studio product page, CRM/portal hub, national web-design page, Hertfordshire hub, demo CTA; production readiness checklist | First lead source and conversion verification | Product copy accurately distinguishes production and roadmap |
| Month 2 | 3 decision guides, 3 comparisons, 2 consented case studies, pricing test, email/notification pilot | 30 qualified outreach prospects; first pilot outcome | Document support and implementation time |
| Month 3 | 2 calculators, 3 industry pages, outreach to 10 genuine partner sites, maintain technical audit | GSC query/page trend, qualified demos | Improve or prune based on real demand |
| Q2 | Expand proven clusters and location evidence; pilot garage/detailing workflows | signed revenue by cluster, retention and support | Only add new routes with genuine unique intent |
| Q3 | Partner channel, original surveys and repeatable onboarding, route/schema QA | MRR, margin per studio, referring domain quality | Scale capacity and support with actual costs |
| Q4 | Refine offers and expand high-performing verticals; annual competitor/pricing refresh | yearly organic revenue, CAC, churn, GM | No automatic nationwide expansion without proof |

### Technical development acceptance criteria
HTTP 200 for intended index URLs; one absolute canonical; title, H1 and meta description aligned to distinct intent; sitemap contains canonical, indexable pages only with accurate lastmod; server-visible core content and links; accessibility and mobile QA; 301 redirects for changed URL; correct noindex/robots for demos/private pages; diagnose soft 404s; no unauthorised preview media; structured data only facts visible on page; Search Console validation. Google Core Web Vitals targets LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at 75th percentile, field data preferred; lab data proxy only. [Google CWV](https://developers.google.com/search/docs/appearance/core-web-vitals). Check lighthouse and Search Console reports across homepage, commercial, location and product templates. 
Sitemap inclusion and metadata verification do not mean all pages are indexed or ranking. Confirm URL inspection and index coverage. Verify missing case study routes manually before claiming a technical defect.

## 12. Outstanding evidence to obtain
- Google Search Console domain ownership and last 90-day exports, GA4 event and revenue tracking, GBP data. 
- Paid SEO dataset for UK volumes/CPC/KD, competitor ranking URLs, backlink domains, SERP history; current public smaller-domain results unavailable.
- Actual provider bills, VAT status and SMS throughput/delivery rate, recurring support minutes, customer acquisition cost, scope/time records, churn.
- Prospect interviews: payment deposits, walk-ins, migration, loyalty/marketplace traffic, SMS preference, staff permissions, cancellation/refund handling, salon resource complexity.
- Production technical review and run tests, live payment and email/SMS verification, data-processing contracts and permission before publishing prospect-specific work.
This is an internal decision document, not a claim that all functionality has launched or that SEO results are guaranteed.