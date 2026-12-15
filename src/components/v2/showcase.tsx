import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";

export type Shot = { src: string; label: string; alt: string; w: number; h: number };
export type Alert = { icon: React.ReactNode; title: string; sub: string };

/** Cycles an index while in view, until the visitor takes over. Honest about reduced motion: it never moves on its own then. */
function useCycle(n: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  const [manual, setManual] = useState(false);
  useEffect(() => {
    if (!inView || manual || reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % n), ms);
    return () => clearInterval(t);
  }, [inView, manual, reduce, n, ms]);
  return { ref, i, pick: (k: number) => { setManual(true); setI(k); } };
}

/** A framed product screenshot with a thumbnail rail. A notification slides in over the screen when something "happens" on it. */
export function BrowserShowcase({ shots, alerts, url }: { shots: Shot[]; alerts: Alert[]; url: string }) {
  const { ref, i, pick } = useCycle(shots.length, 6500);
  const reduce = useReducedMotion();
  const s = shots[i];
  const a = alerts[i % alerts.length];
  return (
    <div className="sc" ref={ref}>
      <div className="sc__main">
        <div className="sc__frame">
          <div className="sc__chrome"><i /><i /><i /><span>{url}</span></div>
          <div className="sc__screen">
            <AnimatePresence mode="wait" initial={false}>
              <motion.img key={s.src} src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async"
                initial={reduce ? false : { opacity: 0, scale: 1.015 }} animate={{ opacity: 1, scale: 1 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }} />
            </AnimatePresence>
            <AnimatePresence>
              <motion.div key={`${i}-alert`} className="sc__alert" role="status"
                initial={reduce ? { opacity: 1 } : { opacity: 0, x: 40, y: -8 }} animate={{ opacity: 1, x: 0, y: 0 }} exit={{ opacity: 0, x: 30 }}
                transition={{ type: "spring", bounce: 0.22, duration: 0.7, delay: reduce ? 0 : 0.9 }}>
                <span className="sc__alert-ic">{a.icon}</span><span><b>{a.title}</b><small>{a.sub}</small></span>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
        </div>
      <div className="sc__rail" role="tablist" aria-label="Screens">
        {shots.map((t, k) => (
          <button key={t.src} role="tab" aria-selected={k === i} className={k === i ? "on" : ""} onClick={() => pick(k)}>
            <img src={t.src} alt="" width={t.w} height={t.h} loading="lazy" decoding="async" /><span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/** Status bar inside the device frame: time, signal, battery. */
export function PhoneStatus() {
  return (
    <div className="ph__st" aria-hidden="true">
      <b>9:41</b>
      <span>
        <svg viewBox="0 0 18 12" width="17" height="11"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
        <svg viewBox="0 0 16 12" width="15" height="11" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="M1.5 4.2a9.5 9.5 0 0 1 13 0M3.8 6.8a6.2 6.2 0 0 1 8.4 0M6.2 9.3a3 3 0 0 1 3.6 0"/></svg>
        <svg viewBox="0 0 27 12" width="26" height="12"><rect x=".5" y=".5" width="22" height="11" rx="3.2" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="17" height="8" rx="2"/><rect x="24" y="4" width="2" height="4" rx="1" opacity=".5"/></svg>
      </span>
    </div>
  );
}

/** A phone that moves through real screens, with a push notification dropping in from the top. */
export function PhoneShowcase({ shots, push }: { shots: Shot[]; push: { app: string; title: string; sub: string } }) {
  const { ref, i, pick } = useCycle(shots.length, 4200);
  const reduce = useReducedMotion();
  const s = shots[i];
  return (
    <div className="ph" ref={ref}>
      <div className="ph__body">
        <div className="ph__screen">
          <PhoneStatus />
          <AnimatePresence mode="wait" initial={false}>
            <motion.img key={s.src} src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async"
              initial={reduce ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? undefined : { opacity: 0 }} transition={{ duration: 0.4 }} />
          </AnimatePresence>
          <AnimatePresence>
            {i === 0 && (
              <motion.div key="push" className="ph__push" role="status" initial={reduce ? { y: 0 } : { y: -110, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -110, opacity: 0 }} transition={{ type: "spring", bounce: 0.25, duration: 0.8, delay: reduce ? 0 : 1.1 }}>
                <small>{push.app} · now</small><b>{push.title}</b><span>{push.sub}</span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      <div className="ph__dots" role="tablist" aria-label="Screens">{shots.map((t, k) => <button key={t.src} role="tab" aria-selected={k === i} aria-label={t.label} className={k === i ? "on" : ""} onClick={() => pick(k)} />)}</div>
    </div>
  );
}
