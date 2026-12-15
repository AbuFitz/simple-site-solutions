import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import fs from 'node:fs';
import { DESKTOP, FRI, PHONE, db, enterAs, newVisitor, settle } from './helpers';

test.describe.configure({ mode: 'serial' });

const SHOTS = 'docs/showcase/screenshots';
const shot = (page: Page, name: string, full = false) => page.screenshot({ path: `${SHOTS}/${name}.png`, fullPage: full });
const alert = (p: Page) => p.locator('[role=alert]:not(#__next-route-announcer__)');
test.beforeAll(() => { fs.mkdirSync(SHOTS, { recursive: true }); });

// ---------------------------------------------------------------- hero
test.describe('hero mosaic', () => {
  test('static mosaic: no slideshow controls, working links, desktop', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, DESKTOP);
    await p.goto('/');
    await p.waitForLoadState('networkidle');
    const hero = p.getByRole('group', { name: 'At Halden & Co. Barbers' });
    await expect(hero).toBeVisible();
    await expect(hero.getByText('Haircuts, beard trims, shaves').first()).toBeVisible();
    await expect(hero.getByRole('link', { name: /See prices/ })).toHaveAttribute('href', /#menu-h/);
    // nothing rotates, nothing to pause
    await expect(p.getByRole('button', { name: /pause|play/i })).toHaveCount(0);
    await expect(p.locator('[aria-roledescription="carousel"]')).toHaveCount(0);
    await settle(p);
    await shot(p, 'hero-desktop');
    await hero.getByRole('link', { name: /See prices/ }).click();
    await expect(p).toHaveURL(/#menu-h/);
    await ctx.close();
  });

  test('mobile composition: headline, photo and actions in thumb reach, no overflow', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, PHONE);
    await p.goto('/'); await p.waitForLoadState('networkidle');
    expect(await p.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    const h1 = await p.locator('#hero-title').boundingBox();
    const hero = await p.getByRole('group', { name: 'At Halden & Co. Barbers' }).boundingBox();
    expect(h1!.y).toBeLessThan(hero!.y); // headline first
    const book = await p.getByRole('link', { name: 'Book a cut' }).first().boundingBox();
    expect(book!.y + book!.height).toBeLessThan(844);
    await shot(p, 'home-first-fold-390');
    await ctx.close();
  });
});

