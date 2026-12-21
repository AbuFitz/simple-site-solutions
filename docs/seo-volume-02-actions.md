# Volume 02: what was acted on, and what was deliberately not

Source: `OneSimpleSite-Organic-Enquiry-Intelligence-Volume-02.md` (with PDF and competitor CSV) in the repo root. Volume 01 is untouched.

## Acted on
- Business-systems page now answers "Is this a CRM?" and "custom CRM for a small business?" (Volume 02 lists "CRM for service businesses" and "custom CRM development UK" as candidate phrases; volume for the second is NULL in the report, so no demand is claimed).
- Business-systems title and description carry "custom CRM" and "service firms".
- Location pages stay place-specific. Volume 02 section 7 warns that near-identical nearby-town pages are doorway pages; `tests/locations.test.ts` already rejects repeated copy. Do not add more places without genuinely distinct content.
- Footer area list is limited to eight main places plus "All areas", so the footer does not read as a link farm.
- SMS wording stays "optional extra, not in the £29/month plan". Volume 02 section 9 shows competitors charging separately for SMS and credits.

## Second pass: read in full and acted on
- Measurement (section 10): the report says the bottleneck is knowing which sessions produce real enquiries. Every form (contact, brief, onboarding, partners, domains) now sends the visitor's first landing path and referring host, and the owner email shows a "Came from" row. Nothing personal is stored; the note lives in `sessionStorage` for the visit. Organic Google clicks can now be told apart from direct and test traffic.
- Pricing mechanics (section 9): the guide `barber-booking-software-costs` explains the four ways booking software is charged (flat, per team member, per booking, text credits) and the questions to ask. It quotes no competitor prices, in line with the existing guide rule that only our own prices appear.
- Search language (section 4.2): the barbers and salons description now carries "barbershop appointment software" and "branded online booking page", which are phrases the report found on competitor pages.

- Google Analytics 4 (G-9Y5LVMS0Z9) is live behind the cookie choice. Enquiry events (`enquiry_sent`, `start_brief_sent`, `partner_enquiry_sent`) are sent to it, plus GA's standard `generate_lead`, so section 10's session-to-enquiry rate can be read directly. Owner and developer visits are excluded with `?oss-test=1`.

## Not acted on, and why
- No garage features copied from competitors (MOT reminders, job cards, check sheets, supplier parts data). Volume 02 section 9.1 says to confirm production capability first; the fact ledger does not evidence them.
- No detailing, valeting or beauty-salon pages. Volume 02 shows the car-detailing SERP is specialist on Google, but there is no OneSimpleSite product evidence for detailers.
- No claim of Google Reserve or Maps booking integration (section 6).
- No ranking, enquiry or traffic promises. Volume 02 section 10 gives formulas only, and early clicks were mostly the founder's own testing.
- No pricing changes. The report says its price table is not a recommendation to cut prices.

## Needs the owner
- Google Business Profile and genuine reviews (section 7: Hemel Web Design, the Hemel local pack, shows 18 to 24 reviews). OneSimpleSite did not appear in the sampled Hemel results.
- Consented client credit links and membership directories such as a local business network (section 6). These must be real memberships or clients.
- A controlled repeat of the Google and Bing captures, and any UK keyword exports, to fill the NULLs.
- Competitor price tables from section 9 are not published. They are dated vendor displays and go stale, and the guides test forbids third-party prices.
- Vertical landing pages for detailers (section 5.1): Google shows a specialist SERP, but there is no OneSimpleSite product evidence for that vertical.
- Backlink tactics (section 6): only consented client attribution and real memberships are suitable; no directory submissions were made.
