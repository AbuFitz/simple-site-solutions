import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import "@fontsource-variable/fraunces/opsz.css";
import "@fontsource-variable/outfit";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/dm-sans";
import "@fontsource-variable/space-grotesk";
import "@fontsource-variable/plus-jakarta-sans";
import "@fontsource/instrument-serif/400.css";
import "@fontsource/bebas-neue/400.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import { ArrowLeft, ExternalLink, ArrowRight } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock } from "@/components/v2/ui";
import { getProject, projects } from "@/data/work";
import NotFound from "./NotFound";

// Each case study is set in the typeface the client's own site uses.
const CLIENT_FONT: Record<string, string> = {
  "pokepiece-tcg": '"Archivo Variable", sans-serif',
  "graceful-divine-melts": '"DM Sans Variable", sans-serif',
  "fixnow-mechanics": '"Outfit Variable", sans-serif',
  "fixnow-shop": '"Outfit Variable", sans-serif',
  "readysold": '"Plus Jakarta Sans Variable", sans-serif',
  "stonebridge": '"Cormorant Garamond", serif',
  "true-to-detail": '"Bebas Neue", sans-serif',
  "brightlearn-tutoring": '"Instrument Serif", serif',
  "quantum-biotesting": '"Fraunces Variable", serif',
  "arf-mods": '"Space Grotesk Variable", sans-serif',
};
const CLIENT_WEIGHT: Record<string, number> = { "pokepiece-tcg": 900, "stonebridge": 600, "true-to-detail": 400, "brightlearn-tutoring": 400, "graceful-divine-melts": 700 };

export default function WorkDetail() {
  const { slug = "" } = useParams();
  const [view, setView] = useState<"d" | "m">("d");
  const p = getProject(slug);
  if (!p) return <NotFound />;
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  return (
    <Layout>
      <Seo path={`/work/${p.slug}`} title={`${p.name} | ${p.sector} ${p.kind.toLowerCase()} | OneSimpleSite`} description={p.summary} jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Our work", path: "/work" }, { name: p.name, path: `/work/${p.slug}` }])} />
      <section className="cs" style={{ ["--cs-f" as string]: CLIENT_FONT[p.slug], ["--cs-w" as string]: CLIENT_WEIGHT[p.slug] ?? 600, ["--cs-s" as string]: p.slug === "pokepiece-tcg" ? "125%" : "100%" }}>
        <div className="v-wrap">
          <Link to="/work" className="v-back"><ArrowLeft size={16} aria-hidden="true" /> All work</Link>
          <h1 className="cs__h">{p.name}</h1>
          <p className="cs__sub">{p.line[0]}</p>
        </div>
        <div className="v-wrap cs__shot" data-work-shots>
          <div className="cs__toggle" role="group" aria-label="Preview size">
            <button type="button" aria-pressed={view === "d"} onClick={() => setView("d")}>Desktop</button>
            <button type="button" aria-pressed={view === "m"} onClick={() => setView("m")}>Mobile</button>
          </div>
          <div className={`cs__stage cs__stage--${view}`} style={{ ["--tint" as string]: p.tint }}>
            <div className="v-frame cs__desk"><div className="v-frame__bar"><i /><i /><i /><span>{p.domain}</span></div><img src={p.img.d} alt={`${p.name} on desktop`} width={1440} height={900} /></div>
            <div className="cs__dev" aria-hidden="true"><img src={p.img.m} alt="" width={390} height={844} /></div>
          </div>
        </div>
        <div className="v-wrap sdl cs__body">
          <aside className="sdl__h">
            <dl className="cs__meta">
              <div><dt>For</dt><dd>{p.sector}</dd></div>
              <div><dt>Where</dt><dd>{p.place}</dd></div>
              <div><dt>We made</dt><dd>{p.kind === "Ecommerce" ? "An online store" : "A website"}</dd></div>
            </dl>
            <div className="v-actions">{p.url && ["pokepiece-tcg", "graceful-divine-melts"].includes(p.slug) && <a className="v-btn v-btn--pri" href={p.url} target="_blank" rel="noopener noreferrer">Visit the site <ExternalLink size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}<Link className="v-btn" to="/contact">Start something similar</Link></div>
          </aside>
          <div className="cs__story">
            <h2>The job</h2>
            <p>{p.summary}</p>
            <h2>What we did</h2>
            <ul className="v-list">{p.built.map((b) => <li key={b}><span>{b}</span></li>)}</ul>
            {p.family && <p className="v-mut">{p.family}</p>}
            <p className="v-mut" style={{ fontSize: 13.5 }}>Client work. We do not publish results or figures for any project, because we cannot verify them for you.</p>
          </div>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap"><Link to={`/work/${next.slug}`} className="v-card v-card--link"><span className="v-eyebrow">Next project</span><h2 className="v-h2" style={{ marginTop: 8 }}>{next.name}<ArrowRight size={14} aria-hidden="true" /></h2><p>{next.line[0]}</p></Link></div>
      </section>
      <CtaBlock />
    </Layout>
  );
}
