// Tells Bing and other IndexNow engines which URLs changed. Run only after a deploy is live:
//   npm run seo:indexnow
// A successful response means the notification was received, not that anything is indexed or ranked.
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const key = "0a84c08bed864ec130b1df8298dcb4ee";
const host = "onesimplesite.co.uk";
const urls = [...readFileSync(join(root, "dist/sitemap.xml"), "utf8").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const res = await fetch("https://api.indexnow.org/IndexNow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs, HTTP ${res.status}`);
