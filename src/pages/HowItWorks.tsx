import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock } from "@/components/v2/ui";
import imgBarbershop from "@/assets/photo/barbershop.webp";
import imgDesk from "@/assets/photo/trade-site.webp";

const SYSTEMS = [
  ["Talk", "One conversation about how the business runs."],
  ["Quote", "A written scope and price, before anything is built."],
  ["Build", "You see it working early, with your own content."],
  ["Launch", "We move your data across, go live and look after it."],
];
const SITES = [
  ["Choose", "Launch or Growth, at a fixed price."],
  ["Send", "One short form with your details and services."],
  ["Build", "We write, design and build the pages."],
  ["Launch", "You review it, ask for changes, and it goes live."],
];

function Lane({ photo, alt, eyebrow, title, steps, cta }: { photo: string; alt: string; eyebrow: string; title: string; steps: string[][]; cta: { to: string; label: string } }) {
  return (
    <section className="hw" aria-label={eyebrow}>
      <img className="hw__bg" src={photo} alt={alt} width={1400} height={930} loading="lazy" />
      <div className="v-wrap hw__in">
        <span className="v-eyebrow">{eyebrow}</span>
        <h2 className="hw__h">{title}</h2>
        <ol className="hw__steps">
          {steps.map(([t, d], i) => (
            <li key={t + i}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><b>{t}</b><p>{d}</p></li>
          ))}
        </ol>
        <p><Link className="v-btn v-btn--pri" to={cta.to}>{cta.label} <ArrowRight size={16} aria-hidden="true" /></Link></p>
      </div>
    </section>
  );
}

export default function HowItWorks() {
  return (
    <Layout>
      <Seo path="/how-it-works" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "How it works", path: "/how-it-works" }])} />
      <section className="pr">
        <div className="v-wrap">
          <h1 className="pr__h">Talk first. <span className="v-grad">Build second.</span></h1>
          <p className="v-lede" style={{ maxWidth: "46ch" }}>Two routes, both plain: a quoted system built with you, or a fixed-price website you can order from the page.</p>
        </div>
      </section>
      <Lane photo={imgBarbershop} alt="A barbershop with three chairs" eyebrow="Booking systems and online stores" title="Quoted, built with you, looked after." steps={SYSTEMS} cta={{ to: "/contact", label: "Talk to us" }} />
      <Lane photo={imgDesk} alt="A finished house extension at dusk" eyebrow="Websites" title="Fixed price, short process." steps={SITES} cta={{ to: "/packages", label: "See packages" }} />
      <section className="v-sec" style={{ paddingTop: 36, paddingBottom: 0 }}>
        <div className="v-wrap"><p className="v-mut" style={{ maxWidth: "62ch" }}>Estimated 5 to 7 working days for Launch and 10 to 14 for Growth, from when we have everything we need. Have your business name, services and prices, and any images or logos ready, and we will help with the wording.</p></div>
      </section>
      <CtaBlock title="Ready to start?" lede="Tell us about the business. We will reply with the next steps." secondary={{ to: "/start", label: "Start a website project" }} />
    </Layout>
  );
}
