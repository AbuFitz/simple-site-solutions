import { Link } from "react-router-dom";
import { CalendarCheck, Bell, MessageSquare } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Faq, faqJsonLd, PricePanel, Reveal } from "@/components/v2/ui";
import { BrowserShowcase, PhoneShowcase, type Shot } from "@/components/v2/showcase";
import { StickyStack } from "@/components/v2/StickyStack";
import shopPhoto from "@/assets/photo/barbershop.webp";
import clientPhoto from "@/assets/photo/barber-client.webp";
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
  { src: mToday, label: "Today", alt: "The studio on a phone: the next appointment and the day's numbers", w: 780, h: 1734 },
  { src: mDiary, label: "Diary", alt: "The studio diary on a phone", w: 780, h: 1734 },
];

const FAQ = [
  { q: "Can I take deposits only for some services?", a: "Deposits are an optional extra, not part of the £29 a month. If you add them, they are set per service. Many shops take one for longer or high-value appointments such as colour or a full grooming package, and none for a quick trim. Many shops run without them." },
  { q: "What happens when someone cancels or doesn't turn up?", a: "You set a notice window, for example 24 hours. Cancel outside it and the deposit is refunded automatically. Cancel inside it, or miss the appointment, and the deposit is kept. The rule is yours to set and the system applies it the same way every time." },
  { q: "How do the text reminders work?", a: "Text reminders are an optional extra, not part of the £29 a month. If you add them, the system schedules messages when someone books: confirmation, a reminder before the appointment and a thank-you after. If they move or cancel, the scheduled messages move or stop. The texts go through an SMS provider, which charges per message. We agree the provider and tell you the rate before you commit." },
  { q: "We already use a booking app. Can you move us across?", a: "Usually. We check what your current provider lets you export, such as customers, services and upcoming bookings, plan the switch so there is no gap, and keep your old setup running until the new one is live." },
  { q: "Does it work for hair salons as well as barbers?", a: "Yes. The same platform runs both. Services, team, wording and rules change; the system underneath does not. The demo lets you switch between a barbershop and a hair studio." },
  { q: "How much does it cost?", a: "The booking system is £29 a month. It covers online booking, the diary for every chair and your customer list. Deposits and text reminders can be added as optional extras. Tell us about your shop and we will confirm everything in writing before you start." },
];

export default function BarbersSalons() {
  return (
    <Layout>
      <Seo path="/solutions/barbers-salons" jsonLd={[breadcrumb([{ name: "Home", path: "/" }, { name: "Barbers & salons", path: "/solutions/barbers-salons" }]), faqJsonLd(FAQ), {
        "@context": "https://schema.org", "@type": "Service", name: "Booking and back-office system for barbers and salons", provider: { "@type": "Organization", name: "OneSimpleSite", url: "https://onesimplesite.co.uk" }, areaServed: "GB", serviceType: "Bespoke booking software", description: "Online booking, deposits, SMS reminders, customer records and a back office for barbershops and hair salons.",
      }]} />

      <section className="v-dark bp-hero">
        <div className="v-wrap">
          <p className="bp-eyebrow">Booking system and CRM for barbers and salons</p>
          <h1 className="bp-h1">Every chair booked. <span className="v-grad">Every client yours.</span></h1>
          <div className="v-actions" style={{ marginBottom: 28 }}>
            <Link className="v-btn v-btn--pri" to="/demo">Open the barbers and salons demo</Link>
            <Link className="v-btn" to="/contact?topic=booking">Talk to us</Link>
          </div>
          <BrowserShowcase shots={DESK} url="studio.yourshop.co.uk" />
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">What it fixes</span>
          <h2 className="v-h2" style={{ maxWidth: 760 }}>The three things that cost a shop money.</h2>
          <StickyStack label="The three things that cost a shop money" items={[
            { kicker: "No-shows", chip: "Reminder sent", title: "Clients turn up.", body: "Booking confirmations and a one-tap change, with optional reminder texts. Empty chairs get refilled, not wasted.", img: shopPhoto, widget: <><h4>Reminder</h4><div className="ss__row">Hi Sam, you&rsquo;re booked<span>Sat 12 · 13:00</span></div><div className="ss__row">Skin fade<span>with Theo</span></div><span className="ss__btn">Reply to move it</span></> },
            { kicker: "Double bookings", chip: "Slot closed", title: "The diary is never wrong.", body: "A slot that is taken is closed for everyone, even if two people tap it at once.", img: clientPhoto, widget: <><h4>Slot closed</h4><div className="ss__row">11:00 with Marcus<span>Just taken</span></div><div className="ss__row">Next free<span>11:30</span></div><span className="ss__btn">Offer 11:30</span></> },
            { kicker: "Busy chairs", chip: "Today", title: "See the day at a glance.", body: "Who is up next, how full each chair is, what is still open.", img: shopPhoto, pos: "center 70%", widget: <><h4>Chairs today</h4><div className="ss__row">Marcus<span>5 booked</span></div><div className="ss__bar"><i /></div><div className="ss__row">Theo<span>3 booked</span></div><div className="ss__bar"><i style={{ width: "38%" }} /></div></> },
          ]} />
        </div>
      </section>

      <section className="v-sec tone-sand">
        <div className="v-wrap v-split">
          <div>
            <span className="v-eyebrow">On the go</span>
            <h2 className="v-h2">Run the shop from your pocket.</h2>
            <ul className="v-list">
              <li><span><b>Walk-ins</b> go in the same diary.</span></li>
              <li><span><b>Block time</b> for lunch or a day off.</span></li>
              <li><span><b>Every chair's day</b> at a glance.</span></li>
            </ul>
          </div>
          <div className="ph-crop"><PhoneShowcase shots={PHONE} /></div>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">Your own, not a marketplace</span>
          <h2 className="v-h2" style={{ maxWidth: 760 }}>Your name on the booking page. Your clients in your list.</h2>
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

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap sdl">
          <div className="sdl__h">
            <h2 className="h-title">Switching without a gap in your diary.</h2>
          </div>
          <ol className="hiw__steps">
            {[["Check what exports", "Customers, services and future bookings."], ["Build and import", "Your services, prices and team, with customers brought across."], ["Switch the link", "Your bio points to the new page. Old bookings are honoured."]].map(([t, d], i) => (
              <li key={t}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div><h3>{t}</h3><p>{d}</p></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap sdl">
          <div className="sdl__h">
            <h2 className="h-title">Barbers and salons ask.</h2>
            <p><Link className="v-btn" to="/contact?topic=booking">Ask something else</Link></p>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>

      <PricePanel eyebrow="One price" title="£29 a month for the whole shop." lede="Online booking, the diary for every chair and your customer list in one system. Your name on the booking page. Deposits and text reminders are optional extras." cta={{ to: "/contact?topic=booking", label: "Talk to us" }} plan="Booking system" prices={[{ amount: "£29", per: "per month" }]} points={["Online booking for every chair", "Diary, customers and booking emails in one place", "Optional extra: deposits and a cancellation window", "Optional extra: text reminders"]} foot="Deposits and text reminders are optional extras. Texts are charged per message by the SMS provider, and we agree the rate with you first." />
      <CtaBlock primary={{ to: "/contact?topic=booking", label: "Talk to us" }} title="See your shop in it." lede="Tell us about your chairs and how you take bookings now." secondary={{ to: "/demo", label: "Try the barbers and salons demo" }} />
    </Layout>
  );
}
