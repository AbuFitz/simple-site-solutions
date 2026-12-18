import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { SidOrb } from "@/components/v2/SidOrb";

const ChatPanel = lazy(() => import("./ChatPanel"));
const loadPanel = () => import("./ChatPanel");

// Wait until the cookie notice has been dismissed so the two never sit on top of each other.
const CONSENT_KEY = "oss_cookie_consent";
const hasConsent = () => {
  try {
    return Boolean(window.localStorage.getItem(CONSENT_KEY));
  } catch {
    return true;
  }
};

/** Pages where a floating chat would get in the way (payment, hidden onboarding, dev harness). */
const HIDDEN = [/^\/checkout\//, /^\/onboard/, /^\/__tpl/];
/** Pages with a sticky bottom action bar on phones: sit the launcher above it. */
const RAISED: RegExp[] = [];
/** The header already carries "Get started" and the menu, so Sid stays one quiet orb. On pages where a visitor is weighing something up he
 *  offers one short, page-specific line, once per visit, then folds back into the orb. */
const NUDGES: [RegExp, string][] = [
  [/^\/solutions\/barbers-salons/, "Questions about booking?"],
  [/^\/solutions\/commerce/, "What would a store cost?"],
  [/^\/solutions\/garages/, "Ask about garage software"],
  [/^\/solutions\/websites/, "Which site do I need?"],
  [/^\/packages/, "Which package fits?"],
  [/^\/pricing/, "Questions about prices?"],
  [/^\/demo/, "How does this work?"],
  [/^\/domains/, "Need help choosing?"],
  [/^\/work\/./, "Want something like this?"],
  [/^\/guides\/./, "Questions on this guide?"],
];
const NUDGED = "oss_sid_nudged";

export function ChatWidget() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const [consented, setConsented] = useState(hasConsent);
  const [tucked, setTucked] = useState(false);
  const [nudge, setNudge] = useState(false);
  const nudgeText = NUDGES.find(([re]) => re.test(pathname))?.[1];

  // The nudge appears once per page per visit: after the reader has settled in (a little scrolling, or a few seconds), and folds away on a longer scroll or after a moment.
  useEffect(() => {
    setNudge(false);
    if (!nudgeText || !consented || open) return;
    let seen: string[] = [];
    try { seen = JSON.parse(window.sessionStorage.getItem(NUDGED) || "[]"); } catch { /* private mode */ }
    if (seen.includes(pathname)) return;
    let fold = 0, shown = false;
    const show = () => {
      if (shown) return;
      shown = true;
      try { window.sessionStorage.setItem(NUDGED, JSON.stringify([...seen, pathname])); } catch { /* ignore */ }
      setNudge(true);
      fold = window.setTimeout(() => setNudge(false), 6500);
    };
    const y0 = window.scrollY;
    const onScroll = () => {
      const d = window.scrollY - y0;
      if (!shown && d > 320) show();
      else if (shown && d > 700) setNudge(false);
    };
    const t = window.setTimeout(show, 7000);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(t); window.clearTimeout(fold); window.removeEventListener("scroll", onScroll); };
  }, [pathname, nudgeText, consented, open]);

  // Tuck away while the page's own Sid section or the footer is on screen: it would only repeat them.
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".sidcta, footer"));
    if (!els.length || !("IntersectionObserver" in window)) { setTucked(false); return; }
    const seen = new Set<Element>();
    const io = new IntersectionObserver((es) => { es.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target))); setTucked(seen.size > 0); }, { threshold: 0.25 });
    const t = window.setTimeout(() => els.forEach((e) => io.observe(e)), 400);
    return () => { window.clearTimeout(t); io.disconnect(); setTucked(false); };
  }, [pathname]);

  useEffect(() => {
    const on = () => setConsented(true);
    window.addEventListener("oss-cookie-consent", on);
    return () => window.removeEventListener("oss-cookie-consent", on);
  }, []);

  useEffect(() => {
    const o = () => { setOpen(true); setEverOpened(true); };
    window.addEventListener("oss-open-chat", o);
    return () => window.removeEventListener("oss-open-chat", o);
  }, []);

  useEffect(() => {
    if (HIDDEN.some((r) => r.test(pathname))) setOpen(false);
  }, [pathname]);

  if (HIDDEN.some((r) => r.test(pathname))) return null;
  const raised = RAISED.some((r) => r.test(pathname));

  const close = () => {
    setOpen(false);
    window.setTimeout(() => launcher.current?.focus(), 0);
  };

  return (
    <>
      {!open && consented && (
        <div className={`sid-nudge ${nudge && nudgeText ? "is-open" : ""} ${tucked ? "is-tucked" : ""}`} style={raised ? { bottom: 96 } : undefined}>
          <button
            ref={launcher}
            type="button"
            aria-expanded={false}
            aria-controls="sid-chat"
            aria-label="Open chat with Sid, our assistant"
            onMouseEnter={loadPanel}
            onFocus={loadPanel}
            onClick={() => {
              setOpen(true);
              setEverOpened(true);
              setNudge(false);
            }}
            className="sid-nudge__b"
          >
            <span className="sid-nudge__o"><SidOrb size={42} /></span>
            {nudgeText && <span className="sid-nudge__t" aria-hidden={!nudge}>{nudgeText}</span>}
          </button>
        </div>
      )}
      {(open || everOpened) && (
        <Suspense fallback={null}>
          <ChatPanel open={open} onClose={close} />
        </Suspense>
      )}
    </>
  );
}
