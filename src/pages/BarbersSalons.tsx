import { Link } from "react-router-dom";
import { CalendarClock, CreditCard, MessageSquare, Users, BarChart3, ShieldCheck, Smartphone, Repeat } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, DashPreview, Faq, faqJsonLd, PayCard, PhoneTexts, Reveal, Stage3D } from "@/components/v2/ui";

const FEATURES = [
  { i: CalendarClock, t: "Online booking", d: "Customers pick a service, a barber or stylist and a free time. Only genuinely free times are offered, so double bookings cannot happen." },
  { i: CreditCard, t: "Deposits", d: "Take a deposit at booking on the services you choose. It comes off the price on the day and refunds by your own notice rules." },
  { i: MessageSquare, t: "Text reminders", d: "A confirmation straight away, a reminder the day before and another on the day, in your tone of voice. Rebooking link after the visit." },
  { i: Users, t: "Customer records", d: "Visit history, preferred barber, notes, no-show history and marketing consent, all on one record." },
  { i: Smartphone, t: "A diary for every chair", d: "A day view with a column per barber or stylist, working hours, time off and walk-ins, on desktop, tablet or phone." },
  { i: BarChart3, t: "Payments and reports", d: "What was taken, what is held in deposits, busiest days, top services and no-show rates." },
  { i: Repeat, t: "Change and cancel", d: "Customers move or cancel their own booking from the text. Reminders move with it." },
  { i: ShieldCheck, t: "Roles and access", d: "Owner, barber and front-desk logins that each see what they should." },
];

const FAQ = [
  { q: "Can I take deposits only for some services?", a: "Yes. Deposits are set per service. Many shops take one for longer or high-value appointments such as colour or a full grooming package, and none for a quick trim. You can also switch deposits off completely." },
  { q: "What happens when someone cancels or doesn't turn up?", a: "You set a notice window, for example 24 hours. Cancel outside it and the deposit is refunded automatically. Cancel inside it, or miss the appointment, and the deposit is kept. The rule is yours to set and the system applies it the same way every time." },
  { q: "How do the text reminders work?", a: "When someone books, the system schedules their messages: confirmation, a reminder before the appointment and a thank-you after. If they move or cancel, the scheduled messages move or stop. In a live build the texts go through an SMS provider, which charges per message. We agree the provider and tell you the rate before you commit." },
  { q: "We already use a booking app. Can you move us across?", a: "Usually. We check what your current provider lets you export, such as customers, services and upcoming bookings, plan the switch so there is no gap, and keep your old setup running until the new one is live." },
  { q: "Does it work for hair salons as well as barbers?", a: "Yes. The same platform runs both. Services, team, wording and rules change; the system underneath does not. The demo lets you switch between a barbershop and a hair studio." },
  { q: "How much does it cost?", a: "Booking and back-office systems are quoted, because they depend on the number of staff and locations, the deposit rules and what we are moving across. Tell us about your shop and we will quote in writing." },
];

