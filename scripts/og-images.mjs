// Generates one 1200x630 link-preview (Open Graph) card per page into public/og/<slug>.jpg and lists them in
// src/data/og-paths.json. Run `npm run og` after changing page titles. Output is committed so the Vercel build needs no browser.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createRequire } from "node:module";
const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const read = (p) => JSON.parse(readFileSync(join(root, p), "utf8"));
const meta = read("src/data/meta.json"), loc = read("src/data/locations.json"), guides = read("src/data/guides.json");
const pages = {};
for (const [p, m] of Object.entries(meta)) if (!m.noindex && !p.startsWith("/checkout")) pages[p] = m.title;
for (const l of loc.locations) pages[`/web-design/${l.slug}`] = l.title;
for (const g of guides.guides) pages[`/guides/${g.slug}`] = g.title;
const PAL = [
  [/^\/domains/, "Domains", ["#0b1d3a", "#1f6feb", "#2fd08a", "#7a45e0"]],
  [/^\/solutions\/barbers|barber/, "Barbers & salons", ["#1a0f2e", "#6a3fd8", "#e0508f", "#ffb86b"]],
  [/^\/solutions\/commerce|^\/shopify|^\/ionos/, "Online stores", ["#06231a", "#17a672", "#2fe08f", "#2b6fe0"]],
  [/^\/solutions\/garage/, "Garages", ["#1b1208", "#d9631e", "#ffc15a", "#2b3a55"]],
  [/^\/guides|^\/wix|^\/wordpress|^\/squarespace/, "Guides", ["#1b1450", "#6a3fd8", "#1fb5a4", "#e0508f"]],
  [/^\/work|^\/case/, "Our work", ["#101820", "#2b6fe0", "#2fd08a", "#ff8fb8"]],
  [/^\/pricing|^\/packages/, "Pricing", ["#2b1763", "#ff6b4a", "#ffc15a", "#2fd08a"]],
];
const DEF = ["#08150f", "#17a672", "#2b6fe0", "#7a45e0"];
const slug = (p) => (p === "/" ? "home" : p.slice(1).replace(/\//g, "--"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const css = readFileSync(join(root, "node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2")).toString("base64");
const wm = readFileSync(join(root, "public/brand/onesimplesite-wordmark-light.svg")).toString("base64");
const html = (title, tag, c) => `<!doctype html><meta charset=utf-8><style>
@font-face{font-family:G;src:url(data:font/woff2;base64,${css});font-weight:100 900}
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;font-family:G,sans-serif;color:#fff;position:relative;overflow:hidden;background:${c[0]}}
.bg{position:absolute;inset:-20%;background:radial-gradient(55% 75% at 88% 10%,${c[1]},transparent 72%),radial-gradient(55% 70% at 100% 100%,${c[2]},transparent 72%),radial-gradient(50% 60% at 45% 115%,${c[3]},transparent 72%),radial-gradient(35% 50% at 70% 55%,${c[3]}88,transparent 70%);filter:blur(24px) saturate(1.35)}
.sh{position:absolute;inset:0;background:linear-gradient(90deg,rgba(5,9,12,.62),rgba(5,9,12,.05) 75%)}
.n{position:absolute;inset:0;opacity:.25;mix-blend-mode:overlay;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='f'><feTurbulence baseFrequency='.9' numOctaves='2'/></filter><rect width='200' height='200' filter='url(%23f)'/></svg>")}
.in{position:absolute;inset:0;padding:64px 72px;display:flex;flex-direction:column;justify-content:space-between}
.top{display:flex;justify-content:space-between;align-items:center}.top img{height:44px}
.pill{padding:10px 20px;border-radius:99px;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.34);font-size:22px;font-weight:600;backdrop-filter:blur(10px)}
h1{font-weight:620;letter-spacing:-.045em;line-height:1.02;max-width:900px;text-wrap:balance;font-size:${title.length > 52 ? 64 : title.length > 34 ? 78 : 92}px}
.bot{display:flex;justify-content:space-between;align-items:center;font-size:26px;font-weight:500;color:rgba(255,255,255,.9)}
.chip{padding:12px 24px;border-radius:99px;background:#fff;color:#0b0f0d;font-weight:650;font-size:24px}
</style><div class=bg></div><div class=sh></div><div class=n></div><div class=in><div class=top><img src="data:image/svg+xml;base64,${wm}"><span class=pill>${esc(tag)}</span></div><h1>${esc(title)}</h1><div class=bot><span>onesimplesite.co.uk</span><span class=chip>Fixed-price websites from £189</span></div></div>`;
mkdirSync(join(root, "public/og"), { recursive: true });
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined });
const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
const done = [];
for (const [p, t] of Object.entries(pages)) {
  const title = t.replace(/\s*\|\s*OneSimpleSite$/i, "").replace(/\s*\|\s*[^|]*$/, (m) => (m.length < 30 ? "" : m));
  const [, tag, c] = PAL.find(([re]) => re.test(p)) ?? [0, p === "/" ? "For UK local businesses" : "OneSimpleSite", DEF];
  await pg.setContent(html(title, tag, c));
  await pg.screenshot({ path: join(root, "public/og", slug(p) + ".jpg"), type: "jpeg", quality: 82 });
  done.push(p);
}
await b.close();
writeFileSync(join(root, "src/data/og-paths.json"), JSON.stringify(done.sort(), null, 1) + "\n");
console.log("og images:", done.length);
