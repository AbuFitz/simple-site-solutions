import { ArrowRight } from "@/components/icons";
import { Link, useParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { AreaMap } from "@/components/oss/AreaMap";
import { CtaBlock, Faq, PageHero, Reveal } from "@/components/v2/ui";
import { SITE } from "@/data/site";
import { packages } from "@/data/packages";
import locationData from "@/data/locations.json";
import { HUB_PATH, faqFor, locationJsonLd, locationPath, type LocData } from "@/lib/locationSeo.mjs";
import NotFound from "./NotFound";

const data = locationData as LocData;

export default function WebDesignLocation() {
  const { slug } = useParams();
  const loc = data.locations.find((l) => l.slug === slug);
  if (!loc) return <NotFound />;
  const faq = faqFor(loc, data);
  const near = loc.neighbours.map((s) => data.locations.find((l) => l.slug === s)).filter((l): l is NonNullable<typeof l> => Boolean(l));

  return (
    <Layout>
      <Seo path={locationPath(loc.slug)} title={loc.title} description={loc.metaDescription} jsonLd={locationJsonLd(loc, data, SITE.url)} />
      <PageHero
        eyebrow={`${loc.county} · Web design`}
        title={<>Web design in <span className="v-grad">{loc.name}</span></>}
        lede={`${data.ukLine} That includes ${loc.name} and the area around it.`}
      >
        <p className="v-crumb"><Link to={HUB_PATH}>All areas</Link></p>
      </PageHero>

      <section className="v-sec">
        <div className="v-wrap v-split">
          <div className="v-prose">
            {loc.intro.map((p) => <p key={p}>{p}</p>)}
            <p>{loc.local}</p>
            <ul className="v-chips" aria-label={`Places near ${loc.name}`}>
              {loc.areas.map((a) => <li key={a} className="v-chip">{a}</li>)}
            </ul>
          </div>
          <div className="v-mapbox"><AreaMap slug={loc.slug} name={loc.name} /></div>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">Who we build for</span>
          <h2 className="v-h2">Businesses in {loc.name}</h2>
          <div className="v-grid v-grid--3" style={{ marginTop: 32 }}>
            {loc.sectors.map((s) => (
              <Reveal key={s.name} className="v-card"><h3 className="v-h3">{s.name}</h3><p>{s.line}</p></Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">Pricing</span>
          <h2 className="v-h2">Fixed prices, anywhere in the UK.</h2>
          <div className="v-grid v-grid--3" style={{ marginTop: 32 }}>
            {packages.map((p) => (
              <div key={p.id} className="v-card"><h3 className="v-h3">{p.name}</h3><p>Up to {p.pages} pages</p><p className="v-big">£{p.price}</p></div>
            ))}
          </div>
          <p style={{ marginTop: 20 }}><Link className="v-link" to="/packages">Everything included<ArrowRight size={14} aria-hidden="true" /></Link></p>
          <p className="v-note">Need more than a website, such as bookings, deposits or a CRM? See <Link className="v-link" to="/solutions/barbers-salons">our booking and back-office systems</Link>.</p>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">Local search</span>
          <h2 className="v-h2">How we set up local search</h2>
          <div className="v-grid v-grid--2" style={{ marginTop: 32 }}>
            {data.shared.localSeo.map((s) => <div key={s.title} className="v-card"><h3 className="v-h3">{s.title}</h3><p>{s.body}</p></div>)}
          </div>
          <h2 className="v-h2" style={{ marginTop: 64 }}>How it works</h2>
          <div className="v-grid v-grid--2" style={{ marginTop: 32 }}>
            {data.shared.steps.map((s, i) => <div key={s.title} className="v-card"><span className="v-eyebrow">{String(i + 1).padStart(2, "0")}</span><h3 className="v-h3">{s.title}</h3><p>{s.body}</p></div>)}
          </div>
          <h2 className="v-h2" style={{ marginTop: 64 }}>Questions from {loc.name} businesses</h2>
          <Faq items={faq} />
        </div>
      </section>

      {near.length > 0 && (
        <section className="v-sec">
          <div className="v-wrap">
            <span className="v-eyebrow">Nearby</span>
            <ul className="v-chips" aria-label="Nearby areas">
              {near.map((n) => <li key={n.slug}><Link className="v-chip" to={locationPath(n.slug)}>{n.name}<ArrowRight size={14} aria-hidden="true" /></Link></li>)}
            </ul>
          </div>
        </section>
      )}
      <CtaBlock />
    </Layout>
  );
}
