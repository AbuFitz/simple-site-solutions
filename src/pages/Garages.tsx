import { Link } from "react-router-dom";
import { Wrench, FileText, Receipt, MapPin, Users, ClipboardList, Car, Lock } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Faq, faqJsonLd, Reveal } from "@/components/v2/ui";

const FEATURES = [
  { i: ClipboardList, t: "Requests and jobs", d: "Every enquiry becomes a job with a customer, a vehicle, a date and a status. Nothing lives in a notebook." },
  { i: Car, t: "Customers and vehicles", d: "Registration, notes and history on one record, so a returning customer is a thirty-second job." },
  { i: FileText, t: "Estimates", d: "Quote a job, send it, record the answer. Accepted estimates become booked work." },
  { i: Receipt, t: "Invoices and payments", d: "Invoice from the job, take payment, see what is owed and what has been paid." },
  { i: MapPin, t: "Live tracking links", d: "Send customers a link that shows when the engineer is on the way, like a delivery." },
  { i: Users, t: "Engineer portal", d: "Engineers see their own jobs on their phone and nothing else, behind their own login." },
  { i: Lock, t: "Roles and an audit trail", d: "Owner, office and engineer permissions, with a record of who changed what." },
  { i: Wrench, t: "Finance view", d: "Takings, outstanding invoices and jobs by engineer, without exporting to a spreadsheet." },
];

const FAQ = [
  { q: "Is OneSimpleGarage available now?", a: "Not as a packaged product. OneSimpleGarage is a working name for what we are building next. It grows out of the back office we built for a mobile mechanic business. If you run a garage or mobile mechanic business and want a system built around your jobs, talk to us: we build it with you, in writing, with the scope and price agreed first." },
  { q: "What is it based on?", a: "A working back office for a mobile mechanic business: customers, vehicles, jobs, estimates, invoicing, payments, an engineer portal and live tracking links for customers." },
  { q: "Can it work for a garage with a workshop, not just mobile?", a: "Yes. Jobs, estimates, invoices and customer records work the same. Live tracking is for mobile work, so a workshop would leave it out." },
  { q: "What does it cost?", a: "It is quoted, because it depends on the size of the team and what you need. We give you a written quote after one conversation." },
];

export default function Garages() {
  return (
    <Layout>
      <Seo path="/solutions/garages" jsonLd={[breadcrumb([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: "Garages & mobile mechanics", path: "/solutions/garages" }]), faqJsonLd(FAQ)]} />
      <section className="v-page-hero">
        <div className="v-wrap">
          <span className="v-chip v-chip--amber"><i aria-hidden="true" />In development · working name OneSimpleGarage</span>
          <h1 className="v-h1" style={{ marginTop: 18 }}>A back office for garages and <span className="v-grad">mobile mechanics.</span></h1>
          <p className="v-lede">Jobs, estimates, invoices, payments and live tracking links for customers. Built from the system we made for a working mobile mechanic business, and shaped around yours.</p>
          <div className="v-actions"><Link className="v-btn v-btn--pri" to="/contact">Talk to us about your garage</Link><Link className="v-btn" to="/work/fixnow-mechanics">See the mechanic site we built</Link></div>
        </div>
      </section>
      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">What it covers</span>
          <h2 className="v-h2">From the first call to the paid invoice.</h2>
          <div className="v-grid v-grid--4">{FEATURES.map((f) => <Reveal key={f.t}><div className="v-card" style={{ height: "100%" }}><div className="v-ico"><f.i size={20} aria-hidden="true" /></div><h3 className="v-h3">{f.t}</h3><p>{f.d}</p></div></Reveal>)}</div>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">Honest status</span>
          <h2 className="v-h2">Not on the shelf yet. That is the point.</h2>
          <p className="v-lede">We are not selling you a finished product we have not built. We are looking for a few garages and mobile mechanics to build with, so the system fits real workshops rather than an imagined one. You get a written scope and price first, and a say in what comes next.</p>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap"><span className="v-eyebrow">Questions</span><h2 className="v-h2">Garages ask.</h2><Faq items={FAQ} /></div>
      </section>
      <CtaBlock title="Tell us how your jobs run." lede="Five minutes on how a job gets from phone call to paid invoice tells us what to build." />
    </Layout>
  );
}
