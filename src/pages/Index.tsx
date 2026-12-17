import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { faqJsonLd, Reveal } from "@/components/v2/ui";
import { GENERAL_FAQ } from "@/data/solutions";
import { SITE, SOCIAL } from "@/data/site";
import { HeroCollage, Rotator } from "@/components/v2/homeParts";
import { PhoneFrame } from "@/components/v2/showcase";
import { JobsGrid } from "@/components/v2/jobWidgets";
import { Marquee } from "@/components/v2/Marquee";
import imgBarber from "@/assets/photo/barber-client.webp";
import imgCeramics from "@/assets/photo/store-collage.webp";
import imgDesk from "@/assets/photo/sites-collage.webp";
import barberToday from "@/assets/barber/today.webp";
import dOverview from "@/assets/commerce/d-overview.webp";
import mListing from "@/assets/commerce/m-fixnow-listing.webp";
import shopMobile from "@/assets/commerce/m-overview.webp";
import campaignLeap from "@/assets/campaign/frog-billboard-leap.jpg";
import campaignPortrait from "@/assets/campaign/frog-billboard-one-page.jpg";
import campaignRoadside from "@/assets/campaign/frog-billboard-simple.jpg";
import { HumanTrust, LayeredProductStory } from "@/components/v2/contentShowcases";



const ROTATE = ["barbers.", "salons.", "mechanics.", "shopkeepers.", "tradespeople."];

const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OneSimpleSite",
  url: SITE.url,
  email: SITE.email,
  telephone: "+447732420976",
  description: "A booking system and CRM for barbers and salons, online stores, garage job software and fixed-price websites for UK small businesses.",
  areaServed: "GB",
  sameAs: SOCIAL.map((s) => s.url),
  knowsAbout: ["Booking software and CRM for barbers and salons", "Online stores", "Mobile mechanic job software", "Website design"],
};

const OFFERS = [
  { to: "/solutions/barbers-salons", img: imgBarber, alt: "A barber finishing a client's haircut", tag: "Barbers and salons", title: "Fill every chair.", line: "Online booking and a diary for every chair, so no-shows and gaps get easier to spot.", cta: "See the booking system" },
  { to: "/solutions/commerce", art: "store", img: imgCeramics, alt: "A FixNow online store on desktop and mobile", tag: "Online stores", title: "Sell it your way.", line: "Your own store, your own customers, and a £0 platform fee.", cta: "See OneSimpleCommerce" },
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
                      <span className="a-d"><i /><img src={dOverview} alt="" width={1200} height={760} loading="lazy" /></span>
                      <PhoneFrame className="a-m"><img src={mListing} alt="" width={780} height={1734} loading="lazy" /></PhoneFrame>
                    </span>
                  ) : o.art === "sites" ? (
                    <span className="ofr__art ofr__art--sites" aria-hidden="true"><img src={imgDesk} alt="" width={1400} height={930} loading="lazy" /></span>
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

      <section className="v-sec v-dark jobsec" aria-label="Small things that do the work">
        <div className="v-wrap wbsec">
          <div className="stx__top">
            <div className="wbsec__h">
              <h2 className="h-title">The small jobs, <em className="ser">handled.</em></h2>
              <p className="v-lede">Bookings, stock and fees, each one a page of its own.</p>
            </div>
            
          </div>
          <JobsGrid />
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

      <section className="v-sec v-dark mqsec" aria-label="Come with an idea">
        <div className="v-wrap mqsec__h">
          <div>
            <h2 className="h-title">Come with an idea. We will do the rest.</h2>
            <p className="v-lede">No brief, no logo pack, no plan? No problem. Tell us what you do and who you want to reach, and we build the site, shop or booking system around it.</p>
          </div>
          <Link className="v-btn" to="/work">See all work</Link>
        </div>
        <div className="v-wrap mqsec__campaign" aria-label="Skip the faff billboard campaign">
          <div className="mqsec__campaign-wide">
            <figure><img src={campaignLeap} alt="A flat OneSimpleSite Skip the Faff poster photographed on a London brick-wall billboard" width={1622} height={970} loading="lazy" decoding="async" /><figcaption>01 · Brick wall</figcaption></figure>
            <figure><img src={campaignRoadside} alt="A flat OneSimpleSite Skip the Faff campaign photographed across two roadside billboards" width={1672} height={941} loading="lazy" decoding="async" /><figcaption>03 · Roadside</figcaption></figure>
          </div>
          <figure className="mqsec__campaign-portrait"><img src={campaignPortrait} alt="A flat OneSimpleSite Skip the Faff poster photographed above a London bus route" width={1024} height={1536} loading="lazy" decoding="async" /><figcaption>02 · High street</figcaption></figure>
        </div>
        <Marquee />
      </section>

      <HumanTrust />

      <LayeredProductStory />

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
