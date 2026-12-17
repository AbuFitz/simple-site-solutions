// Regenerates src/data/static-bodies.json: a plain-HTML copy of each page's real, rendered content.
// prerender.mjs writes it into the initial HTML so crawlers that do not run JavaScript still see the
// headings, text and internal links. Run after content changes:
//   npm run build && (npx vite preview --port 4173 &) && npm run seo:snapshot
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const meta = JSON.parse(readFileSync(join(root, "src/data/meta.json"), "utf8"));
const base = process.env.SNAPSHOT_BASE || "http://127.0.0.1:4173";
// Routes that already get purpose-built static bodies (local pages, guides) or must not be indexed.
const skip = (p, m) => m.noindex || p.startsWith("/checkout") || p === "/onboard" || p.startsWith("/web-design") || p.startsWith("/guides");
const routes = Object.entries(meta).filter(([p, m]) => !skip(p, m)).map(([p]) => p);

const extract = () => {
  const ALLOW = new Set(["h1", "h2", "h3", "h4", "p", "ul", "ol", "li", "table", "thead", "tbody", "tr", "th", "td", "strong", "em", "blockquote"]);
  const DROP = "script,style,svg,img,picture,button,form,input,select,textarea,iframe,canvas,video,audio,noscript,[aria-hidden='true'],[hidden],.oss-chat-launcher,.skip-link,.jwx,.trk,.trkx,.v-dash,.v-phone";
  const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const clean = (t) => t.replace(/\s+/g, " ").trim();
  const inline = (n) => {
    let out = "";
    for (const c of n.childNodes) {
      if (c.nodeType === 3) out += esc(c.textContent);
      else if (c.nodeType === 1) {
        const t = c.tagName.toLowerCase();
        if (t === "a" && c.getAttribute("href")?.startsWith("/")) out += `<a href="${c.getAttribute("href")}">${inline(c)}</a>`;
        else if (t === "br") out += " ";
        else out += " " + inline(c) + " ";
      }
    }
    return out.replace(/\s+/g, " ");
  };
  const blocky = (n) => [...n.children].some((c) => ALLOW.has(c.tagName.toLowerCase()) && !["strong", "em"].includes(c.tagName.toLowerCase()) || c.querySelector("h1,h2,h3,h4,p,ul,ol,table"));
  const conv = (n) => {
    if (n.nodeType === 3) { const t = clean(n.textContent); return t ? `<p>${esc(t)}</p>` : ""; }
    if (n.nodeType !== 1) return "";
    const t = n.tagName.toLowerCase();
    if (/^h[1-4]$/.test(t) || t === "p") { const i = clean(inline(n).replace(/<[^>]+>/g, (m) => m)); return i ? `<${t}>${inline(n).trim()}</${t}>` : ""; }
    if (t === "a") { const h = n.getAttribute("href"); const i = inline(n).trim(); return h?.startsWith("/") && i ? `<p><a href="${h}">${i}</a></p>` : ""; }
    if (["ul", "ol", "table", "thead", "tbody", "tr"].includes(t)) { const k = [...n.children].map(conv).join(""); return k ? `<${t}>${k}</${t}>` : ""; }
    if (t === "li" || t === "th" || t === "td") { const i = blocky(n) ? [...n.childNodes].map(conv).join("") : inline(n).trim(); return i ? `<${t}>${i}</${t}>` : ""; }
    if (!blocky(n)) { const i = inline(n).trim(); return clean(i.replace(/<[^>]+>/g, "")) ? `<p>${i}</p>` : ""; }
    return [...n.childNodes].map(conv).join("");
  };
  const grab = (el) => { const c = el.cloneNode(true); c.querySelectorAll(DROP).forEach((x) => x.remove()); return [...c.childNodes].map(conv).join("\n"); };
  const main = document.querySelector("main");
  const foot = [...document.querySelectorAll("footer a[href^='/']")].map((a) => `<li><a href="${a.getAttribute("href")}">${esc(clean(a.textContent))}</a></li>`).filter((x, i, a) => !x.includes("></a>") && a.indexOf(x) === i);
  return { main: main ? grab(main) : "", foot: foot.join("") };
};

const browser = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined });
const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 } });
await ctx.addInitScript(() => localStorage.setItem("oss_cookie_consent", "all"));
const out = {};
for (const r of routes) {
  const p = await ctx.newPage();
  await p.goto(base + r, { waitUntil: "networkidle" });
  await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((x) => setTimeout(x, 60)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(500);
  const { main, foot } = await p.evaluate(extract);
  const words = main.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  const h1 = (main.match(/<h1/g) || []).length;
  if (!main || h1 !== 1) console.warn(`WARN ${r}: words=${words} h1=${h1}`);
  out[r] = `<main data-static-seo>\n${main}\n</main>\n<nav aria-label="Site"><ul>${foot}</ul></nav>`;
  console.log(r.padEnd(40), words, "words");
  await p.close();
}
await browser.close();
writeFileSync(join(root, "src/data/static-bodies.json"), JSON.stringify(out, null, 1) + "\n");