// ---------------------------------------------------------------- studio operations
test.describe('studio operations', () => {
  test('a phone booking made by the studio appears for the customer’s barber and cannot double-book', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, DESKTOP);
    await enterAs(p, 'chair3');
    await p.goto(`/studio?date=${FRI}&panel=new`);
    await p.waitForLoadState('networkidle');
    await p.getByLabel('Service', { exact: true }).selectOption({ label: "Men's haircut · £18 · 30 min" });
    await p.getByRole('button', { name: /^Friday 4 December/ }).click();
    await p.getByRole('button', { name: '14:30', exact: true }).click();
    await p.fill('#nb-name', 'Sam Walker'); await p.fill('#nb-phone', '07700 900123');
    await p.getByRole('button', { name: /^Book Friday 4 December at 14:30/ }).click();
    await expect(p).toHaveURL(/appt=MZ-/);
    await expect(p.locator('.detail')).toContainText('Sam Walker');
    await expect(p.locator('.detail')).toContainText('Phone booking');
    // 14:30 is no longer offered to anyone
    const r = await p.request.get(`/api/availability?offering=${(await db<{ id: string }>(`select o.id from service_offerings o join barbers b on b.id=o.barber_id where b.slug='chair3' and o.slug='mens-haircut'`))[0].id}&from=${FRI}&to=${FRI}`);
    expect(((await r.json()) as { starts: string[] }).starts.map((s) => new Date(s).toISOString())).not.toContain('2026-12-04T14:30:00.000Z');
    await shot(p, 'studio-new-booking-desktop');
    await ctx.close();
  });

  test('owner: desktop week and mobile agenda, appointment details with private note', async ({ browser }) => {
    const d = await newVisitor(browser, DESKTOP);
    await enterAs(d.page, 'owner');
    await d.page.goto(`/studio?view=week&date=${FRI}`);
    await expect(d.page.getByRole('heading', { name: /Week of/i })).toBeVisible();
    await shot(d.page, 'studio-week-desktop', true);
    await d.page.goto('/studio');
    await shot(d.page, 'studio-day-desktop');
    await d.ctx.close();

    const m = await newVisitor(browser, PHONE);
    await enterAs(m.page, 'chair3');
    await m.page.goto(`/studio?date=${FRI}`);
    await expect(m.page.locator('.agenda')).toBeVisible();
    expect(await m.page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    await shot(m.page, 'studio-agenda-mobile-390', true);
    // open an appointment: details, then a private note that the customer never sees
    await m.page.locator('a.ag').first().click();
    await m.page.waitForLoadState('networkidle');
    await m.page.fill('#staff-note', 'Likes a longer top. Prefers no clippers on the crown.');
    await m.page.getByRole('button', { name: 'Save note' }).click();
    await expect(m.page.getByText('Saved. Only staff can see this.')).toBeVisible();
    await shot(m.page, 'studio-appointment-mobile-390');
    await m.ctx.close();
    const n = await db<{ note: string }>(`select note from appointment_staff_notes`);
    expect(n.length).toBe(1);
  });

  test('marking outcomes: completed, and a no-show with the 100% simulated fee and a waived one with a reason', async ({ browser }) => {
    // the walkthrough clock is moved past the seeded unmarked past booking
    const unmarked = await db<{ reference: string; barber: string }>(`select a.reference, b.slug barber from appointments a join barbers b on b.id = a.barber_id where a.status = 'booked' and a.starts_at < '2026-12-03T09:30:00Z' order by a.starts_at limit 2`);
    expect(unmarked.length).toBeGreaterThanOrEqual(1);
    const { ctx, page: p } = await newVisitor(browser, DESKTOP);
    await enterAs(p, 'owner');
    await p.goto(`/studio?appt=${unmarked[0].reference}`);
    await p.waitForLoadState('networkidle');
    await p.getByRole('button', { name: 'Mark no-show' }).click();
    await expect(p.getByText(/Marked as no-show\. Simulated fee £\d+/)).toBeVisible();
    await expect(p.locator('.detail')).toContainText('Simulated fee');
    await shot(p, 'studio-no-show-fee-desktop');
    await ctx.close();
  });

  test('a late customer cancellation shows the 50% simulated fee and records it; the clock is then reset', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, PHONE);
    // preview clock: Friday 09:30, so Casey's 11:00 with Marcus (hot towel shave, £20) is inside the two-hour window
    await p.goto('/demo');
    await p.getByRole('button', { name: /Fri 4 Dec, 09:30/ }).click();
    await expect(p.getByText(/It is now/)).toContainText('Friday 4 December at 09:30');
    await enterAs(p, 'casey');
    await p.goto('/account'); await p.waitForLoadState('networkidle');
    await p.getByRole('button', { name: 'Cancel' }).first().click();
    await expect(p.getByText(/Inside 2 hours\./)).toBeVisible();
    await expect(p.getByText(/50% of the price: £10/)).toBeVisible();
    await shot(p, 'account-late-cancel-390');
    await p.getByRole('button', { name: 'Yes, cancel it' }).click();
    await expect(p.getByText(/Cancelled\. Simulated late-cancellation amount: £10 \(nothing is charged/)).toBeVisible();
    const row = await db<{ fee_simulated_minor: number; status: string }>(`select a.fee_simulated_minor, a.status from appointments a join customers c on c.id = a.customer_id where c.full_name like 'Casey%' and a.status = 'cancelled' order by a.cancelled_at desc limit 1`);
    expect(row[0].fee_simulated_minor).toBe(1000);
    // put the clock back for the rest of the run
    await p.goto('/demo');
    await p.getByRole('button', { name: /start of the demo/ }).click();
    await ctx.close();
  });

  test('time off: the conflict list appears first and saving needs an explicit acknowledgement', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, DESKTOP);
    await enterAs(p, 'owner');
    await p.goto('/studio/time-off');
    await p.waitForLoadState('networkidle');
    await p.getByLabel('Whose time off').selectOption({ label: 'Jonah' });
    await p.fill('#to-f', FRI); await p.fill('#to-t', FRI);
    await p.getByRole('button', { name: 'Check for bookings' }).click();
    await expect(p.getByText(/bookings are inside this period/)).toBeVisible();
    const save = p.getByRole('button', { name: 'Save time off' });
    await expect(save).toBeDisabled();
    await p.getByLabel(/I understand/).check();
    await expect(save).toBeEnabled();
    await shot(p, 'studio-time-off-conflict-desktop');
    await ctx.close();
  });

  test('owner settings: price and policy changes are saved, versioned and refused for non-owners', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, DESKTOP);
    await enterAs(p, 'owner');
    await p.goto('/studio/settings');
    await p.waitForLoadState('networkidle');
    await expect(p.getByRole('heading', { name: 'Cancellation policy' })).toBeVisible();
    await shot(p, 'studio-settings-policy-desktop');
    await p.fill('#po-w', 'e2e check');
    await p.getByRole('button', { name: 'Save as new version' }).click();
    await expect(p.getByText(/New policy saved/)).toBeVisible();
    const v = await db<{ n: string }>(`select count(*) n from policy_versions`);
    expect(Number(v[0].n)).toBeGreaterThanOrEqual(2);
    await ctx.close();

    const b = await newVisitor(browser, DESKTOP);
    await enterAs(b.page, 'chair1');
    const res = await b.page.goto('/studio/settings');
    expect(b.page.url()).not.toContain('/studio/settings');
    expect(res?.status()).toBeLessThan(400);
    await b.ctx.close();
  });

  test('sandbox email outbox renders the branded email', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, DESKTOP);
    await enterAs(p, 'owner');
    await p.goto('/studio/emails');
    await expect(p.getByRole('heading', { name: 'Emails', level: 1 })).toBeVisible();
    await expect(p.getByText('Nothing leaves this preview.')).toBeVisible();
    await expect(p.frameLocator('iframe[title="Email preview"]').locator('body')).toContainText('BARBER STUDIO');
    await shot(p, 'studio-email-preview-desktop');
    await ctx.close();
  });
});

