import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Truck } from "@/components/icons";

/** Eight small widgets. None of them loops: each one either runs once when it scrolls into view, follows the scroll, or waits for a tap. */


/** Each widget arrives once with a soft spring, then reacts to the pointer: a light that follows the cursor and a slight tilt. No loops, nothing to tap. */
function Card({ cls, span, innerRef, children }: { cls: string; span: "full" | "half"; innerRef?: React.RefObject<HTMLDivElement>; children: React.ReactNode }) {
  const reduce = useReducedMotion();
  const local = useRef<HTMLDivElement>(null);
  const setRef = (el: HTMLDivElement | null) => {
    (local as React.MutableRefObject<HTMLDivElement | null>).current = el;
    if (innerRef) (innerRef as React.MutableRefObject<HTMLDivElement | null>).current = el;
  };
  const move = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = local.current;
    if (!el || reduce || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`); el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--ry", `${(x - 0.5) * 7}deg`); el.style.setProperty("--rx", `${(0.5 - y) * 7}deg`);
  };
  const leave = () => { const el = local.current; if (!el) return; ["--rx", "--ry"].forEach((k) => el.style.setProperty(k, "0deg")); };
  return (
    <motion.div className={`wbx wbx--${span}`} initial={reduce ? false : { opacity: 0, y: 44, scale: 0.95 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ type: "spring", stiffness: 70, damping: 16, mass: 0.9 }}>
      <div className={cls} ref={setRef} onPointerMove={move} onPointerLeave={leave}>{children}</div>
    </motion.div>
  );
}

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
    <Card cls="wb wb-rev" span="full">
      <small>Takings today</small>
      <b><CountUp to={1284.5} prefix="£" decimals={2} /></b>
      <svg ref={ref} viewBox={`0 0 ${w} ${h + 6}`} preserveAspectRatio="none" aria-hidden="true">
        <motion.path d={`${d} L${w},${h + 6} L0,${h + 6} Z`} fill="currentColor" opacity=".1" initial={false} animate={{ opacity: inView || reduce ? 0.1 : 0 }} transition={{ delay: 0.8, duration: 0.8 }} />
        <motion.path d={d} fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" initial={false} animate={{ pathLength: inView || reduce ? 1 : 0 }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }} />
      </svg>
    </Card>
  );
}

function Diary() {
  const times = ["09:00", "09:45", "10:30", "11:15", "12:00", "12:45", "13:30", "14:15"];
  const taken = new Set(["09:00", "10:30", "12:00"]);
  return (
    <Card cls="wb wb-diary" span="full">
      <small>Thursday · Theo</small>
      <div className="wb-slots">
        {times.map((t) => (
          <div key={t} className={taken.has(t) ? "on" : ""}><span>{t}</span><em>{taken.has(t) ? "Booked" : "Free"}</em></div>
        ))}
      </div>
    </Card>
  );
}

function Next() {
  const ref = useRef<SVGCircleElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const C = 2 * Math.PI * 54;
  return (
    <Card cls="wb wb-next" span="half">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="none" stroke="currentColor" strokeOpacity=".14" strokeWidth="8" />
        <motion.circle ref={ref} cx="60" cy="60" r="54" fill="none" stroke="#3ccf94" strokeWidth="8" strokeLinecap="round" strokeDasharray={C} initial={false} animate={{ strokeDashoffset: inView || reduce ? C * 0.28 : C }} transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }} transform="rotate(-90 60 60)" />
      </svg>
      <div><small>Next up</small><b>10:30</b><span>Stefan · Hot towel shave</span></div>
    </Card>
  );
}

function Fee() {
  return (
    <Card cls="wb wb-fee" span="half">
      <small>Platform fee on your sales</small>
      <b>£0<em>.00</em></b>
      <span>You pay Stripe's rate. We take nothing on top.</span>
    </Card>
  );
}

function Rules() {
  const rows: [string, boolean][] = [["Take a deposit", true], ["Text a reminder", true], ["Block lunch", true]];
  return (
    <Card cls="wb wb-rules" span="half">
      {rows.map(([l, on]) => (
        <div key={l} className="wb-row"><span>{l}</span><span className={`wg-sw ${on ? "on" : ""}`} aria-hidden="true"><i style={{ transform: on ? "translateX(22px)" : undefined }} /></span></div>
      ))}
      <small>Rules you set once.</small>
    </Card>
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
    <Card cls="wb wb-msg" span="half" innerRef={ref}>
      <div className="im-who"><i aria-hidden="true">H</i><b>Halden &amp; Co.</b></div>
      <small className="im-ts"><b>Text Message</b> · Today 09:41</small>
      <p className="im-b" aria-label={full}>{full.slice(0, n) || "\u00a0"}<i aria-hidden="true" className={n >= full.length ? "done" : ""} /></p>
      <p className="im-b im-b--me" style={{ opacity: n >= full.length ? 1 : 0 }}>Can I move it to 14:00?</p>
      <p className="im-b" style={{ opacity: n >= full.length ? 1 : 0 }}>Done. New time 14:00, and your reminder has moved too.</p>
    </Card>
  );
}

function Stock() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const rows: [string, number, boolean][] = [["Stoneware mug", 82, false], ["Linen apron", 46, false], ["Candle, large", 12, true]];
  return (
    <Card cls="wb wb-stock" span="half" innerRef={ref}>
      <small>Stock levels</small>
      {rows.map(([n, p, low], i) => (
        <div key={n} className="wb-st"><span>{n}</span><i><motion.u className={low ? "low" : ""} initial={false} animate={{ width: inView || reduce ? `${p}%` : "0%" }} transition={{ duration: 1.1, delay: 0.15 * i, ease: [0.16, 1, 0.3, 1] }} /></i>{low && <em>3 left</em>}</div>
      ))}
    </Card>
  );
}

function Route() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "end 40%"] });
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const w = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <Card cls="wb wb-route" span="half" innerRef={ref}>
      <small>Your engineer is on the way</small>
      <div className="wb-track"><motion.u style={{ width: w }} /><motion.span style={{ left: x }}><Truck size={18} aria-hidden="true" /></motion.span></div>
      <b>14:20</b>
    </Card>
  );
}

export function WidgetBoard() {
  return (
    <div className="wbrow" id="wbrow">
      <Revenue /><Diary /><Next /><Fee /><Stock /><Rules /><Message /><Route />
    </div>
  );
}

/** The small jobs as a hairline grid: a floating widget over a dark tile, a caption underneath, each one a page of its own. */
export function JobsGrid() {
  const tiles: [string, string, React.ReactNode, string][] = [
    ["takings", "Takings", <Revenue key="r" />, "t-wide"], ["diary", "Diary", <Diary key="d" />, "t-wide"],
    ["next-up", "Next up", <Next key="n" />, ""], ["fees", "Fees", <Fee key="f" />, ""], ["stock", "Stock", <Stock key="s" />, ""],
    ["rules", "Rules", <Rules key="u" />, ""], ["messages", "Messages", <Message key="m" />, ""], ["tracking", "Tracking", <Route key="t" />, ""],
  ];
  return (
    <div className="jgrid">
      {tiles.map(([slug, label, w, cls]) => (
        <Link key={slug} to={`/small-jobs/${slug}`} className={`jt ${cls}`}>
          <div className="jt__v">{w}</div>
          <span className="jt__c">{label} <ArrowRight size={16} aria-hidden="true" /></span>
        </Link>
      ))}
    </div>
  );
}

/** The widget that belongs to a small-job page, shown floating beside its headline. */
export function JobVisual({ slug }: { slug: string }) {
  const map: Record<string, React.ReactNode> = { takings: <Revenue />, diary: <Diary />, "next-up": <Next />, fees: <Fee />, stock: <Stock />, rules: <Rules />, messages: <Message />, tracking: <Route /> };
  return <div className="jt__v jt__v--hero">{map[slug] ?? null}</div>;
}
