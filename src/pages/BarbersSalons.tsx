import { Link } from "react-router-dom";
import { CalendarCheck, Bell, MessageSquare } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Faq, faqJsonLd, Reveal } from "@/components/v2/ui";
import { BentoCard } from "@/components/v2/bento";
import { BrowserShowcase, PhoneShowcase, type Shot } from "@/components/v2/showcase";
import { ChairLoad, ReminderFlow, SlotGuard } from "@/components/v2/barberVisuals";
import today from "@/assets/barber/today.webp";
import diary from "@/assets/barber/diary.webp";
import emails from "@/assets/barber/emails.webp";
import mToday from "@/assets/barber/m-today.webp";
import mDiary from "@/assets/barber/m-diary.webp";

const DESK: Shot[] = [
  { src: today, label: "Today", alt: "The studio Today screen: the next appointment, chair load and the day's bookings", w: 1920, h: 1161 },
  { src: diary, label: "Diary", alt: "The studio diary with a column for each barber", w: 1920, h: 1161 },
  { src: emails, label: "Messages", alt: "The studio message outbox showing confirmations and reminders", w: 1920, h: 1161 },
];
const ALERTS = [
  { icon: <CalendarCheck size={17} aria-hidden="true" />, title: "New booking", sub: "Jamie Cole · Sat 13:00 · with Theo" },
  { icon: <Bell size={17} aria-hidden="true" />, title: "Slot closed", sub: "11:00 with Marcus was just taken" },
  { icon: <MessageSquare size={17} aria-hidden="true" />, title: "Reminder sent", sub: "Callum Reid · tomorrow 11:30" },
];
const PHONE: Shot[] = [
  { src: mToday, label: "Today", alt: "The studio on a phone: the next appointment and the day's numbers", w: 780, h: 1624 },
  { src: mDiary, label: "Diary", alt: "The studio diary on a phone", w: 780, h: 1688 },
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

      <section className="v-dark bp-hero">
        <div className="v-wrap">
          <p className="bp-eyebrow">Booking system and CRM for barbers and salons</p>
          <h1 className="bp-h1">Every chair booked. <span className="v-grad">Every client yours.</span></h1>
          <div className="v-actions" style={{ marginBottom: 28 }}>
            <Link className="v-btn v-btn--pri" to="/demo">Open the live studio</Link>
            <Link className="v-btn" to="/contact">Get a quote</Link>
          </div>
          <BrowserShowcase shots={DESK} alerts={ALERTS} url="studio.yourshop.co.uk" />
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">What it fixes</span>
          <h2 className="v-h2" style={{ maxWidth: 760 }}>The three things that cost a shop money.</h2>
          <div className="bn-grid bn-grid--3">
            <Reveal><BentoCard badge="No-shows" title="Clients turn up." sub="Confirmation, reminder and a one-tap change. Empty chairs get refilled, not wasted."><ReminderFlow /></BentoCard></Reveal>
            <Reveal><BentoCard dark badge="Double bookings" title="The diary is never wrong." sub="A slot that is taken is closed for everyone, even if two people tap it at once."><SlotGuard /></BentoCard></Reveal>
            <Reveal><BentoCard badge="Busy chairs" title="See the day at a glance." sub="Who is up next, how full each chair is, what is still open."><ChairLoad /></BentoCard></Reveal>
          </div>
        </div>
      </section>

      <section className="v-sec tone-sand">
        <div className="v-wrap v-split">
          <div>
            <span className="v-eyebrow">On the go</span>
            <h2 className="v-h2">Run the shop from your pocket.</h2>
            <p className="v-lede">You do not need to be at the shop to know how it is going. See today's bookings, what is taken and who is next, add a walk-in in a few taps, block time for lunch.</p>
            <ul className="v-list">
              <li><span><b>Walk-ins and phone bookings</b> go in the same diary as online ones.</span></li>
              <li><span><b>Block time</b> for lunch, holidays or a day off so nobody can book it.</span></li>
              <li><span><b>The whole shop at a glance:</b> every chair's day, no-shows and what the diary is worth.</span></li>
            </ul>
          </div>
          <PhoneShowcase shots={PHONE} push={{ app: "Studio", title: "New booking", sub: "Jamie Cole · Sat 13:00 · with Theo" }} />
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">Your own, not a marketplace</span>
          <h2 className="v-h2" style={{ maxWidth: 760 }}>Your name on the booking page. Your clients in your list.</h2>
          <p className="v-lede">Marketplace apps put your shop in a consumer app next to nearby rivals and charge for the clients they send. Booking apps charge by the seat. This is a booking system and client list that belong to your shop.</p>
          <div className="bp-table" role="table" aria-label="How the options differ">
            <div role="row" className="bp-table__h"><span role="columnheader" /><span role="columnheader">Marketplace apps</span><span role="columnheader">Subscription booking apps</span><span role="columnheader" className="ours">OneSimpleSite</span></div>
            <div role="row"><span role="rowheader">Where clients book</span><span data-l="Marketplace apps: ">In the marketplace app, among competitors</span><span data-l="Subscription apps: ">On a page hosted by the app</span><span className="ours" data-l="OneSimpleSite: ">On a page built for your shop</span></div>
            <div role="row"><span role="rowheader">How it is paid for</span><span data-l="Marketplace apps: ">Commission on clients the marketplace finds, plus a subscription</span><span data-l="Subscription apps: ">A monthly fee, often per team member</span><span className="ours" data-l="OneSimpleSite: ">A quote once, then agreed hosting and support</span></div>
            <div role="row"><span role="rowheader">Your client list</span><span data-l="Marketplace apps: ">On their platform</span><span data-l="Subscription apps: ">On their platform</span><span className="ours" data-l="OneSimpleSite: ">Yours, with export</span></div>
            <div role="row"><span role="rowheader">Look and rules</span><span data-l="Marketplace apps: ">Their layout and policies</span><span data-l="Subscription apps: ">Their layout, some settings</span><span className="ours" data-l="OneSimpleSite: ">Your services, deposits and notice rules</span></div>
          </div>
          <p className="bp-foot">Based on providers' public pricing pages, checked 15 December 2026. Rates and plans change, so check theirs. Card processing fees apply with any provider.</p>
        </div>
      </section>

      <section className="v-sec tone-bone">
        <div className="v-wrap">
          <span className="v-eyebrow">Everything in the studio</span>
          <h2 className="v-h2">One place for the day.</h2>
          <div className="v-grid v-grid--4">
            {[["Online booking", "Service, barber or first available, then a time that is genuinely free."], ["Deposits", "On the services you choose. Notice rules decide what is refunded."], ["Messages", "Confirmations and reminders at the times you set, with a link to change."], ["Client records", "Visit history, preferred barber, notes and no-show history on one record."], ["A diary per chair", "Day and week views with a column for every barber, on desktop or phone."], ["Time off and walk-ins", "Block time, add walk-ins, and keep the online diary honest."], ["Calendar links", "Clients add the appointment to their own calendar from the email."], ["Roles", "Owner, barber and front-desk access that matches the job."]].map(([t, d]) => <Reveal key={t}><div className="v-card" style={{ height: "100%" }}><h3 className="v-h3">{t}</h3><p>{d}</p></div></Reveal>)}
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
