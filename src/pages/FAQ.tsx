import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Search, X } from "@/components/icons";
import { faqs, FAQ_TOPICS, type FaqTopic } from "@/data/faqs";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { CtaBlock } from "@/components/v2/ui";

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

  return (
    <Layout>
      <Seo path="/faq" jsonLd={faqJsonLd} />
      <section className="v-sec fq">
        <div className="v-wrap sdl">
          <div className="sdl__h">
            <span className="v-eyebrow">FAQ</span>
            <h1 className="cs__h" style={{ fontSize: "clamp(40px, 5vw, 76px)", margin: 0 }}>Straight answers.</h1>
            <p className="v-lede">Search below, or pick a topic. If your question is not here, ask it.</p>
            <p><Link className="v-btn v-btn--pri" to="/contact">Ask us <ArrowRight size={16} aria-hidden="true" /></Link></p>
          </div>
          <div className="fq__main">
            <div className="fq__search">
              <Search size={18} aria-hidden="true" />
              <input id="faq-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, for example “deposit”, “VAT” or “reminders”" aria-label="Search the questions" autoComplete="off" />
              {q && <button type="button" onClick={() => setQ("")} aria-label="Clear search"><X size={16} aria-hidden="true" /></button>}
            </div>
            <div className="fq__tabs" role="group" aria-label="Filter by topic">
              {FAQ_TOPICS.map((t) => (
                <button key={t} type="button" aria-pressed={topic === t} onClick={() => setTopic(t)}>
                  {t}<span>{counts[t] ?? 0}</span>
                </button>
              ))}
            </div>
            <p className="fq__count" role="status" aria-live="polite">{list.length === 0 ? "No matches" : `${list.length} ${list.length === 1 ? "answer" : "answers"}`}</p>
            {list.length > 0 ? (
              <div className="v-faq fq__list">
                {list.map((f) => (
                  <details key={f.question}>
                    <summary><span className="fq__tag">{f.topic}</span><span><Hl text={f.question} terms={terms} /></span></summary>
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
      </section>
      <CtaBlock title="Still have a question?" lede="Send it over and we will reply by email." />
    </Layout>
  );
}
