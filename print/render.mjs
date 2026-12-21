import { chromium } from "../node_modules/playwright/index.mjs";
import { readdirSync, writeFileSync, unlinkSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
const out = join(dirname(fileURLToPath(import.meta.url)), "out");
const b = await chromium.launch({ executablePath: process.env.PW_CHROMIUM || undefined });
for (const f of readdirSync(out).filter((x) => x.endsWith(".html"))) {
  const p = await b.newPage({ viewport: { width: 1123, height: 794 }, deviceScaleFactor: 1.5 });
  await p.goto("file://" + join(out, f), { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready);
  // Chromium rasterises 3D transforms and filters at low resolution in PDFs, so render each tilted device to a crisp transparent PNG first.
  const css = await p.evaluate(() => [...document.querySelectorAll("style")].map((s) => s.textContent).join("\n"));
  const n = await p.locator(".dev").count();
  const PAD = 24, SC = 5;
  for (let i = 0; i < n; i++) {
    const html = await p.locator(".dev").nth(i).evaluate((e) => e.outerHTML);
    const t = await b.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: SC });
    const tmp = join(out, "_dev.html");
    writeFileSync(tmp, `<!doctype html><meta charset=utf-8><style>${css} html,body{background:transparent!important}</style><body style="margin:0"><div id=c style="display:inline-block;padding:${PAD}mm;background:transparent">${html}</div>`);
    await t.goto("file://" + tmp, { waitUntil: "networkidle" });
    await t.evaluate(() => document.fonts.ready);
    const box = await t.locator("#c").boundingBox();
    const png = await t.locator("#c").screenshot({ omitBackground: true });
    await t.close(); unlinkSync(tmp);
    await p.locator(".dev").nth(i).evaluate((e, a) => {
      const w = e.offsetWidth, h = e.offsetHeight;
      e.style.cssText = `position:relative;width:${w}px;height:${h}px;transform:none;filter:none`;
      e.innerHTML = `<img src="${a.src}" style="position:absolute;left:-${a.pad}mm;top:-${a.pad}mm;width:${a.w}px;height:${a.h}px;max-width:none">`;
    }, { src: "data:image/png;base64," + png.toString("base64"), pad: PAD, w: box.width, h: box.height });
  }
  await p.pdf({ path: join(out, f.replace(".html", ".pdf")), width: "297mm", height: "210mm", printBackground: true, preferCSSPageSize: true });
  const pages = await p.locator(".page").all();
  for (let i = 0; i < pages.length; i++) await pages[i].screenshot({ path: join(out, f.replace(".html", `-${i === 0 ? "outside" : "inside"}.png`)) });
  await p.close();
}
await b.close();
