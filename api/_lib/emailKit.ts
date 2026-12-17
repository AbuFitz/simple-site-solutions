/**
 * Shared email layout: dark, green accent, same type as the site. Product snapshots and social icons are small hosted images (public/email).
 * Social URLs mirror SOCIAL in src/data/site.ts (kept here so the API bundle has no UI imports).
 */
const BASE_URL = "https://onesimplesite.co.uk";
const MUTED = "#8A938E";

// Email-safe stacks: each resolves to a good native face on Apple, Windows, Android and Outlook, so nothing depends on a web font loading.
// Body uses the platform UI face (San Francisco, Segoe UI, Roboto); headlines use Helvetica Neue / Arial in bold; labels use a system monospace.
export const SANS = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Helvetica,Arial,sans-serif";
export const HEAD = "'Helvetica Neue',Helvetica,'Arial Nova',Arial,sans-serif";
export const MONO = "'SF Mono',SFMono-Regular,ui-monospace,Menlo,Consolas,'Liberation Mono','Courier New',monospace";

const TEAM = [
  { name: "Farhan", email: "Farhan@onesimplesite.co.uk" },
  { name: "Matthew", email: "Matthew@onesimplesite.co.uk" },
  { name: "Abukar", email: "Abukar@onesimplesite.co.uk" },
];

