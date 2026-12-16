import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { faqJsonLd, Reveal } from "@/components/v2/ui";
import { projects } from "@/data/work";
import { GENERAL_FAQ } from "@/data/solutions";
import { SITE, SOCIAL } from "@/data/site";
import { HeroCollage, Rotator } from "@/components/v2/homeParts";
import { WidgetBoard } from "@/components/v2/widgets";
import imgBarber from "@/assets/photo/barber-client.webp";
import imgCeramics from "@/assets/photo/store-collage.webp";
import imgVan from "@/assets/photo/garage-work.webp";
import imgDesk from "@/assets/photo/sites-collage.webp";
import barberToday from "@/assets/barber/today.webp";
import shopA from "@/assets/work/fixnow-shop-listing-1-m.webp";
import shopB from "@/assets/work/fixnow-shop-listing-2-m.webp";
import wkPoke from "@/assets/work/pokepiece-tcg-t.webp";
import wkGrace from "@/assets/work/graceful-divine-melts-t.webp";
import wkFix from "@/assets/work/fixnow-mechanics-t.webp";
import shopMobile from "@/assets/commerce/m-overview.webp";



const ROTATE = ["barbers.", "salons.", "mechanics.", "shopkeepers.", "tradespeople."];
const STORIES = [
  { slug: "pokepiece-tcg", job: "An existing shop that needed to feel like a proper collector's store.", built: "A new storefront on their own IONOS shop, with shopping by game and delivery clear before checkout." },
  { slug: "graceful-divine-melts", job: "A small maker who needed a shop as considered as the product.", built: "A Shopify storefront with help choosing a scent by mood, bundles and custom scent requests." },
  { slug: "fixnow-mechanics", job: "A mobile mechanic who needed quote requests, fast, from people searching from the roadside.", built: "A multi-step quote form, a page for every area covered and a call button on every page." },
] as const;

const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OneSimpleSite",
  url: SITE.url,
  email: SITE.email,
  description: "A booking system and CRM for barbers and salons, online stores, garage job software and fixed-price websites for UK small businesses.",
  areaServed: "GB",
  sameAs: SOCIAL.map((s) => s.url),
  knowsAbout: ["Booking software and CRM for barbers and salons", "Online stores", "Mobile mechanic job software", "Website design"],
};

const OFFERS = [
  { to: "/solutions/barbers-salons", img: imgBarber, alt: "A barber finishing a client's haircut", tag: "Barbers and salons", title: "Fill every chair.", line: "Online booking, deposits and text reminders that cut no-shows.", cta: "See the booking system" },
  { to: "/solutions/commerce", art: "store", img: imgCeramics, alt: "A FixNow online store on desktop and mobile", tag: "Online stores", title: "Sell it your way.", line: "Your own store, your own customers, and a £0 platform fee.", cta: "See OneSimpleCommerce" },
  { to: "/solutions/garages", img: imgVan, alt: "A mechanic working under a vehicle bonnet", tag: "Garages · in development", title: "Know every job.", line: "Estimates, invoices and a live tracking link for each visit.", cta: "The garage platform" },
  { to: "/packages", art: "sites", img: imgDesk, alt: "Client websites shown in browser windows, the kind of business we build sites for", tag: "Websites · from £189", title: "Be the one they find.", line: "Fixed-price sites that explain you clearly and rank locally.", cta: "See the packages" },
];

