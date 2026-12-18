import { syncThemeColor } from "@/lib/theme";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, AtSign, Globe, Scissors, Store, Wrench } from "@/components/icons";

/**
 * Navigation copied from the OneSimpleCommerce site (Header.tsx): a floating glass pill, a highlight that glides between links,
 * a menu that rises out of the bar on a spring, and on phones a sheet that drops from the bar. Styles live in styles/nav.css.
 */
const ICON = { cal: Scissors, bag: Store, wrench: Wrench, globe: Globe, boxes: AtSign } as const;
const spring = { type: "spring", bounce: 0.15, duration: 0.3 } as const;

export const PRODUCT = [
  { href: "/solutions/barbers-salons", label: "Barbers and salons", note: "Online booking, diary and customer list built for the chair", icon: "cal" },
  { href: "/solutions/commerce", label: "Online stores", note: "OneSimpleCommerce: your own store and dashboard", icon: "bag" },
  { href: "/packages", label: "Websites", note: "Fixed-price sites from £189", icon: "globe" },
  { href: "/domains", label: "Domains", note: "Choose, connect and keep control of your name", icon: "boxes" },
  { href: "/solutions/garages", label: "Garages and mechanics", note: "Jobs, invoices and live tracking. Coming soon", icon: "wrench" },
] as const;
const LINKS = [{ href: "/work", label: "Work" }, { href: "/how-it-works", label: "How it works" }, { href: "/pricing", label: "Pricing" }, { href: "/contact", label: "Contact" }] as const;
const MORE = [{ href: "/about", label: "About" }, { href: "/guides", label: "Guides" }] as const;

function Wordmark() {
  return (
    <span className="logo">
      <img className="wm wm--d" src="/brand/onesimplesite-wordmark-dark.svg" alt="OneSimpleSite" width={147} height={30} />
      <img className="wm wm--l" src="/brand/onesimplesite-wordmark-light.svg" alt="" width={147} height={30} />
    </span>
  );
}

