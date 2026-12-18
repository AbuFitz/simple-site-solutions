import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, PageHero, Reveal } from "@/components/v2/ui";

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
      <PageHero eyebrow="About" title={<>Built around the way <span className="v-grad">you actually work.</span></>} lede="We make websites, online stores and booking systems for UK small businesses. Tell us what you need in plain English and we turn it into something that works." />
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <Reveal>
            <figure className="ab__quote">
              <svg className="ab__qm" viewBox="0 0 48 36" aria-hidden="true"><path d="M0 36V21.6C0 9.6 6 2.4 18 0l2.4 5.2C13.6 7.2 10.4 11.2 10.2 16.8H20V36H0Zm28 0V21.6C28 9.6 34 2.4 46 0l2 5.2C41.6 7.2 38.4 11.2 38.2 16.8H48V36H28Z" fill="currentColor" /></svg>
              <blockquote><p>The best part of what we do is making something complicated feel easy for the person actually running the business.</p></blockquote>
              <figcaption><b>Abukar S</b><span>Product &amp; Operations Director, OneSimpleSite</span></figcaption>
            </figure>
          </Reveal>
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
