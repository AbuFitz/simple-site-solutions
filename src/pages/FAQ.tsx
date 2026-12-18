import { useMemo, useState } from "react";
import { SidCta } from "@/components/v2/SidCta";
import { Link } from "react-router-dom";
import { ArrowRight, Search, X } from "@/components/icons";
import { faqs, FAQ_TOPICS, type FaqTopic } from "@/data/faqs";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { ShaderGradient } from "@/components/v2/ShaderGradient";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

function Hl({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>;
  const re = new RegExp(`(${terms.map(esc).join("|")})`, "gi");
  return <>{text.split(re).map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : <span key={i}>{part}</span>))}</>;
}

export default function FAQ() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState<"All" | FaqTopic>("All");
  const terms = useMemo(() => q.toLowerCase().split(/\s+/).filter((t) => t.length > 1), [q]);

  const list = useMemo(
    () =>
      faqs.filter((f) => {
        if (topic !== "All" && f.topic !== topic) return false;
        const hay = `${f.question} ${f.answer} ${f.topic}`.toLowerCase();
        return terms.every((t) => hay.includes(t));
      }),
    [terms, topic],
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: 0 };
    for (const f of faqs) {
      const hay = `${f.question} ${f.answer} ${f.topic}`.toLowerCase();
      if (!terms.every((t) => hay.includes(t))) continue;
      c.All++;
      c[f.topic] = (c[f.topic] ?? 0) + 1;
    }
    return c;
  }, [terms]);

  const hints = ["price", "how long", "own", "reminders"];
  return (
    <Layout>
      <Seo path="/faq" jsonLd={faqJsonLd} />
      <section className="fqx" aria-labelledby="fqx-h">
        <div className="v-wrap">
          <div className="fqx__stage">
            <ShaderGradient colors={["#0a1424", "#2a3f9e", "#8a4fd0", "#1f6b4d", "#2fe08f"]} />
            <div className="fqx__in">
              <p className="v-eyebrow">FAQ</p>
              <h1 id="fqx-h">Straight answers.</h1>
              <p className="fqx__lede">Search the questions people ask before they start, or pick a topic below.</p>
              <div className="fqx__bar">
                <Search size={20} aria-hidden="true" />
                <input id="faq-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Try “deposit”, “VAT” or “reminders”" aria-label="Search the questions" autoComplete="off" />
                {q && <button type="button" onClick={() => setQ("")} aria-label="Clear search"><X size={16} aria-hidden="true" /></button>}
              </div>
              <div className="fqx__hints" aria-label="Quick searches">
                {hints.map((h) => <button key={h} type="button" onClick={() => setQ(h)}>{h}</button>)}
              </div>
            </div>
          </div>

          <div className="fqx__body">
            <aside className="fqx__rail" aria-label="Topics">
              <div className="fq__tabs fqx__tabs" role="group" aria-label="Filter by topic">
                {FAQ_TOPICS.map((t) => (
                  <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                    <b>{t}</b><span>{counts[t] ?? 0}</span>
                  </button>
                ))}
              </div>
              <div className="fqx__ask">
                <p>Not here?</p>
                <Link to="/contact">Ask us <ArrowRight size={15} aria-hidden="true" /></Link>
              </div>
            </aside>

            <div className="fqx__main">
              <p className="fq__count fqx__count" role="status" aria-live="polite">{list.length === 0 ? "No matches" : `${list.length} ${list.length === 1 ? "answer" : "answers"}${topic !== "All" ? ` · ${topic}` : ""}`}</p>
              {list.length > 0 ? (
                <div className="fqx__list">
                  {list.map((f, i) => (
                    <details key={f.question}>
                      <summary>
                        <span className="fqx__n" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                        <span className="fqx__qt">
                          <span className="fqx__q"><Hl text={f.question} terms={terms} /></span>
                          <span className="fqx__tag">{f.topic}</span>
                        </span>
                      </summary>
                      <p><Hl text={f.answer} terms={terms} /></p>
                    </details>
                  ))}
                </div>
              ) : (
                <div className="fq__none">
                  <h2>Nothing matches that yet.</h2>
                  <p>Try a shorter word, or send us the question and we will answer by email.</p>
                  <p><Link className="v-btn v-btn--pri" to="/contact">Ask your question <ArrowRight size={16} aria-hidden="true" /></Link>{" "}<button type="button" className="v-btn" onClick={() => { setQ(""); setTopic("All"); }}>Clear filters</button></p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <SidCta title="Still have a question?" lede="Ask Sid. If it needs a person, we reply by email." chips={["Do you offer SEO?", "What happens after I get in touch?", "Can I change things after launch?", "Who owns my website?"]} />
    </Layout>
  );
}
