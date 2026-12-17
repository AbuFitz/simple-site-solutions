# OneSimpleSite — Cumulative research extension

17 December 2026 | New research only; follows the unchanged 130-page report.

## 17. Executive evidence update — independent demand, competitive traffic and source-code findings

This supplement deliberately does not derive its keyword discovery from OneSimpleSite's own Search Console. The earlier 130 pages remain intact. The newer evidence consists of 500 autocomplete observations from public Google and Bing endpoints, 449 distinct suggestions, 48 competitor-page extractions, 86 recurrent title/heading phrases, 11 public competitor traffic profiles and 47 actual competitor organic keyword observations from publicly displayed Semrush tables; the table's database is explicitly labelled. The separate code audit reproduces the current GitHub branch's post-build logic. All are independently sourced from the existing site's GSC data. The terms previously researched through UK web search remain useful for result mapping, but seed queries chosen by an analyst are not automatically verified search demand.

The strongest new technical discovery is reproducible: the repository's prerender script emits 65 HTML routes and 62 sitemap URLs in an isolated replay. 45 application roots are empty, 42 of them indexable by the generated robots meta directive. This is a static HTML body problem, not merely a title or schema problem. It accounts for the earlier crawler split between service pages and location/guide pages. It is plausible that search discovery and index quality benefit from fixing this, but Google rendering can still occur and a ranking guarantee would be irresponsible. No code has been modified or deployed.

