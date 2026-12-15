import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Check, Truck } from "lucide-react";

/** Eight small widgets. None of them loops: each one either runs once when it scrolls into view, follows the scroll, or waits for a tap. */

function CountUp({ to, prefix = "", decimals = 0 }: { to: number; prefix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const v = useMotionValue(reduce ? to : 0);
  const [txt, setTxt] = useState(reduce ? to.toFixed(decimals) : (0).toFixed(decimals));
  useEffect(() => v.on("change", (n) => setTxt(n.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }))), [v, decimals]);
  useEffect(() => { if (inView && !reduce) { const c = animate(v, to, { duration: 1.6, ease: [0.16, 1, 0.3, 1] }); return () => c.stop(); } }, [inView, reduce, to, v]);
  return <span ref={ref}>{prefix}{txt}</span>;
}

function Revenue() {
  const ref = useRef<SVGSVGElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const pts = [8, 14, 11, 19, 16, 26, 22, 31, 29, 40, 36, 48];
  const w = 300, h = 84;
  const d = pts.map((p, i) => `${i ? "L" : "M"}${(i / (pts.length - 1)) * w},${h - (p / 52) * h}`).join(" ");
  return (
    <div className="wb wb-rev">
      <small>Takings today</small>
      <b><CountUp to={1284.5} prefix="£" decimals={2} /></b>
      <svg ref={ref} viewBox={`0 0 ${w} ${h + 6}`} preserveAspectRatio="none" aria-hidden="true">
        <motion.path d={`${d} L${w},${h + 6} L0,${h + 6} Z`} fill="currentColor" opacity=".1" initial={false} animate={{ opacity: inView || reduce ? 0.1 : 0 }} transition={{ delay: 0.8, duration: 0.8 }} />
        <motion.path d={d} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" initial={false} animate={{ pathLength: inView || reduce ? 1 : 0 }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} />
      </svg>
    </div>
  );
}

function Diary() {
  const times = ["09:00", "09:45", "10:30", "11:15", "12:00", "12:45", "13:30", "14:15"];
  const [taken, setTaken] = useState<Record<string, boolean>>({ "09:00": true, "10:30": true, "12:00": true });
  return (
    <div className="wb wb-diary">
      <small>Thursday · Theo · tap a slot</small>
      <div className="wb-slots">
        {times.map((t) => (
          <button key={t} type="button" aria-pressed={!!taken[t]} className={taken[t] ? "on" : ""} onClick={() => setTaken((s) => ({ ...s, [t]: !s[t] }))}>
            <span>{t}</span><em>{taken[t] ? "Booked" : "Free"}</em>
          </button>
        ))}
      </div>
    </div>
  );
}

function Next() {
  const ref = useRef<SVGCircleElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const C = 2 * Math.PI * 54;
  return (
    <div className="wb wb-next">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeOpacity=".14" strokeWidth="8" />
        <motion.circle ref={ref} cx="60" cy="60" r="54" fill="none" stroke="#3ccf94" strokeWidth="8" strokeLinecap="round" strokeDasharray={C} initial={false} animate={{ strokeDashoffset: inView || reduce ? C * 0.28 : C }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} transform="rotate(-90 60 60)" />
      </svg>
      <div><small>Next up</small><b>10:30</b><span>Stefan · Hot towel shave</span></div>
    </div>
  );
}

function Fee() {
  return (
    <div className="wb wb-fee">
      <small>Platform fee on your sales</small>
      <b>£0<em>.00</em></b>
      <span>You pay Stripe's rate. We take nothing on top.</span>
    </div>
  );
}

function Rules() {
  const [s, setS] = useState({ dep: true, sms: false, lunch: true });
  const rows: [keyof typeof s, string][] = [["dep", "Take a deposit"], ["sms", "Text a reminder"], ["lunch", "Block lunch"]];
  return (
    <div className="wb wb-rules">
      {rows.map(([k, l]) => (
        <button key={k} type="button" role="switch" aria-checked={s[k]} onClick={() => setS((v) => ({ ...v, [k]: !v[k] }))} className="wb-row">
          <span>{l}</span>
          <span className={`wg-sw ${s[k] ? "on" : ""}`} aria-hidden="true"><motion.i animate={{ x: s[k] ? 22 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 28 }} /></span>
        </button>
      ))}
      <small>Rules you set once. Try them.</small>
    </div>
  );
}

function Message() {
  const full = "Hi Sam, you are booked: Skin fade, Sat 13:00 with Theo.";
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? full.length : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    let i = 0;
    const t = setInterval(() => { i += 1; setN(i); if (i >= full.length) clearInterval(t); }, 38);
    return () => clearInterval(t);
  }, [inView, reduce]);
  return (
    <div className="wb wb-msg" ref={ref}>
      <small>Text message</small>
      <p aria-label={full}>{full.slice(0, n)}<i aria-hidden="true" className={n >= full.length ? "done" : ""} /></p>
      <span style={{ opacity: n >= full.length ? 0.8 : 0 }}><Check size={14} aria-hidden="true" /> Delivered</span>
    </div>
  );
}

function Stock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const rows: [string, number, boolean][] = [["Stoneware mug", 82, false], ["Linen apron", 46, false], ["Candle, large", 12, true]];
  return (
    <div className="wb wb-stock" ref={ref}>
      <small>Stock levels</small>
      {rows.map(([n, p, low], i) => (
        <div key={n} className="wb-st"><span>{n}</span><i><motion.u className={low ? "low" : ""} initial={false} animate={{ width: inView || reduce ? `${p}%` : "0%" }} transition={{ duration: 1.1, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }} /></i>{low && <em>3 left</em>}</div>
      ))}
    </div>
  );
}

function Route() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "end 40%"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <div className="wb wb-route" ref={ref}>
      <small>Your engineer is on the way</small>
      <div className="wb-track"><motion.u style={{ width: w }} /><motion.span style={{ left: x }}><Truck size={18} aria-hidden="true" /></motion.span></div>
      <b>14:20</b>
    </div>
  );
}

export function WidgetBoard() {
  return (
    <div className="wbd">
      <Revenue /><Diary /><Next /><Fee /><Stock /><Rules /><Message /><Route />
    </div>
  );
}
