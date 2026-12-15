import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { faqJsonLd, Reveal } from "@/components/v2/ui";
import { projects } from "@/data/work";
import { GENERAL_FAQ } from "@/data/solutions";
import { SITE, SOCIAL } from "@/data/site";
import { HeroCollage, Rotator } from "@/components/v2/homeParts";
import { WidgetBoard } from "@/components/v2/widgets";
import imgBarbershop from "@/assets/photo/barbershop.webp";
import imgCeramics from "@/assets/photo/ceramics.webp";
import imgVan from "@/assets/photo/van.webp";
import imgDesk from "@/assets/photo/desk.webp";
import barberToday from "@/assets/barber/today.webp";
import shopMobile from "@/assets/commerce/m-overview.webp";

const ROTATE = ["a barber.", "a shop.", "a garage.", "a trade.", "you."];


const SHOWN = ["pokepiece-tcg", "graceful-divine-melts", "fixnow-mechanics"];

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
  { to: "/solutions/barbers-salons", img: imgBarbershop, alt: "A barbershop with three chairs under warm lights", tag: "Barbers and salons", title: "Booking and client list", line: "Fills the diary, takes the deposit, sends the reminder.", cta: "See the booking system" },
  { to: "/solutions/commerce", img: imgCeramics, alt: "Handmade ceramics on a wooden shelf", tag: "Online stores", title: "OneSimpleCommerce", line: "Your own store and a dashboard you run from your phone.", cta: "See OneSimpleCommerce" },
  { to: "/solutions/garages", img: imgVan, alt: "A mobile mechanic van on a country road", tag: "Garages · in development", title: "Jobs, invoices, live tracking", line: "Back office plus a tracking link for every visit.", cta: "The garage platform" },
  { to: "/packages", img: imgDesk, alt: "A desk with a laptop and notebook", tag: "Websites · from £189", title: "Fixed-price websites", line: "Clear, fast and set up to be found locally.", cta: "Packages" },
];

export default function Index() {
  const work = SHOWN.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
  return (
    <Layout>
      <Seo path="/" jsonLd={[org, faqJsonLd([...GENERAL_FAQ])]} />

      <section className="h-hero h-hero--collage">
        <div className="v-wrap h-hero__grid">
          <div>
            <h1><span>Your business, online.</span> <span className="v-grad"><span className="sr-only">Built for you.</span><span aria-hidden="true">Built for <Rotator words={ROTATE} /></span></span></h1>
            <p className="v-lede">Websites, online stores and the booking and back-office systems behind them. Fixed prices where we can, quoted where we must, and looked after once you are live.</p>
            <div className="v-actions">
              <Link className="v-btn v-btn--pri" to="/contact">Talk to us <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link className="v-btn" to="/pricing">See pricing</Link>
            </div>
          </div>
          <HeroCollage desk={{ src: barberToday, alt: "The studio Today screen for a barbershop: the next appointment, chair load and the day's bookings", w: 1920, h: 1161 }} phone={{ src: shopMobile, alt: "The online store dashboard on a phone showing the next order to pack", w: 780, h: 1688 }} />
        </div>
      </section>

      <section className="v-sec" aria-label="What we build" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="h-title">Four things we build.</h2>
          <div className="oc">
            {OFFERS.map((o) => (
              <Reveal key={o.to}>
                <Link to={o.to} className="oc__c">
                  <img src={o.img} alt={o.alt} width={1400} height={930} loading="lazy" />
                  <span className="oc__s" />
                  <div className="oc__t"><small>{o.tag}</small><h3>{o.title}</h3><p>{o.line}</p><span className="oc__go">{o.cta} <ArrowRight size={15} aria-hidden="true" /></span></div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="v-sec tone-bone" aria-label="Small things that do the work">
        <div className="v-wrap">
          <h2 className="h-title">Small things that <em className="ser">do the work.</em></h2>
          <p className="v-lede" style={{ marginBottom: 6 }}>A few of the details inside the systems. Tap the slots and the switches.</p>
          <Reveal><WidgetBoard /></Reveal>
        </div>
      </section>

      <section className="v-sec tone-mint">
        <div className="v-wrap">
          <h2 className="h-title">From first call to launch.</h2>
          <ol className="h-tl">
            <li><span className="n" aria-hidden="true">01</span><div><h3>A short call</h3><p>We learn how the business runs and what is getting in the way. Message, call or WhatsApp.</p></div></li>
            <li><span className="n" aria-hidden="true">02</span><div><h3>Scope and quote</h3><p>You see a written scope and price before anything is built or billed.</p></div></li>
            <li><span className="n" aria-hidden="true">03</span><div><h3>Build and preview</h3><p>You see it working early, with your own content and prices.</p></div></li>
            <li><span className="n" aria-hidden="true">04</span><div><h3>Launch and look after</h3><p>We go live, then stay around for hosting, fixes and the next idea.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <h2 className="h-title">Recent work.</h2>
          <div className="v-work">
            {work.map((p) => (
              <Reveal key={p.slug}>
                <Link to={`/work/${p.slug}`}>
                  <img src={p.img.d} alt={`${p.name} website`} loading="lazy" width={1440} height={900} />
                  <div><small>{p.sector}</small><h3 className="v-h3">{p.name}</h3><p>{p.line[1]}</p></div>
                </Link>
              </Reveal>
            ))}
          </div>
          <p style={{ marginTop: 24 }}><Link className="v-btn" to="/work">All work</Link></p>
        </div>
      </section>

      <section className="h-cta tone-moss">
        <div className="v-wrap">
          <h2>Let's build yours.</h2>
          <p className="v-lede">Tell us how your business runs. We'll say honestly whether we are the right people, and what it would take.</p>
          <div className="v-actions"><Link className="v-btn v-btn--pri" to="/contact">Talk to us</Link><Link className="v-btn" to="/work">See our work</Link></div>
        </div>
      </section>
    </Layout>
  );
}
