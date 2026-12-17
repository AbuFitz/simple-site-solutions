import imgWork from "@/assets/photo/garage-work.webp";
import { Link } from "react-router-dom";
import { Car, Check, ClipboardList, FileText, Inbox, MapPin, Receipt } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { Faq, faqJsonLd } from "@/components/v2/ui";
import { SidCta } from "@/components/v2/SidCta";

const FAQ = [
  { q: "Is OneSimpleGarage available now?", a: "Not as a packaged product. OneSimpleGarage is a working name for what we are building next. It grows out of the back office we built for a mobile mechanic business. If you run a garage or mobile mechanic business and want a system built around your jobs, talk to us: we build it with you, in writing, with the scope and price agreed first." },
  { q: "What is it based on?", a: "A working back office for a mobile mechanic business: customers, vehicles, jobs, estimates, invoicing, payments, an engineer portal and live tracking links for customers." },
  { q: "Can it work for a garage with a workshop, not just mobile?", a: "Yes. Jobs, estimates, invoices and customer records work the same. Live tracking is for mobile work, so a workshop would leave it out." },
  { q: "Is this garage management software I can buy off the shelf?", a: "No. It is built to fit your garage or mobile business, not sold as a fixed package. Our wider approach is explained on the custom business systems page." },
  { q: "Can it be used for mobile mechanic invoicing and job tracking?", a: "That is what the back office it grows from does: jobs, estimates, invoices, payment status and a tracking link customers can open." },
  { q: "Does it keep a record of each customer's vehicles?", a: "Yes. Customers and their vehicles are kept together with the jobs and invoices for each, so the history is in one place." },
  { q: "What does it cost?", a: "It is quoted, because it depends on the size of the team and what you need. We give you a written quote after one conversation." },
];

const PAIN: [string, string][] = [
  ["Enquiries sit in texts, calls and voicemail.", "Every request lands in one list, ready to quote."],
  ["Quotes get written up late, so jobs go cold.", "Build an estimate from the job and send it in one step."],
  ["Customers ring to ask where you are.", "A private tracking link shows when you are on the way."],
  ["Paperwork and chasing payment eat the evening.", "Invoices are drafted for you to approve, and payment status stays visible."],
];

export default function Garages() {
  return (
    <Layout>
      <Seo path="/solutions/garages" jsonLd={[breadcrumb([{ name: "Home", path: "/" }, { name: "Garages & mobile mechanics", path: "/solutions/garages" }]), faqJsonLd(FAQ)]} />
      <section className="gh">
        <div className="gs gh__stage">
          <img className="gs__bg" src={imgWork} alt="A mechanic working under a vehicle bonnet" width={800} height={450} />
          <div className="gh__txt">
            <p className="bp-eyebrow" style={{ color: "#bfe9d4" }}>For garages and mobile mechanics · coming soon</p>
            <h1 className="bp-h1">Customers see you coming. <span style={{ color: "#7ee2b8" }}>You see every job.</span></h1>
            <p className="gh__lede">Jobs, estimates, invoices and live tracking. Built from a working mobile mechanic business.</p>
            <div className="v-actions"><Link className="v-btn v-btn--pri" to="/contact?topic=garage" style={{ background: "#fff", color: "#0a1a12" }}>Talk to us about your garage</Link></div>
          </div>
          <div className="gg">
            <div className="gl"><span className="gl-ic"><Inbox size={20} aria-hidden="true" /></span><small>New request</small><h3>Brake noise, Watford</h3><p>From your website or a phone call.</p><span className="gl-btn">Quote this</span></div>
            <div className="gl"><span className="gl-ic"><FileText size={20} aria-hidden="true" /></span><small>Estimate</small><h3>Quote in one step.</h3><div><div className="gl-row"><span>Work</span><span>Front brake pads</span></div><div className="gl-row"><span>Parts</span><span>Pad set</span></div><div className="gl-row"><span>Travel</span><span>Once per visit</span></div></div><span className="gl-btn">Send quote</span></div>
            <div className="gl"><span className="gl-ic"><MapPin size={20} aria-hidden="true" /></span><small>Live tracking</small><span className="gl-pill ok">On the way</span><div className="gl-big">14:20</div><div className="gl-steps" aria-hidden="true"><i className="on" /><i className="on" /><i /></div><p>A private link, like a delivery.</p></div>
            <div className="gl"><span className="gl-ic"><Car size={20} aria-hidden="true" /></span><small>Vehicle history</small><h3>Every job on the car.</h3><p>Past jobs, estimates and invoices kept against each vehicle, so nothing lives in a notebook.</p></div>
            <div className="gl"><span className="gl-ic"><ClipboardList size={20} aria-hidden="true" /></span><small>Job report</small><h3>Done properly.</h3><ul className="gl-chk"><li><Check size={16} aria-hidden="true" />Work and parts</li><li><Check size={16} aria-hidden="true" />Photos</li><li><Check size={16} aria-hidden="true" />Customer signature</li></ul></div>
            <div className="gl"><span className="gl-ic"><Receipt size={20} aria-hidden="true" /></span><small>Paperwork</small><h3>Drafted for you.</h3><div className="gl-steps" aria-hidden="true"><i className="on" /><i /><i /></div><p>Draft, sent, paid. You approve every invoice.</p></div>
          </div>
        </div>
      </section>
      <section className="v-sec" aria-label="Where jobs slip">
        <div className="v-wrap">
          <h2 className="h-title">Where garage work usually slips.</h2>
          <ul className="gpain">
            {PAIN.map(([p, a]) => (<li key={p}><span>The problem</span><b>{p}</b><span>What it does</span><p>{a}</p></li>))}
          </ul>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }} aria-label="Status and questions">
        <div className="v-wrap sdl">
          <div className="sdl__h">
            <span className="v-eyebrow">Coming soon</span>
            <h2 className="h-title">Coming soon.</h2>
            <p className="v-lede">It is not a packaged product you can sign up to today. The system already runs a working mobile mechanic business, and we are shaping it for other garages next. Talk to us and you will know exactly where it stands.</p>
            <p><Link className="v-btn v-btn--pri" to="/contact?topic=garage">Register your interest</Link></p>
          </div>
          <Faq items={FAQ} />
          <p className="v-note">Want something wider than a garage? See <Link className="v-link" to="/solutions/business-systems">custom business systems</Link>.</p>
        </div>
      </section>
      <SidCta title="Tell us how your jobs run." lede="Ask Sid, or tell us how a job goes from phone call to paid invoice. That tells us what to build." contact={{ to: "/contact?topic=garage", label: "Talk to us" }} />
    </Layout>
  );
}
