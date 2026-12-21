import { chromium } from "../node_modules/playwright/index.mjs";
import { readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const out = join(dirname(fileURLToPath(import.meta.url)), "out");
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined });
for (const f of readdirSync(out).filter((x) => x.endsWith(".html"))) {
  const p = await b.newPage({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 1.5 });
  await p.goto("file://" + join(out, f), { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: join(out, f.replace(".html", ".pdf")), width: "297mm", height: "210mm", printBackground: true, preferCSSPageSize: true });
  const pages = await p.locator(".page").all();
  for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: join(out, f.replace(".html", `-${i === 0 ? "outside" : "inside"}.png`)) });
  await p.close();
}
await b.close();