The keyword and traffic research now distinguishes three unlike data types: Google/Bing suggestions (observed query strings, not volumes); competitor title/heading vocabulary (supplier messaging, not verified demand); public Semrush traffic/ranked terms (modelled and often US-based; explicitly tagged country). No guessed UK volume or difficulty values. Semrush API still has insufficient units: [Semrush MCP access](https://www.semrush.com/mcp-access). Bing Webmaster and Yandex integrations are not configured in Search Console Wizard; no private impressions or crawler logs were available for those engines. None of these limitations prevents meaningful independent research, but they prevent a complete UK rank/traffic keyword gap database.

| Evidence layer | Observed amount | Interpretation |
|---|---|---|
| Google suggestions | 213 | Returned autocomplete strings; not volume |
| Bing suggestions | 287 | Returned autocomplete strings; not volume |
| Distinct suggestions | 449 | Case-folded unique strings |
| Both engines | 39 | Independent provider overlap; not rank |
| Competitor pages | 48 | Rendered/cleaned extraction returned, not raw HTML response |
| Competitor language | 86 | Repeated 2–4 word title/heading phrases |
| Actual ranked terms | 47 | Public Semrush samples, country labelled |
| Repository routes | 65 | Post-build script replay against original template, not live full build |
| Indexable empty roots | 42 | Out of 62 indexable sitemap routes in repo replay |

## 18. Cross-engine market: Google is dominant; Bing is strategically material

| Search engine | UK all devices Nov 2026 | UK desktop Nov 2026 |
|---|---|---|
| Google | 89.96% | 72.24% |
| Bing | 7.01% | 20.83% |
| Yahoo | 1.60% | 4.94% |
| DuckDuckGo | 0.77% | 1.22% |
| Ecosia | 0.34% | 0.48% |
| Yandex | 0.27% | 0.23% |

Sources: [Statcounter UK all devices](https://gs.statcounter.com/search-engine-market-share/all/united-kingdom/2026-11), [UK desktop](https://gs.statcounter.com/search-engine-market-share/desktop/united-kingdom/2026-11). These are measured search-referral market shares, not unique people or OneSimpleSite's buyer mix. Desktop Bing share is almost three times its all-device share. That is relevant for B2B operating software because some buyers research on desktops; do not assume all enterprise buyers follow the same distribution.

Google: crawl, render, index, then determine relevance and ranking. A page needs a distinctly useful answer to a real buyer task. A sitemap and canonical do not guarantee indexing; site-level authority, backlinks, content quality, query relevance and other ranking systems matter. For generated search features, Google recommends the same foundational SEO and genuinely original helpful content; not a separate magic markup. [Google generative AI search guidance](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide).

Microsoft Bing: its official guidelines emphasise clear internal/external discovery, canonical URLs, accurate sitemaps, IndexNow and reliable content structure. The same discovery and ranking foundation is relevant to Copilot and grounding. IndexNow is notification, not a guarantee of index inclusion or rank. Bing uses its own search engine and should be tracked separately rather than projecting Google positions. [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a). An account/key connection is required to retrieve private Bing Webmaster metrics.

DuckDuckGo combines its own sources/crawler with traditional search listings largely sourced through Bing. Strengthening Bing discoverability therefore has potential secondary value without treating every engine as a completely separate SEO project. [DuckDuckGo sources](https://duckduckgo.com/duckduckgo-help-pages/results/sources).

Yahoo and Ecosia: meaningful enough to measure referral URLs when available, but there is no confirmed OneSimpleSite performance data or keyword-by-keyword rank test for them in this run. Do not claim search engine-specific ranking guarantees. Yandex's UK market share is small and Webmaster connection absent. Do not prioritise an unrelated international audience over UK buyers.

OpenAI Search: eligibility depends in part on allowing OAI-SearchBot and host/CDN access to its published IP addresses. Search access and training access are separate crawler controls. The site should not block owner-authorised public marketing discovery unintentionally, while keeping sensitive dashboards, admin routes and customer data behind access control. [Search guidance](https://help.openai.com/en/articles/9237897-searching-the-web-with-chatgpt), [crawler guidance](https://developers.openai.com/api/docs/bots). Generative engines need public, accurate entity descriptions, useful citations and original evidence. Their traffic should be measured as a separate channel, not combined with all Google search.

Measurement requires per-engine organic referrer, landing page, country, device and actual qualified enquiry. A Google organic click is not a conversion; organic search, paid, direct and referral traffic are different measures. Do not rely on 'site:' operator result counts to estimate indexing coverage.

## 19. Competitor traffic and ranking terms — public Semrush snapshots

Public Semrush website reports (November 2026) model competitor traffic rather than exposing their internal analytics. Traffic Analytics total visits and Organic Research modelled organic traffic are different algorithms, geography and scope; numbers must not be divided to infer search share. Some displayed organic estimates exceed total-visit estimates, which is a methodological warning. UK visits measure all traffic channels, including customers using products, dashboard users and buyers. Referring domains and Authority Score are provider-defined estimates, not Google metrics. This is an actual domain-specific source, not extrapolated from OneSimpleSite.

| Competitor | World visits | UK visits | UK share | UK mobile | Authority score | Ref. domains |
|---|---|---|---|---|---|---|
| [appointy.com](https://www.semrush.com/website/appointy.com/overview/) | — | 11.94K | 2.25% | 32.05% | 43 | 14.95K |
| [booksy.com](https://www.semrush.com/website/booksy.com/overview/) | 13.34M | 1.32M | 9.86% | 73.11% | 73 | 61.37K |
| [clutch.co](https://www.semrush.com/website/clutch.co/overview/) | 4.06M | 319.08K | 7.86% | 37.67% | 55 | 73.9K |
| [fresha.com](https://www.semrush.com/website/fresha.com/overview/) | 15.73M | 2.93M | 18.63% | 82.05% | 79 | 74.53K |
| [setmore.com](https://www.semrush.com/website/setmore.com/overview/) | 3.73M | 493.78K | 13.23% | 73.87% | 63 | 67.57K |
| [shopify.com](https://www.semrush.com/website/shopify.com/overview/) | 257.38M | 18.86M | 7.33% | 57.79% | 84 | 4.8M |
| [simplybook.me](https://www.semrush.com/website/simplybook.me/overview/) | 1.02M | 52.5K | 5.14% | 63.63% | 52 | 33.34K |
| [squarespace.com](https://www.semrush.com/website/squarespace.com/overview/) | 28.76M | 2.83M | 9.84% | 55.42% | 74 | 420.05K |
| [squareup.com](https://www.semrush.com/website/squareup.com/overview/) | 33.82M | 2.58M | 7.63% | 74.5% | 75 | 3.05M |
| [wix.com](https://www.semrush.com/website/wix.com/overview/) | 21.27M | 1.29M | 6.08% | 26.21% | 80 | 3.63M |
| [yell.com](https://www.semrush.com/website/yell.com/overview/) | 2.33M | 1.93M | 82.9% | 55.24% | 74 | 71.12K |

| Competitor | Keyword database | Organic model | Backlinks |
|---|---|---|---|
| appointy.com | United States | 36K | 153.45K |
| booksy.com | United States | 7.01M | 3.5M |
| clutch.co | United States | 621.78K | 13.4M |
| fresha.com | United Kingdom | 9.23M | 12.27M |
| setmore.com | United States | 1.33M | 4.67M |
| shopify.com | United States | 9.69M | 1.7B |
| simplybook.me | United States | 193.29K | 18.83M |
| squarespace.com | United States | 5.27M | 3.29M |
| squareup.com | United States | 4.29M | 29.99M |
| wix.com | Not displayed | 1.66K | 89M |
| yell.com | United Kingdom | 4.79M | 3.5M |

The comparison is between marketplaces, directories, website platforms and appointment tools, not eleven homogeneous web agencies. Larger consumer directories and logged-in SaaS properties are useful for understanding distribution, not estimating the total number of business prospects. Direct specialist firms often lack public traffic reports: Dotgo, Nearcut, Phorest, Timely, One Beyond, Audacia, Eastside Co, Garage Hive, TechMan, Bookwhen, Webador, Simpro, Jobber and Tradify public report opens were not accessible. No visits or backlink counts are fabricated for those firms.

### Observed top organic terms: domain-specific, not keyword ideas

| Competitor | Database | Keyword | Intent | Pos | Volume | Traffic % |
|---|---|---|---|---|---|---|
| appointy.com | United States | appointy | I   | 1 | 2,900 | 11.68% |
| appointy.com | United States | appointly | N   | 1 | 1,000 | 4.02% |
| appointy.com | United States | brewster barber shop | C   | 1 | 880 | 3.54% |
| appointy.com | United States | us nails rapid run | I   | 1 | 590 | 2.37% |
| appointy.com | United States | appointy mathnasium | N T   | 1 | 1,600 | 1.99% |
| booksy.com | United States | booksy | I   | 1 | 90,500 | 2.98% |
| booksy.com | United States | massage near me | T   | 3 | 1,830,000 | 1.81% |
| booksy.com | United States | hair salon near me | T   | 1 | 450,000 | 1.52% |
| booksy.com | United States | nail salon near me | T   | 2 | 1,500,000 | 1.48% |
| booksy.com | United States | salon near me | T   | 1 | 110,000 | 0.59% |
| clutch.co | United States | seo agency | C   | 2 | 49,500 | 0.48% |
| clutch.co | United States | digital marketing appkod | I   | 1 | 12,100 | 0.44% |
| clutch.co | United States | digital marketing agency | C   | 6 | 60,500 | 0.4% |
| clutch.co | United States | prhub | I   | 1 | 1,600 | 0.35% |
| clutch.co | United States | michaels in sioux falls south dakota | I   | 1 | 1,300 | 0.28% |
| fresha.com | United Kingdom | hair salons close by me | C   | 1 | 12,100 | 1.15% |
| fresha.com | United Kingdom | fresha login | N T   | 1 | 9,900 | 0.94% |
| fresha.com | United Kingdom | fresha | N T   | 4 | 74,000 | 0.38% |
| setmore.com | United States | setmore | I   | 1 | 12,100 | 2.26% |
| setmore.com | United States | soho nails new york | C   | 1 | 9,900 | 1.85% |
| setmore.com | United States | a+ head spa | I T   | 1 | 4,400 | 0.82% |
| setmore.com | United States | setmore login | N T   | 1 | 3,600 | 0.67% |
| setmore.com | United States | salem nail bar | I N   | 1 | 2,400 | 0.44% |
| shopify.com | United States | shopify | I   | 1 | 1,220,000 | 35.06% |
| shopify.com | United States | shopify login | N T   | 1 | 246,000 | 7.07% |
| shopify.com | United States | youtube | N   | 13 | 185,000,000 | 1.99% |
| shopify.com | United States | barcode generator | C   | 8 | 2,240,000 | 1.52% |
| shopify.com | United States | shopify admin | N   | 1 | 49,500 | 1.42% |
| simplybook.me | United States | simplybook | N   | 1 | 2,900 | 3.18% |
| simplybook.me | United States | simplybookme | N   | 1 | 1,600 | 1.75% |
| simplybook.me | United States | redemption fitness | N   | 1 | 1,300 | 1.42% |
| simplybook.me | United States | online booking | I T   | 2 | 14,800 | 1.32% |
| simplybook.me | United States | mandy flores | I T   | 7 | 27,100 | 1.11% |
| squarespace.com | United States | squarespace | N   | 1 | 673,000 | 19.75% |
| squarespace.com | United States | square space | N   | 1 | 74,000 | 2.17% |
| squarespace.com | United States | squarespace domains | N T   | 1 | 60,500 | 1.77% |
| squarespace.com | United States | website builder | I   | 3 | 1,220,000 | 1.56% |
| squarespace.com | United States | sqaurespace | I   | 1 | 14,800 | 0.43% |
| squareup.com | United States | square | C   | 1 | 673,000 | 24.13% |
| squareup.com | United States | squareup | N T   | 1 | 60,500 | 2.16% |
| squareup.com | United States | sqaure | N   | 1 | 27,100 | 0.97% |
| squareup.com | United States | square payment | N   | 1 | 27,100 | 0.97% |
| squareup.com | United States | squareup login | N T   | 1 | 27,100 | 0.97% |
| yell.com | United Kingdom | ikea gateshead gateshead | N T   | 1 | 22,200 | 0.37% |
| yell.com | United Kingdom | yell | N   | 1 | 22,200 | 0.37% |
| yell.com | United Kingdom | asda killingbeck superstore | I T   | 1 | 8,100 | 0.13% |
| yell.com | United Kingdom | screwfix | N   | 18 | 4,090,000 | 0.13% |

These are actual public Semrush ranking samples, not results of an internal OSS search report. Most public tables use a US database, so do not treat their absolute volumes as UK search volume. The Yell sample is from the UK. Notice that marketplaces have consumer appointment searches; directory traffic includes retailer names; website builders have brand/navigation terms; appointment platforms have businesses' own location queries. Competing across the whole traffic footprint would be commercially wasteful. A stronger target is the owner choosing software, comparing systems, or commissioning a website. The full companion CSV retains observed CPC in USD as displayed rather than converting or interpreting advertising figures as investment requirements.

## 20. Independent UK demand estimates, external studies

| Query | Monthly estimate | Source & date |
|---|---|---|
| web design london | 2,400 | Dardo DataForSEO, 12 Nov 2026 |
| website design london | 2,400 | Dardo DataForSEO, 12 Nov 2026 |
| web design agency london | 1,600 | Dardo DataForSEO, 12 Nov 2026 |
| web design company london | 1,600 | Dardo DataForSEO, 12 Nov 2026 |
| website design manchester | 880 | Dardo DataForSEO, 12 Nov 2026 |
| web design manchester | 720 | Dardo DataForSEO, 12 Nov 2026 |
| web design agency manchester | 480 | Dardo DataForSEO, 12 Nov 2026 |
| web design company manchester | 390 | Dardo DataForSEO, 12 Nov 2026 |
| web design Derby | 480 | Aristral DataForSEO, 11 Oct 2026 |
| web design company Derby | 140 | Aristral DataForSEO, 11 Oct 2026 |
| web design agency Derby | 70 | Aristral DataForSEO, 11 Oct 2026 |
| ecommerce web design Derby | 70 | Aristral DataForSEO, 11 Oct 2026 |
| WordPress web design Derby | 40 | Aristral DataForSEO, 11 Oct 2026 |

Sources: [Dardo London](https://dardo.studio/en/blog/web-design-agencies-london/), [Dardo Manchester](https://dardo.studio/en/blog/web-design-agencies-manchester/), [Aristral Derby](https://aristral.com/derby/web-development). These agency-published values cite DataForSEO's Google Ads search-volume data, not our own GSC. They are dated estimates, with potential close-variant overlap and uncertainty. They support the commercial principle that location-specific design terms have distinct buyer markets; they do not establish equivalent volume for Hatfield or Hemel Hempstead or require creating pages for cities without relevant service evidence. KWS Trends' public London page reported 3,200 estimated monthly and a 2,400 Keyword Planner value, a useful reminder of methodology variance. Do not add distinct close variants blindly. No reliable exact UK demand for garage management or bespoke CRM was retrieved from a keyword research API; keep those cells unknown.

## 21. Competitor landing-page code extraction — independently derived market language

48 target URLs selected from the earlier market result set: up to four distinct hostnames from each search-intent group using recurrent observed domains and highest provider-return order. Not a sample weighted by traffic or rank. The extraction tool emits a cleaned HTML representation of page content (not original response bytes or browser-rendering trace), so headings and anchor counts are indicative of what its extractor saw. A page with very short extraction may have a paywall, loading issue or extractor failure. We do not infer an SEO penalty from word count. The code calculated document-level phrase recurrence in titles and H1–H3, not merely frequency within one long page. Frequent phrases are a competitor vocabulary signal. They are not demand, Google ranking, or content to copy verbatim.

| Competitor URL | Group | Words | H1 | H2 | H3 | Anchors |
|---|---|---|---|---|---|---|
| [bookupy.com](https://bookupy.com/compare/fresha-alternative) | Alternatives | 1098 | 0 | 9 | 3 | 0 |
| [getapp.co.uk](https://www.getapp.co.uk/alternatives/104219/shedul-com) | Alternatives | 1216 | 1 | 22 | 46 | 0 |
| [getyouin.co.uk](https://getyouin.co.uk/alternatives/booksy-alternative) | Alternatives | 1277 | 0 | 0 | 1 | 0 |
| [rytuo.com](https://rytuo.com/uk/fresha-alternative) | Alternatives | 1249 | 1 | 8 | 1 | 0 |
| [detailbook.co.uk](https://detailbook.co.uk/features.html) | Automotive/event systems | 607 | 0 | 0 | 0 | 0 |
| [garagedash.co.uk](https://garagedash.co.uk/blog/mobile-mechanic-software-uk) | Automotive/event systems | 1242 | 0 | 7 | 0 | 0 |
| [hivesuite.co.uk](https://hivesuite.co.uk/mobile-mechanic-software) | Automotive/event systems | 2216 | 0 | 0 | 0 | 0 |
| [knockround.co.uk](https://knockround.co.uk/mobile-mechanic-software) | Automotive/event systems | 562 | 1 | 7 | 3 | 0 |
| [ebsoftware.co.uk](https://www.ebsoftware.co.uk/bespoke-software-development) | Bespoke systems | 2035 | 1 | 11 | 7 | 0 |
| [futureflowtechnologies.com](https://futureflowtechnologies.com/services/crm) | Bespoke systems | 689 | 1 | 8 | 4 | 0 |
| [portald.co.uk](https://portald.co.uk) | Bespoke systems | 853 | 1 | 9 | 3 | 0 |
| [probeck.co.uk](https://probeck.co.uk/booking-systems) | Bespoke systems | 833 | 0 | 0 | 1 | 0 |
| [barberly.co.uk](https://barberly.co.uk/en/barbershop-software) | Booking products | 777 | 1 | 1 | 3 | 0 |
| [book4.co.uk](https://book4.co.uk) | Booking products | 389 | 0 | 0 | 0 | 0 |
| [lushlane.co.uk](https://lushlane.co.uk) | Booking products | 1093 | 1 | 11 | 18 | 0 |
| [orbissalon.co.uk](https://orbissalon.co.uk) | Booking products | 1074 | 1 | 15 | 13 | 0 |
| [appointy.com](https://appointy.com/en-gb/online-booking-software) | Booking systems | 2190 | 1 | 9 | 50 | 0 |
| [pulosa.com](https://pulosa.com/salon-appointment-software) | Booking systems | 714 | 1 | 9 | 10 | 0 |
| [saloniq.com](https://www.saloniq.com/uk-salon-software/) | Booking systems | 917 | 0 | 8 | 13 | 0 |
| [smallbusiness.co.uk](https://smallbusiness.co.uk/how-to-create-an-online-booking-system-2550306/) | Booking systems | 2017 | 1 | 2 | 11 | 0 |
| [bunkerdigital.co.uk](https://www.bunkerdigital.co.uk/services/custom-software-for-small-business) | CRM and operations | 697 | 1 | 7 | 23 | 0 |
| [magora-systems.com](https://magora-systems.com/bespoke-software-development-uk) | CRM and operations | 2992 | 0 | 17 | 48 | 0 |
| [ownlydigital.co.uk](https://www.ownlydigital.co.uk/guides) | CRM and operations | 859 | 1 | 4 | 0 | 0 |
| [square-root.co.uk](https://square-root.co.uk/customer-portal-software-development) | CRM and operations | 1294 | 1 | 5 | 20 | 0 |
| [corewebuk.co.uk](https://corewebuk.co.uk/ecommerce-website-design) | Commerce | 3608 | 0 | 0 | 0 | 0 |
| [dotgo.uk](https://www.dotgo.uk/ecommerce-website-design) | Commerce | 1192 | 1 | 12 | 17 | 0 |
| [ribboncommerce.co.uk](https://ribboncommerce.co.uk) | Commerce | 710 | 0 | 0 | 0 | 0 |
| [websmartz.co.uk](https://websmartz.co.uk/ecommerce-website-design) | Commerce | 1210 | 1 | 9 | 6 | 0 |
| [askthedev.co.uk](https://askthedev.co.uk) | Ecommerce | 1043 | 1 | 3 | 31 | 0 |
| [shopify.com](https://shopify.com/uk/blog/best-ecommerce-platform-small-business) | Ecommerce | 5571 | 1 | 6 | 27 | 0 |
| [webstudiolondon.co.uk](https://webstudiolondon.co.uk/ecommerce-web-design-london) | Ecommerce | 2150 | 1 | 15 | 34 | 0 |
| [whymatters.co.uk](https://whymatters.co.uk/blog/shopify-alternatives-the-best-ecommerce-platforms-for-uk-businesses) | Ecommerce | 4208 | 1 | 18 | 2 | 0 |
| [craftedpages.agency](https://craftedpages.agency) | General websites | 1327 | 1 | 10 | 27 | 0 |
| [harrisdigitalwebdesign.co.uk](https://www.harrisdigitalwebdesign.co.uk/) | General websites | 930 | 1 | 5 | 1 | 0 |
| [littleliondigital.co.uk](https://littleliondigital.co.uk/collections/website-design-packages) | General websites | 1165 | 1 | 9 | 17 | 0 |
| [lollipoprocks.co.uk](https://lollipoprocks.co.uk/) | General websites | 724 | 1 | 20 | 0 | 0 |
| [dijitulwebdesign.co.uk](https://dijitulwebdesign.co.uk/event-website-design) | Industry websites | 1600 | 0 | 12 | 14 | 0 |
| [douxtech.com](https://douxtech.com/barber-website-design) | Industry websites | 516 | 1 | 7 | 5 | 0 |
| [gogglestudio.co.uk](https://gogglestudio.co.uk/web-design-for-car-detailing-london) | Industry websites | 1452 | 1 | 7 | 0 | 0 |
| [podiumdesign.co.uk](https://podiumdesign.co.uk/services/nursery-web-design) | Industry websites | 9 | 0 | 0 | 0 | 0 |
| [herts-webdesign.co.uk](https://herts-webdesign.co.uk/) | Local websites | 929 | 1 | 5 | 17 | 0 |
| [linkdigital.co.uk](https://linkdigital.co.uk/services/web/ecommerce-website-design/woocommerce) | Local websites | 2462 | 1 | 9 | 9 | 0 |
| [purplecactuscreative.co.uk](https://purplecactuscreative.co.uk/services/web-design/hertfordshire/) | Local websites | 1657 | 0 | 10 | 16 | 0 |
| [rcdcreative.co.uk](https://rcdcreative.co.uk/web-design/) | Local websites | 936 | 1 | 8 | 3 | 0 |
| [smallbusinesswebdesigner.co.uk](https://www.smallbusinesswebdesigner.co.uk/) | Website agency | 360 | 1 | 11 | 0 | 0 |
| [threegirlsmedia.co.uk](https://threegirlsmedia.co.uk/web-design/for-small-businesses/) | Website agency | 1181 | 1 | 7 | 7 | 0 |
| [websiteadelaide.com](https://websiteadelaide.com) | Website agency | 5111 | 1 | 19 | 80 | 0 |
| [yell.com](https://www.yell.com/s/web+design+and+development-hatfield-hertfordshire.html) | Website agency | 144 | 0 | 0 | 1 | 0 |

### Portfolio level extraction metrics

**Alternatives**: 4 pages; median 1232 extracted words; 2 pages had an H1 in the extracted document.

**Automotive/event systems**: 4 pages; median 924 extracted words; 1 pages had an H1 in the extracted document.

**Bespoke systems**: 4 pages; median 843 extracted words; 3 pages had an H1 in the extracted document.

**Booking products**: 4 pages; median 926 extracted words; 3 pages had an H1 in the extracted document.

**Booking systems**: 4 pages; median 1467 extracted words; 3 pages had an H1 in the extracted document.

**CRM and operations**: 4 pages; median 1076 extracted words; 3 pages had an H1 in the extracted document.

**Commerce**: 4 pages; median 1201 extracted words; 2 pages had an H1 in the extracted document.

**Ecommerce**: 4 pages; median 3179 extracted words; 4 pages had an H1 in the extracted document.

**General websites**: 4 pages; median 1048 extracted words; 4 pages had an H1 in the extracted document.

**Industry websites**: 4 pages; median 984 extracted words; 2 pages had an H1 in the extracted document.

**Local websites**: 4 pages; median 1296 extracted words; 3 pages had an H1 in the extracted document.

**Website agency**: 4 pages; median 770 extracted words; 3 pages had an H1 in the extracted document.

### Recurring commercial vocabulary, extracted from competitor titles/headings

| Phrase | Distinct hosts | Example hostnames |
|---|---|---|
| web design | 14 | askthedev.co.uk, craftedpages.agency, gogglestudio.co.uk, harrisdigitalwebdesign.co.uk, herts-webdesign.co.uk |
| website design | 14 | corewebuk.co.uk, dijitulwebdesign.co.uk, dotgo.uk, douxtech.com, harrisdigitalwebdesign.co.uk |
| design development | 6 | linkdigital.co.uk, littleliondigital.co.uk, purplecactuscreative.co.uk, rcdcreative.co.uk, smallbusinesswebdesigner.co.uk |
| ecommerce website design | 5 | corewebuk.co.uk, dotgo.uk, websiteadelaide.com, websmartz.co.uk, webstudiolondon.co.uk |
| booking software | 5 | appointy.com, book4.co.uk, bunkerdigital.co.uk, detailbook.co.uk, lushlane.co.uk |
| ecommerce website | 5 | corewebuk.co.uk, dotgo.uk, websiteadelaide.com, websmartz.co.uk, webstudiolondon.co.uk |
| affordable web | 4 | craftedpages.agency, lollipoprocks.co.uk, smallbusinesswebdesigner.co.uk, websiteadelaide.com |
| booking system | 4 | appointy.com, lushlane.co.uk, orbissalon.co.uk, smallbusiness.co.uk |
| ecommerce websites | 4 | dotgo.uk, ribboncommerce.co.uk, threegirlsmedia.co.uk, websiteadelaide.com |
| website cost | 4 | craftedpages.agency, dijitulwebdesign.co.uk, douxtech.com, websiteadelaide.com |
| affordable web design | 3 | craftedpages.agency, lollipoprocks.co.uk, smallbusinesswebdesigner.co.uk |
| affordable website design | 3 | harrisdigitalwebdesign.co.uk, lollipoprocks.co.uk, websiteadelaide.com |
| design and development | 3 | herts-webdesign.co.uk, purplecactuscreative.co.uk, webstudiolondon.co.uk |
| design for small | 3 | dotgo.uk, websiteadelaide.com, websmartz.co.uk |
| mobile mechanic software | 3 | garagedash.co.uk, hivesuite.co.uk, knockround.co.uk |
| website design development | 3 | littleliondigital.co.uk, rcdcreative.co.uk, smallbusinesswebdesigner.co.uk |
| affordable website | 3 | harrisdigitalwebdesign.co.uk, lollipoprocks.co.uk, websiteadelaide.com |
| booking app | 3 | appointy.com, douxtech.com, lushlane.co.uk |
| booking systems | 3 | bookupy.com, probeck.co.uk, smallbusiness.co.uk |
| custom software | 3 | bunkerdigital.co.uk, magora-systems.com, probeck.co.uk |
| design packages | 3 | littleliondigital.co.uk, websiteadelaide.com, webstudiolondon.co.uk |
| design services | 3 | purplecactuscreative.co.uk, smallbusinesswebdesigner.co.uk, websiteadelaide.com |
| every booking | 3 | bookupy.com, lushlane.co.uk, pulosa.com |
| mechanic software | 3 | garagedash.co.uk, hivesuite.co.uk, knockround.co.uk |
| mobile mechanic | 3 | garagedash.co.uk, hivesuite.co.uk, knockround.co.uk |
| salon software | 3 | lushlane.co.uk, orbissalon.co.uk, saloniq.com |
| software development | 3 | ebsoftware.co.uk, magora-systems.com, square-root.co.uk |
| web designers | 3 | purplecactuscreative.co.uk, websiteadelaide.com, webstudiolondon.co.uk |
| web development | 3 | herts-webdesign.co.uk, magora-systems.com, webstudiolondon.co.uk |
| website designers | 3 | herts-webdesign.co.uk, rcdcreative.co.uk, websiteadelaide.com |
| website needs | 3 | craftedpages.agency, dijitulwebdesign.co.uk, websiteadelaide.com |
| wordpress web | 3 | purplecactuscreative.co.uk, smallbusinesswebdesigner.co.uk, webstudiolondon.co.uk |
| bespoke website design development | 2 | littleliondigital.co.uk, smallbusinesswebdesigner.co.uk |
| choose an ecommerce platform | 2 | shopify.com, whymatters.co.uk |
| small business website cost | 2 | craftedpages.agency, websiteadelaide.com |
| web design and development | 2 | herts-webdesign.co.uk, purplecactuscreative.co.uk |
| website design for small | 2 | dotgo.uk, websmartz.co.uk |
| bespoke software development | 2 | ebsoftware.co.uk, magora-systems.com |
| bespoke website design | 2 | littleliondigital.co.uk, smallbusinesswebdesigner.co.uk |
| best ecommerce platforms | 2 | shopify.com, whymatters.co.uk |
| build a website | 2 | craftedpages.agency, websiteadelaide.com |
| choose an ecommerce | 2 | shopify.com, whymatters.co.uk |
| design and build | 2 | askthedev.co.uk, websiteadelaide.com |
| do you design | 2 | douxtech.com, purplecactuscreative.co.uk |
| salon appointment software | 2 | lushlane.co.uk, pulosa.com |
| salon booking software | 2 | book4.co.uk, lushlane.co.uk |
| small business web | 2 | smallbusinesswebdesigner.co.uk, threegirlsmedia.co.uk |
| small business website | 2 | craftedpages.agency, websiteadelaide.com |
| software development company | 2 | ebsoftware.co.uk, magora-systems.com |
| web design agency | 2 | rcdcreative.co.uk, webstudiolondon.co.uk |
| web design hertfordshire | 2 | herts-webdesign.co.uk, purplecactuscreative.co.uk |
| web design london | 2 | craftedpages.agency, webstudiolondon.co.uk |
| web design services | 2 | purplecactuscreative.co.uk, smallbusinesswebdesigner.co.uk |
| website design packages | 2 | littleliondigital.co.uk, websiteadelaide.com |
| wordpress web design | 2 | purplecactuscreative.co.uk, webstudiolondon.co.uk |
| appointment software | 2 | lushlane.co.uk, pulosa.com |
| bespoke software | 2 | ebsoftware.co.uk, magora-systems.com |
| bespoke website | 2 | littleliondigital.co.uk, smallbusinesswebdesigner.co.uk |
| best ecommerce | 2 | shopify.com, whymatters.co.uk |
| car detailing | 2 | detailbook.co.uk, gogglestudio.co.uk |
| custom web | 2 | purplecactuscreative.co.uk, rcdcreative.co.uk |
| customer portal | 2 | portald.co.uk, square-root.co.uk |
| design agency | 2 | rcdcreative.co.uk, webstudiolondon.co.uk |
| design company | 2 | websiteadelaide.com, webstudiolondon.co.uk |
| design hertfordshire | 2 | herts-webdesign.co.uk, purplecactuscreative.co.uk |
| design london | 2 | craftedpages.agency, webstudiolondon.co.uk |
| design package | 2 | harrisdigitalwebdesign.co.uk, littleliondigital.co.uk |
| development company | 2 | ebsoftware.co.uk, magora-systems.com |
| ecommerce platform | 2 | shopify.com, whymatters.co.uk |
| ecommerce platforms | 2 | shopify.com, whymatters.co.uk |
| ecommerce seo | 2 | dotgo.uk, webstudiolondon.co.uk |
| hertfordshire web | 2 | purplecactuscreative.co.uk, rcdcreative.co.uk |
| hertfordshire website | 2 | purplecactuscreative.co.uk, rcdcreative.co.uk |
| my website | 2 | purplecactuscreative.co.uk, websiteadelaide.com |
| own website | 2 | dijitulwebdesign.co.uk, orbissalon.co.uk |
| recent website | 2 | harrisdigitalwebdesign.co.uk, websiteadelaide.com |
| salon appointment | 2 | lushlane.co.uk, pulosa.com |
| salon booking | 2 | book4.co.uk, lushlane.co.uk |
| salon management | 2 | lushlane.co.uk, saloniq.com |
| salon marketing | 2 | lushlane.co.uk, saloniq.com |
| shopify vs | 2 | webstudiolondon.co.uk, whymatters.co.uk |
| software company | 2 | ebsoftware.co.uk, square-root.co.uk |
| website redesign | 2 | websiteadelaide.com, webstudiolondon.co.uk |
| websites built | 2 | dotgo.uk, yell.com |
| websites designed | 2 | purplecactuscreative.co.uk, rcdcreative.co.uk |
| which website | 2 | littleliondigital.co.uk, websiteadelaide.com |

Interpretation: software providers use category, industry and workflow phrases; agencies use service and business-size phrases; comparison pages use brand/replacement wording. Use recurrent generic vocabulary to design precise service pages and verify each theme against engine-generated autocomplete and search-result competitors. Do not stuff every term into metadata or rewrite competitor marketing copy. The independently extracted lexicon can be joined to the earlier query dataset by manually normalising terms, but is a separate evidence source.

### Competitor-specific topic and positioning evidence

**[bookupy.com](https://bookupy.com/compare/fresha-alternative)** — Alternatives. Observed against “Fresha alternative UK”. Extracted length 1098 words; first-level heading count 0. Repeated cross-provider topic phrases: booking systems, every booking.

**[getapp.co.uk](https://www.getapp.co.uk/alternatives/104219/shedul-com)** — Alternatives. Observed against “Fresha alternative UK”. Extracted length 1216 words; first-level heading count 1. Repeated cross-provider topic phrases: no recurring phrase matched the filter.

**[getyouin.co.uk](https://getyouin.co.uk/alternatives/booksy-alternative)** — Alternatives. Observed against “Booksy alternative UK”. Extracted length 1277 words; first-level heading count 0. Repeated cross-provider topic phrases: no recurring phrase matched the filter.

**[rytuo.com](https://rytuo.com/uk/fresha-alternative)** — Alternatives. Observed against “Fresha alternative UK”. Extracted length 1249 words; first-level heading count 1. Repeated cross-provider topic phrases: no recurring phrase matched the filter.

**[detailbook.co.uk](https://detailbook.co.uk/features.html)** — Automotive/event systems. Observed against “car detailing booking software UK”. Extracted length 607 words; first-level heading count 0. Repeated cross-provider topic phrases: booking software, car detailing.

**[garagedash.co.uk](https://garagedash.co.uk/blog/mobile-mechanic-software-uk)** — Automotive/event systems. Observed against “mobile mechanic software UK”. Extracted length 1242 words; first-level heading count 0. Repeated cross-provider topic phrases: mobile mechanic software, mechanic software, mobile mechanic.

**[hivesuite.co.uk](https://hivesuite.co.uk/mobile-mechanic-software)** — Automotive/event systems. Observed against “mobile mechanic software UK”. Extracted length 2216 words; first-level heading count 0. Repeated cross-provider topic phrases: mobile mechanic software, mechanic software, mobile mechanic.

**[knockround.co.uk](https://knockround.co.uk/mobile-mechanic-software)** — Automotive/event systems. Observed against “mobile mechanic software UK”. Extracted length 562 words; first-level heading count 1. Repeated cross-provider topic phrases: mobile mechanic software, mechanic software, mobile mechanic.

**[ebsoftware.co.uk](https://www.ebsoftware.co.uk/bespoke-software-development)** — Bespoke systems. Observed against “bespoke software development small business UK”. Extracted length 2035 words; first-level heading count 1. Repeated cross-provider topic phrases: software development, bespoke software development, software development company, development company, bespoke software.

**[futureflowtechnologies.com](https://futureflowtechnologies.com/services/crm)** — Bespoke systems. Observed against “custom CRM software for small business UK”. Extracted length 689 words; first-level heading count 1. Repeated cross-provider topic phrases: no recurring phrase matched the filter.

**[portald.co.uk](https://portald.co.uk)** — Bespoke systems. Observed against “customer portal software for small business UK”. Extracted length 853 words; first-level heading count 1. Repeated cross-provider topic phrases: customer portal.

**[probeck.co.uk](https://probeck.co.uk/booking-systems)** — Bespoke systems. Observed against “bespoke booking system development UK”. Extracted length 833 words; first-level heading count 0. Repeated cross-provider topic phrases: booking systems, custom software.

**[barberly.co.uk](https://barberly.co.uk/en/barbershop-software)** — Booking products. Observed against “barbershop CRM UK”. Extracted length 777 words; first-level heading count 1. Repeated cross-provider topic phrases: no recurring phrase matched the filter.

**[book4.co.uk](https://book4.co.uk)** — Booking products. Observed against “barber booking system UK”. Extracted length 389 words; first-level heading count 0. Repeated cross-provider topic phrases: booking software, salon booking software, salon booking.

**[lushlane.co.uk](https://lushlane.co.uk)** — Booking products. Observed against “salon booking software UK”. Extracted length 1093 words; first-level heading count 1. Repeated cross-provider topic phrases: booking software, booking system, salon software, every booking, booking app.

**[orbissalon.co.uk](https://orbissalon.co.uk)** — Booking products. Observed against “salon website with booking system UK”. Extracted length 1074 words; first-level heading count 1. Repeated cross-provider topic phrases: booking system, salon software, own website.

**[appointy.com](https://appointy.com/en-gb/online-booking-software)** — Booking systems. Observed against “website with appointment booking system UK”. Extracted length 2190 words; first-level heading count 1. Repeated cross-provider topic phrases: booking software, booking system, booking app.

**[pulosa.com](https://pulosa.com/salon-appointment-software)** — Booking systems. Observed against “salon appointment scheduling software uk”. Extracted length 714 words; first-level heading count 1. Repeated cross-provider topic phrases: every booking, salon appointment software, appointment software, salon appointment.

**[saloniq.com](https://www.saloniq.com/uk-salon-software/)** — Booking systems. Observed against “hair salon software UK”. Extracted length 917 words; first-level heading count 0. Repeated cross-provider topic phrases: salon software, salon management, salon marketing.

**[smallbusiness.co.uk](https://smallbusiness.co.uk/how-to-create-an-online-booking-system-2550306/)** — Booking systems. Observed against “booking system with deposits for small business UK”. Extracted length 2017 words; first-level heading count 1. Repeated cross-provider topic phrases: booking system, booking systems.

**[bunkerdigital.co.uk](https://www.bunkerdigital.co.uk/services/custom-software-for-small-business)** — CRM and operations. Observed against “custom business management software uk”. Extracted length 697 words; first-level heading count 1. Repeated cross-provider topic phrases: booking software, custom software.

**[magora-systems.com](https://magora-systems.com/bespoke-software-development-uk)** — CRM and operations. Observed against “bespoke software development for small businesses UK”. Extracted length 2992 words; first-level heading count 0. Repeated cross-provider topic phrases: software development, custom software, web development, bespoke software development, software development company.

**[ownlydigital.co.uk](https://www.ownlydigital.co.uk/guides)** — CRM and operations. Observed against “custom business management software uk”. Extracted length 859 words; first-level heading count 1. Repeated cross-provider topic phrases: no recurring phrase matched the filter.

**[square-root.co.uk](https://square-root.co.uk/customer-portal-software-development)** — CRM and operations. Observed against “client portal software development UK”. Extracted length 1294 words; first-level heading count 1. Repeated cross-provider topic phrases: software development, software company, customer portal.

**[corewebuk.co.uk](https://corewebuk.co.uk/ecommerce-website-design)** — Commerce. Observed against “ecommerce website design UK small business”. Extracted length 3608 words; first-level heading count 0. Repeated cross-provider topic phrases: website design, ecommerce website design, ecommerce website.

**[dotgo.uk](https://www.dotgo.uk/ecommerce-website-design)** — Commerce. Observed against “ecommerce website design UK small business”. Extracted length 1192 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, ecommerce website design, ecommerce website, ecommerce websites, design for small.

**[ribboncommerce.co.uk](https://ribboncommerce.co.uk)** — Commerce. Observed against “managed ecommerce website UK”. Extracted length 710 words; first-level heading count 0. Repeated cross-provider topic phrases: ecommerce websites.

**[websmartz.co.uk](https://websmartz.co.uk/ecommerce-website-design)** — Commerce. Observed against “small business ecommerce website packages UK”. Extracted length 1210 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, ecommerce website design, ecommerce website, design for small, website design for small.

**[askthedev.co.uk](https://askthedev.co.uk)** — Ecommerce. Observed against “ecommerce web design agency uk”. Extracted length 1043 words; first-level heading count 1. Repeated cross-provider topic phrases: web design, design and build.

**[shopify.com](https://shopify.com/uk/blog/best-ecommerce-platform-small-business)** — Ecommerce. Observed against “Shopify alternatives UK small business”. Extracted length 5571 words; first-level heading count 1. Repeated cross-provider topic phrases: choose an ecommerce platform, best ecommerce platforms, choose an ecommerce, ecommerce platforms, ecommerce platform.

**[webstudiolondon.co.uk](https://webstudiolondon.co.uk/ecommerce-web-design-london)** — Ecommerce. Observed against “ecommerce web design agency uk”. Extracted length 2150 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, web design, ecommerce website design, ecommerce website, design and development.

**[whymatters.co.uk](https://whymatters.co.uk/blog/shopify-alternatives-the-best-ecommerce-platforms-for-uk-businesses)** — Ecommerce. Observed against “Shopify alternatives UK small business”. Extracted length 4208 words; first-level heading count 1. Repeated cross-provider topic phrases: choose an ecommerce platform, best ecommerce platforms, choose an ecommerce, ecommerce platforms, ecommerce platform.

**[craftedpages.agency](https://craftedpages.agency)** — General websites. Observed against “affordable web design UK small business fixed price”. Extracted length 1327 words; first-level heading count 1. Repeated cross-provider topic phrases: web design, affordable web, website cost, affordable web design, website needs.

**[harrisdigitalwebdesign.co.uk](https://www.harrisdigitalwebdesign.co.uk/)** — General websites. Observed against “affordable web design UK small business fixed price”. Extracted length 930 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, web design, affordable website design, affordable website, design package.

**[littleliondigital.co.uk](https://littleliondigital.co.uk/collections/website-design-packages)** — General websites. Observed against “web design packages UK”. Extracted length 1165 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, design development, website design development, design packages, bespoke website design development.

**[lollipoprocks.co.uk](https://lollipoprocks.co.uk/)** — General websites. Observed against “pay monthly website design UK”. Extracted length 724 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, web design, affordable web, affordable website design, affordable web design.

**[dijitulwebdesign.co.uk](https://dijitulwebdesign.co.uk/event-website-design)** — Industry websites. Observed against “website design for event companies UK”. Extracted length 1600 words; first-level heading count 0. Repeated cross-provider topic phrases: website design, website cost, website needs, own website.

**[douxtech.com](https://douxtech.com/barber-website-design)** — Industry websites. Observed against “barber website design UK booking system”. Extracted length 516 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, website cost, booking app, do you design.

**[gogglestudio.co.uk](https://gogglestudio.co.uk/web-design-for-car-detailing-london)** — Industry websites. Observed against “website design for car detailers UK”. Extracted length 1452 words; first-level heading count 1. Repeated cross-provider topic phrases: web design, car detailing.

**[podiumdesign.co.uk](https://podiumdesign.co.uk/services/nursery-web-design)** — Industry websites. Observed against “website design for nurseries UK”. Extracted length 9 words; first-level heading count 0. Repeated cross-provider topic phrases: no recurring phrase matched the filter.

**[herts-webdesign.co.uk](https://herts-webdesign.co.uk/)** — Local websites. Observed against “web design Hertfordshire”. Extracted length 929 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, web design, design and development, website designers, web development.

**[linkdigital.co.uk](https://linkdigital.co.uk/services/web/ecommerce-website-design/woocommerce)** — Local websites. Observed against “ecommerce web design Hertfordshire”. Extracted length 2462 words; first-level heading count 1. Repeated cross-provider topic phrases: web design, design development.

**[purplecactuscreative.co.uk](https://purplecactuscreative.co.uk/services/web-design/hertfordshire/)** — Local websites. Observed against “ecommerce web design Hertfordshire”. Extracted length 1657 words; first-level heading count 0. Repeated cross-provider topic phrases: website design, web design, design development, design and development, design services.

**[rcdcreative.co.uk](https://rcdcreative.co.uk/web-design/)** — Local websites. Observed against “web design Hertfordshire”. Extracted length 936 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, web design, design development, website design development, website designers.

**[smallbusinesswebdesigner.co.uk](https://www.smallbusinesswebdesigner.co.uk/)** — Website agency. Observed against “website designers near me small businesses”. Extracted length 360 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, web design, design development, affordable web, website design development.

**[threegirlsmedia.co.uk](https://threegirlsmedia.co.uk/web-design/for-small-businesses/)** — Website agency. Observed against “website designers near me small businesses”. Extracted length 1181 words; first-level heading count 1. Repeated cross-provider topic phrases: web design, ecommerce websites, small business web.

**[websiteadelaide.com](https://websiteadelaide.com)** — Website agency. Observed against “website designers near me small businesses”. Extracted length 5111 words; first-level heading count 1. Repeated cross-provider topic phrases: website design, web design, ecommerce website design, ecommerce website, ecommerce websites.

**[yell.com](https://www.yell.com/s/web+design+and+development-hatfield-hertfordshire.html)** — Website agency. Observed against “web design hatfield”. Extracted length 144 words; first-level heading count 0. Repeated cross-provider topic phrases: web design, design development, websites built.

## 22. Actual engine autocomplete: all returned suggestions

Google endpoint suggestqueries.google.com with client=firefox, hl=en, gl=gb; Bing endpoint api.bing.com/osjson.aspx with market=en-GB. These are public autocomplete endpoints queried on 17 December, not scraped Google results or keyword planner. Despite UK parameters they may return other locations, ambiguous phrasing and personalisation effects; retain them and flag foreign/low-purchase terms. 500 rows, 449 distinct suggestion strings. A seed with no returned suggestion is not zero search volume. The endpoint output order is not a ranking position or search-volume order. These observations were never taken from OSS analytics. The suggested phrases sample purchase categories, comparison searches, business qualifiers and specific needs.

| Intent heuristic | Observation count | Distinct suggestions |
|---|---|---|
| Category / service | 300 | 263 |
| Comparison / price | 92 | 88 |
| Foreign modifier | 26 | 23 |
| Low purchase / navigation | 19 | 19 |
| Other / unclear | 15 | 15 |
| Price / free comparison | 48 | 41 |

### Cross-engine overlap

| Phrase | Engines | Intent heuristic |
|---|---|---|
| appointment scheduling software | Bing, Google | Category / service |
| appointment scheduling software for business | Bing, Google | Category / service |
| appointment scheduling software free | Bing, Google | Price / free comparison |
| appointment scheduling software market | Bing, Google | Category / service |
| appointment scheduling software microsoft | Bing, Google | Category / service |
| bespoke crm development | Bing, Google | Category / service |
| bespoke software development company uk | Bing, Google | Category / service |
| bespoke software development uk | Bing, Google | Category / service |
| bespoke software uk | Bing, Google | Category / service |
| business management software | Bing, Google | Category / service |
| business management software free | Bing, Google | Price / free comparison |
| car garage software uk | Bing, Google | Category / service |
| custom booking system | Bing, Google | Category / service |
| customer portal development | Bing, Google | Category / service |
| ecommerce website design | Bing, Google | Category / service |
| ecommerce website design templates | Bing, Google | Category / service |
| ecommerce website design uk | Bing, Google | Category / service |
| free garage management software uk | Bing, Google | Price / free comparison |
| garage invoice software uk | Bing, Google | Category / service |
| garage management software | Bing, Google | Category / service |
| garage management software free | Bing, Google | Price / free comparison |
| garage management software india | Bing, Google | Foreign modifier |
| garage management software uk | Bing, Google | Category / service |
| garage software uk | Bing, Google | Category / service |
| garage workshop software uk | Bing, Google | Category / service |
| online booking system uk | Bing, Google | Category / service |
| pay monthly websites uk | Bing, Google | Category / service |
| salon booking software uk | Bing, Google | Category / service |
| salon booking system uk | Bing, Google | Category / service |
| salon management software | Bing, Google | Category / service |
| salon management software free | Bing, Google | Price / free comparison |
| salon management software india | Bing, Google | Foreign modifier |
| shopify alternatives | Bing, Google | Comparison / price |
| shopify alternatives free | Bing, Google | Price / free comparison |
| shopify alternatives india | Bing, Google | Foreign modifier |
| web designer near me | Bing, Google | Category / service |
| website design packages prices | Bing, Google | Comparison / price |
| website design uk | Bing, Google | Category / service |
| website design uk cost | Bing, Google | Comparison / price |

### Full independent engine suggestion observations

**appointment scheduling software**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | appointment scheduling software | Category / service |
| Bing | 2 | appointment scheduling software free | Price / free comparison |
| Bing | 3 | appointment scheduling software free demo | Price / free comparison |
| Bing | 4 | appointment scheduling software free trial | Price / free comparison |
| Bing | 5 | appointment scheduling software free reviews | Price / free comparison |
| Bing | 6 | appointment scheduling software free features | Price / free comparison |
| Bing | 7 | appointment scheduling software market | Category / service |
| Bing | 8 | appointment scheduling software for business | Category / service |
| Bing | 9 | appointment scheduling software microsoft | Category / service |
| Bing | 10 | appointment scheduling software for doctors | Category / service |
| Bing | 11 | appointment scheduling software for tax firms | Category / service |
| Google | 1 | appointment scheduling software | Category / service |
| Google | 2 | appointment scheduling software for small business | Category / service |
| Google | 3 | appointment scheduling software free | Price / free comparison |
| Google | 4 | appointment scheduling software for healthcare | Category / service |
| Google | 5 | appointment scheduling software for clinics | Category / service |
| Google | 6 | appointment scheduling software market | Category / service |
| Google | 7 | appointment scheduling software for tax preparers | Category / service |
| Google | 8 | appointment scheduling software for business | Category / service |
| Google | 9 | appointment scheduling software for accountants | Category / service |
| Google | 10 | appointment scheduling software microsoft | Category / service |

**barber booking software**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Google | 1 | barber booking software | Category / service |
| Google | 2 | barbershop booking software | Category / service |
| Google | 3 | haircut booking software | Category / service |
| Google | 4 | barber appointment software | Category / service |
| Google | 5 | barber booking system | Category / service |
| Google | 6 | barber booking system free | Price / free comparison |
| Google | 7 | barber booking system github | Category / service |
| Google | 8 | barbershop scheduling software | Category / service |
| Google | 9 | best barber booking software | Comparison / price |

**barber booking system uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | booking app for barbers | Category / service |
| Bing | 2 | barbers with car seat near me booking | Category / service |
| Bing | 3 | barbers near me booking | Category / service |
| Bing | 4 | how many barber shops in uk | Category / service |
| Bing | 5 | barber shop booking near me online | Category / service |
| Bing | 6 | traveling barber services near me booking | Category / service |
| Bing | 7 | barber shop booking near me prices | Category / service |
| Bing | 8 | at home barber services near me booking | Category / service |
| Bing | 9 | barber shop booking near me | Category / service |
| Bing | 10 | barber shop near me now online booking | Category / service |
| Bing | 11 | maps barber near me booking | Category / service |
| Bing | 12 | mobile barber service near me booking | Category / service |

**beauty booking system uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | best beauty booking systems | Comparison / price |
| Bing | 2 | beauty salon booking system | Category / service |
| Bing | 3 | best online booking system for beauty salon | Comparison / price |
| Bing | 4 | best booking system for small beauty business | Comparison / price |
| Bing | 5 | booking systems for salons uk | Category / service |
| Bing | 6 | salon booking system uk | Category / service |
| Bing | 7 | booking systems for salons | Category / service |
| Bing | 8 | booking systems for hairstylist | Category / service |
| Bing | 9 | beauty business salon online booking system | Category / service |
| Bing | 10 | beauty salon booking software | Category / service |
| Bing | 11 | booking sites for beauty professionals | Category / service |
| Bing | 12 | beauty salon booking online | Category / service |
| Google | 1 | beauty booking system uk | Category / service |
| Google | 2 | online booking system uk | Category / service |
| Google | 3 | best beauty booking system uk | Comparison / price |
| Google | 4 | free beauty booking system uk | Price / free comparison |
| Google | 5 | beauty salon booking system uk | Category / service |
| Google | 6 | best online booking system uk | Comparison / price |
| Google | 7 | free online booking system uk | Price / free comparison |
| Google | 8 | online class booking system uk | Category / service |
| Google | 9 | cheapest online booking system uk | Category / service |

**bespoke crm development**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | bespoke crm development | Category / service |
| Google | 1 | bespoke crm development | Category / service |
| Google | 2 | bespoke development meaning | Low purchase / navigation |

**bespoke software uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | bespoke software uk | Category / service |
| Bing | 2 | bespoke software key features | Category / service |
| Bing | 3 | bespoke software used in education | Category / service |
| Bing | 4 | bespoke software development uk | Category / service |
| Bing | 5 | bespoke software company uk | Category / service |
| Bing | 6 | bespoke software developers uk | Category / service |
| Bing | 7 | bespoke crm software uk | Category / service |
| Bing | 8 | bespoke erp software uk | Category / service |
| Bing | 9 | bespoke software development company uk | Category / service |
| Google | 1 | bespoke software uk | Category / service |
| Google | 2 | custom software uk | Category / service |
| Google | 3 | bespoke software development uk | Category / service |
| Google | 4 | bespoke software development company uk | Category / service |
| Google | 5 | bespoke software examples | Low purchase / navigation |
| Google | 6 | bespoke software meaning | Low purchase / navigation |

**business management software**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | business management software | Category / service |
| Bing | 2 | business management software free | Price / free comparison |
| Bing | 3 | business management software free demo | Price / free comparison |
| Bing | 4 | business management software free trial | Price / free comparison |
| Bing | 5 | business management software bms id | Category / service |
| Bing | 6 | business management software free online | Price / free comparison |
| Bing | 7 | business management software free reviews | Price / free comparison |
| Bing | 8 | business management software id | Category / service |
| Bing | 9 | business management software free benefits | Price / free comparison |
| Bing | 10 | business management software free features | Price / free comparison |
| Bing | 11 | business management software solutions demo | Category / service |
| Bing | 12 | business management software free comparison | Price / free comparison |
| Google | 1 | business management software | Category / service |
| Google | 2 | business management software for small business | Category / service |
| Google | 3 | business management software free | Price / free comparison |
| Google | 4 | business management software free download | Low purchase / navigation |
| Google | 5 | business management software and training catalogue | Low purchase / navigation |
| Google | 6 | business management software brands | Category / service |
| Google | 7 | business management software list | Category / service |
| Google | 8 | business management software (bms) id | Category / service |
| Google | 9 | business management software in bangladesh | Foreign modifier |
| Google | 10 | business management software open source | Low purchase / navigation |

**cheap website design uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Google | 1 | cheap website design uk | Comparison / price |
| Google | 2 | cheap website builder uk | Comparison / price |
| Google | 3 | affordable website design uk | Comparison / price |
| Google | 4 | cheap web design services uk | Comparison / price |
| Google | 5 | best cheap website builder uk | Comparison / price |
| Google | 6 | cost of website design uk | Comparison / price |
| Google | 7 | what is the cheapest website | Category / service |

**client portal software uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | client portal for accountants uk | Category / service |
| Bing | 2 | free customer portal software | Price / free comparison |
| Bing | 3 | website with client portal software | Category / service |
| Bing | 4 | free client portal software | Price / free comparison |
| Bing | 5 | best client portal software | Comparison / price |
| Bing | 6 | best client portal software for consultants | Comparison / price |
| Bing | 7 | best client portal software for agencies | Comparison / price |
| Bing | 8 | client portal software for law firm clients | Category / service |
| Bing | 9 | client communication portal software | Category / service |
| Bing | 10 | best client portal software free trial | Price / free comparison |
| Bing | 11 | best client portal software features | Comparison / price |
| Bing | 12 | best client portal solutions | Comparison / price |

**custom booking system**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | custom booking system | Category / service |
| Bing | 2 | customer booking system demo | Category / service |
| Bing | 3 | customer booking system tips | Category / service |
| Bing | 4 | customer booking system pricing | Comparison / price |
| Bing | 5 | customer booking system reviews | Comparison / price |
| Bing | 6 | customer booking system benefits | Category / service |
| Bing | 7 | customer booking system features | Category / service |
| Bing | 8 | customer booking system comparison | Comparison / price |
| Bing | 9 | customer booking system integration | Category / service |
| Bing | 10 | customer booking system best practices | Comparison / price |
| Bing | 11 | customer booking system software | Category / service |
| Google | 1 | custom booking system | Category / service |
| Google | 2 | custom reservation system | Category / service |
| Google | 3 | custom booking engine | Category / service |
| Google | 4 | custom booking software | Category / service |

**custom crm uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | custom crm software uk | Category / service |

**custom software development uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | custom software development uk | Category / service |
| Bing | 2 | custom software development usa | Foreign modifier |
| Bing | 3 | custom software development union city tn | Category / service |
| Bing | 4 | custom software development skills | Category / service |
| Bing | 5 | custom software development services in uk | Category / service |
| Bing | 6 | best custom software development agency uk | Comparison / price |
| Bing | 7 | custom software developers in birmingham | Category / service |
| Bing | 8 | custom software development software | Category / service |
| Bing | 9 | custom software development companies | Category / service |
| Bing | 10 | custom software development firms | Category / service |
| Bing | 11 | customised software development company | Category / service |
| Bing | 12 | customised software development services | Category / service |
| Google | 1 | bespoke software development uk | Category / service |
| Google | 2 | custom software development services uk | Category / service |
| Google | 3 | bespoke software development company uk | Category / service |
| Google | 4 | how much does custom software development cost | Comparison / price |

**customer portal development**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | customer portal development | Category / service |
| Bing | 2 | customer facing portal development | Category / service |
| Bing | 3 | b2b customer portal development company | Category / service |
| Bing | 4 | usda rural development customer portal | Category / service |
| Google | 1 | customer portal development | Category / service |
| Google | 2 | customer portal development company | Category / service |

**ecommerce web design uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | ecommerce web design essex | Category / service |
| Bing | 2 | ecommerce web design services | Category / service |
| Bing | 3 | ecommerce web design agency | Category / service |
| Bing | 4 | web design e commerce | Category / service |
| Bing | 5 | e commerce website design | Category / service |
| Bing | 6 | web design and ecommerce | Category / service |
| Bing | 7 | cheap web design and ecommerce | Comparison / price |
| Bing | 8 | ecommerce software web design | Category / service |
| Bing | 9 | ecommerce website design company | Category / service |
| Bing | 10 | buy ecommerce website design | Category / service |
| Bing | 11 | best ecommerce web design company | Comparison / price |
| Bing | 12 | ecommerce building web design | Category / service |
| Google | 1 | ecommerce website design uk | Category / service |
| Google | 2 | ecommerce website development services uk | Category / service |
| Google | 3 | ecommerce website examples | Low purchase / navigation |

**ecommerce website design**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | ecommerce website design | Category / service |
| Bing | 2 | ecommerce website design agency | Category / service |
| Bing | 3 | ecommerce website design templates | Category / service |
| Bing | 4 | ecommerce website design uk | Category / service |
| Bing | 5 | ecommerce website design near me | Category / service |
| Bing | 6 | ecommerce website design london | Category / service |
| Bing | 7 | ecommerce website design near me cost | Comparison / price |
| Bing | 8 | ecommerce website design ireland | Category / service |
| Bing | 9 | ecommerce website design near me reviews | Comparison / price |
| Bing | 10 | ecommerce website design near me services | Category / service |
| Bing | 11 | ecommerce website design newcastle | Category / service |
| Bing | 12 | ecommerce website design wolverhampton | Category / service |
| Google | 1 | ecommerce website design | Category / service |
| Google | 2 | ecommerce website design templates | Category / service |
| Google | 3 | ecommerce website design ideas | Category / service |
| Google | 4 | ecommerce website design inspiration | Category / service |
| Google | 5 | ecommerce website designer near me | Category / service |
| Google | 6 | ecommerce website design figma | Category / service |
| Google | 7 | ecommerce website design pinterest | Category / service |
| Google | 8 | ecommerce website design prompt | Category / service |
| Google | 9 | ecommerce website design ui | Category / service |
| Google | 10 | ecommerce website design india | Foreign modifier |

**ecommerce website uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Google | 1 | ecommerce website uk | Category / service |
| Google | 2 | ecommerce sites uk | Category / service |
| Google | 3 | free ecommerce website uk | Price / free comparison |
| Google | 4 | ecommerce website cost uk | Comparison / price |
| Google | 5 | ecommerce website design uk | Category / service |
| Google | 6 | ecommerce website builder uk | Category / service |
| Google | 7 | cheap ecommerce website uk | Comparison / price |
| Google | 8 | best ecommerce website uk | Comparison / price |
| Google | 9 | cheapest ecommerce website uk | Category / service |
| Google | 10 | top ecommerce websites uk | Category / service |

**event booking software uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | free event booking software | Price / free comparison |
| Bing | 2 | event booking systems free | Price / free comparison |
| Bing | 3 | professional event booking software | Category / service |
| Bing | 4 | event booking software australia | Foreign modifier |
| Bing | 5 | booking systems event software | Category / service |
| Bing | 6 | software booking event marketing | Category / service |
| Bing | 7 | software booking event management | Category / service |
| Bing | 8 | free online event booking system uk | Price / free comparison |
| Bing | 9 | software booking event platform | Category / service |
| Bing | 10 | web booking software for events | Category / service |
| Bing | 11 | events software booking system | Category / service |
| Bing | 12 | website booking software for events | Category / service |
| Google | 1 | event management software uk | Category / service |
| Google | 2 | event booking systems uk | Category / service |
| Google | 3 | free event booking system uk | Price / free comparison |
| Google | 4 | event management software examples | Low purchase / navigation |
| Google | 5 | what is event management software | Category / service |

**fresha alternative uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Google | 1 | fresha alternatives uk | Comparison / price |
| Google | 2 | how much is fresha a month | Other / unclear |
| Google | 3 | alternatives to freecycle | Price / free comparison |

**garage management software**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | garage management software | Category / service |
| Bing | 2 | garage management software uk | Category / service |
| Bing | 3 | garage management software free | Price / free comparison |
| Bing | 4 | garage management software company india | Foreign modifier |
| Bing | 5 | garage management software india | Foreign modifier |
| Bing | 6 | garage management software in uganda | Category / service |
| Bing | 7 | gds garage management software | Category / service |
| Bing | 8 | small garage management software | Category / service |
| Bing | 9 | free garage management software uk | Price / free comparison |
| Bing | 10 | best garage management software | Comparison / price |
| Google | 1 | garage management software | Category / service |
| Google | 2 | garage management software free | Price / free comparison |
| Google | 3 | garage management software uk | Category / service |
| Google | 4 | garage management software india | Foreign modifier |
| Google | 5 | garage management software ireland | Category / service |
| Google | 6 | garage management software uae | Category / service |
| Google | 7 | garage management software free download | Low purchase / navigation |
| Google | 8 | garage management software leicester | Category / service |
| Google | 9 | garage management software open source | Low purchase / navigation |
| Google | 10 | garage management software dubai | Category / service |

**garage software uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | garage software uk | Category / service |
| Bing | 2 | garage management software uk | Category / service |
| Bing | 3 | free garage management software uk | Price / free comparison |
| Bing | 4 | garage invoice software uk | Category / service |
| Bing | 5 | garage invoicing software uk | Category / service |
| Bing | 6 | garage workshop software uk | Category / service |
| Bing | 7 | garage software programs uk | Category / service |
| Bing | 8 | car garage software uk | Category / service |
| Bing | 9 | garage workshop management software uk | Category / service |
| Google | 1 | garage software uk | Category / service |
| Google | 2 | garage management system uk | Category / service |
| Google | 3 | garage management software uk | Category / service |
| Google | 4 | best garage software uk | Comparison / price |
| Google | 5 | garage workshop software uk | Category / service |
| Google | 6 | garage invoice software uk | Category / service |
| Google | 7 | car garage software uk | Category / service |
| Google | 8 | best garage management software uk | Comparison / price |
| Google | 9 | free garage management software uk | Price / free comparison |
| Google | 10 | garage tool setup | Other / unclear |

**hair salon software uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | hair salon software canada | Foreign modifier |
| Bing | 2 | hair salon software programs | Category / service |
| Bing | 3 | hair salon booking software | Category / service |
| Bing | 4 | hairdressing software for salon management | Category / service |
| Bing | 5 | beauty salon software online | Category / service |
| Bing | 6 | hairdresser salon design software | Category / service |
| Bing | 7 | best salon software for small salon | Comparison / price |
| Bing | 8 | salon online booking software uk | Category / service |
| Bing | 9 | computer software for salon management | Category / service |
| Bing | 10 | salon and spa software | Category / service |
| Bing | 11 | beauty salon software for management | Category / service |
| Bing | 12 | management software for salon | Category / service |
| Google | 1 | hair salon software uk | Category / service |
| Google | 2 | beauty salon software uk | Category / service |
| Google | 3 | what is salon software | Category / service |
| Google | 4 | salon software companies | Category / service |
| Google | 5 | studio 11 hair cut price | Comparison / price |

**mobile mechanic software uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | mobile mechanic near me uk | Category / service |
| Bing | 2 | free mobile mechanic software | Price / free comparison |
| Bing | 3 | best software for mobile mechanics | Comparison / price |
| Bing | 4 | car mechanic software online | Category / service |
| Bing | 5 | free auto mechanic software for android | Price / free comparison |
| Bing | 6 | car mechanic software for repair shops | Category / service |
| Bing | 7 | car mechanic software for customer service | Category / service |
| Bing | 8 | car mechanic software solutions | Category / service |
| Bing | 9 | car mechanic software download | Category / service |
| Bing | 10 | mechanic software for small business | Category / service |
| Bing | 11 | top mechanic offering mobile app solutions | Other / unclear |
| Bing | 12 | auto mechanic shop software | Category / service |
| Google | 1 | mobile mechanic software uk | Category / service |
| Google | 2 | how much does a mobile mechanic cost | Comparison / price |
| Google | 3 | are mobile mechanics any good | Other / unclear |
| Google | 4 | is mobile mechanic worth it | Other / unclear |

**pay monthly websites uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | pay monthly websites uk | Category / service |
| Bing | 2 | best pay monthly websites | Comparison / price |
| Bing | 3 | pay monthly websites packages | Comparison / price |
| Bing | 4 | pay monthly shopping websites | Other / unclear |
| Bing | 5 | websites that pay you | Other / unclear |
| Bing | 6 | pay monthly website design | Category / service |
| Bing | 7 | get paid online uk | Category / service |
| Bing | 8 | pay monthly web hosting | Other / unclear |
| Bing | 9 | get paid to websites | Other / unclear |
| Bing | 10 | websites that let you pay monthly | Other / unclear |
| Bing | 11 | hosting pay monthly websites | Other / unclear |
| Bing | 12 | websites that pay daily | Other / unclear |
| Google | 1 | pay monthly websites uk | Category / service |
| Google | 2 | pay monthly web design uk | Category / service |
| Google | 3 | pay monthly website packages uk | Comparison / price |
| Google | 4 | pay monthly websites for small business uk | Category / service |
| Google | 5 | do you have to pay monthly for a website | Category / service |
| Google | 6 | websites that let you pay in installments | Other / unclear |

**salon booking software uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | salon booking software uk | Category / service |
| Bing | 2 | salon booking software reviews uk | Comparison / price |
| Bing | 3 | salon online booking software uk | Category / service |
| Bing | 4 | salon online booking software pricing | Comparison / price |
| Bing | 5 | salon booking software free reviews | Price / free comparison |
| Bing | 6 | beauty salon booking software | Category / service |
| Bing | 7 | salon online booking software australia | Foreign modifier |
| Bing | 8 | salon booking software free trial | Price / free comparison |
| Bing | 9 | salon online booking software solutions | Category / service |
| Bing | 10 | salon booking software free tips | Price / free comparison |
| Bing | 11 | computer software for salon booking | Category / service |
| Bing | 12 | booking systems for salons software | Category / service |
| Google | 1 | salon booking software uk | Category / service |
| Google | 2 | salon booking system uk | Category / service |
| Google | 3 | salon booking app uk | Category / service |
| Google | 4 | salon booking system uk free | Price / free comparison |
| Google | 5 | online booking system uk | Category / service |
| Google | 6 | best salon booking system uk | Comparison / price |
| Google | 7 | hair salon booking system uk | Category / service |
| Google | 8 | beauty salon booking system uk | Category / service |
| Google | 9 | salon biz customer service | Other / unclear |

**salon management software**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | salon management software | Category / service |
| Bing | 2 | salon management software india | Foreign modifier |
| Bing | 3 | salon management software free | Price / free comparison |
| Bing | 4 | salon suite management software | Category / service |
| Bing | 5 | salon customer management software | Category / service |
| Bing | 6 | hair salon management software | Category / service |
| Bing | 7 | best salon management software | Comparison / price |
| Bing | 8 | best salon management software in india | Foreign modifier |
| Bing | 9 | beauty salon management software | Category / service |
| Google | 1 | salon management software | Category / service |
| Google | 2 | salon management software free | Price / free comparison |
| Google | 3 | salon management software india | Foreign modifier |
| Google | 4 | salon management software open source | Low purchase / navigation |
| Google | 5 | salon management software free download | Low purchase / navigation |
| Google | 6 | salon management software codecanyon | Low purchase / navigation |
| Google | 7 | salon management software for small business | Category / service |
| Google | 8 | salon management software in bangladesh | Foreign modifier |
| Google | 9 | salon management software price | Comparison / price |
| Google | 10 | parlour management software | Category / service |

**shopify alternatives**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | shopify alternatives | Comparison / price |
| Bing | 2 | shopify alternatives free | Price / free comparison |
| Bing | 3 | shopify alternatives india | Foreign modifier |
| Bing | 4 | shopify alternatives 2012 | Comparison / price |
| Bing | 5 | shopify alternatives 2013 | Comparison / price |
| Bing | 6 | shopify alternatives 2014 | Comparison / price |
| Bing | 7 | shopify alternatives 2015 | Comparison / price |
| Bing | 8 | shopify alternatives 2016 | Comparison / price |
| Bing | 9 | shopify alternatives 2018 | Comparison / price |
| Bing | 10 | shopify alternatives 2019 | Comparison / price |
| Bing | 11 | shopify alternatives austin | Comparison / price |
| Bing | 12 | shopify alternatives austria | Comparison / price |
| Google | 1 | shopify alternatives | Comparison / price |
| Google | 2 | shopify alternatives india | Foreign modifier |
| Google | 3 | shopify alternatives free | Price / free comparison |
| Google | 4 | shopify alternatives uk | Comparison / price |
| Google | 5 | shopify alternatives reddit | Comparison / price |
| Google | 6 | shopify alternatives south africa | Foreign modifier |
| Google | 7 | shopify alternatives canada | Foreign modifier |
| Google | 8 | shopify alternatives for small business | Comparison / price |
| Google | 9 | shopify alternatives in nigeria | Foreign modifier |
| Google | 10 | shopify alternatives australia | Foreign modifier |

**shopify web design uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | shopify web designer uk | Category / service |
| Bing | 2 | shopify web design agency | Category / service |
| Bing | 3 | website design for shopify | Category / service |
| Bing | 4 | shopify uk create website | Category / service |
| Bing | 5 | shopify website builder uk | Category / service |
| Bing | 6 | shopify web development services | Category / service |
| Bing | 7 | shopify website development services | Category / service |
| Bing | 8 | shopify web design company | Category / service |
| Bing | 9 | web design with shopify | Category / service |
| Bing | 10 | shopify web design services | Category / service |
| Bing | 11 | shopify website design services | Category / service |
| Bing | 12 | shopify website design company | Category / service |
| Google | 1 | shopify website design uk | Category / service |
| Google | 2 | shopify web examples | Low purchase / navigation |

**small business websites uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Google | 1 | small.business websites uk | Category / service |
| Google | 2 | small business website design uk | Category / service |
| Google | 3 | small business website cost uk | Comparison / price |
| Google | 4 | small business website builder uk | Category / service |
| Google | 5 | cheap websites for small business uk | Comparison / price |
| Google | 6 | best websites for small business uk | Comparison / price |
| Google | 7 | small business website examples | Low purchase / navigation |
| Google | 8 | websites to buy small businesses | Other / unclear |

**web design agency uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | web design agency uk | Category / service |
| Bing | 2 | web design agency uk duck design | Category / service |
| Bing | 3 | web design agency usa | Foreign modifier |
| Bing | 4 | web design agency kent | Category / service |
| Bing | 5 | web design agency knightsbridge | Category / service |
| Bing | 6 | web design agency uae | Category / service |
| Bing | 7 | web design agency kuala lumpur | Category / service |
| Bing | 8 | web design agency london uk | Category / service |

**web designer near me**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | web designer near me | Category / service |
| Bing | 2 | web designer near me reviews | Comparison / price |
| Bing | 3 | web designer near me freelance | Price / free comparison |
| Bing | 4 | web designer near me jobs | Low purchase / navigation |
| Bing | 5 | web designer near me cost | Comparison / price |
| Bing | 6 | web designer near me hiring | Category / service |
| Bing | 7 | web designer near me portfolio | Category / service |
| Bing | 8 | web designer near me free consultation | Price / free comparison |
| Bing | 9 | web designer near me for small business | Category / service |
| Bing | 10 | web designer near me cheap | Comparison / price |
| Google | 1 | web designer near me | Category / service |
| Google | 2 | web designer near me best | Comparison / price |
| Google | 3 | web designer near me open now | Category / service |
| Google | 4 | web designer near me job | Category / service |
| Google | 5 | website designer near me | Category / service |
| Google | 6 | website designer near me cheap | Comparison / price |
| Google | 7 | web designers near me within 5 mi | Category / service |
| Google | 8 | website designer near me freelancer | Price / free comparison |
| Google | 9 | web designers near me within 20 mi | Category / service |
| Google | 10 | web developer near me | Category / service |

**website design packages**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | website design packages | Comparison / price |
| Bing | 2 | website design packages uk | Comparison / price |
| Bing | 3 | website design packages london | Comparison / price |
| Bing | 4 | website design packages india | Foreign modifier |
| Bing | 5 | website design packages denver | Comparison / price |
| Bing | 6 | website design packages prices | Comparison / price |
| Bing | 7 | website design agency packages | Comparison / price |
| Bing | 8 | packaging design website | Category / service |
| Bing | 9 | wordpress website design packages | Comparison / price |
| Bing | 10 | website design pricing packages | Comparison / price |
| Google | 1 | website design packages prices | Comparison / price |
| Google | 2 | website design packages prices south africa | Foreign modifier |
| Google | 3 | website design packages in india | Foreign modifier |
| Google | 4 | website design packages in sri lanka | Comparison / price |
| Google | 5 | website design packages south africa | Foreign modifier |
| Google | 6 | website design packages for small business | Comparison / price |
| Google | 7 | website design packages ireland | Comparison / price |
| Google | 8 | website design packages australia | Foreign modifier |
| Google | 9 | website design packages usa | Foreign modifier |
| Google | 10 | web design packages for ss2 | Comparison / price |

**website design uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | website design uk | Category / service |
| Bing | 2 | website design uk cost | Comparison / price |
| Bing | 3 | website designer uk salary | Low purchase / navigation |
| Bing | 4 | website design kuwait | Category / service |
| Bing | 5 | website design okc | Category / service |
| Bing | 6 | website design ikeja | Category / service |
| Bing | 7 | website design keywords | Category / service |
| Bing | 8 | website design kl | Category / service |
| Bing | 9 | website design kerala | Category / service |
| Bing | 10 | website design kedah | Category / service |
| Google | 1 | website design uk | Category / service |
| Google | 2 | website design uk cost | Comparison / price |
| Google | 3 | website design ukraine | Category / service |
| Google | 4 | web design uk agency | Category / service |
| Google | 5 | web designer uk salary | Low purchase / navigation |
| Google | 6 | web designer uk jobs | Low purchase / navigation |
| Google | 7 | website builder uk | Category / service |
| Google | 8 | website builder uk free | Price / free comparison |
| Google | 9 | website builder uk prices | Category / service |
| Google | 10 | website builder ukraine | Category / service |

**website for barbers**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Google | 1 | website for barbers | Category / service |
| Google | 2 | website for barbershop | Category / service |
| Google | 3 | booking website for barbers | Category / service |
| Google | 4 | best website for barbers | Comparison / price |
| Google | 5 | best website for barbershop | Comparison / price |
| Google | 6 | website barbershop github | Category / service |
| Google | 7 | best booking website for barbers | Comparison / price |
| Google | 8 | free booking website for barbers | Price / free comparison |
| Google | 9 | best website builder for barbershop | Comparison / price |
| Google | 10 | best website builder for barbers | Comparison / price |

**website redesign uk**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | website design uk | Category / service |
| Bing | 2 | website design uk cost | Comparison / price |
| Bing | 3 | website redesign nonprofit uk case study | Category / service |
| Bing | 4 | website redesign agency uk | Category / service |
| Google | 1 | website redesign uk | Category / service |
| Google | 2 | website-design-cost-uk | Comparison / price |
| Google | 3 | website redesign cost | Comparison / price |
| Google | 4 | website redesign companies | Category / service |
| Google | 5 | average cost of website redesign | Comparison / price |

**website with booking system**

| Engine | Return order | Suggested query | Intent heuristic |
|---|---|---|---|
| Bing | 1 | website with booking system | Category / service |
| Bing | 2 | build website with booking system | Category / service |
| Bing | 3 | website and booking system | Category / service |
| Bing | 4 | website builder with booking system | Category / service |
| Bing | 5 | website with online booking system | Category / service |
| Bing | 6 | website creator with booking system | Category / service |
| Bing | 7 | website hotel booking system | Category / service |
| Bing | 8 | free online booking system | Price / free comparison |
| Bing | 9 | online booking system uk | Category / service |
| Bing | 10 | what are online booking systems | Category / service |
| Bing | 11 | booking com system online booking | Category / service |
| Bing | 12 | online booking system by booking.com | Category / service |

## 23. Reproduced source-code defect — exact repository evidence

Source: GitHub repo [AbuFitz/simple-site-solutions](https://github.com/AbuFitz/simple-site-solutions), default Main branch as fetched 17 December. Repository source was copied read-only into an isolated replay with no secrets. The actual post-build script was executed with its original source data and index.html template substituted for the Vite build output, and robots.txt copied as expected by the script. This does not compile React or measure the actual deployed artifact. It does directly exercise the same prerender logic used by npm run build. The currently returned live HTML audits showed a corresponding difference in extractable body content.

package.json build runs Vite followed by scripts/prerender.mjs. index.html's root container starts empty. src/main.tsx imports createRoot and renders the application on the client; it does not use React hydrateRoot to attach to a pre-rendered tree. src/App.tsx lines 13–44 declare lazy route components and lines 74–115 use BrowserRouter, Suspense and client route handling. The site's commercial pages can therefore be usable in a browser while the first response has no useful commercial text.

scripts/prerender.mjs lines 13–21 load meta, location and guide data. It constructs actual static body strings only for the local and guide hubs/pages. Lines 25–54 render metadata, canonical and JSON-LD, but line 54 replaces the root only when m.body exists. Lines 59–69 write one HTML file per metadata route and collect indexable URLs. Lines 71–75 stamp all sitemap URLs with the build date, whether or not individual content actually changed. This explains why the file named 'prerender' is really head templating for most routes. 65 generated routes, 62 indexable, 20 containing initial static content, 45 empty roots, 42 indexable empty roots.

Existing solution aliases in src/App.tsx include /solutions/websites => /packages, /solutions => /, /solutions/custom => /, /services => /, and /integrations => /solutions/barbers-salons. These are client navigation redirects rather than demonstrated permanent HTTP redirects. vercel.json contains a SPA fallback rewrite to index.html for non-API routes. Test the actual HTTP resolution of route-specific index files, aliases and bogus URLs. A React not-found component can load at HTTP 200, creating a potential soft-404 pattern; actual live status for bogus paths was not tested here. Ensure real server status codes and canonical destination behavior before changing configuration.

The index template carries global Organization, ProfessionalService, WebSite and OfferCatalog markup with the old web design offer wording/prices. This markup is present in the base template; route-specific schema can add further nodes. If pricing/offer changes, update shared structured data to match current visible offers and avoid misleading or redundant nodes. Use accurate entity identifiers and consistent public business contact information. Meta keywords currently contain a long generic web design list; Google does not use this tag as a ranking signal. Focus on meaningful title, H1, body, internal navigation and relevant trustworthy structured data.

| Route (repo generated) | Robots | Root words | H1 | Links |
|---|---|---|---|---|
| /about/abukar-s | index, follow | 0 | 0 | 0 |
| /about/farhan-m | index, follow | 0 | 0 | 0 |
| /about | index, follow | 0 | 0 | 0 |
| /about/matthew-r | index, follow | 0 | 0 | 0 |
| /accessibility | index, follow | 0 | 0 | 0 |
| /checkout/cancel | noindex, nofollow | 0 | 0 | 0 |
| /checkout/success | noindex, nofollow | 0 | 0 | 0 |
| /contact | index, follow | 0 | 0 | 0 |
| /cookies | index, follow | 0 | 0 | 0 |
| /demo | index, follow | 0 | 0 | 0 |
| /faq | index, follow | 0 | 0 | 0 |
| /guides/diy-website-builder-or-web-designer | index, follow | 623 | 1 | 8 |
| /guides/godaddy-website-builder-or-web-designer | index, follow | 559 | 1 | 8 |
| /guides | index, follow | 253 | 1 | 7 |
| /guides/one-com-website-builder-or-web-designer | index, follow | 479 | 1 | 8 |
| /guides/squarespace-or-web-designer | index, follow | 449 | 1 | 8 |
| /guides/wix-or-web-designer | index, follow | 474 | 1 | 8 |
| /guides/wordpress-or-web-designer | index, follow | 448 | 1 | 8 |
| /how-it-works | index, follow | 0 | 0 | 0 |
| / | index, follow | 0 | 0 | 0 |
| /onboard | noindex, nofollow | 0 | 0 | 0 |
| /packages | index, follow | 0 | 0 | 0 |
| /partners | index, follow | 0 | 0 | 0 |
| /preview | index, follow | 0 | 0 | 0 |
| /pricing | index, follow | 0 | 0 | 0 |
| /privacy | index, follow | 0 | 0 | 0 |
| /small-jobs/diary | index, follow | 0 | 0 | 0 |
| /small-jobs/fees | index, follow | 0 | 0 | 0 |
| /small-jobs/messages | index, follow | 0 | 0 | 0 |
| /small-jobs/next-up | index, follow | 0 | 0 | 0 |
| /small-jobs/rules | index, follow | 0 | 0 | 0 |
| /small-jobs/stock | index, follow | 0 | 0 | 0 |
| /small-jobs/takings | index, follow | 0 | 0 | 0 |
| /small-jobs/tracking | index, follow | 0 | 0 | 0 |
| /solutions/barbers-salons | index, follow | 0 | 0 | 0 |
| /solutions/commerce | index, follow | 0 | 0 | 0 |
| /solutions/garages | index, follow | 0 | 0 | 0 |
| /solutions/ionos | index, follow | 0 | 0 | 0 |
| /solutions/shopify | index, follow | 0 | 0 | 0 |
| /start | index, follow | 0 | 0 | 0 |
| /terms | index, follow | 0 | 0 | 0 |
| /web-design/aylesbury | index, follow | 755 | 1 | 7 |
| /web-design/dunstable | index, follow | 782 | 1 | 8 |
| /web-design/harpenden | index, follow | 779 | 1 | 8 |
| /web-design/hatfield | index, follow | 783 | 1 | 8 |
| /web-design/hemel-hempstead | index, follow | 854 | 1 | 7 |
| /web-design | index, follow | 99 | 1 | 15 |
| /web-design/london | index, follow | 825 | 1 | 7 |
| /web-design/luton | index, follow | 790 | 1 | 7 |
| /web-design/milton-keynes | index, follow | 799 | 1 | 7 |
| /web-design/st-albans | index, follow | 826 | 1 | 8 |
| /web-design/stevenage | index, follow | 780 | 1 | 7 |
| /web-design/watford | index, follow | 806 | 1 | 7 |
| /web-design/welwyn-garden-city | index, follow | 801 | 1 | 7 |
| /work/arf-mods | index, follow | 0 | 0 | 0 |
| /work/brightlearn-tutoring | index, follow | 0 | 0 | 0 |
| /work/fixnow-mechanics | index, follow | 0 | 0 | 0 |
| /work/fixnow-shop | index, follow | 0 | 0 | 0 |
| /work/graceful-divine-melts | index, follow | 0 | 0 | 0 |
| /work | index, follow | 0 | 0 | 0 |
| /work/pokepiece-tcg | index, follow | 0 | 0 | 0 |
| /work/quantum-biotesting | index, follow | 0 | 0 | 0 |
| /work/readysold | index, follow | 0 | 0 | 0 |
| /work/stonebridge | index, follow | 0 | 0 | 0 |
| /work/true-to-detail | index, follow | 0 | 0 | 0 |

The discrepancy between deployed sitemap (60 URLs in earlier GSC check) and 62 indexable URLs generated from the repository replay is not an error to hide. The branch and deployed version may differ, or source/deploy state may have advanced. This replay is direct evidence about the retrieved repository code, not definitive proof of the current production artifact byte-for-byte.

Suggested engineering acceptance criteria: every indexable canonical service route responds 200 with substantive visible HTML, correct title, one main heading and actual crawlable href navigation on first response; content matches the interactive rendered page; redirects are HTTP status-based; non-existent routes return 404; private non-public records cannot be exposed; sitemaps list only canonical, indexable 200 URLs and meaningful lastmod dates; SEO metadata does not change to a generic fallback after hydration; schema matches legitimate customer-visible offer; canonical URL rules are tested for slash, www and protocol; OpenGraph and social previews use proper route metadata. These are concrete testable requirements, not a publishing calendar. Browser and production checks are still needed after implementation. For public marketing content consider true SSG/SSR or production-grade prerendering with consistent React hydration instead of a parallel hand-written HTML body that could diverge from user-visible content.

## 24. Strategic search architecture from independent market evidence

The different sources support a deliberately separate set of buyer journeys:
• Commercial web design: lead with done-for-you website creation rather than builder terminology when customers want a service. Provide portfolio, ownership, hosting scope, personal contact and clear next step. Local pages need actual local service evidence, not merely town substitutions.
• Appointment workflow: appointment booking software, calendar, online booking, deposits, reminders, staff and client records form a product category with adjacent software competitors. Offer the actual website plus software distinction where relevant. Do not optimise for consumer searches such as book a haircut.
• Salon/barber vertical: distinct operational detail makes this credible—service timing, team schedules, no-show handling, deposits, repeat clientele, branding and customer booking flow. A live demo using fictional/sanitised data is original evidence. For comparison intent, disclose the actual feature and fee differences relative to Booksy/Fresha/Nearcut; focus on the owner's purchasing decision.
• CRM and business software: commissioned development competes on problem definition, integrations, deployment, ownership, permissions, migration, support and the business outcomes of specific workflows. This is not simply a cheaper HubSpot product. Use actual case evidence and clear distinction between packaged software and bespoke systems.
• Ecommerce: platform choice, full storefront, merchant admin, payment methods, fulfilment, product and inventory operations, transparent recurring costs and export/ownership assumptions. Distinct Shopify-support and platform-comparison intent. Avoid targeting generic consumer product searches.
• Automotive: car detailing and garage systems are different workflows. Evidence from mobile-mechanic/garage competitor pages should inform distinct purposes (customer booking, job management, vehicles, calendar, workflow history); only advertise implemented functions.
• Search authority: earned mentions on client sites, actual testimonials, partner directories, legitimate case studies, industry coverage and genuine independent reviews; not mass spam, artificial links, keyword-stuffed pages or fake location addresses.

The combination of direct demand evidence, competitor structure, true ranked terms and autonomous engine suggestions is more reliable than optimising to current GSC impressions alone. However, this is not an exact national keyword gap: precise competitor UK organic rankings, volumes, search-driven traffic and difficulty require an accessible keyword database. A data-backed priority can use commercial fit, observed recurring competitors, independently returned autocomplete, product readiness, crawlable page coverage and query intent without pretending those scores are search volume. Use the prior appendix's search-result evidence for individual competitor destinations and the new companion CSVs for source traceability.

The report deliberately does not predict when rankings or enquiries start, or suggest spending on ads. Code-level discoverability is the prerequisite; qualified conversions are the outcome. Track both without conflating traffic with genuine customers.

## 25. Evidence limitations and reproducibility

All earlier 130 pages remain unmodified in this cumulative report. This supplement is independent from OneSimpleSite's Search Console keyword discovery, though source-code and earlier indexing evidence are compared for diagnosis. Raw external sources: public Semrush November 2026 snapshots linked in the table, TinyFish cleaned landing-page fetches linked by host, publicly accessible Google and Bing autocomplete endpoint output with UK language/market parameters, official search-engine documentation and published DataForSEO studies. The source GitHub branch and replay do not prove deployed revision; repository changes, deployment and tests outside the post-build replay were not performed. Autocomplete terms are actual returned suggestions, not literal aggregate search counts. Public keyword ranking rows are few per domain and frequently in the US; a full UK cross-competitor report is unavailable until adequate API access or a supplied UK export. Bing Webmaster and Yandex private data were not linked. This report preserves prior findings instead of overwriting or removing them; older observations remain historical if new evidence refines them.