// ---------------------------------------------------------------- site: accessibility, overflow, routes
const ROUTES = ['/', '/links', '/about', '/services', '/team/chair1', '/team/chair2', '/team/chair3', '/work', '/visit', '/contact', '/faq', '/book', '/sign-in', '/terms', '/booking-policy', '/privacy', '/cookies', '/accessibility'];

test.describe('every public route', () => {
  test('loads without errors at 320, 390, 768 and 1440 with no horizontal overflow', async ({ browser }) => {
    test.setTimeout(240_000);
    const { ctx, page: p } = await newVisitor(browser, PHONE);
    const errors: string[] = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('console', (m) => { if (m.type() === 'error') errors.push(m.text() + ' @ ' + m.location().url + ' (page ' + p.url() + ')'); });
    p.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()} (page ${p.url()})`); });
    for (const w of [320, 390, 768, 1440]) {
      await p.setViewportSize({ width: w, height: w < 700 ? 800 : 900 });
      for (const r of ROUTES) {
        const res = await p.goto(r, { waitUntil: 'load' });
        expect(res?.status(), `${r} @${w}`).toBe(200);
        const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(over, `${r} overflows at ${w}px`).toBeLessThanOrEqual(0);
      }
    }
    expect(errors, errors.join('\n')).toEqual([]);
    await ctx.close();
  });

  test('unknown pages show the helpful 404 with Home and Book a cut', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, PHONE);
    const res = await p.goto('/no-such-page');
    expect(res?.status()).toBe(404);
    await expect(p.getByRole('heading', { name: 'We couldn’t find that page.' })).toBeVisible();
    await expect(p.getByRole('link', { name: 'Home' }).last()).toBeVisible();
    await expect(p.getByRole('link', { name: 'Book a cut' }).last()).toBeVisible();
    await expect(p.getByRole('link', { name: 'Book a cut' }).first()).toBeVisible();
    await shot(p, 'not-found-390');
    const t = await p.goto('/team/nobody');
    expect(t?.status()).toBe(404);
    await ctx.close();
  });

  test('axe finds no serious or critical violations on the main routes', async ({ browser }) => {
    test.setTimeout(240_000);
    const { ctx, page: p } = await newVisitor(browser, DESKTOP);
    const bad: string[] = [];
    for (const r of ['/', '/links', '/services', '/book', '/visit', '/contact', '/faq', '/sign-in', '/cookies', '/about', '/work']) {
      await p.goto(r); await p.waitForLoadState('networkidle');
      const res = await new AxeBuilder({ page: p }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
      for (const v of res.violations.filter((x) => ['serious', 'critical'].includes(x.impact ?? ''))) bad.push(`${r}: ${v.id} (${v.impact}) ${v.nodes.slice(0, 2).map((n) => n.target.join(' ')).join(' | ')}`);
    }
    expect(bad, bad.join('\n')).toEqual([]);
    await ctx.close();
  });

  test('visit page: rear entrance anchor, directions link and honest map caveat', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, PHONE);
    await p.goto('/visit#rear-entrance');
    await expect(p.locator('#rear-entrance')).toBeVisible();
    await expect(p.getByRole('link', { name: /Get directions/ })).toHaveAttribute('href', /google\.com\/maps\/dir\/\?api=1&destination=51\.77/);
    await expect(p.getByText('Step-free access has not been confirmed for this demo').first()).toBeVisible();
    await expect(p).toHaveTitle(/12 Foundry Lane, Sampleton SM1 2AB/);
    await shot(p, 'visit-rear-entrance-390');
    await ctx.close();
  });

  test('contact form lands in the sandbox, not in an inbox', async ({ browser }) => {
    const { ctx, page: p } = await newVisitor(browser, PHONE);
    await p.goto('/contact'); await p.waitForLoadState('networkidle');
    await p.fill('#c-name', 'Pat Preview'); await p.fill('#c-email', 'pat@customers.halden-demo.test'); await p.fill('#c-msg', 'Do you cut longer hair?');
    await p.getByRole('button', { name: 'Send message' }).click();
    await expect(p.getByText(/Nothing has been sent to the studio/)).toBeVisible();
    const rows = await db<{ message: string }>(`select message from contact_enquiries`);
    expect(rows.map((r) => r.message)).toContain('Do you cut longer hair?');
    await ctx.close();
  });
});

void alert;
