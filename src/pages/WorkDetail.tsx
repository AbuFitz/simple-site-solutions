import { Link, useParams } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock } from "@/components/v2/ui";
import { getProject, projects } from "@/data/work";
import NotFound from "./NotFound";

export default function WorkDetail() {
  const { slug = "" } = useParams();
  const p = getProject(slug);
  if (!p) return <NotFound />;
  const i = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(i + 1) % projects.length];
  return (
    <Layout>
      <Seo path={`/work/${p.slug}`} title={`${p.name} | ${p.sector} ${p.kind.toLowerCase()} | OneSimpleSite`} description={p.summary} jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Our work", path: "/work" }, { name: p.name, path: `/work/${p.slug}` }])} />
      <section className="v-page-hero">
        <div className="v-wrap">
          <Link to="/work" className="v-mut" style={{ fontSize: 14, textDecoration: "none" }}>← All work</Link>
          <p style={{ marginTop: 18 }}><span className="v-eyebrow">{p.sector} · {p.kind} · {p.place}</span></p>
          <h1 className="v-h1" style={{ marginTop: 14 }}>{p.name}</h1>
          <p className="v-lede">{p.summary}</p>
          <div className="v-actions">{p.url && ["pokepiece-tcg", "graceful-divine-melts"].includes(p.slug) && <a className="v-btn v-btn--pri" href={p.url} target="_blank" rel="noopener noreferrer">Visit {p.domain} <ExternalLink size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}<Link className="v-btn" to="/contact">Start something similar</Link></div>
        </div>
      </section>
      <section className="v-sec--tight">
        <div className="v-wrap" style={{ display: "grid", gridTemplateColumns: "minmax(0,3fr) minmax(0,1fr)", gap: 20, alignItems: "start" }} data-work-shots>
          <div className="v-frame"><div className="v-frame__bar"><i /><i /><i /><span>{p.domain}</span></div><img src={p.img.d} alt={`${p.name} on desktop`} width={1440} height={900} style={{ width: "100%", height: "auto", display: "block" }} /></div>
          <img src={p.img.m} alt={`${p.name} on a phone`} width={390} height={844} style={{ width: "100%", height: "auto", borderRadius: 28, border: "1px solid var(--line2)" }} />
        </div>
      </section>
      <section className="v-sec">
        <div className="v-wrap v-split" style={{ alignItems: "start" }}>
          <div><span className="v-eyebrow">What we built</span><ul className="v-list">{p.built.map((b) => <li key={b}><span>{b}</span></li>)}</ul></div>
          <div><span className="v-eyebrow">Built with</span><p style={{ marginTop: 18, display: "flex", gap: 8, flexWrap: "wrap" }}>{p.stack.map((s) => <span key={s} className="v-chip">{s}</span>)}</p>{p.family && <p className="v-mut" style={{ marginTop: 22, fontSize: 14.5 }}>{p.family}</p>}<p className="v-mut" style={{ marginTop: 22, fontSize: 13.5 }}>Client work. We do not publish results or figures for any project.</p></div>
        </div>
      </section>
      <section className="v-sec--tight">
        <div className="v-wrap"><p className="v-note">We don't publish traffic, enquiry or revenue figures for this project, because we can't verify them for you.</p></div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap"><Link to={`/work/${next.slug}`} className="v-card v-card--link"><span className="v-eyebrow">Next project</span><h2 className="v-h2" style={{ marginTop: 8 }}>{next.name} →</h2><p>{next.line[0]}</p></Link></div>
      </section>
      <CtaBlock />
    </Layout>
  );
}
