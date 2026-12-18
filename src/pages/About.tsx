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
      <PageHero eyebrow="About" title={<>Built around the way <span className="v-grad">you actually work.</span></>} lede="We make websites, online stores and booking systems for UK small businesses. Tell us what you need in plain English and we turn it into something that works." facts={["Websites", "Online stores", "Booking systems"]} />
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap sdl">
          <div className="sdl__h"><span className="v-eyebrow">The team</span><h2 className="v-h2">The people you will deal with.</h2></div>
          <div className="ab__team">
            {team.map((m) => <Reveal key={m.slug}><Link to={`/about/${m.slug}`} className="ab__p"><span className="v-chip">{m.role}</span><h3>{m.name}</h3><p>{m.does}</p></Link></Reveal>)}
          </div>
        </div>
      </section>
      <section className="v-sec tone-bone">
        <div className="v-wrap sdl">
          <div className="sdl__h"><span className="v-eyebrow">How we work</span><h2 className="v-h2">Four rules we keep.</h2></div>
          <ol className="ab__rules">{PRINCIPLES.map((p, i) => <li key={p.t}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{p.t}</h3><p>{p.d}</p></div></li>)}</ol>
        </div>
      </section>
      <CtaBlock />
    </Layout>
  );
}
