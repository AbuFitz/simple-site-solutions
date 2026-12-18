/**
 * Where a visitor first arrived from, kept for the session and sent with a form so the owner's email says which page and source an
 * enquiry came from. It holds a landing path and a referring hostname only: nothing personal, nothing stored on the server.
 */
const KEY = "oss-first-touch";

export function captureAttribution(): void {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const q = new URLSearchParams(location.search);
    let ref = "";
    if (document.referrer) { const h = new URL(document.referrer).hostname.replace(/^www\./, ""); if (h && h !== location.hostname.replace(/^www\./, "")) ref = h; }
    const utm = [q.get("utm_source"), q.get("utm_medium")].filter(Boolean).join("/");
    sessionStorage.setItem(KEY, [`landing=${location.pathname}`, ref ? `ref=${ref}` : "ref=direct", utm ? `utm=${utm}` : ""].filter(Boolean).join("; ").slice(0, 180));
  } catch { /* storage or URL parsing unavailable: no attribution is sent */ }
}

/** Headers for a form POST. */
export function sourceHeaders(): Record<string, string> {
  try { const v = sessionStorage.getItem(KEY); return v ? { "X-OSS-Source": v } : {}; } catch { return {}; }
}
