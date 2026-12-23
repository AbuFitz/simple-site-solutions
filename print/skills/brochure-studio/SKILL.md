---
name: brochure-studio
description: Plan, write, art-direct, build and QA print brochures, flyers and leave-behinds for small-business offers. Combines positioning and research, message hierarchy, panel layout, typography, people photography, original icons and device mockups, QR design, colour and print preflight, plus a scored review. Use for any tri-fold, A5/A4 flyer or poster for OneSimpleSite or its clients.
---

# Brochure Studio

One workflow, nine lenses. Nothing in a brochure is locked, including colour, format and structure, until the lenses agree. Built from the print-design, poster, icon, image-treatment, positioning and copy-editing skills listed at the bottom, plus this project's own lessons.

## 0. Fact gate (always first)
- Read `docs/fact-ledger.md`. VERIFIED can be printed. PROVISIONAL needs owner sign-off. BLOCKED never prints.
- Never invent testimonials, clients, prices, statistics, awards, guarantees. A real client is proof only with their name and what they said or got, with permission.
- Real, confirmed proof as of Dec 2026: FixNow Mechanics and True to Detail use OneSimpleSite. Quote them only after their wording is approved.
- Print contact: phone + website only. No competitors named.

## 1. Positioning (before any pixel)
Answer in one line each, with specifics:
1. WHO exactly (role + situation), 2. trigger event that makes them act now, 3. mechanism (how it works), 4. only-we claim that survives the competitor-swap test, 5. the named outcome.
Then one sentence: "For [who] who [trigger], OneSimpleSite is [what] that [mechanism], unlike [status quo]."
Message in seven words. If it could sit on a competitor's flyer, rewrite it.

## 2. Research (real, cited, not vibes)
- Customer language: why they delay, what they fear, how they phrase it (surveys, reviews, forums). Use as themes, never invent statistics.
- Competitor read: pricing pages, reviews, what they promise and what people complain about. Record URLs in the ledger.
- Output: 5 objections ranked, 3 proof assets available, 1 offer. Stop researching when each has an answer.

## 3. Message hierarchy
- L1 read in 2 seconds (cover headline + one image), L2 read in 10 seconds (panel headlines), L3 detail (small lines, price, terms).
- One idea and at most one action per panel. Cut anything that does not serve the panel's single idea.
- Every claim: so-what test and prove-it test. If unprovable, soften or cut.
- Banned shapes: contrast reveals ("not X, it's Y"), negation lists, trailing pile-ons, self-answered questions, stock phrases (seamless, powerful, unlock). Max one fragment and one list of three per panel.

## 4. Reading mode per panel
Cover = staging (image + headline lead). Inside = informing (short blocks, scannable). Prices, dates, contact = consulting (tabular figures, aligned, no experiments). Back = acting (one CTA, QR, phone).

## 5. Layout
- Tri-fold: panel 99 x 210 mm, outside order [flap | back | cover], inside three panels. Safe margin 8-11 mm, 3 mm bleed on print files. No text across folds. Flap 2-3 mm narrower on real stock; ask the printer.
- Grid: 4 cols x 5 rows per panel, baseline 11 pt. Spacing steps only 0.5/1/2/3/4 x baseline. Gap between groups at least 2x gap inside a group.
- Keep at least a third of each panel free. If it does not fit, cut words. Never shrink to fit.
- Vary structure panel to panel. At most two loud panels. Rhythm: loud, calm, calm, loud.
- Hierarchy must survive greyscale and 50% size.

## 6. Typography
- One family (max two). Three sizes per panel plus small print. Steps about 1.5x. Body 8.5 pt minimum, small print 6.5 pt minimum, reversed text 8 pt medium or heavier.
- Headline can be loud; body never. Sentence-case headlines. Caps only for 4-word kickers with +15% tracking.
- Emphasise with weight or colour, never both. No underline, no fake bold.
- Tabular figures for prices. Straight quotes forbidden: use proper quotes and dashes.

