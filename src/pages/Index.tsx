import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Wrench, ShoppingBag, Globe, Boxes } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { Faq, faqJsonLd, Marquee, Reveal, Statement } from "@/components/v2/ui";
import { projects } from "@/data/work";
import { GENERAL_FAQ, COMMERCE } from "@/data/solutions";
import { SITE, SOCIAL } from "@/data/site";
import { BentoCard } from "@/components/v2/bento";
import { TrackingPhone } from "@/components/v2/trackingPhone";
import barberToday from "@/assets/barber/today.webp";
import shopOverview from "@/assets/commerce/d-overview.webp";

const FEATURES = ["Websites", "Online stores", "Online booking", "Deposits and payments", "Text reminders", "Customer records", "Dashboards", "Job tracking", "Hosting and care", "Local SEO"];

const SOLUTIONS = [
  { to: "/solutions/barbers-salons", icon: CalendarCheck, t: "Barbers and salons", short: "Booking and CRM", d: "A booking system and CRM built for barbers and salons: online booking, deposits, text reminders, a diary for every chair and client records." },
  { to: "/solutions/commerce", icon: ShoppingBag, t: "Online stores", short: "OneSimpleCommerce", d: "OneSimpleCommerce: your own store and catalogue, built to your brand, from " + COMMERCE.build + " plus " + COMMERCE.monthly + " a month." },
  { to: "/solutions/garages", icon: Wrench, t: "Garages & mobile mechanics", short: "Jobs, invoices, tracking", d: "Jobs, estimates, invoices and live tracking links for customers. In development." },
  { to: "/packages", icon: Globe, t: "Websites", short: "From £189", d: "Fixed-price sites for businesses that need to be found and trusted, from £189." },
] as const;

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

export default function Index() {
  const work = SHOWN.map((s) => projects.find((p) => p.slug === s)!).filter(Boolean);
  return (
    <Layout>
      <Seo path="/" jsonLd={[org, faqJsonLd([...GENERAL_FAQ])]} />

      <section className="h-hero">
        <div className="v-wrap">
          <h1><span>Your business, online.</span><span className="v-grad">Built for you.</span></h1>
          <p className="v-lede">OneSimpleSite designs and builds websites, online stores and the booking and back-office systems behind them. Bespoke, fixed where we can, quoted where we must, and looked after once you are live.</p>
          <div className="v-actions">
            <Link className="v-btn v-btn--pri" to="/contact">Talk to us <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="v-btn" to="/pricing">See pricing</Link>
          </div>
        </div>
        <div className="v-wrap">
          <div className="h-offer h-offer--flat">
            {SOLUTIONS.map((s) => (
              <Link key={s.to} to={s.to}><s.icon size={22} aria-hidden="true" /><b>{s.t}</b><span>{s.short}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="h-state tone-bone" aria-label="About the agency">
        <div className="v-wrap"><Statement text="You run the business. We take care of everything that keeps it online: the website, the store, the bookings, the payments and the people who answer when something needs fixing." /></div>
      </section>

      <section aria-label="What we cover" style={{ padding: "34px 0" }}><Marquee items={FEATURES} /></section>

      <section className="v-sec">
        <div className="v-wrap h-sticky">
          <div>
            <h2 className="h-title">What we offer.</h2>
            <p className="v-lede">Four things, done properly: websites, online stores, a booking system for barbers and salons, and job software for mobile mechanics. One small team, plain English.</p>
            <div className="v-actions"><Link className="v-btn" to="/solutions">All solutions <ArrowRight size={16} aria-hidden="true" /></Link></div>
          </div>
          <div className="h-bento">
            <Reveal className="h-b h-b--wide"><h3>Websites that earn their place</h3><p>Fixed-price sites for trades, shops, clinics and services: clear, fast, found on Google and easy to act on. From £189.</p><Link className="v-link" to="/packages">Websites and packages</Link></Reveal>
            <Reveal className="h-b h-b--tint"><h3>Online stores</h3><p>OneSimpleCommerce: your own store, catalogue and checkout, with a dashboard that makes running it simple.</p><Link className="v-link" to="/solutions/commerce">OneSimpleCommerce</Link></Reveal>
            <Reveal className="h-b"><h3>Barbers and salons</h3><p>Our booking system and CRM for barbers and salons: online booking, deposits, text reminders, client records and a diary for every chair.</p><Link className="v-link" to="/solutions/barbers-salons">See how it works</Link></Reveal>
            <Reveal className="h-b h-b--dark h-b--wide"><h3>Garages and mobile mechanics</h3><p>Jobs, estimates, invoices and live tracking links for customers. In development.</p><Link className="v-link" to="/solutions/garages">The garage platform</Link></Reveal>
            <Reveal className="h-b h-b--wide"><h3>Hosting, care and local search</h3><p>We keep it online, backed up and up to date, and set it up so nearby customers can find you.</p><Link className="v-link" to="/how-it-works">How we look after it</Link></Reveal>
          </div>
        </div>
      </section>

      <section className="v-sec tone-bone">
        <div className="v-wrap">
          <h2 className="h-title">The products, working.</h2>
          <div className="bn-grid bn-grid--3">
            <Reveal><Link to="/solutions/barbers-salons" className="bn-link"><BentoCard badge="Barbers and salons" title="Every chair booked." sub="Online booking, reminders and a client list built for the shop."><img className="bn-img" src={barberToday} alt="The barber studio Today screen" width={1920} height={1161} loading="lazy" /></BentoCard></Link></Reveal>
            <Reveal><Link to="/solutions/commerce" className="bn-link"><BentoCard dark badge="Online stores" title="A shop you run from your phone." sub="OneSimpleCommerce: your store and a dashboard that stays out of the way."><img className="bn-img" src={shopOverview} alt="The store dashboard overview" width={1920} height={1200} loading="lazy" /></BentoCard></Link></Reveal>
            <Reveal><Link to="/solutions/garages" className="bn-link"><BentoCard badge="Garages · in development" title="Customers see you coming." sub="Jobs, invoices and a live tracking link for every visit."><div style={{ transform: "scale(.6)", transformOrigin: "top center", height: 190, overflow: "visible" }}><TrackingPhone /></div></BentoCard></Link></Reveal>
          </div>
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

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="h-title">Stores, services and sites we have built.</h2>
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

      <section className="v-sec tone-sand">
        <div className="v-wrap">
          <h2 className="h-title">Clear where it can be. Quoted where it has to be.</h2>
          <div className="v-grid v-grid--3">
            <div className="h-b"><span className="v-chip">Websites</span><h3 style={{ marginTop: 14 }}>From £189</h3><p>Launch and Growth packages at fixed prices, with optional Hosting &amp; Care.</p><p><Link className="v-link" to="/packages">See packages</Link></p></div>
            <div className="h-b h-b--tint"><span className="v-chip">Online stores</span><h3 style={{ marginTop: 14 }}>{COMMERCE.build} + {COMMERCE.monthly}/month</h3><p>OneSimpleCommerce: a store built around your brand, with a dashboard that makes running it simple.</p><p><Link className="v-link" to="/solutions/commerce">See OneSimpleCommerce</Link></p></div>
            <div className="h-b h-b--dark"><span className="v-chip">Barbers and salons</span><h3 style={{ marginTop: 14 }}>By quotation</h3><p>The booking system and CRM depend on your chairs, staff and what you bring across, so we quote after we talk.</p><p><Link className="v-link" to="/solutions/barbers-salons">See the system</Link></p></div>
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="h-title">Straight answers.</h2>
          <Faq items={[...GENERAL_FAQ]} />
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
