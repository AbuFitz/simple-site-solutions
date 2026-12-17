import { syncThemeColor } from "@/lib/theme";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, CalendarCheck, Moon, Sun, Menu, ShoppingBag, Wrench, Globe, Boxes, X } from "@/components/icons";
import { SITE, SOCIAL } from "@/data/site";
import { locationPath } from "@/lib/locationSeo.mjs";
import locationData from "@/data/locations.json";


export const SOLUTIONS = [
  { to: "/solutions/barbers-salons", label: "Barbers & salons", blurb: "Booking and CRM built for the chair", icon: CalendarCheck },
  { to: "/solutions/commerce", label: "Online stores", blurb: "OneSimpleCommerce, your own store", icon: ShoppingBag },
  { to: "/solutions/garages", label: "Garages & mechanics", blurb: "Jobs, invoices, live tracking", icon: Wrench, tag: "Coming soon" },
  { to: "/packages", label: "Websites", blurb: "Fixed-price sites from £189", icon: Globe },
] as const;

const FOOT_AREAS = ["hemel-hempstead", "st-albans", "watford", "london", "birmingham", "manchester", "leeds", "glasgow"];

const TOP = [
  { to: "/work", label: "Work" },
  { to: "/how-it-works", label: "How it works" },
  { to: "/pricing", label: "Pricing" },
];

function ThemeToggle() {
  const [dark, setDark] = useState(() => typeof document !== "undefined" && document.documentElement.dataset.theme === "dark");
  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    syncThemeColor(next);
    try { localStorage.setItem("oss_theme", next ? "dark" : "light"); } catch { /* private mode */ }
  };
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" className="v-theme" onClick={flip}>
      <span className="th" aria-hidden="true">{dark ? <Moon size={12} /> : <Sun size={12} />}</span>
    </button>
  );
}

const SOC: Record<string, string> = {
  instagram: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 4 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 3.7a6.1 6.1 0 1 0 0 12.2 6.1 6.1 0 0 0 0-12.2zm0 10.1a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-10.4a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z",
  facebook: "M13.5 22v-8.2h2.8l.4-3.2h-3.2V8.6c0-.9.3-1.6 1.6-1.6h1.7V4.1c-.3 0-1.3-.1-2.5-.1-2.5 0-4.1 1.5-4.1 4.2v2.4H7.4v3.2h2.8V22h3.3z",
  tiktok: "M16.6 2h-3.1v13.4a2.8 2.8 0 1 1-2.8-2.8c.3 0 .6 0 .8.1V9.5a6 6 0 1 0 5.1 5.9V8.7a7.4 7.4 0 0 0 4.3 1.4V7a4.3 4.3 0 0 1-4.3-5z",
  linkedin: "M4.9 8.5H1.6V21h3.3V8.5zM3.3 3a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8zM21.9 21v-6.9c0-3.4-1.8-5-4.3-5-2 0-2.9 1.1-3.4 1.9V8.5H11c0 1 0 12.5 0 12.5h3.3v-7c0-.4 0-.7.1-1 .3-.7 1-1.5 2.1-1.5 1.500 0 2.100 1.100 2.100 2.800V21h3.300z",
};
function SocialIcon({ id }: { id: string }) {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d={SOC[id]} /></svg>;
}

export function Nav() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => {
    setOpen(false);
  }, [pathname]);
  const burger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burger.current?.focus();
      }
    };
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  const focused = pathname === "/start";
  return (
    <header className={`v-nav${open ? " is-open" : ""}`}>
      <div className="v-wrap v-nav__in">
        <Link to="/" className="v-logo" aria-label="OneSimpleSite home"><img className="wm wm--d" src="/brand/onesimplesite-wordmark-dark.svg" alt="OneSimpleSite" width={114} height={22} /><img className="wm wm--l" src="/brand/onesimplesite-wordmark-light.svg" alt="" width={114} height={22} /></Link>
        {!focused && (
          <>
            <nav className="v-nav__links" aria-label="Main">
              <div className="v-dd">
                <button aria-haspopup="true">Solutions <span aria-hidden="true">▾</span></button>
                <div className="v-dd__m">
                  {SOLUTIONS.map((s) => (
                    <Link key={s.to} to={s.to}>
                      <b>{s.label}{"tag" in s && <span className="tag">{s.tag}</span>}</b>
                      <span>{s.blurb}</span>
                    </Link>
                  ))}
                </div>
              </div>
              {TOP.map((t) => <NavLink key={t.to} to={t.to}>{t.label}</NavLink>)}
              <NavLink to="/contact">Contact</NavLink>
            </nav>
            <span className="v-nav__sp" />
            <ThemeToggle />
            <Link className="v-btn v-btn--pri v-btn--sm v-nav__cta" to="/contact">Talk to us <ArrowRight size={15} aria-hidden="true" /></Link>
            <button ref={burger} className="v-burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="v-menu" onClick={() => setOpen((v) => !v)}>
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </>
        )}
        {focused && <><span className="v-nav__sp" /><Link className="v-btn v-btn--sm" to="/">Back to home</Link></>}
      </div>
      <nav id="v-menu" className={`v-menu${open ? " open" : ""}`} aria-label="Mobile">
        <h4>Solutions</h4>
        {SOLUTIONS.map((s) => <Link key={s.to} to={s.to}><span>{s.label}<small>{s.blurb}</small></span></Link>)}
        <h4>Explore</h4>
        {[...TOP, { to: "/about", label: "About" }, { to: "/guides", label: "Guides" }, { to: "/contact", label: "Contact" }].map((t) => <Link key={t.to} to={t.to}>{t.label}</Link>)}
        <Link className="v-btn v-btn--pri" to="/contact">Talk to us</Link>
      </nav>
    </header>
  );
}

