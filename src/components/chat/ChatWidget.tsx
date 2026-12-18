import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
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
/** Pages that get the full dock (orb + primary action + menu); elsewhere Sid is just the orb launcher. */
const DOCK = [/^\/$/, /^\/(packages|pricing|faq|how-it-works|demo|work)/, /^\/solutions\//];

export function ChatWidget() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const [consented, setConsented] = useState(hasConsent);
  // Scroll behaviour: full pill at rest and when scrolling up or at the bottom, a single orb while scrolling down.
  const [mini, setMini] = useState(false);
  useEffect(() => {
    let y = window.scrollY, idle = 0;
    const on = () => {
      const ny = window.scrollY, d = ny - y;
      const nearEnd = window.innerHeight + ny > document.documentElement.scrollHeight - 160;
      if (Math.abs(d) > 6) setMini(d > 0 && ny > 240 && !nearEnd);
      if (nearEnd || ny < 240) setMini(false);
      y = ny;
      window.clearTimeout(idle);
      idle = window.setTimeout(() => setMini(false), 1600);
    };
    window.addEventListener("scroll", on, { passive: true });
    return () => { window.removeEventListener("scroll", on); window.clearTimeout(idle); };
  }, []);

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
  const full = DOCK.some((r) => r.test(pathname));
  const raised = RAISED.some((r) => r.test(pathname));

  const close = () => {
    setOpen(false);
    window.setTimeout(() => launcher.current?.focus(), 0);
  };

  return (
    <>
      {!open && consented && (
        <div className={`sid-dock ${raised ? "is-raised" : ""} ${full ? "is-full" : "is-solo"}`} data-mini={mini}>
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
            }}
            className="sid-fab"
          >
            <SidOrb size={48} />
            <span className="sid-fab__t"><b>Ask Sid</b><i>Questions, prices, where to start</i></span>
          </button>
          {full && <Link to="/start" className="sid-dock__cta">Get started</Link>}
          {full && <button type="button" className="sid-dock__menu" aria-label="Open menu" onClick={() => window.dispatchEvent(new Event("oss:open-menu"))}><i /><i /><i /></button>}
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
