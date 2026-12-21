import { track as vercelTrack } from "@vercel/analytics";

const FLAG = "oss_test_visitor";

/** Owner and developer visits must never count as enquiries. Open any page with ?oss-test=1 once on a device to exclude it; ?oss-test=0 turns that off. */
export function isTestVisitor(): boolean {
  try {
    const q = new URLSearchParams(window.location.search).get("oss-test");
    if (q === "1") window.localStorage.setItem(FLAG, "1");
    if (q === "0") window.localStorage.removeItem(FLAG);
    return window.localStorage.getItem(FLAG) === "1" || ["localhost", "127.0.0.1"].includes(window.location.hostname);
  } catch {
    return false;
  }
}

/**
 * Cookieless enquiry counting. Never include names, emails or message text.
 * Callers must only report a lead the server genuinely accepted: pass honeypot-filled (spam) submissions nowhere near this.
 */
export function trackEvent(name: "enquiry_sent" | "start_brief_sent" | "partner_enquiry_sent" | "email_click" | "phone_click" | "chat_opened", data?: Record<string, string>) {
  try {
    if (isTestVisitor()) return;
    vercelTrack(name, data);
    /* The same events go to Google Analytics when the visitor accepted it. A submitted enquiry also counts as GA's standard "generate_lead" event. */
    const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    if (g) {
      g("event", name, data);
      if (/_sent$/.test(name)) g("event", "generate_lead", { lead_type: name });
    }
  } catch { /* analytics must never break a form */ }
}
