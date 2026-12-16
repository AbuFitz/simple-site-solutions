import type { ReactNode } from "react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";

export type LegalSection = { id: string; title: string; body: ReactNode };

export function LegalPage({ path, name, title, intro, updated, sections }: { path: string; name: string; title: string; intro: string; updated: string; sections: LegalSection[] }) {
  return (
    <Layout>
      <Seo path={path} jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name, path }])} />
      <section className="pg-compact">
        <div className="v-wrap">
          <h1 className="pg-compact__h1">{title}</h1>
          <p className="v-lede" style={{ maxWidth: "58ch" }}>{intro}</p>
          <p className="lg-upd">Last updated {updated}</p>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 12 }}>
        <div className="v-wrap lg">
          <nav className="lg__toc" aria-label="On this page">
            <ol>{sections.map((s) => <li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol>
          </nav>
          <div className="lg__body">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`}>
                <h2 id={`${s.id}-h`}><span>{String(i + 1).padStart(2, "0")}</span>{s.title}</h2>
                {s.body}
              </section>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
