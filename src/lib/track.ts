import { track as vercelTrack } from "@vercel/analytics";

/** Cookieless enquiry counting. Never include names, emails or message text. */
export function trackEvent(name: "enquiry_sent" | "start_brief_sent" | "partner_enquiry_sent" | "email_click" | "phone_click" | "chat_opened", data?: Record<string, string>) {
  try { vercelTrack(name, data); } catch { /* analytics must never break a form */ }
}
