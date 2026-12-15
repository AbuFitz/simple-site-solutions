import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, PageHero, Reveal } from "@/components/v2/ui";
import { addons, hosting, packages, scopeNotes, sharedFeatures } from "@/data/packages";
import { DELIVERY_NOTE } from "@/data/site";

/** Websites solution page: the fixed-price packages. Prices and inclusions come only from src/data/packages.ts. */
export default function Packages() {
  const fixed = packages.filter((p) => p.price !== null);
  const bespoke = packages.find((p) => p.price === null);
  return (
    <Layout>
      <Seo path="/packages" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: "Websites", path: "/packages" }])} />
      <PageHero variant="compact" eyebrow="Websites" title={<>A website that <span className="v-grad">fits your business.</span></>} lede="Pick a fixed-price package and know what you get, what it costs and roughly when it will be ready. Need an online store or booking for a barber or salon? Those are separate products." />
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <div className="v-grid v-grid--2" style={{ marginTop: 0 }}>
            {fixed.map((p) => (
              <Reveal key={p.id}>
                <article className="v-card" style={{ height: "100%", display: "grid", alignContent: "start", gap: 8, borderColor: p.recommended ? "rgba(140,153,255,0.55)" : undefined }}>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}><h2 className="v-h3">{p.name}</h2>{p.recommended && <span className="v-chip">Suggested starting point</span>}</div>
                  <div className="v-price"><div className="n">£{p.price} {p.was && <small><s>£{p.was}</s> {p.saving}</small>}</div></div>
                  <p style={{ marginTop: 0 }}>{p.summary}</p>
                  <ul className="v-list">{p.features.map((f) => <li key={f.title}><span><b>{f.title}.</b> {f.text}</span></li>)}</ul>
                  <p className="v-mono" style={{ fontSize: 13, marginTop: 14 }}>{p.delivery} · {p.revisions}<br />{p.paymentText}</p>
                  <p style={{ marginTop: 14 }}><Link className="v-btn v-btn--pri" to={`/start?package=${p.id}`}>Get started with {p.name}</Link></p>
                </article>
              </Reveal>
            ))}
          </div>
          {bespoke && (
            <div className="v-card" style={{ marginTop: 16, display: "flex", gap: 24, flexWrap: "wrap", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ maxWidth: "62ch" }}><h2 className="v-h3">{bespoke.name} · {bespoke.priceLabel}</h2><p>{bespoke.summary}</p></div>
              <Link className="v-btn" to="/contact">Talk to us</Link>
            </div>
          )}
          <p className="v-mut" style={{ marginTop: 18, fontSize: 14 }}>{DELIVERY_NOTE}</p>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap v-split" style={{ alignItems: "start" }}>
          <div><span className="v-eyebrow">Included with both</span><h2 className="v-h2">The same care in every site.</h2>
            <ul className="v-list">{sharedFeatures.map((f) => <li key={f.title}><span><b>{f.title}.</b> {f.text}</span></li>)}</ul></div>
          <div className="v-card"><span className="v-eyebrow">Monthly</span><h2 className="v-h3" style={{ marginTop: 10 }}>{hosting.name} · £{hosting.price} a month</h2><p>{hosting.intro} Month to month, cancel with 30 days&apos; notice.</p>
            <ul className="v-list">{hosting.features.map((f) => <li key={f}><span>{f}</span></li>)}</ul>
            <p className="v-mut" style={{ fontSize: 13.5, marginTop: 16 }}>{hosting.terms[0]} {hosting.terms[2]}</p></div>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap"><span className="v-eyebrow">Optional extras</span><h2 className="v-h2">Add what you need.</h2>
          <div className="v-grid v-grid--3">{addons.map((a) => <div className="v-card" key={a.id}><div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}><h3 className="v-h3">{a.name}</h3><b className="v-mono">£{a.price}</b></div><p>{a.explain}</p></div>)}</div>
          <h2 className="v-h3" style={{ marginTop: 56, display: "flex", gap: 10, alignItems: "center" }}><Check size={18} aria-hidden="true" /> How the scope works</h2>
          <ul className="v-list">{scopeNotes.map((t) => <li key={t}><span>{t}</span></li>)}</ul></div>
      </section>
      <CtaBlock title="Ready when you are." lede="Choose a package and send your brief, or ask us a question first." primary={{ to: "/start", label: "Start your project" }} secondary={{ to: "/contact", label: "Ask a question" }} />
    </Layout>
  );
}
