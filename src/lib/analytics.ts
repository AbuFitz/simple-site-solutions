import { isTestVisitor } from "@/lib/track";

/** Google Analytics 4 for onesimplesite.co.uk. It loads only after a visitor chooses "Accept" on the cookie notice. */
export const GA_ID = "G-9Y5LVMS0Z9";
export const ANALYTICS_KEY = "oss_analytics";

let loaded = false;

export function analyticsAllowed(): boolean {
  try { return window.localStorage.getItem(ANALYTICS_KEY) === "yes"; } catch { return false; }
}

export function loadAnalytics(): void {
  if (loaded || typeof document === "undefined" || !analyticsAllowed() || isTestVisitor()) return;
  if (!/(^|\.)onesimplesite\.co\.uk$/.test(location.hostname)) return; // never count local, preview or test traffic
  loaded = true;
  const w = window as unknown as { dataLayer: unknown[]; gtag: (...a: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  // gtag.js needs the real arguments object, not an array.
  // eslint-disable-next-line prefer-rest-params
  w.gtag = function () { w.dataLayer.push(arguments); };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}
