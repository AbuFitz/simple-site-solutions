/// <reference types="node" />
import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

// Guards the SEO acceptance criterion: every indexable route's first-response HTML has real text,
// exactly one H1 and crawlable links. Runs against the last build (npm run build).
const dist = join(process.cwd(), "dist");
const sitemap = existsSync(join(dist, "sitemap.xml")) ? readFileSync(join(dist, "sitemap.xml"), "utf8") : "";
const routes = [...sitemap.matchAll(/<loc>https:\/\/onesimplesite\.co\.uk([^<]*)<\/loc>/g)].map((m) => m[1] || "/");

describe.skipIf(!routes.length)("static HTML for indexable routes", () => {
  it.each(routes)("%s has an H1, body text and links before JavaScript runs", (route) => {
    const file = join(dist, route === "/" ? "index.html" : `${route}/index.html`);
    const html = readFileSync(file, "utf8");
    const root = html.split('<div id="root">')[1] ?? "";
    expect((root.match(/<h1[ >]/g) ?? []).length).toBe(1);
    expect(root.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length).toBeGreaterThan(60);
    expect((root.match(/<a href="\//g) ?? []).length).toBeGreaterThan(5);
  });
});