export function Foot() {
  return (
    <footer className="v-foot">
      <div className="v-wrap">
        <div className="v-foot__g">
          <div>
            <Link to="/" className="v-logo"><img className="wm wm--d" src="/brand/onesimplesite-wordmark-dark.svg" alt="OneSimpleSite" width={114} height={22} /><img className="wm wm--l" src="/brand/onesimplesite-wordmark-light.svg" alt="" width={114} height={22} /></Link>
            <p className="v-mut" style={{ marginTop: 14, maxWidth: "34ch", fontSize: 15 }}>A booking system for barbers and salons, online stores, job software for garages and fixed-price websites.</p>
            <p style={{ marginTop: 14 }}><a href={`mailto:${SITE.email}`}>{SITE.email}</a>{SITE.phone && <><br /><a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a></>}</p>
            <ul className="v-soc" aria-label="Social">{SOCIAL.map((n) => <li key={n.id}><a href={n.url} target="_blank" rel="noopener noreferrer me" aria-label={n.label}><SocialIcon id={n.id} /><span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
          </div>
          <nav aria-label="Solutions">
            <h2>Solutions</h2>
            <ul>{SOLUTIONS.map((s) => <li key={s.to}><Link to={s.to}>{s.label}</Link></li>)}<li><Link to="/solutions/business-systems">Business systems</Link></li></ul>
          </nav>
          <nav aria-label="Services">
            <h2>Services</h2>
            <ul>
              <li><Link to="/packages">Website packages</Link></li>
              <li><Link to="/solutions/shopify">Shopify support</Link></li>
              <li><Link to="/solutions/ionos">IONOS support</Link></li>
              <li><Link to="/preview">Free site preview</Link></li>
              <li><Link to="/demo">Booking demo</Link></li>
              <li><Link to="/integrations">Integrations</Link></li>
              <li><Link to="/domains">Domains &amp; email</Link></li>
            </ul>
          </nav>
          <nav aria-label="Work and guides">
            <h2>Work and guides</h2>
            <ul>
              <li><Link to="/work">All our work</Link></li>
              <li><Link to="/work/fixnow-mechanics">FixNow Mechanics</Link></li>
              <li><Link to="/work/true-to-detail">True To Detail</Link></li>
              <li><Link to="/guides">Guides</Link></li>
              <li><Link to="/guides/wix-or-web-designer">Wix or a web designer?</Link></li>
              <li><Link to="/guides/wordpress-or-web-designer">WordPress or a web designer?</Link></li>
              <li><Link to="/guides/how-to-choose-a-domain-name">How to choose a domain</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
            </ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              <li><Link to="/how-it-works">How it works</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/partners">Become a partner</Link></li>
              <li><a href="https://portal.onesimplesite.co.uk/login">Client portal</a></li>
            </ul>
          </nav>
          <nav aria-label="Areas">
            <h2>Areas</h2>
            <ul>
              {FOOT_AREAS.map((slug) => { const l = locationData.locations.find((x) => x.slug === slug); return l ? <li key={slug}><Link to={locationPath(slug)}>{l.name}</Link></li> : null; })}
              <li><Link to="/web-design">All areas</Link></li>
            </ul>
          </nav>
        </div>
        <div className="v-foot__co">
          <span>&copy; {new Date().getFullYear()} OneSimpleSite Ltd, registered in England and Wales, company number 17552675.</span>
          <ul>
            <li><Link to="/privacy">Privacy</Link></li>
            <li><Link to="/terms">Terms</Link></li>
            <li><Link to="/cookies">Cookies</Link></li>
            <li><Link to="/accessibility">Accessibility</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
