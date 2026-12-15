import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ArrowRight, CalendarCheck, Moon, Sun, Menu, MessageCircle, ShoppingBag, Wrench, Globe, Boxes, X } from "lucide-react";
import { SITE, SOCIAL } from "@/data/site";
import { locationPath } from "@/lib/locationSeo.mjs";
import locationData from "@/data/locations.json";

export const WHATSAPP = { href: "https://wa.me/447732420976", display: "07732 420976" };

export const SOLUTIONS = [
  { to: "/solutions/barbers-salons", label: "Barbers & salons", blurb: "Bookings, deposits, reminders, back office", icon: CalendarCheck },
  { to: "/solutions/commerce", label: "Online stores", blurb: "OneSimpleCommerce, your own store", icon: ShoppingBag },
  { to: "/solutions/garages", label: "Garages & mechanics", blurb: "Jobs, invoices, live tracking", icon: Wrench, tag: "In development" },
  { to: "/packages", label: "Websites", blurb: "Fixed-price sites from £189", icon: Globe },
  { to: "/solutions/custom", label: "Custom systems", blurb: "Portals, CRMs, dashboards", icon: Boxes },
] as const;

const TOP = [
  { to: "/demo", label: "Live demo" },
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
    try { localStorage.setItem("oss_theme", next ? "dark" : "light"); } catch { /* private mode */ }
  };
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" className="v-theme" onClick={flip}>
      <span className="th" aria-hidden="true">{dark ? <Moon size={12} /> : <Sun size={12} />}</span>
    </button>
  );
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
                  <Link className="v-dd__all" to="/solutions"><b>See all solutions <ArrowRight size={15} aria-hidden="true" /></b></Link>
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

export function WhatsAppFloat() {
  return (
    <a className="v-wa" href={WHATSAPP.href} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <MessageCircle size={20} aria-hidden="true" /><span>Message us</span>
    </a>
  );
}

export function Foot() {
  return (
    <footer className="v-foot">
      <div className="v-wrap">
        <div className="v-foot__g">
          <div>
            <Link to="/" className="v-logo"><img className="wm wm--d" src="/brand/onesimplesite-wordmark-dark.svg" alt="OneSimpleSite" width={114} height={22} /><img className="wm wm--l" src="/brand/onesimplesite-wordmark-light.svg" alt="" width={114} height={22} /></Link>
            <p className="v-mut" style={{ marginTop: 14, maxWidth: "34ch", fontSize: 15 }}>Bespoke software and websites for small businesses. Booking, stores, back offices and the sites that sit in front of them.</p>
            <p style={{ marginTop: 14 }}><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p style={{ marginTop: 6 }}><a href={WHATSAPP.href}>WhatsApp {WHATSAPP.display}</a></p>
          </div>
          <nav aria-label="Solutions">
            <h2>Solutions</h2>
            <ul>{SOLUTIONS.map((s) => <li key={s.to}><Link to={s.to}>{s.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <ul>
              <li><Link to="/demo">Live demo</Link></li>
              <li><Link to="/work">Work</Link></li>
              <li><Link to="/how-it-works">How it works</Link></li>
              <li><Link to="/pricing">Pricing</Link></li>
              <li><Link to="/integrations">Payments &amp; SMS</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/guides">Guides</Link></li>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </nav>
          <nav aria-label="Areas and social">
            <h2>Areas</h2>
            <ul>
              {locationData.locations.map((l) => <li key={l.slug}><Link to={locationPath(l.slug)}>{l.name}</Link></li>)}
              <li><Link to="/web-design">Web design near you</Link></li>
            </ul>
            <h2 style={{ marginTop: 22 }}>Social</h2>
            <ul>{SOCIAL.map((n) => <li key={n.id}><a href={n.url} target="_blank" rel="noopener noreferrer me">{n.label}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
          </nav>
        </div>
        <div className="v-foot__co">
          <span>&copy; {new Date().getFullYear()} OneSimpleSite Ltd, registered in England and Wales, company number 17552675. Registered office: 3f Foxhill, Watford, United Kingdom, WD24 6SX.</span>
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
