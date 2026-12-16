import imgWork from "@/assets/photo/garage-work.webp";
import { Link } from "react-router-dom";
import { Check, ClipboardList, FileText, Inbox, MapPin, Receipt, Users } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Faq, faqJsonLd } from "@/components/v2/ui";

const FAQ = [
  { q: "Is OneSimpleGarage available now?", a: "Not as a packaged product. OneSimpleGarage is a working name for what we are building next. It grows out of the back office we built for a mobile mechanic business. If you run a garage or mobile mechanic business and want a system built around your jobs, talk to us: we build it with you, in writing, with the scope and price agreed first." },
  { q: "What is it based on?", a: "A working back office for a mobile mechanic business: customers, vehicles, jobs, estimates, invoicing, payments, an engineer portal and live tracking links for customers." },
  { q: "Can it work for a garage with a workshop, not just mobile?", a: "Yes. Jobs, estimates, invoices and customer records work the same. Live tracking is for mobile work, so a workshop would leave it out." },
  { q: "What does it cost?", a: "It is quoted, because it depends on the size of the team and what you need. We give you a written quote after one conversation." },
];

export default function Garages() {
  return (
    <Layout>
      <Seo path="/solutions/garages" jsonLd={[breadcrumb([{ name: "Home", path: "/" }, { name: "Garages & mobile mechanics", path: "/solutions/garages" }]), faqJsonLd(FAQ)]} />
      <section className="gh">
        <div className="gs gh__stage">
          <img className="gs__bg" src={imgWork} alt="A mechanic working under a vehicle bonnet" width={800} height={450} />
          <div className="gh__txt">
            <p className="bp-eyebrow" style={{ color: "#bfe9d4" }}>For garages and mobile mechanics · in development</p>
            <h1 className="bp-h1">Customers see you coming. <span style={{ color: "#7ee2b8" }}>You see every job.</span></h1>
            <p className="gh__lede">Jobs, estimates, invoices and live tracking. Built from a working mobile mechanic business.</p>
            <div className="v-actions"><Link className="v-btn v-btn--pri" to="/contact?topic=garage" style={{ background: "#fff", color: "#0a1a12" }}>Talk to us about your garage</Link></div>
          </div>
          <div className="gg">
            <div className="gl"><span className="gl-ic"><Inbox size={20} aria-hidden="true" /></span><small>New request</small><h3>Brake noise, Watford</h3><p>From your website or a phone call.</p><span className="gl-btn">Quote this</span></div>
            <div className="gl"><span className="gl-ic"><FileText size={20} aria-hidden="true" /></span><small>Estimate</small><h3>Quote in one step.</h3><div><div className="gl-row"><span>Work</span><span>Front brake pads</span></div><div className="gl-row"><span>Parts</span><span>Pad set</span></div><div className="gl-row"><span>Travel</span><span>Once per visit</span></div></div><span className="gl-btn">Send quote</span></div>
            <div className="gl"><span className="gl-ic"><MapPin size={20} aria-hidden="true" /></span><small>Live tracking</small><span className="gl-pill ok">On the way</span><div className="gl-big">14:20</div><div className="gl-steps" aria-hidden="true"><i className="on" /><i className="on" /><i /></div><p>A private link, like a delivery.</p></div>
            <div className="gl"><span className="gl-ic"><Users size={20} aria-hidden="true" /></span><small>Engineer link</small><h3>Their jobs, on their phone.</h3><div className="gl-dots" aria-hidden="true"><i /><i /><i /><i /><i /><i /></div><p>A 6-digit passcode. Signed in for 30 days.</p></div>
            <div className="gl"><span className="gl-ic"><ClipboardList size={20} aria-hidden="true" /></span><small>Job report</small><h3>Done properly.</h3><ul className="gl-chk"><li><Check size={16} aria-hidden="true" />Work and parts</li><li><Check size={16} aria-hidden="true" />Photos</li><li><Check size={16} aria-hidden="true" />Customer signature</li></ul></div>
            <div className="gl"><span className="gl-ic"><Receipt size={20} aria-hidden="true" /></span><small>Paperwork</small><h3>Drafted for you.</h3><div className="gl-steps" aria-hidden="true"><i className="on" /><i /><i /></div><p>Draft, sent, paid. You approve every invoice.</p></div>
          </div>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }} aria-label="Status and questions">
        <div className="v-wrap sdl">
          <div className="sdl__h">
            <span className="v-eyebrow">Honest status</span>
            <h2 className="h-title">Not on the shelf yet. That is the point.</h2>
            <p className="v-lede">We are looking for a few garages and mobile mechanics to build with. You get a written scope and price first, and a say in what comes next.</p>
            <p><Link className="v-btn v-btn--pri" to="/contact?topic=garage">Talk to us</Link></p>
          </div>
          <Faq items={FAQ} />
        </div>
      </section>
      <CtaBlock primary={{ to: "/contact?topic=garage", label: "Talk to us" }} title="Tell us how your jobs run." lede="How a job goes from phone call to paid invoice tells us what to build." />
    </Layout>
  );
}
