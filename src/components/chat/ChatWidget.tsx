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
/** What the visitor is looking at, matched against the text around the middle of the screen: a short line to show and the question it asks. */
const TOPICS: { re: RegExp; label: string; ask: string }[] = [
  { re: /£189|£489|\bgrowth\b|\blaunch\b|packages?\b|what'?s included/i, label: "Which package fits?", ask: "Which package would suit my business?" },
  { re: /deposit|no-?show|reminder|diary|chair|barber|salon/i, label: "Do you take deposits?", ask: "Can customers pay a deposit when they book?" },
  { re: /\bstore\b|shopify|checkout|products?\b|commerce/i, label: "What would a store cost?", ask: "What would an online store cost?" },
  { re: /garage|mechanic|job card|estimate|invoice/i, label: "Ask about garage software", ask: "Tell me about the garage software" },
  { re: /domain|hosting|email address/i, label: "Need help with a domain?", ask: "How do I choose and connect a domain?" },
  { re: /working days|revision|how long|timeline|step \d|how it works/i, label: "How long does it take?", ask: "How long does it take from start to launch?" },
  { re: /case study|we built|the result|for .{0,30}(barbers|garage|shop)/i, label: "Want something like this?", ask: "I'd like something like this. How do I start?" },
  { re: /\?/, label: "Got a question?", ask: "I have a question" },
];
const NUDGED = "oss_sid_nudged";
const MAX_NUDGES = 3;
const GAP_MS = 30000;

/** The visible text near the middle of the viewport, climbing to the nearest section so a heading and its body count together. */
function textInView(): string {
  const y = window.innerHeight * 0.5, x = window.innerWidth / 2;
  let el = document.elementsFromPoint(x, y).find((n) => !n.closest(".sid-nudge, .sid-panel, header, .nav-wrap, .oss-cookie")) as HTMLElement | undefined;
  while (el && el.parentElement && el.innerText.length < 160 && el.tagName !== "MAIN") el = el.parentElement;
  return (el?.innerText || "").slice(0, 900);
}

export function ChatWidget() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const [consented, setConsented] = useState(hasConsent);
  const [tucked, setTucked] = useState(false);
  const [nudge, setNudge] = useState<{ label: string; ask: string } | null>(null);
  const [ask, setAsk] = useState<{ q: string; n: number } | undefined>(undefined);
  const openRef = useRef(open);
  openRef.current = open;
  const lastLabel = useRef("");
  if (nudge) lastLabel.current = nudge.label;

  /* A smart nudge. It waits until the visitor has scrolled a fair way and then paused, reads what is on screen, and offers one short
     question about it. At most three a visit, never twice for the same topic, never over a button or while someone is typing, and once
     shown it stays put for a few seconds instead of reacting to the next scroll. */
  useEffect(() => {
    if (!consented || HIDDEN.some((r) => r.test(pathname))) return;
    let shownAt = 0, count = 0, lastY = window.scrollY, idle = 0, fold = 0;
    const done = new Set<string>();
    try { const s = JSON.parse(window.sessionStorage.getItem(NUDGED) || "{}"); count = s.count || 0; shownAt = s.at || 0; (s.topics || []).forEach((x: string) => done.add(x)); } catch { /* private mode */ }
    const remember = () => { try { window.sessionStorage.setItem(NUDGED, JSON.stringify({ count, at: shownAt, topics: [...done] })); } catch { /* ignore */ } };
    const blocked = (label: string) => {
      const ae = document.activeElement as HTMLElement | null;
      if (ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName)) return true;
      const w = 90 + label.length * 8.6, h = 64, right = window.innerWidth - (window.innerWidth > 760 ? 22 : 14), bottom = window.innerHeight - (window.innerWidth > 760 ? 22 : 14);
      const box = { l: right - w, r: right, t: bottom - h, b: bottom };
      return [...document.querySelectorAll<HTMLElement>("a[href], button, input, textarea, select, [role=button]")].some((n) => {
        if (n.closest(".sid-nudge, header, .nav-wrap, footer")) return false;
        const r = n.getBoundingClientRect();
        return r.width > 0 && r.width * r.height < 60000 && r.right > box.l && r.left < box.r && r.bottom > box.t && r.top < box.b;
      });
    };
    const consider = () => {
      if (openRef.current || count >= MAX_NUDGES || Date.now() - shownAt < GAP_MS) return;
      if (Math.abs(window.scrollY - lastY) < 350) return;
      const txt = textInView();
      const topic = TOPICS.find((x) => x.re.test(txt));
      if (!topic || done.has(topic.label)) return;
      if (blocked(topic.label)) { window.clearTimeout(idle); idle = window.setTimeout(consider, 2500); return; }
      done.add(topic.label); count += 1; shownAt = Date.now(); lastY = window.scrollY; remember();
      setNudge(topic);
      window.clearTimeout(fold);
      fold = window.setTimeout(() => setNudge(null), 7000);
    };
    const onScroll = () => { window.clearTimeout(idle); idle = window.setTimeout(consider, 900 + Math.random() * 900); };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.clearTimeout(idle); window.clearTimeout(fold); window.removeEventListener("scroll", onScroll); };
  }, [pathname, consented]);
  useEffect(() => { setNudge(null); }, [pathname, open]);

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
    const o = (e: Event) => { const q = (e as CustomEvent<{ ask?: string }>).detail?.ask; if (q) setAsk({ q, n: Date.now() }); setOpen(true); setEverOpened(true); };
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
        <div className={`sid-nudge ${nudge ? "is-open" : ""} ${tucked ? "is-tucked" : ""}`} style={raised ? { bottom: 96 } : undefined}>
          <button
            ref={launcher}
            type="button"
            aria-expanded={false}
            aria-controls="sid-chat"
            aria-label="Open chat with Sid, our assistant"
            onMouseEnter={loadPanel}
            onFocus={loadPanel}
            onClick={() => {
              if (nudge) setAsk({ q: nudge.ask, n: Date.now() });
              setOpen(true);
              setEverOpened(true);
              setNudge(null);
            }}
            className="sid-nudge__b"
          >
            <span className="sid-nudge__o"><SidOrb size={42} /></span>
            <span className="sid-nudge__t" aria-hidden={!nudge}>{nudge?.label ?? lastLabel.current}</span>
          </button>
        </div>
      )}
      {(open || everOpened) && (
        <Suspense fallback={null}>
          <ChatPanel open={open} onClose={close} ask={ask} />
        </Suspense>
      )}
    </>
  );
}
