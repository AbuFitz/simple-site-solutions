import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, PageHero, Reveal } from "@/components/v2/ui";
import { team } from "@/data/team";

const PRINCIPLES = [
  { t: "Built around your business", d: "We start with how you work and what your customers need, then build the system or site around that." },
  { t: "Prices you can read", d: "Fixed prices where we can, written quotations where we must. What is and is not included is always stated." },
  { t: "Plain English", d: "No jargon. We tell you what we need from you and what happens next." },
  { t: "Nothing invented", d: "No made-up reviews, logos or results. If we cannot show it, we do not say it." },
];

export default function About() {
  return (
    <Layout>
      <Seo path="/about" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageHero eyebrow="About" title={<>A small studio building <span className="v-grad">software for small businesses.</span></>} lede="OneSimpleSite builds booking platforms, online stores, back offices and websites for UK businesses. We began with websites and grew into the systems behind them." />
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">The team</span>
          <div className="v-grid v-grid--3">
            {team.map((m) => <Reveal key={m.slug}><Link to={`/about/${m.slug}`} className="v-card v-card--link" style={{ height: "100%" }}><span className="v-chip">{m.role}</span><h2 className="v-h3" style={{ marginTop: 16 }}>{m.name}</h2><p>{m.does}</p></Link></Reveal>)}
          </div>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">How we work</span>
          <h2 className="v-h2">Four rules we keep.</h2>
          <div className="v-grid v-grid--4">{PRINCIPLES.map((p) => <div className="v-card" key={p.t}><h3 className="v-h3">{p.t}</h3><p>{p.d}</p></div>)}</div>
        </div>
      </section>
      <CtaBlock />
    </Layout>
  );
}
