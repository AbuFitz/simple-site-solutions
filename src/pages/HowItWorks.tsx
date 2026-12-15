import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, PageHero } from "@/components/v2/ui";

const SYSTEMS = [
  { t: "Talk", d: "Tell us how the business runs and what is getting in the way. One conversation, by message, call or WhatsApp." },
  { t: "Scope and quote", d: "We write down what we will build, what it costs, what is not included and what it costs to run each month." },
  { t: "Build and preview", d: "You see it working early, with your own services, prices and wording, and tell us what to change." },
  { t: "Launch and look after", d: "We move your data across, go live and stay around for hosting, fixes and the next improvement." },
];
const SITES = [
  { t: "Choose your package", d: "Launch or Growth at a fixed price, with optional extras and Hosting & Care if you want it." },
  { t: "Send your details", d: "One short form: your business, services and contact details. Missing wording or photos? We will help." },
  { t: "We design and build", d: "Your information becomes clear wording and pages built around your business and branding." },
  { t: "Review and launch", d: "Check it, ask for changes within your package, and it goes live once any payment due before launch is made." },
];

export default function HowItWorks() {
  return (
    <Layout>
      <Seo path="/how-it-works" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "How it works", path: "/how-it-works" }])} />
      <PageHero eyebrow="How it works" title={<>Talk first. <span className="v-grad">Build second.</span></>} lede="Two routes, both plain: a quoted system built with you, or a fixed-price website you can order from the page." />
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">Booking systems, stores and custom software</span>
          <h2 className="v-h2">Quoted, built with you, looked after.</h2>
          <ol className="v-steps">{SYSTEMS.map((s) => <li key={s.t}><b>{s.t}</b><p>{s.d}</p></li>)}</ol>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">Websites</span>
          <h2 className="v-h2">Fixed price, short process.</h2>
          <ol className="v-steps">{SITES.map((s) => <li key={s.t}><b>{s.t}</b><p>{s.d}</p></li>)}</ol>
          <p className="v-mut" style={{ marginTop: 22, maxWidth: "64ch" }}>Estimated 5 to 7 working days for Launch and 10 to 14 for Growth, from when we have everything we need. Launch includes one revision round and Growth three. After full payment the website is yours, with source files handed over.</p>
          <p style={{ marginTop: 20 }}><Link className="v-btn" to="/packages">See packages</Link></p>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap v-split" style={{ alignItems: "start" }}>
          <div><span className="v-eyebrow">What we need from you</span><h2 className="v-h2">The more you send, the sooner we start.</h2></div>
          <ul className="v-list"><li><span>Your business name and contact details</span></li><li><span>A list of your services and prices</span></li><li><span>Any images or logos you want to use</span></li><li><span>Rough notes on what you want to say. We turn them into clear wording.</span></li></ul>
        </div>
      </section>
      <CtaBlock title="Ready to start?" lede="Tell us about the business. We will reply with the next steps." secondary={{ to: "/start", label: "Start a website project" }} />
    </Layout>
  );
}
