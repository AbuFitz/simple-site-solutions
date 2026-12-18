import index from "./site-index.json" with { type: "json" };
import { expand, tokenize } from "./retrieve.js";
import { checkReply } from "./guard.js";
import { KNOWLEDGE } from "./knowledge.js";

interface Passage { p: string; t: string; h: string; x: string; boost?: number }
// Curated answers (prices, timings, process) sit alongside the page text and are weighted up, so exact facts win over loose matches.
const CURATED: Passage[] = KNOWLEDGE.map((k) => ({ p: k.link?.href ?? "/contact", t: k.link?.label ?? k.title, h: `${k.title} ${k.keywords.join(" ")}`, x: k.text, boost: 1.6 } as Passage));
const PASSAGES = [...(index as Passage[]), ...CURATED];

export interface SiteAnswer { reply: string; actions: { label: string; href: string }[]; confidence: number; confident: boolean; coverage: number }

// Index once per server instance: term frequencies, document frequencies and average length.
const docs = PASSAGES.map((d) => {
  const terms = [...tokenize(d.h), ...tokenize(d.h), ...tokenize(d.t), ...tokenize(d.x)];
  const tf = new Map<string, number>();
  for (const t of terms) tf.set(t, (tf.get(t) ?? 0) + 1);
  return { d, tf, len: terms.length, head: new Set(tokenize(`${d.h} ${d.t}`)) };
});
const df = new Map<string, number>();
for (const b of docs) for (const t of b.tf.keys()) df.set(t, (df.get(t) ?? 0) + 1);
const avg = docs.reduce((n, b) => n + b.len, 0) / Math.max(1, docs.length);
const N = docs.length;
const idf = (t: string) => Math.log(1 + (N - (df.get(t) ?? 0) + 0.5) / ((df.get(t) ?? 0) + 0.5));

const NAMES: Record<string, string> = { "/": "Home", "/faq": "FAQ", "/packages": "Packages and prices", "/pricing": "Pricing", "/how-it-works": "How it works", "/contact": "Contact", "/start": "Start your project" };
const label = (p: Passage) => NAMES[p.p] ?? p.t.replace(/\.$/, "").slice(0, 44);
// Split only where a full stop is followed by a space and a new sentence, so "co.uk" or "£244.50" never breaks mid-word.
const sentences = (s: string) => s.split(/(?<=[.!?])\s+(?=[A-Z£0-9"“(])/).map((x) => x.trim()).filter(Boolean);

/**
 * Answers a question from the site's own text with no language model: BM25 ranking over every passage, then the sentences
 * that share the most question terms are lifted word for word. Nothing is generated, so nothing can be invented.
 */
export function siteAnswer(question: string): SiteAnswer | null {
  const q = [...new Set(expand(tokenize(question)))];
  if (!q.length) return null;
  const k1 = 1.4, bb = 0.6;
  const scored = docs
    .map((b) => {
      let s = 0, hit = 0;
      for (const t of q) {
        const f = b.tf.get(t) ?? 0;
        if (!f) continue;
        hit++;
        s += idf(t) * ((f * (k1 + 1)) / (f + k1 * (1 - bb + (bb * b.len) / avg)));
        if (b.head.has(t)) s += idf(t) * 0.6;
      }
      return { b, s: s * (b.d.boost ?? 1), cover: hit / q.length };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);
  if (!scored.length) return null;
  const top = scored[0];
  const confidence = Math.round(top.s * 10) / 10;
  // Confident when the best passage covers most of what was asked and clearly outranks the field.
  const confident = top.cover >= 0.5 && top.s >= (q.length < 2 ? 7 : 4) && (scored.length < 2 || top.s >= scored[1].s * 1.05 || scored[1].b.d.p === top.b.d.p);

  const same = scored.filter((x) => x.b.d.p === top.b.d.p).slice(0, 3);
  const pool = same.flatMap((x) => sentences(x.b.d.x)).filter((x) => !x.endsWith("?"));
  const qset = new Set(q);
  const ranked = pool.map((s, i) => ({ s, i, o: tokenize(s).filter((t) => qset.has(t)).length })).sort((a, b) => b.o - a.o || a.i - b.i);
  const picked = ranked.filter((r) => r.o > 0).slice(0, 3).sort((a, b) => a.i - b.i).map((r) => r.s);
  let body = (picked.length ? picked : pool.slice(0, 2).length ? pool.slice(0, 2) : sentences(top.b.d.x).slice(0, 2)).join(" ");
  if (body.length > 520) body = body.slice(0, 520).replace(/\s+\S*$/, "") + "…";
  const { reply, replaced } = checkReply(body);
  if (replaced) return null;

  const actions: { label: string; href: string }[] = [{ label: `Read: ${label(top.b.d)}`, href: top.b.d.p }];
  for (const x of scored) {
    if (actions.length >= 3) break;
    if (actions.some((a) => a.href === x.b.d.p)) continue;
    actions.push({ label: label(x.b.d), href: x.b.d.p });
  }
  return { reply, actions, confidence, confident, coverage: top.cover };
}
