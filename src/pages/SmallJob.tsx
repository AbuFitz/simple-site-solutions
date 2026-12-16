import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { Faq, faqJsonLd } from "@/components/v2/ui";
import { JobVisual } from "@/components/v2/widgets";
import { SidCta } from "@/components/v2/SidCta";
import { JOBS, jobBySlug } from "@/data/jobs";

export default function SmallJob() {
  const { slug } = useParams();
  const job = jobBySlug(slug);
  if (!job) return <Navigate to="/" replace />;
  const path = `/small-jobs/${job.slug}`;
  const more = job.related.map((s) => JOBS.find((j) => j.slug === s)).filter(Boolean);
  return (
    <Layout>
      <Seo path={path} jsonLd={[breadcrumb([{ name: "Home", path: "/" }, { name: job.title, path }]), faqJsonLd(job.faq)]} />
      <section className="v-dark bp-hero jp-hero">
        <div className="v-wrap ps-hero">
          <div>
            <p className="bp-eyebrow">{job.tag}</p>
            <h1 className="bp-h1">{job.h1}</h1>
            <p className="gh__lede">{job.lede}</p>
            <div className="v-actions"><Link className="v-btn v-btn--pri" to="/contact">Talk to us <ArrowRight size={16} aria-hidden="true" /></Link><Link className="v-btn" to="/pricing">See pricing</Link></div>
          </div>
          <div className="jp-vis"><JobVisual slug={job.slug} /></div>
        </div>
      </section>

      <section className="v-sec v-dark jp-sec" aria-label="What it does">
        <div className="v-wrap">
          <h2 className="h-title">What it does.</h2>
          <ul className="jp-cards">{job.does.map(([t, d]) => (<li key={t}><Check size={20} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></li>))}</ul>
        </div>
      </section>

      <section className="v-sec" aria-label="How it works">
        <div className="v-wrap">
          <h2 className="h-title">How it works.</h2>
          <ol className="jp-steps">{job.steps.map(([t, d], i) => (<li key={t}><span>{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></li>))}</ol>
          {job.note && <p className="jp-note">{job.note}</p>}
        </div>
      </section>

      <section className="v-sec v-dark jp-sec" aria-label="Questions">
        <div className="v-wrap sdl">
          <div className="sdl__h"><h2 className="h-title">Questions.</h2><p className="v-lede">Straight answers. If yours is not here, ask Sid below.</p></div>
          <Faq items={job.faq} />
        </div>
      </section>

      {more.length > 0 && (
        <section className="v-sec" aria-label="More small jobs">
          <div className="v-wrap">
            <h2 className="h-title">More small jobs, handled.</h2>
            <div className="v-actions">{more.map((m) => m && <Link key={m.slug} className="v-btn" to={`/small-jobs/${m.slug}`}>{m.title} <ArrowRight size={15} aria-hidden="true" /></Link>)}</div>
          </div>
        </section>
      )}

      <SidCta />
    </Layout>
  );
}
