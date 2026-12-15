import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Wrench, ShoppingBag, Globe, Boxes } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { DeviceScene, Faq, faqJsonLd, Marquee, Reveal, Statement } from "@/components/v2/ui";
import { projects } from "@/data/work";
import { GENERAL_FAQ, COMMERCE } from "@/data/solutions";
import { SITE, SOCIAL } from "@/data/site";

const FEATURES = ["Websites", "Online stores", "Online booking", "Deposits and payments", "Text reminders", "Customer records", "Dashboards", "Customer portals", "Job tracking", "Hosting and care", "Local SEO", "Custom systems"];

const SOLUTIONS = [
  { to: "/solutions/barbers-salons", icon: CalendarCheck, t: "Booking and back office", short: "Bookings, deposits, reminders", d: "Online booking with deposits, text reminders, a diary for every chair and a back office that runs the day." },
  { to: "/solutions/commerce", icon: ShoppingBag, t: "Online stores", short: "OneSimpleCommerce", d: "OneSimpleCommerce: your own store and catalogue, built to your brand, from " + COMMERCE.build + " plus " + COMMERCE.monthly + " a month." },
  { to: "/solutions/garages", icon: Wrench, t: "Garages & mobile mechanics", short: "Jobs, invoices, tracking", d: "Jobs, estimates, invoices and live tracking links for customers. In development." },
  { to: "/packages", icon: Globe, t: "Websites", short: "From £189", d: "Fixed-price sites for businesses that need to be found and trusted, from £189." },
  { to: "/solutions/custom", icon: Boxes, t: "Custom systems", short: "Portals, CRMs, dashboards", d: "Portals, CRMs and dashboards built around the way your business already works." },
] as const;

const SHOWN = ["pokepiece-tcg", "graceful-divine-melts", "fixnow-mechanics"];

const org = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "OneSimpleSite",
  url: SITE.url,
  email: SITE.email,
  description: "Bespoke software and websites for UK small businesses: booking platforms with deposits and SMS reminders, online stores, back offices and websites.",
  areaServed: "GB",
  sameAs: SOCIAL.map((s) => s.url),
  knowsAbout: ["Booking software for barbers and salons", "Online stores", "Customer portals and CRMs", "Website design"],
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
        <div className="h-win">
          <div className="h-win__bar"><i /><i /><i /><span>&nbsp;Everything in one place</span><b>Illustration</b></div>
          <DeviceScene />
          <div className="h-offer">
            {SOLUTIONS.map((s) => (
              <Link key={s.to} to={s.to}><s.icon size={22} aria-hidden="true" /><b>{s.t}</b><span>{s.short}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="h-state" aria-label="About the agency">
        <div className="v-wrap"><Statement text="You run the business. We take care of everything that keeps it online: the website, the store, the bookings, the payments and the people who answer when something needs fixing." /></div>
      </section>

      <section aria-label="What we cover" style={{ padding: "34px 0" }}><Marquee items={FEATURES} /></section>

      <section className="v-sec">
        <div className="v-wrap h-sticky">
          <div>
            <h2 className="h-title">What we offer.</h2>
            <p className="v-lede">Start with a site, or with the system that takes the bookings and the money. Everything is built around your business, in plain English, by the same small team.</p>
            <div className="v-actions"><Link className="v-btn" to="/solutions">All solutions <ArrowRight size={16} aria-hidden="true" /></Link></div>
          </div>
          <div className="h-bento">
            <Reveal className="h-b h-b--wide"><h3>Websites that earn their place</h3><p>Fixed-price sites for trades, shops, clinics and services: clear, fast, found on Google and easy to act on. From £189.</p><Link className="v-link" to="/packages">Websites and packages</Link></Reveal>
            <Reveal className="h-b h-b--tint"><h3>Online stores</h3><p>OneSimpleCommerce: your own store, catalogue and checkout, with a dashboard that makes running it simple.</p><Link className="v-link" to="/solutions/commerce">OneSimpleCommerce</Link></Reveal>
            <Reveal className="h-b"><h3>Booking and back office</h3><p>Online booking, deposits, text reminders, customer records and reports. Built first for barbers and salons.</p><Link className="v-link" to="/solutions/barbers-salons">Booking systems</Link></Reveal>
            <Reveal className="h-b h-b--dark"><h3>Garages and mobile mechanics</h3><p>Jobs, estimates, invoices and live tracking links for customers. In development.</p><Link className="v-link" to="/solutions/garages">The garage platform</Link></Reveal>
            <Reveal className="h-b"><h3>Custom systems</h3><p>Portals, CRMs and dashboards shaped around how you already work.</p><Link className="v-link" to="/solutions/custom">Custom software</Link></Reveal>
            <Reveal className="h-b h-b--wide"><h3>Hosting, care and local search</h3><p>We keep it online, backed up and up to date, and set it up so nearby customers can find you.</p><Link className="v-link" to="/how-it-works">How we look after it</Link></Reveal>
          </div>
        </div>
      </section>

      <section className="h-live" aria-label="How we work">
        <div className="v-wrap">
          <span className="v-eyebrow" style={{ color: "#2dd4bf" }}>The studio</span>
          <h2>Small team. Plain English.</h2>
          <div className="h-pop" style={{ left: "4%", top: "46%" }}><b>Written scope</b> before anything is built <small>no surprises</small></div>
          <div className="h-pop" style={{ right: "6%", top: "34%" }}><b>Fixed prices</b> where we can <small>quoted where we must</small></div>
          <div className="h-pop" style={{ right: "22%", top: "64%" }}><b>One team</b> from first call to launch <small>and after</small></div>
        </div>
      </section>

      <section className="v-sec">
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

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="h-title">Clear where it can be. Quoted where it has to be.</h2>
          <div className="v-grid v-grid--3">
            <div className="h-b"><span className="v-chip">Websites</span><h3 style={{ marginTop: 14 }}>From £189</h3><p>Launch and Growth packages at fixed prices, with optional Hosting &amp; Care.</p><p><Link className="v-link" to="/packages">See packages</Link></p></div>
            <div className="h-b h-b--tint"><span className="v-chip">Online stores</span><h3 style={{ marginTop: 14 }}>{COMMERCE.build} + {COMMERCE.monthly}/month</h3><p>OneSimpleCommerce: a store built around your brand, with a dashboard that makes running it simple.</p><p><Link className="v-link" to="/solutions/commerce">See OneSimpleCommerce</Link></p></div>
            <div className="h-b h-b--dark"><span className="v-chip">Systems</span><h3 style={{ marginTop: 14 }}>By quotation</h3><p>Booking platforms, CRMs and portals are scoped to your business, so we quote after we talk.</p><p><Link className="v-link" to="/solutions/custom">How we scope systems</Link></p></div>
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="h-title">Straight answers.</h2>
          <Faq items={[...GENERAL_FAQ]} />
        </div>
      </section>

      <section className="h-cta">
        <div className="v-wrap">
          <h2>Let's build yours.</h2>
          <p className="v-lede">Tell us how your business runs. We'll say honestly whether we are the right people, and what it would take.</p>
          <div className="v-actions"><Link className="v-btn v-btn--pri" to="/contact">Talk to us</Link><Link className="v-btn" to="/work">See our work</Link></div>
        </div>
      </section>
    </Layout>
  );
}
