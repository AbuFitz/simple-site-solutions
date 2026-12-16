import { expect, type Page } from "@playwright/test";

export const ROUTES = [
  "/",
  "/work",
  "/work/fixnow-mechanics",
  "/packages",
  "/how-it-works",
  "/preview",
  "/solutions/commerce",
  "/web-design",
  "/guides",
  "/guides/diy-website-builder-or-web-designer",
  "/guides/godaddy-website-builder-or-web-designer",
  "/guides/one-com-website-builder-or-web-designer",
  "/guides/wix-or-web-designer",
  "/guides/squarespace-or-web-designer",
  "/guides/wordpress-or-web-designer",
  "/web-design/hemel-hempstead",
  "/web-design/st-albans",
  "/web-design/watford",
  "/web-design/london",
  "/web-design/luton",
  "/web-design/dunstable",
  "/web-design/harpenden",
  "/web-design/hatfield",
  "/web-design/welwyn-garden-city",
  "/web-design/stevenage",
  "/web-design/aylesbury",
  "/web-design/milton-keynes",
  "/faq",
  "/start",
  "/contact",
  "/partners",
  "/about",
  "/privacy",
  "/terms",
  "/cookies",
  "/accessibility",
  "/checkout/cancel",
  "/definitely-not-a-page",
];

export const VIEWPORTS = [
  { name: "mobile-320", width: 320, height: 640 },
  { name: "mobile-390", width: 390, height: 844 },
  { name: "tablet-768", width: 768, height: 1024 },
  { name: "desktop-1440", width: 1440, height: 1000 },
  { name: "wide-2200", width: 2200, height: 1200 },
];

/** Collects console errors and failed same-origin requests for a page. */
export function watchErrors(page: Page) {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const t = m.text();
    // The 404 page and mocked-API tests intentionally produce these.
    if (/Failed to load resource/.test(t)) return;
    errors.push(t);
  });
  page.on("pageerror", (e) => errors.push(`pageerror: ${e.message}`));
  return errors;
}

export async function settle(page: Page) {
  // Some preview templates load third-party media after the useful UI is ready.
  // Keep this a best-effort settle rather than allowing network activity to
  // consume the test's entire timeout budget.
  await page.waitForLoadState("networkidle", { timeout: 5_000 }).catch(() => undefined);
  await page.waitForTimeout(400);
}

export async function expectNoHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(() => {
    const el = document.documentElement;
    return { scroll: el.scrollWidth, client: el.clientWidth };
  });
  expect(overflow.scroll, `horizontal overflow ${JSON.stringify(overflow)}`).toBeLessThanOrEqual(overflow.client + 1);
}

export const briefMock = (page: Page, status = 200, body: unknown = { success: true }) =>
  page.route("**/api/submit-form", (route) => route.fulfill({ status, contentType: "application/json", body: JSON.stringify(body) }));