## 7. Imagery (people first)
- Real people win trust. Use licensed photos (Pexels or Unsplash: free commercial use, no attribution needed, do not imply the person endorses us, no fake testimonial attributions).
- Cast the customer or the owner at work, mid-task, natural light, looking at the work not the camera, in the right setting (barber chair, workshop, van). Avoid posed stock handshakes, laptop-and-coffee clichés and perfect teeth in nonsense settings.
- One hero photo per panel at most. Crop for eyes and direction of gaze toward the content. No faces in the fold. Minimum 300 ppi at print size.
- Tone to palette: warm grade for trades, cooler for clinical. Duotone only if the subject allows.
- Record source URL, photographer and licence in the ledger for every photo.

## 8. Components and icons
- Drawn UI (phone screens, enquiry forms, inbox notifications, receipts) beats screenshots of our own sites. Use screenshots only as proof from named clients, in correct device frames, never cropped at the bottom.
- Icons: Lucide for common glyphs. When the idea is specific (chair, van, spanner, shears) draw original SVG on a 24 grid, 2 px stroke, round caps and joins, 2 px safe area, one stroke weight across the set, circles drawn about 10% larger than squares. Preview all icons in one sheet before use.
- Icons must match meaning. Test: cover the label, would a stranger guess it?

## 9. QR codes
- Error correction H if a logo sits inside, M otherwise. Quiet zone at least 4 modules. Dark on light, contrast at least 7:1. Never inverted for critical print.
- Minimum 20 x 20 mm, prefer 24-30 mm. Rounded modules and brand colour are fine; keep finder squares solid and high contrast.
- Always a label saying what happens on scan, and a short URL fallback. One QR per batch with its own tracking tag. Test on three phones from a printed proof.

## 10. Colour
- Derive from the subject, not habit. Start from 3 candidate palettes, test each against the cover photo, pick one. Green is allowed, not assumed.
- 1 accent. Check contrast (4.5:1 body, 3:1 large). Flag saturated greens, blues and neons that shift in CMYK; ask for a proof.
- Black for large areas should be rich black on the press, plain K for small text.

## 11. Build, render, scale
- HTML/CSS to PDF via `print/render.mjs`. Devices rasterised at 5x. Check output with PNGs before PDFs.
- Always confirm the build printed "ok" before reading images (stale renders have fooled us).
- Scale: A4 landscape tri-fold now; A5 flyer = panel content only; poster = x1.414 per DIN step.
- Preflight list: bleed, safe zone, fonts embedded, images 300 ppi, QR tested, phone numbers correct, spelling, prices match ledger.

## 12. Review (score before sending)
Score 1-10 each, fix anything under 7, average 8+ to ship:
1. Positioning: could a competitor say it? 2. Conversion: is the next step obvious and low risk? 3. Proof: is every claim backed? 4. Hierarchy: greyscale + 50% test. 5. Imagery: believable people, right setting. 6. Craft: alignment, spacing, widows, clipping. 7. Voice: no AI tells. 8. Print readiness.
Then say plainly what is still unproven. A brochure does not convert on its own; plan distribution, a tracked QR, and a follow-up.

## Sources and licences (principles synthesised in our own words)
- ArnavPuri/designskills (MIT): poster-design, layout-composition, icon-design, image-treatment, color-palette, typography.
- jahirulofficial0/poster-print-designer: message hierarchy, print specs.
- gh-samk/printdesign: reading modes, grid and baseline rules, quality threshold.
- jezweb/claude-skills icon-set-generator: shared icon style spec.
- BrianRWagner/ai-marketing-claude-code-skills: positioning five questions, competitor mapping.
- coreyhaines31/marketingskills: copywriting, copy-editing, offers, cro, marketing-psychology.
- Note: onewave-ai stock-photo-finder is an empty template; not used.

## 13. Convert-by-itself test (run on every cover and every panel)
A leave-behind has no salesperson, so the cover alone must carry: (1) who it is for, (2) the promise, (3) proof you can check, (4) the price or offer, (5) one action with a QR and a phone number. Missing any one fails the cover. Then, per panel, answer a buyer doubt (time, cost, "will it look cheap", "what if I hate it") with a fact we can back. Never print a number, speed or outcome that is not in the fact ledger ("two minutes" failed this test). Review each version as the sceptical buyer, then as the owner who has to honour every claim.
