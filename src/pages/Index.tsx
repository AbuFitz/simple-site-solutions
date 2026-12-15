import { Link } from "react-router-dom";
import { ArrowRight, Bell, CalendarCheck, MessageSquare, ShoppingBag, Truck } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { Faq, faqJsonLd, Reveal, Statement } from "@/components/v2/ui";
import { projects } from "@/data/work";
import { GENERAL_FAQ, COMMERCE } from "@/data/solutions";
import { SITE, SOCIAL } from "@/data/site";
import { HeroCollage, PhotoStage, Rotator, Story } from "@/components/v2/homeParts";
import { BrowserShowcase, PhoneShowcase, type Shot } from "@/components/v2/showcase";
import { WidgetWall } from "@/components/v2/widgets";
import { TrackingPhone } from "@/components/v2/trackingPhone";
import imgBarbershop from "@/assets/photo/barbershop.webp";
import imgCeramics from "@/assets/photo/ceramics.webp";
import imgVan from "@/assets/photo/van.webp";
import imgGarageDash from "@/assets/photo/garage-dashboard.webp";
import imgGarageTrack from "@/assets/photo/garage-tracking.webp";
import mToday from "@/assets/barber/m-today.webp";
import dOverview from "@/assets/commerce/d-overview.webp";
import barberToday from "@/assets/barber/today.webp";
import diary from "@/assets/barber/diary.webp";
import emails from "@/assets/barber/emails.webp";
import shopMobile from "@/assets/commerce/m-overview.webp";
import mOrders from "@/assets/commerce/m-orders.webp";
import mProducts from "@/assets/commerce/m-products.webp";
import mInventory from "@/assets/commerce/m-inventory.webp";

const ROTATE = ["a barber.", "a shop.", "a garage.", "a trade.", "you."];

