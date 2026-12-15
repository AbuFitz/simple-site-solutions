import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Faq, faqJsonLd, PageHero, PayCard, PhoneTexts, Reveal, Stage3D } from "@/components/v2/ui";

const FAQ = [
  { q: "Which payment provider do you use?", a: "We typically build deposits and payments on Stripe, which handles the card details so they never touch your website. If you already use another provider, tell us and we will say whether it can be integrated." },
  { q: "Who pays the card fees?", a: "Payment providers charge a fee per transaction. That fee is paid to the provider, and we tell you the current rates before you commit so there are no surprises." },
  { q: "Who pays for the texts?", a: "SMS providers charge per message. We choose a provider with you, show you the per-message rate, and you pay the provider directly for usage." },
  { q: "Can customers reply to a text to change their booking?", a: "Every reminder carries a link to change or cancel. Two-way replies are possible depending on the provider and your volume, and we scope them in the quote." },
  { q: "Can we send marketing texts?", a: "Only to customers who have agreed to receive them, and only through channels we have set up with consent recorded. We build the consent into the customer record." },
];

export default function Integrations() {
  return (
    <Layout>
      <Seo path="/integrations" jsonLd={[breadcrumb([{ name: "Home", path: "/" }, { name: "Payments & SMS", path: "/integrations" }]), faqJsonLd(FAQ)]} />
      <PageHero variant="compact" eyebrow="Payments and SMS" title={<>Deposits and reminders, <span className="v-grad">the way you want them.</span></>} lede="Take payment when someone books. Text them before they are due. Both are designed to match your brand and your rules, not a default template." />

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap v-split">
          <Stage3D height={470} rx={8} ry={-16}>
            <div className="v3__layer v3__float" style={{ left: "6%", top: 20 }}><PayCard /></div>
            <div className="v3__layer v3__float v3__float--b" style={{ right: "4%", top: 120, transform: "translateZ(90px)" }}><div className="v-pay" style={{ width: 230 }}><h4>Refund policy</h4><div className="row"><span>Cancel 24h+ before</span><b>Refunded</b></div><div className="row"><span>Inside 24h</span><b>Kept</b></div><div className="row"><span>No-show</span><b>Kept</b></div></div></div>
          </Stage3D>
          <div>
            <span className="v-eyebrow">Deposits</span>
            <h2 className="v-h2">Money on the table, before the chair is empty.</h2>
            <p className="v-lede">A deposit makes a booking mean something. Customers pay a small amount to secure the slot. It comes off the final price, and your own rules decide when it is refunded.</p>
            <ul className="v-list">
              <li><span><b>Per service.</b> A deposit on colour or a full grooming package; none on a quick trim.</span></li>
              <li><span><b>A fixed amount or a share of the price,</b> whichever suits your shop.</span></li>
              <li><span><b>Refunds by rule.</b> Outside your notice window it refunds automatically. Inside it, the deposit is kept.</span></li>
              <li><span><b>Send a pay link by text</b> for phone bookings and regulars you want to protect.</span></li>
              <li><span><b>Your look.</b> The checkout carries your logo, colours and wording.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap v-split v-split--flip">
          <div style={{ display: "grid", justifyItems: "center" }}><Stage3D height={560} rx={4} ry={18}><div className="v3__layer v3__float" style={{ left: "50%", marginLeft: -135, top: 0 }}><PhoneTexts variant="reminders" /></div></Stage3D></div>
          <div>
            <span className="v-eyebrow">SMS reminders</span>
            <h2 className="v-h2">The text that fills the empty chair.</h2>
            <p className="v-lede">Every booking schedules its own messages. You choose what is sent, when and how it sounds. If a booking moves or is cancelled, its messages move or stop.</p>
            <ul className="v-list">
              <li><span><b>Confirmation, reminders, thank-you.</b> At the times you set, for example straight away, 24 hours and 2 hours before.</span></li>
              <li><span><b>Your tone of voice.</b> Short and friendly, or smart and formal. You approve the wording.</span></li>
              <li><span><b>Change or cancel from the message,</b> without a phone call.</span></li>
              <li><span><b>Text, email or both.</b> Plus calendar links so the appointment lands in their diary.</span></li>
              <li><span><b>A message log</b> in the back office so you can see what went to whom, and when.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">What you can configure</span>
          <h2 className="v-h2">Your rules, set once.</h2>
          <table className="v-table">
            <thead><tr><th scope="col">Setting</th><th scope="col">Examples</th></tr></thead>
            <tbody>
              <tr><td>Deposit</td><td>Per service. Fixed amount or percentage. Off for regulars. On for new customers only.</td></tr>
              <tr><td>Notice window</td><td>2, 12, 24 or 48 hours. Refund or keep inside the window.</td></tr>
              <tr><td>Reminder timing</td><td>24 hours before, 2 hours before, morning of the appointment, or your own schedule.</td></tr>
              <tr><td>Channels</td><td>SMS, email or both, per customer preference.</td></tr>
              <tr><td>Wording</td><td>Every template written in your voice and approved by you.</td></tr>
              <tr><td>Follow-up</td><td>Thank-you, rebooking prompt after a set number of weeks, review request.</td></tr>
            </tbody>
          </table>
          <p className="v-mut" style={{ marginTop: 18, fontSize: 14 }}>The <Link to="/demo" className="v-grad">live demo</Link> lets you change several of these and watch the effect.</p>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}><div className="v-wrap"><span className="v-eyebrow">Questions</span><h2 className="v-h2">Payments and texts, answered.</h2><Reveal><Faq items={FAQ} /></Reveal></div></section>
      <CtaBlock title="Tell us how you want it to work." lede="Deposits, reminders, follow-ups. We will set it up to match." />
    </Layout>
  );
}