function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { setDark(document.documentElement.dataset.theme === "dark"); setReady(true); }, []);
  const flip = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    syncThemeColor(next);
    try { localStorage.setItem("oss_theme", next ? "dark" : "light"); } catch { /* storage may be blocked */ }
  };
  return (
    <button type="button" role="switch" aria-checked={dark} aria-label="Dark mode" className="tgl" onClick={flip}>
      <motion.span className="th" initial={false} animate={{ x: ready && dark ? 22 : 0 }} whileTap={{ scaleX: 1.3 }} transition={{ type: "spring", stiffness: 520, damping: 26 }}>
        {dark ? <MoonIcon /> : <SunIcon />}
      </motion.span>
    </button>
  );
}
const SunIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4" /></svg>);
const MoonIcon = () => (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" /></svg>);

export function Header() {
  const { pathname: path } = useLocation();
  const [hover, setHover] = useState<string | null>(null);
  const [menu, setMenu] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const byHover = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const openMenu = useCallback(() => { clearTimeout(timer.current); setMenu(true); }, []);
  const closeMenu = useCallback((wait = 140) => { clearTimeout(timer.current); timer.current = setTimeout(() => setMenu(false), wait); }, []);
  const focused = path === "/start";
  useEffect(() => { setMenu(false); setMobile(false); }, [path]);
  useEffect(() => { const f = () => setScrolled(window.scrollY > 10); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  useEffect(() => {
    if (!menu && !mobile) return;
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setMenu(false); if (mobile) { setMobile(false); burger.current?.focus(); } } };
    const down = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) { setMenu(false); setMobile(false); } };
    document.addEventListener("keydown", key); document.addEventListener("pointerdown", down);
    return () => { document.removeEventListener("keydown", key); document.removeEventListener("pointerdown", down); };
  }, [menu, mobile]);
  /* A scroll folds the desktop dropdown away, so it never sits over content the visitor is scrolling to. */
  useEffect(() => {
    if (!menu || mobile) return;
    const y0 = window.scrollY;
    const f = () => { if (Math.abs(window.scrollY - y0) > 12) { clearTimeout(timer.current); setMenu(false); } };
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, [menu, mobile]);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [mobile]);
  const here = (h: string) => path === h || path.startsWith(h + "/");
  const productActive = PRODUCT.some((p) => here(p.href));

  return (
    <div className="vn" ref={root}>
      <div className="nav-wrap">
        <header className="nav" ref={bar} data-scrolled={scrolled} onPointerLeave={() => setHover(null)}>
          <Link to="/" aria-label="OneSimpleSite home"><Wordmark /></Link>
          {focused ? (
            <div className="nav-r"><Link className="btn sml" to="/">Back to home</Link></div>
          ) : (
            <>
              <nav aria-label="Main">
                <ul className="links">
                  <li onPointerEnter={(e) => { setHover("product"); if (e.pointerType === "mouse") { byHover.current = true; openMenu(); } }} onPointerLeave={(e) => { if (e.pointerType === "mouse") { byHover.current = false; closeMenu(); } }}>
                    <button type="button" className="lk" aria-expanded={menu} aria-haspopup="true" aria-current={productActive ? "page" : undefined} onClick={() => { if (byHover.current) { byHover.current = false; openMenu(); } else setMenu((m) => !m); }} onFocus={() => setHover("product")}>
                      {hover === "product" && <motion.i layoutId="hl" className="hl" transition={spring} />}<span>Solutions</span><ChevronDown className="chev" size={15} aria-hidden="true" />
                    </button>
                  </li>
                  {LINKS.map((l) => (
                    <li key={l.href} onPointerEnter={() => { setHover(l.href); closeMenu(60); }}>
                      <Link to={l.href} className="lk" aria-current={here(l.href) ? "page" : undefined} onFocus={() => setHover(l.href)}>{hover === l.href && <motion.i layoutId="hl" className="hl" transition={spring} />}<span>{l.label}</span></Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <div className="nav-r">
                <div className="toggle-wrap hide-m"><ThemeToggle /></div>
                <Link className="btn sml pri hide-m" to="/contact">Talk to us <ArrowRight size={15} aria-hidden="true" /></Link>
                <Link className="btn sml pri mob-cta" to="/contact">Get started</Link>
                <button ref={burger} type="button" className="burger" aria-expanded={mobile} aria-controls="v-menu" aria-label={mobile ? "Close menu" : "Open menu"} onClick={() => setMobile((m) => !m)}><i /></button>
              </div>
              <AnimatePresence>{menu && (
                <motion.div className="menu" initial={{ opacity: 0, y: -8, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6, scale: 0.98 }} transition={spring} onPointerEnter={openMenu} onPointerLeave={(e) => { if (e.pointerType === "mouse") closeMenu(); }}>
                  <ul>{PRODUCT.map((p, i) => { const I = ICON[p.icon]; return (
                    <motion.li key={p.href} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ ...spring, delay: 0.03 * i }}>
                      <Link to={p.href} className="mi"><span className="ic" data-k={p.icon} aria-hidden="true"><I size={24} /></span><span><b>{p.label}</b><span>{p.note}</span></span></Link>
                    </motion.li>); })}</ul>
                </motion.div>)}</AnimatePresence>
              
            </>
          )}
        </header>
      </div>
      {!focused && <AnimatePresence>{mobile && (
                <>
                  <motion.div className="sheet-bk" aria-hidden="true" onPointerDown={() => setMobile(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }} />
                  <motion.div id="v-menu" className="sheet" initial={{ opacity: 0, y: -12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.98 }} transition={{ type: "spring", bounce: 0.18, duration: 0.45 }}>
                    <Link className="btn pri sheet__cta" to="/start">Tell us about your business <ArrowRight size={17} aria-hidden="true" /></Link>
                    <p className="grp">What we build</p>
                    <ul className="sheet__tiles">{PRODUCT.map((p, i) => { const I = ICON[p.icon]; return (
                      <motion.li key={p.href} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.04 * i, ...spring }}>
                        <Link to={p.href} className="tile"><span className="ic" data-k={p.icon}><I size={22} aria-hidden="true" /></span><b>{p.label}</b></Link>
                      </motion.li>); })}</ul>
                    <p className="grp">Explore</p>
                    <div className="sheet__links">{[...LINKS, ...MORE].map((l) => (<Link key={l.href} className="row" to={l.href} aria-current={here(l.href) ? "page" : undefined}>{l.label}<ArrowRight size={16} aria-hidden="true" /></Link>))}</div>
                    <div className="sheet__foot"><span className="muted">Dark mode</span><ThemeToggle /></div>
                  </motion.div>
                </>)}</AnimatePresence>}
    </div>
  );
}
