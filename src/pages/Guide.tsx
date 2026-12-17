import { Link, useParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { CtaBlock, Faq, PageHero } from "@/components/v2/ui";
import { SITE } from "@/data/site";
import guideData from "@/data/guides.json";
import { GUIDES_PATH, guideJsonLd, guidePath, type GuideData } from "@/lib/guideSeo.mjs";
import NotFound from "./NotFound";

const data = guideData as GuideData;
const photos = import.meta.glob("/src/assets/guides/*.webp", { eager: true, import: "default" }) as Record<string, string>;

const POS: Record<string, string> = {};

export default function Guide() {
  const { slug } = useParams();
  const g = data.guides.find((x) => x.slug === slug);
  if (!g) return <NotFound />;
  const related = g.related.map((s) => data.guides.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => Boolean(x));
  return (
    <Layout>
      <Seo path={guidePath(g.slug)} title={g.title} description={g.metaDescription} jsonLd={guideJsonLd(g, data, SITE.url)} />
      <PageHero eyebrow="Guide" title={g.h1} lede={g.dek}>
        <p className="v-crumb"><Link to={GUIDES_PATH}>Guides</Link> / {g.short} · Updated <time dateTime={data.published}>{new Date(data.published).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}</time></p>
      </PageHero>
      {photos[`/src/assets/guides/${g.slug}.webp`] && (
        <div className="v-wrap gd-banner">
          <img src={photos[`/src/assets/guides/${g.slug}.webp`]} alt="" style={{ objectPosition: POS[g.slug] ?? "center 45%" }} width={1600} height={640} loading="eager" decoding="async" />
          <span>Photo: Unsplash</span>
        </div>
      )}
      <article className="v-sec">
        <div className="v-wrap v-narrow v-prose gd">
          {g.sections.map((s, i) => (
            <section key={s.h} className="gd-sec">
              <span className="gd-n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              <h2 className="v-h2">{s.h}</h2>
              {s.p.map((p) => <p key={p}>{p}</p>)}
            </section>
          ))}
          <section className="v-card gd-check">
            <h2 className="v-h3">Questions to ask before you decide</h2>
            <ul className="v-list">
              {g.checklist.map((c) => <li key={c}>{c}</li>)}
            </ul>
          </section>
          <section>
            <h2 className="v-h2">Common questions</h2>
            <Faq items={g.faq} />
          </section>
          {related.length > 0 && (
            <nav aria-label="Related guides">
              <h2 className="v-h3">Related guides</h2>
              <ul className="v-list">
                {related.map((r) => <li key={r.slug}><Link className="v-link" to={guidePath(r.slug)}>{r.h1}</Link></li>)}
              </ul>
            </nav>
          )}
          <p className="v-note">{data.disclaimer}</p>
        </div>
      </article>
      <CtaBlock title="Want it done for you?" lede="Fixed-price websites from £189, or a full booking and back-office system by quotation. Built for your trade and your area." primary={{ to: "/packages", label: "Packages and prices" }} secondary={{ to: "/solutions/barbers-salons", label: "Booking systems" }} />
    </Layout>
  );
}