const BARBER_SHOTS: Shot[] = [
  { src: barberToday, label: "Today", alt: "The studio Today screen", w: 1920, h: 1161 },
  { src: diary, label: "Diary", alt: "The studio diary with a column for each barber", w: 1920, h: 1161 },
  { src: emails, label: "Messages", alt: "The studio message outbox", w: 1920, h: 1161 },
];
const BARBER_ALERTS = [
  { icon: <CalendarCheck size={17} aria-hidden="true" />, title: "New booking", sub: "Jamie Cole · Sat 13:00 · with Theo" },
  { icon: <Bell size={17} aria-hidden="true" />, title: "Slot closed", sub: "11:00 with Marcus was just taken" },
  { icon: <MessageSquare size={17} aria-hidden="true" />, title: "Reminder sent", sub: "Callum Reid · tomorrow 11:30" },
];
const SHOP_PHONE: Shot[] = [
  { src: shopMobile, label: "Overview", alt: "The store dashboard on a phone", w: 780, h: 1688 },
  { src: mOrders, label: "Orders", alt: "Orders on a phone", w: 780, h: 1688 },
  { src: mProducts, label: "Products", alt: "Products on a phone", w: 780, h: 1688 },
  { src: mInventory, label: "Stock", alt: "Stock levels on a phone", w: 780, h: 1688 },
];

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

      <section className="h-hero h-hero--collage">
        <div className="v-wrap h-hero__grid">
          <div>
            <h1><span>Your business, online.</span> <span className="v-grad"><span className="sr-only">Built for you.</span><span aria-hidden="true">Built for <Rotator words={ROTATE} /></span></span></h1>
            <p className="v-lede">Websites, online stores and the booking and back-office systems behind them. Fixed prices where we can, quoted where we must, and looked after once you are live.</p>
            <div className="v-actions">
              <Link className="v-btn v-btn--pri" to="/contact">Talk to us <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link className="v-btn" to="/solutions/barbers-salons">See the booking system</Link>
            </div>
          </div>
          <HeroCollage desk={{ src: barberToday, alt: "The studio Today screen for a barbershop: the next appointment, chair load and the day's bookings", w: 1920, h: 1161 }} phone={{ src: shopMobile, alt: "The online store dashboard on a phone showing the next order to pack", w: 780, h: 1688 }} />
        </div>
      </section>

      <section className="ps" aria-label="What we cover">
        <div className="v-wrap">
          <p className="ps__t">Sites and stores we have built.</p>
          <div className="ps__row">
            {projects.slice(0, 6).map((p) => (
              <Link key={p.slug} to={`/work/${p.slug}`} className="ps__tile"><img src={p.img.d} alt={`${p.name} website`} width={1440} height={900} loading="lazy" /><span>{p.name}</span></Link>
            ))}
          </div>
        </div>
      </section>

      <section className="v-sec v-dark" aria-label="Barbers and salons">
        <div className="v-wrap">
          <Story eyebrow="Barbers and salons" title={<>Every chair booked. <span className="v-grad">Every client yours.</span></>} lede="A booking system and client list built for the shop owner. It fills the diary, takes the deposit and sends the reminder, so you stop chasing."
            points={["Online booking with deposits on the services you choose", "Text reminders that cut no-shows", "A diary for every chair and a record for every client"]} to="/solutions/barbers-salons" cta="See the booking system">
            <PhotoStage photo={{ src: imgBarbershop, alt: "A barbershop with three chairs under warm lights", w: 1400, h: 930 }} desk={{ src: barberToday, alt: "The studio Today screen", w: 1920, h: 1161 }} phone={{ src: mToday, alt: "The studio on a phone", w: 780, h: 1624 }} url="studio.yourshop.co.uk" chip={{ icon: <CalendarCheck size={17} aria-hidden="true" />, title: "New booking", sub: "Jamie Cole · Sat 13:00 · with Theo" }} />
          </Story>
        </div>
      </section>

      <section className="v-sec tone-mint" aria-label="Online stores">
        <div className="v-wrap">
          <Story flip eyebrow="Online stores · OneSimpleCommerce" title={<>A shop you can run from <span className="v-grad">your phone.</span></>} lede="Your own store, built around your brand, with a dashboard that shows what needs doing today. No cut of your sales on top of card fees."
            points={["Know the moment an order lands, pack it and mark it sent", "Stock warnings before you run out", "One plan: a one-off build and a monthly price"]} to="/solutions/commerce" cta="See OneSimpleCommerce">
            <PhotoStage tone="light" photo={{ src: imgCeramics, alt: "Handmade ceramic plates and bowls on a wooden shelf", w: 1400, h: 933 }} desk={{ src: dOverview, alt: "The store dashboard overview", w: 1920, h: 1200 }} phone={{ src: shopMobile, alt: "The store dashboard on a phone", w: 780, h: 1688 }} url="dashboard.yourstore.co.uk" chip={{ icon: <ShoppingBag size={17} aria-hidden="true" />, title: "New order · £21.15", sub: "Paid. Ready to pack." }} />
          </Story>
        </div>
      </section>

      <section className="v-sec tone-moss" aria-label="Garages and mobile mechanics">
        <div className="v-wrap">
          <Story eyebrow="Garages and mobile mechanics · in development" title={<>Customers see you coming. <span className="v-grad">You see every job.</span></>} lede="Jobs, estimates and invoices in one place, plus a private tracking link so customers know when you are on the way."
            points={["Estimates and invoices without the paperwork", "A live tracking link for every visit", "Built from the back office behind a working mobile mechanic business"]} to="/solutions/garages" cta="The garage platform">
            <PhotoStage photo={{ src: imgVan, alt: "A mobile mechanic van driving down a country road", w: 1344, h: 768 }} desk={{ src: imgGarageDash, alt: "The garage back office dashboard", w: 1360, h: 820 }} phone={{ src: imgGarageTrack, alt: "A customer tracking page: your technician is on the way", w: 900, h: 1124 }} url="office.yourgarage.co.uk" chip={{ icon: <Truck size={17} aria-hidden="true" />, title: "On the way", sub: "Arriving about 14:20" }} />
          </Story>
        </div>
      </section>

      <section className="v-sec tone-sand" aria-label="Websites">
        <div className="v-wrap">
          <Story flip eyebrow="Websites · from £189" title={<>A site that gets you <span className="v-grad">found and trusted.</span></>} lede="Fixed-price websites for trades, shops, clinics and services: clear, fast, easy to act on and set up so nearby customers can find you."
            points={["Launch and Growth packages at fixed prices", "Hosting, backups and fixes looked after", "Local search set up from day one"]} to="/packages" cta="Websites and packages">
            <div className="hs__work"><img src={work[0].img.d} alt={`${work[0].name} website`} width={1440} height={900} loading="lazy" /></div>
          </Story>
        </div>
      </section>

      <section className="v-sec tone-bone" aria-label="Small things that do the work">
        <div className="v-wrap">
          <h2 className="h-title">Small things that <em className="ser">do the work.</em></h2>
          <Reveal><WidgetWall /></Reveal>
        </div>
      </section>

      <section className="h-state" aria-label="About the agency">
        <div className="v-wrap"><Statement text="You run the business. We take care of everything that keeps it online: the website, the store, the bookings, the payments and the people who answer when something needs fixing." /></div>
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
          <div className="st">
            <Link to="/packages" className="st__t"><small>Websites from</small><b>£189</b><span>Fixed-price Launch and Growth packages.</span></Link>
            <Link to="/solutions/commerce" className="st__t st__t--g"><small>Platform fee on store sales</small><b>£0</b><span>{COMMERCE.build} to build, then {COMMERCE.monthly} a month. You pay Stripe's rate, nothing on top.</span></Link>
            <Link to="/solutions/barbers-salons" className="st__t st__t--d"><small>Barbers and salons</small><b>Quote</b><span>Priced after we talk about your chairs, staff and what you bring across.</span></Link>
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
