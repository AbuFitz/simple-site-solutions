import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { Faq, faqJsonLd } from "@/components/v2/ui";
import { JobVisual } from "@/components/v2/jobWidgets";
import { SidCta } from "@/components/v2/SidCta";
import { jobBySlug } from "@/data/jobs";

const PART: Record<string, string> = { "Barbers and salons": "/solutions/barbers-salons", "Online stores": "/solutions/commerce", "Garages and mechanics": "/solutions/garages", "Booking and stores": "/solutions/barbers-salons" };

export default function SmallJob() {
  const { slug } = useParams();
  const job = jobBySlug(slug);
  if (!job) return <Navigate to="/" replace />;
  const path = `/small-jobs/${job.slug}`;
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
          <p className="jp-k">What it does</p>
          <h2 className="h-title jp-h">{job.title}, without the busywork.</h2>
          <ul className="jp-feat">{job.does.map(([t, d], i) => (<li key={t}><span className="jp-feat__n">{String(i + 1).padStart(2, "0")}</span><h3>{t}</h3><p>{d}</p></li>))}</ul>
        </div>
      </section>

      <section className="v-sec jp-how" aria-label="How it works">
        <div className="v-wrap">
          <p className="jp-k">How it works</p>
          <h2 className="h-title jp-h">Three steps, no training.</h2>
          <ol className="jp-rail">{job.steps.map(([t, d], i) => (<li key={t}><span className="jp-rail__n">{i + 1}</span><h3>{t}</h3><p>{d}</p></li>))}</ol>
          {job.note && <p className="jp-note">{job.note}</p>}
          <p className="jp-part">Part of <Link to={PART[job.tag] ?? "/solutions"}>{job.tag}</Link></p>
        </div>
      </section>

      <section className="v-sec v-dark jp-sec" aria-label="Questions">
        <div className="v-wrap sdl">
          <div className="sdl__h"><h2 className="h-title">Questions.</h2><p className="v-lede">Straight answers. If yours is not here, ask Sid below.</p></div>
          <Faq items={job.faq} />
        </div>
      </section>

      <SidCta />
    </Layout>
  );
}