export default function Index() {
  return (
    <Layout>
      <Seo path="/" jsonLd={[org, faqJsonLd([...GENERAL_FAQ])]} />

      <section className="h-hero h-hero--collage">
        <div className="v-wrap h-hero__grid">
          <div>
            <h1 className="gt"><span>Everything online,</span> <span className="gt__m"><span>built for </span><span className="sr-only">your business.</span><span aria-hidden="true"><Rotator words={ROTATE} /></span></span></h1>
            <p className="v-lede">Websites, online stores and booking systems for UK small businesses. Priced up front, built around how you work, and looked after once you are live.</p>
            <div className="v-actions">
              <Link className="v-btn v-btn--pri" to="/contact">Tell us about your business <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link className="v-btn" to="/pricing">See pricing</Link>
            </div>
          </div>
          <HeroCollage desk={{ src: barberToday, alt: "The studio Today screen for a barbershop: the next appointment, chair load and the day's bookings", w: 1920, h: 1161 }} phone={{ src: shopMobile, alt: "The online store dashboard on a phone showing the next order to pack", w: 780, h: 1688 }} />
        </div>
      </section>

      <section className="v-sec" aria-label="What we build" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="h-title">What we build for you.</h2>
          <div className="ofr">
            {OFFERS.map((o) => (
              <Reveal key={o.to}>
                <Link to={o.to} className="ofr__c">
                  {o.art === "store" ? (
                    <span className="ofr__art ofr__art--store" aria-hidden="true">
                      <span className="a-p a-p1"><img src={shopA} alt="" width={780} height={1688} loading="lazy" /></span>
                      <span className="a-p a-p2"><img src={shopB} alt="" width={780} height={1688} loading="lazy" /></span>
                    </span>
                  ) : o.art === "sites" ? (
                    <span className="ofr__art ofr__art--sites" aria-hidden="true">
                      <span className="a-w a-w1"><i /><img src={wkPoke} alt="" width={800} height={500} loading="lazy" /></span>
                      <span className="a-w a-w2"><i /><img src={wkGrace} alt="" width={800} height={500} loading="lazy" /></span>
                      <span className="a-w a-w3"><i /><img src={wkFix} alt="" width={800} height={500} loading="lazy" /></span>
                    </span>
                  ) : (
                    <img src={o.img} alt={o.alt} width={1400} height={930} loading="lazy" />
                  )}
                  <span className="ofr__s" />
                  <div className="ofr__t"><small>{o.tag}</small><h3>{o.title}</h3><p>{o.line}</p><span className="ofr__go">{o.cta} <ArrowRight size={15} aria-hidden="true" /></span></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="v-sec tone-bone" aria-label="Small things that do the work">
        <div className="v-wrap wbsec">
          <div className="stx__top">
            <div className="wbsec__h">
              <h2 className="h-title">The small jobs, <em className="ser">handled.</em></h2>
              <p className="v-lede">Deposits, reminders, stock and fees. The things that eat your week, done quietly.</p>
            </div>
            <div className="stx__nav">
              <button type="button" aria-label="Previous" onClick={() => document.getElementById("wbrow")?.scrollBy({ left: -360, behavior: "smooth" })}><ArrowRight size={18} style={{ transform: "rotate(180deg)" }} aria-hidden="true" /></button>
              <button type="button" aria-label="Next" onClick={() => document.getElementById("wbrow")?.scrollBy({ left: 360, behavior: "smooth" })}><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
          <WidgetBoard />
        </div>
      </section>

      <section className="v-sec tone-mint" aria-label="Ways to start">
        <div className="v-wrap">
          <h2 className="h-title">Start the way that suits you.</h2>
          <div className="ws">
            <Reveal><Link to="/packages" className="ws__c"><h3>Websites</h3><p>Pick a package and order it online.</p><span>See packages <ArrowRight size={15} aria-hidden="true" /></span></Link></Reveal>
            <Reveal><Link to="/start?package=enterprise&type=Online%20shop" className="ws__c"><h3>Online stores</h3><p>Send a short brief. Get a written price.</p><span>Plan my store <ArrowRight size={15} aria-hidden="true" /></span></Link></Reveal>
            <Reveal><Link to="/contact" className="ws__c"><h3>Barbers, salons and garages</h3><p>Tell us how you work. Get a quote.</p><span>Get a quote <ArrowRight size={15} aria-hidden="true" /></span></Link></Reveal>
          </div>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <div className="stx__top">
            <div>
              <h2 className="h-title">Come with an idea. We will do the rest.</h2>
              <p className="v-lede" style={{ marginBottom: 0 }}>No brief, no logo pack, no plan? No problem. Tell us what you do and who you want to reach, and we build the site, shop or booking system around it.</p>
            </div>
            <div className="stx__nav">
              <button type="button" aria-label="Previous project" onClick={() => document.getElementById("stx")?.scrollBy({ left: -440, behavior: "smooth" })}><ArrowLeft size={18} aria-hidden="true" /></button>
              <button type="button" aria-label="Next project" onClick={() => document.getElementById("stx")?.scrollBy({ left: 440, behavior: "smooth" })}><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
          <div className="stx" id="stx" tabIndex={0} role="region" aria-label="Projects, scroll sideways">
            {projects.filter((p) => p.domain !== "In build").map((p) => {
              const x = STORIES.find((q) => q.slug === p.slug);
              return (
                <Link key={p.slug} to={`/work/${p.slug}`} className="stx__c">
                  <img src={p.img.d} alt={`${p.name} website`} loading="lazy" width={1440} height={900} />
                  <div><small>{p.sector}</small><h3>{p.name}</h3><p>{x ? x.job : p.line[0]}</p></div>
                </Link>
              );
            })}
          </div>
          <p style={{ marginTop: 24 }}><Link className="v-btn" to="/work">See all work</Link></p>
        </div>
      </section>

      <section className="h-cta tone-moss">
        <div className="v-wrap">
          <h2>Tell us what is eating your time.</h2>
          <p className="v-lede">We will say honestly whether we can help, and what it would cost. No jargon, no pressure.</p>
          <div className="v-actions"><Link className="v-btn v-btn--pri" to="/contact">Talk to us</Link><Link className="v-btn" to="/work">See our work</Link></div>
        </div>
      </section>
    </Layout>
  );
}