const SOCIAL = [
  { id: "instagram", label: "Instagram", url: "https://www.instagram.com/onesimplesite/" },
  { id: "facebook", label: "Facebook", url: "https://www.facebook.com/profile.php?id=61587530671229" },
  { id: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@onesimplesite" },
  { id: "linkedin", label: "LinkedIn", url: "https://www.linkedin.com/company/onesimplesite/" },
];

export const esc = (text: string | undefined | null): string =>
  (text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
    .replace(/\n/g, "<br>");

export const shellOpen = `<!DOCTYPE html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="color-scheme" content="dark"><meta name="supported-color-schemes" content="dark"><style>body,table,td,div,p,a{font-family:${SANS};-webkit-font-smoothing:antialiased;-webkit-text-size-adjust:100%;} .hd{font-family:${HEAD};} .mono{font-family:${MONO};}</style><!--[if mso]><style>body,table,td,div,p,a{font-family:Arial,sans-serif !important;}</style><![endif]--></head>
<body style="margin:0;padding:0;background:#080C0B;font-family:${SANS};color:#EFEBE3;">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#080C0B;"><tr><td align="center" style="padding:48px 24px;">
<table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;">`;

export const shellClose = `</table></td></tr></table></body></html>`;

export const title = (text: string, size = 40) =>
  `<tr><td class="hd" style="font-family:${HEAD};font-size:${size}px;line-height:1.05;font-weight:700;letter-spacing:-1.5px;text-transform:uppercase;padding-bottom:24px;">${text}</td></tr>`;

export const lead = (html: string) =>
  `<tr><td style="font-size:17px;line-height:1.6;color:#C9CBC6;padding-bottom:32px;">${html}</td></tr>`;

/** A labelled value. `value` must already be escaped HTML. */
export const row = (label: string, value: string) =>
  `<tr><td style="padding:14px 0;border-top:1px solid #26322D;"><div style="font:12px ${MONO};letter-spacing:1px;text-transform:uppercase;color:#4FD9A0;margin-bottom:4px;">${label}</div><div style="font-size:17px;line-height:1.45;color:#EFEBE3;">${value}</div></td></tr>`;

/** Group heading used between blocks of rows. */
export const section = (text: string) =>
  `<tr><td style="padding:36px 0 12px;font:13px ${MONO};letter-spacing:2px;text-transform:uppercase;color:#EFEBE3;">${text}</td></tr>`;

export const link = (href: string, text: string) =>
  `<a href="${esc(href)}" style="color:#4FD9A0;">${esc(text)}</a>`;

export const button = (href: string, text: string) =>
  `<tr><td style="padding:32px 0 8px;"><a href="${href}" style="display:inline-block;background:#4FD9A0;color:#080C0B;font-size:16px;font-weight:700;text-decoration:none;padding:14px 28px;border-radius:999px;">${text}</a></td></tr>`;

export const foot = (reason: string) => {
  const socials = `<table cellpadding="0" cellspacing="0" role="presentation"><tr>${SOCIAL.map((s) => `<td style="padding-right:10px;"><a href="${s.url}" aria-label="${s.label}"><img src="${BASE_URL}/email/social/${s.id}.png" width="36" height="36" alt="${s.label}" style="display:block;border:0;border-radius:18px;"></a></td>`).join("")}</tr></table>`;
  const direct = TEAM.map((t) => `<a href="mailto:${t.email}" style="color:${MUTED};">${t.name}: ${t.email}</a>`).join("<br>");
  return `<tr><td style="padding-top:32px;border-top:1px solid #26322D;font-size:13px;line-height:1.9;color:${MUTED};">
${reason}<br><br>
${direct}<br><br>
${socials}<br>
<a href="${BASE_URL}/privacy" style="color:${MUTED};">Privacy</a> &nbsp; <a href="${BASE_URL}/terms" style="color:${MUTED};">Terms</a> &nbsp; <a href="mailto:hello@onesimplesite.co.uk" style="color:${MUTED};">hello@onesimplesite.co.uk</a>
</td></tr>`;
};

const CARDS = [
  { img: "showcase-booking.jpg", alt: "The Halden & Co. barber demo: a booking site with a diary behind it", kicker: "Barbers and salons", head: "Online booking and a diary for every chair.", body: "Clients book themselves, and you see every chair in one place.", href: "/solutions/barbers-salons", cta: "See booking" },
  { img: "showcase-store.jpg", alt: "FixNow Mechanics Shop, an online store we built", kicker: "Online stores", head: "Your own store, with no platform fee on your sales.", body: "A store and dashboard of your own, built around how you sell.", href: "/solutions/commerce", cta: "See stores" },
  { img: "showcase-website.jpg", alt: "Stonebridge Construction, a website we built", kicker: "Websites", head: "A fixed-price site built around your business.", body: "Built and looked after for you, in a package that fits.", href: "/packages", cta: "See packages" },
];

/** A marketing block of real product snapshots for customer-facing emails. */
export const showcase = () => {
  const card = (c: (typeof CARDS)[number]) => `<tr><td style="padding:0 0 16px;"><table width="100%" cellpadding="0" cellspacing="0" role="presentation" style="background:#0E1512;border:1px solid #26322D;border-radius:18px;"><tr><td style="padding:0;"><a href="${BASE_URL}${c.href}"><img src="${BASE_URL}/email/${c.img}" width="518" alt="${esc(c.alt)}" style="display:block;width:100%;height:auto;border:0;border-radius:17px 17px 0 0;"></a></td></tr><tr><td style="padding:20px 22px 24px;"><div style="font:12px ${MONO};letter-spacing:1px;text-transform:uppercase;color:#4FD9A0;margin-bottom:8px;">${c.kicker}</div><div class="hd" style="font-family:${HEAD};font-size:21px;line-height:1.25;font-weight:700;letter-spacing:-.5px;color:#EFEBE3;margin-bottom:8px;">${c.head}</div><div style="font-size:15px;line-height:1.55;color:#AEB3AE;margin-bottom:14px;">${c.body}</div><a href="${BASE_URL}${c.href}" style="font-size:15px;font-weight:700;color:#4FD9A0;text-decoration:none;">${c.cta} &rarr;</a></td></tr></table></td></tr>`;
  return `${section("While you wait: what we build")}${CARDS.map(card).join("")}<tr><td style="padding:4px 0 8px;"><a href="${BASE_URL}/work" style="display:inline-block;border:1px solid #3a4a43;color:#EFEBE3;font-size:15px;font-weight:700;text-decoration:none;padding:12px 24px;border-radius:999px;">See our work</a></td></tr>`;
};
