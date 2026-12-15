import { Link } from "react-router-dom";
import { ArrowRight, CalendarCheck, Wrench, ShoppingBag, Globe, Boxes } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { DashPreview, Faq, faqJsonLd, Marquee, PayCard, PhoneTexts, Reveal, Statement } from "@/components/v2/ui";
import { projects } from "@/data/work";
import { GENERAL_FAQ, COMMERCE } from "@/data/solutions";
import { SITE, SOCIAL } from "@/data/site";

const FEATURES = ["Online booking", "Deposits at checkout", "Text reminders", "Customer records", "Diary by team member", "Card and cash payments", "Reports", "Online stores", "Websites", "Job tracking", "Estimates and invoices", "Customer portals", "Staff roles and logins", "Email confirmations", "Calendar links"];

const SOLUTIONS = [
  { to: "/solutions/barbers-salons", icon: CalendarCheck, t: "Barbers & salons", d: "Online booking with deposits, text reminders, a diary for every chair and a back office that runs the day." },
  { to: "/solutions/commerce", icon: ShoppingBag, t: "Online stores", d: "OneSimpleCommerce: your own store and catalogue, built to your brand, from " + COMMERCE.build + " plus " + COMMERCE.monthly + " a month." },
  { to: "/solutions/garages", icon: Wrench, t: "Garages & mobile mechanics", d: "Jobs, estimates, invoices and live tracking links for customers. In development." },
  { to: "/packages", icon: Globe, t: "Websites", d: "Fixed-price sites for businesses that need to be found and trusted, from £189." },
  { to: "/solutions/custom", icon: Boxes, t: "Custom systems", d: "Portals, CRMs and dashboards built around the way your business already works." },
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
          <span className="v-chip"><i aria-hidden="true" />Bespoke software for small businesses</span>
          <h1><span>Your business,</span><span className="v-grad">on its own system.</span></h1>
          <p className="v-lede">Booking, deposits, reminders, online stores and the websites in front of them. We design and build it around how your business runs, then look after the technology. You run the business.</p>
          <div className="v-actions">
            <Link className="v-btn v-btn--pri" to="/demo">Try the live demo <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link className="v-btn" to="/pricing">See pricing</Link>
          </div>
        </div>
        <div className="h-win">
          <div className="h-win__bar"><i /><i /><i /><span>&nbsp;Back office</span><b>Sample data</b></div>
          <div className="h-win__body">
            <DashPreview />
            <PhoneTexts variant="reminders" />
          </div>
        </div>
      </section>

      <section className="h-state" aria-label="What we do">
        <div className="v-wrap"><Statement text="You run the business. We take care of everything that keeps it online: the booking diary, the deposits, the texts, the store and the site." /></div>
      </section>

      <section aria-label="What the systems cover" style={{ padding: "34px 0" }}><Marquee items={FEATURES} /></section>

      <section className="v-sec">
        <div className="v-wrap h-sticky">
          <div>
            <h2 className="h-title">A back office that runs the day.</h2>
            <p className="v-lede">Open it on your phone between customers or at the desk. Diary, deposits, customers and takings, arranged for whichever screen you have.</p>
            <div className="v-actions"><Link className="v-btn" to="/solutions/barbers-salons">Explore barbers and salons <ArrowRight size={16} aria-hidden="true" /></Link></div>
          </div>
          <div className="h-bento">
            <Reveal className="h-b h-b--wide"><h3>Bookings that cannot double-book</h3><p>Only free times are offered, for the person the customer picks.</p>
              <div className="h-mini"><div>09:15 Finn C. · Hot towel shave<em>Completed</em></div><div>11:15 Lola D. · Skin fade<em>Deposit paid</em></div><div>13:20 Sana F. · Cut and beard<em className="w">Booked</em></div></div></Reveal>
            <Reveal className="h-b"><h3>Deposits</h3><p>Taken at booking, off the price on the day, refunded by your rule.</p>
              <div className="h-mini"><div>Deposit<em>£5.00 paid</em></div></div></Reveal>
            <Reveal className="h-b h-b--tint"><h3>Reminders</h3><p>Confirmation, 24 hours before, 2 hours before, then a thank-you.</p>
              <div className="h-mini"><div>24h before<em>Sent</em></div></div></Reveal>
            <Reveal className="h-b h-b--wide h-b--dark"><h3>Takings you can read at a glance</h3><p>Sales, busiest days and no-shows without a spreadsheet. Sample figures shown.</p>
              <div className="h-bars" aria-hidden="true">{[38, 56, 44, 70, 52, 86, 100, 74, 92].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div></Reveal>
            <Reveal className="h-b h-b--wide"><h3>Customers, remembered</h3><p>Who came, what they had, how often, with private notes for your team.</p></Reveal>
          </div>
        </div>
      </section>

      <section className="h-live" aria-label="Live bookings">
        <div className="v-wrap">
          <span className="v-eyebrow" style={{ color: "#2dd4bf" }}>Live view</span>
          <h2>Watch the bookings arrive.</h2>
          <div className="h-pop" style={{ left: "4%", top: "46%" }}><b>New booking</b> Sam · Skin fade <small>£5 deposit</small></div>
          <div className="h-pop" style={{ right: "6%", top: "34%" }}><b>Deposit paid</b> Lola D. <small>Sat 13:00</small></div>
          <div className="h-pop" style={{ right: "22%", top: "64%" }}><b>Reminder sent</b> Nina Y. <small>2h before</small></div>
          <p className="h-live__note">Sample data</p>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <h2 className="h-title">From first call to first booking.</h2>
          <ol className="h-tl">
            <li><span className="n" aria-hidden="true">01</span><div><h3>A short call</h3><p>We learn how the business runs and what is getting in the way. Message, call or WhatsApp.</p></div></li>
            <li><span className="n" aria-hidden="true">02</span><div><h3>Scope and quote</h3><p>You see a written scope and price before anything is built or billed.</p></div></li>
            <li><span className="n" aria-hidden="true">03</span><div><h3>Build and preview</h3><p>You see it working early, with your own services and prices.</p></div></li>
            <li><span className="n" aria-hidden="true">04</span><div><h3>Launch and look after</h3><p>We move your data, go live, and stay around for hosting, fixes and the next idea.</p></div></li>
          </ol>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="h-title">One studio. The whole digital side.</h2>
          <div className="h-sol">
            {SOLUTIONS.map((s) => (
              <Link key={s.to} to={s.to}><s.icon size={26} aria-hidden="true" /><h3>{s.t}</h3><p>{s.d}</p><ArrowRight size={20} aria-hidden="true" /></Link>
            ))}
          </div>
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
          <div className="v-actions"><Link className="v-btn v-btn--pri" to="/contact">Talk to us</Link><Link className="v-btn" to="/demo">Try the demo first</Link></div>
        </div>
      </section>
    </Layout>
  );
}
