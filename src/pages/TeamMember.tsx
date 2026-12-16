import { ArrowLeft, ArrowRight } from "@/components/icons";
import { Link, useParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock } from "@/components/v2/ui";
import { getMember, team } from "@/data/team";
import NotFound from "./NotFound";

export default function TeamMember() {
  const { slug = "" } = useParams();
  const m = getMember(slug);
  if (!m) return <NotFound />;
  const others = team.filter((t) => t.slug !== m.slug);
  return (
    <Layout>
      <Seo path={`/about/${m.slug}`} title={`${m.name}, ${m.role} | OneSimpleSite`} description={`${m.name} is ${m.role} at OneSimpleSite. ${m.does}`} jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "About", path: "/about" }, { name: m.name, path: `/about/${m.slug}` }])} />
      <section className="v-page-hero">
        <div className="v-wrap">
          <Link to="/about" className="v-back"><ArrowLeft size={16} aria-hidden="true" /> The team</Link>
          <p style={{ marginTop: 18 }}><span className="v-eyebrow">{m.role}</span></p>
          <h1 className="v-h1" style={{ marginTop: 14 }}>{m.name}</h1>
          <p className="v-lede">{m.does}</p>
        </div>
      </section>
      <section className="v-sec--tight">
        <div className="v-wrap v-split" style={{ alignItems: "start" }}>
          <div>{m.story.map((p) => <p key={p} className="v-lede" style={{ marginTop: 0, marginBottom: 18 }}>{p}</p>)}</div>
          <dl className="v-card" style={{ display: "grid", gap: 14, margin: 0 }}>
            {m.facts.map((f) => <div key={f.label}><dt className="v-eyebrow">{f.label}</dt><dd style={{ margin: "4px 0 0" }}>{f.value}</dd></div>)}
            <div><dt className="v-eyebrow">Email</dt><dd style={{ margin: "4px 0 0" }}><a href={`mailto:${m.email}`}>{m.email}</a></dd></div>
          </dl>
        </div>
      </section>
      <section className="v-sec--tight"><div className="v-wrap" style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>{others.map((o) => <Link key={o.slug} to={`/about/${o.slug}`} className="v-btn">{o.name} · {o.role}<ArrowRight size={14} aria-hidden="true" /></Link>)}</div></section>
      <CtaBlock />
    </Layout>
  );
}
