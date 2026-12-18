// Builds api/_lib/chat/site-index.json: every readable passage of every public page, so Sid can answer from the site itself
// with a search algorithm (BM25) and no language model. Run after `npm run seo:snapshot`; the output is committed.
import { readFileSync, writeFileSync } from "node:fs";

const bodies = JSON.parse(readFileSync("src/data/static-bodies.json", "utf8"));
const txt = (h) => h.replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&rsquo;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/\s+/g, " ").trim();
const chunks = [];
for (const [path, html] of Object.entries(bodies)) {
  const main = html.split("</main>")[0];
  const title = txt((main.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1] || path);
  let heading = title, buf = [], first = "";
  const flush = () => {
    const x = buf.join(" ").trim();
    if (x.length > 50) chunks.push({ p: path, t: title, h: first && first.endsWith("?") ? first : heading, x });
    buf = []; first = "";
  };
  for (const m of main.matchAll(/<(h[1-3]|p|li)[^>]*>([\s\S]*?)<\/\1>/g)) {
    const s = txt(m[2]);
    if (!s) continue;
    if (m[1] !== "p" && m[1] !== "li") { flush(); heading = s; continue; }
    if (s.length < 25 && !/[.?!]$/.test(s)) continue; // buttons, labels, counters
    if (/\?\s+[A-Z][A-Za-z ]{2,25}$|\?$/.test(s) && s.length < 140 && buf.length) flush(); // a new question starts a new passage
    if (!first) first = s.replace(/\s+[A-Z][A-Za-z ]+$/, "");
    buf.push(/[.?!£)]$/.test(s) ? s : s + ".");
    if (buf.join(" ").length > 520) flush();
  }
  flush();
}
writeFileSync("api/_lib/chat/site-index.json", JSON.stringify(chunks));
console.log(`site index: ${chunks.length} passages from ${Object.keys(bodies).length} pages`);
