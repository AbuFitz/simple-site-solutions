import type { VercelRequest, VercelResponse } from "@vercel/node";
import { clientIp, json, originAllowed } from "./_lib/http.js";
import { rateLimit } from "./_lib/rateLimit.js";

/**
 * Domain availability via name.com's Core API. Credentials stay server-side.
 * NAMECOM_USERNAME, NAMECOM_TOKEN; NAMECOM_API_BASE defaults to the test host (https://api.dev.name.com). A trailing /core/v1 is accepted and ignored.
 * Only availability is returned. Prices are never shown to visitors, so nothing is quoted by accident.
 */
const ENDINGS = [".co.uk", ".com", ".uk", ".shop", ".store"];

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== "POST") return json(res, 405, { error: "Method not allowed" });
  if (!originAllowed(req)) return json(res, 403, { error: "Forbidden" });
  const rl = rateLimit(`domain:${clientIp(req)}`, 20, 10 * 60_000);
  if (!rl.ok) {
    res.setHeader("Retry-After", String(rl.retryAfter));
    return json(res, 429, { error: "Too many searches. Please wait a few minutes." });
  }
  const user = process.env.NAMECOM_USERNAME;
  const token = process.env.NAMECOM_TOKEN;
  if (!user || !token) return json(res, 503, { error: "Domain search is not available right now." });

  const raw = typeof req.body?.name === "string" ? req.body.name : "";
  const name = raw.toLowerCase().replace(/\.[a-z.]+$/, "").replace(/[^a-z0-9-]/g, "").replace(/^-+|-+$/g, "");
  if (name.length < 2 || name.length > 63) return json(res, 400, { error: "Enter a name between 2 and 63 letters or numbers." });

  const base = (process.env.NAMECOM_API_BASE || "https://api.dev.name.com").replace(/\/+$/, "").replace(/\/core\/v1$/, "");
  try {
    const r = await fetch(`${base}/core/v1/domains:checkAvailability`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Basic " + Buffer.from(`${user}:${token}`).toString("base64") },
      body: JSON.stringify({ domainNames: ENDINGS.map((e) => name + e) }),
      signal: AbortSignal.timeout(8000),
    });
    if (!r.ok) {
      console.error("name.com availability failed", r.status);
      return json(res, 502, { error: "Domain search is not available right now." });
    }
    const data = (await r.json()) as { results?: { domainName: string; purchasable?: boolean }[] };
    const results = (data.results ?? []).map((x) => ({ domain: x.domainName, available: Boolean(x.purchasable) }));
    return json(res, 200, { name, results });
  } catch (e) {
    console.error("name.com availability error", (e as Error).message);
    return json(res, 502, { error: "Domain search is not available right now." });
  }
}