export default function BarbersSalons() {
  return (
    <Layout>
      <Seo path="/solutions/barbers-salons" jsonLd={[breadcrumb([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: "Barbers & salons", path: "/solutions/barbers-salons" }]), faqJsonLd(FAQ), {
        "@context": "https://schema.org", "@type": "Service", name: "Booking and back-office system for barbers and salons", provider: { "@type": "Organization", name: "OneSimpleSite", url: "https://onesimplesite.co.uk" }, areaServed: "GB", serviceType: "Bespoke booking software", description: "Online booking, deposits, SMS reminders, customer records and a back office for barbershops and hair salons.",
      }]} />

      <section className="v-hero">
        <div className="v-wrap v-hero__grid">
          <div>
            <span className="v-eyebrow">Barbers and salons</span>
            <h1 className="v-h1">Booking, deposits and reminders. <span className="v-grad">Run from one back office.</span></h1>
            <p className="v-lede">Your website brings people in. This is what keeps the chairs full and the diary honest: online booking, deposits that stop no-shows hurting, texts that bring people back, and a back office your team will actually use.</p>
            <div className="v-actions">
              <Link className="v-btn v-btn--pri" to="/demo">Try the live demo</Link>
              <Link className="v-btn" to="/contact">Get a quote</Link>
            </div>
            <div className="v-trust"><span className="v-chip">Barbershops</span><span className="v-chip">Hair salons</span><span className="v-chip">Multi-chair teams</span></div>
          </div>
          <div className="h-win"><div className="h-win__bar"><i /><i /><i /><span>&nbsp;Back office</span><b>Sample data</b></div><div className="h-win__body"><DashPreview /><PhoneTexts variant="deposit" /></div></div>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">What is in it</span>
          <h2 className="v-h2">Everything the day needs, nothing it doesn't.</h2>
          <div className="v-grid v-grid--4">
            {FEATURES.map((f) => <Reveal key={f.t}><div className="v-card" style={{ height: "100%" }}><div className="v-ico"><f.i size={20} aria-hidden="true" /></div><h3 className="v-h3">{f.t}</h3><p>{f.d}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap v-split v-split--flip">
          <Stage3D height={560} rx={6} ry={16}>
            <div className="v3__layer v3__float" style={{ left: "2%", top: 0 }}><PayCard /></div>
            <div className="v3__layer v3__float v3__float--b" style={{ right: "0%", top: 80, transform: "translateZ(100px)" }}><PhoneTexts variant="reminders" /></div>
          </Stage3D>
          <div>
            <span className="v-eyebrow">The booking journey</span>
            <h2 className="v-h2">From search to chair, with the awkward bits handled.</h2>
            <ol className="v-list" style={{ counterReset: "n" }}>
              <li><span><b>Pick.</b> Service, barber or "first available", then a time that is genuinely free.</span></li>
              <li><span><b>Secure.</b> A deposit on the services you choose, taken by card at booking.</span></li>
              <li><span><b>Remind.</b> Texts at the times you set. A reply or a tap moves or cancels the booking.</span></li>
              <li><span><b>Serve.</b> Your team marks arrived, in the chair, complete. The balance is taken, a thank-you goes out.</span></li>
            </ol>
            <div className="v-actions"><Link className="v-btn" to="/integrations">Payments and SMS in detail</Link></div>
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <div className="v-card v-split" style={{ padding: "clamp(24px,4vw,56px)" }}>
            <div>
              <span className="v-eyebrow">Built to be trusted</span>
              <h2 className="v-h2">The rules live in the database, not just the screen.</h2>
              <p className="v-lede">A booking system earns trust by never getting the diary wrong. Our barber platform is built on a proper database that refuses overlapping appointments outright, handles UK time (including the clocks changing), and keeps staff, owner and customer access separate. The demo on this site is a browser sandbox that follows the same rules; client builds run on a hosted database.</p>
            </div>
            <ul className="v-list">
              <li><span><b>No double bookings</b> even when two customers tap the same slot at once.</span></li>
              <li><span><b>UK time done properly,</b> including summer and winter changes.</span></li>
              <li><span><b>Separate logins</b> for owners, team members and customers.</span></li>
              <li><span><b>Confirmations and calendar links</b> by email, as well as texts.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">Already on another booking app?</span>
          <h2 className="v-h2">Switching without a gap in your diary.</h2>
          <p className="v-lede">We start by finding out what your current provider lets you export. Then we plan the move around your quietest days, load your customers, services and upcoming bookings into the new system, and only switch the booking link over once it is ready.</p>
          <div className="v-grid v-grid--3">
            <div className="v-card"><h3 className="v-h3">1. Check what exports</h3><p>Customers, services and future bookings. What is available depends on your provider, so we check first.</p></div>
            <div className="v-card"><h3 className="v-h3">2. Build and import</h3><p>Your services, prices, hours and team set up. Your customers brought across.</p></div>
            <div className="v-card"><h3 className="v-h3">3. Switch the link</h3><p>Your website and social bio point to the new booking page. Old bookings are honoured.</p></div>
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">Questions</span>
          <h2 className="v-h2">Barbers and salons ask.</h2>
          <Faq items={FAQ} />
        </div>
      </section>

      <CtaBlock title="See your shop in it." lede="Tell us about your chairs, your services and how you take bookings now. We will show you what it would look like with your own details." secondary={{ to: "/demo", label: "Open the demo" }} />
    </Layout>
  );
}
