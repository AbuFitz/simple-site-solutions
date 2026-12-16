import { useEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Truck } from "@/components/icons";

/** Eight small-job widgets. Each runs once when it scrolls into view (bars grow, numbers count) and then rests. Tilt differs per widget on purpose. */

function useOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();
  return { ref, on: seen || !!reduce };
}

function Count({ to, on, pre = "", dec = 0 }: { to: number; on: boolean; pre?: string; dec?: number }) {
  const [v, setV] = useState(0);
  useEffect(() => { if (!on) return; const c = animate(0, to, { duration: 1.4, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setV(x) }); return () => c.stop(); }, [on, to]);
  return <>{pre}{v.toLocaleString("en-GB", { minimumFractionDigits: dec, maximumFractionDigits: dec })}</>;
}

function Takings({ on }: { on: boolean }) {
  const bars = [18, 34, 52, 40, 66, 88, 72, 58, 30];
  return (
    <div className="jw jw--light">
      <div className="jw__top"><span className="jw__k">Today</span><span className="jw__pill jw__pill--g">+12% on last Thursday</span></div>
      <div className="jw__big"><Count to={486} on={on} pre="£" /></div>
      <div className="jw__sub">14 bookings · 2 still to come</div>
      <div className="jw__bars" aria-hidden="true">{bars.map((h, i) => (<i key={i} style={{ ["--h" as string]: `${h}%`, ["--d" as string]: `${i * 60}ms` }} className={i === 5 ? "is-peak" : ""} />))}</div>
      <div className="jw__axis"><span>9am</span><span>1pm</span><span>5pm</span></div>
    </div>
  );
}

function Diary() {
  const cols: [string, string, [number, number, string, string][]][] = [
    ["Marcus", "#2f6bff", [[0, 2, "Skin fade", "a"], [3, 2, "Cut + beard", "b"], [6, 1, "Shape up", "a"]]],
    ["Theo", "#14a37f", [[1, 1, "Beard trim", "c"], [2, 3, "Colour", "b"], [6, 2, "Skin fade", "a"]]],
    ["Jonah", "#e7960d", [[0, 1, "Kids cut", "c"], [2, 2, "Skin fade", "a"], [5, 2, "Cut + beard", "b"]]],
  ];
  return (
    <div className="jw jw--dark">
      <div className="jw__top"><span className="jw__k">Thursday</span><span className="jw__pill">3 chairs</span></div>
      <div className="jw__cols">
        {cols.map(([n, c, ap]) => (
          <div key={n} className="jw__col">
            <b style={{ color: c }}>{n}</b>
            <div className="jw__track">{ap.map(([s, l, t, k], i) => (<span key={i} className={`jw__ap jw__ap--${k}`} style={{ top: `${s * 12.5}%`, height: `${l * 12.5 - 1.5}%` }}>{t}</span>))}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function NextUp() {
  return (
    <div className="jw jw--light">
      <div className="jw__top"><span className="jw__k">Next up</span><span className="jw__pill jw__pill--a">In 12 min</span></div>
      <div className="jw__who"><span className="jw__av" aria-hidden="true">DK</span><div><strong>Daniel K.</strong><small>Skin fade and beard</small></div></div>
      <div className="jw__note"><small>Last visit</small><p>Number 2 on the sides. Likes it short on top.</p></div>
      <div className="jw__btnrow"><span className="jw__btn jw__btn--pri"><Check size={15} aria-hidden="true" /> Mark done</span><span className="jw__btn">Then Aaron, 3:30</span></div>
    </div>
  );
}

function Fees() {
  return (
    <div className="jw jw--lime">
      <div className="jw__top"><span className="jw__k">Sale</span><span className="jw__pill jw__pill--dk">Paid</span></div>
      <div className="jw__big">£40.00</div>
      <ul className="jw__lines">
        <li><span>Platform fee</span><b>£0.00</b></li>
        <li><span>Card processing</span><b>Stripe's rate</b></li>
        <li className="is-total"><span>Goes to you</span><b>Sale less processing</b></li>
      </ul>
    </div>
  );
}

function Stock({ on }: { on: boolean }) {
  const rows: [string, string, number, string, boolean][] = [["Matte clay", "#b9c2cf", 78, "42 left", false], ["Beard oil", "#e0a458", 34, "11 left", false], ["Sea salt spray", "#7cc4b8", 9, "3 left", true], ["Comb set", "#c78fe0", 62, "28 left", false]];
  return (
    <div className="jw jw--light">
      <div className="jw__top"><span className="jw__k">Stock</span><span className="jw__pill jw__pill--r">1 running low</span></div>
      <ul className="jw__stock">{rows.map(([n, c, p, q, low]) => (
        <li key={n}><i style={{ background: c }} aria-hidden="true" /><div><span>{n}</span><em><u className={`${low ? "is-low" : ""} ${on ? "on" : ""}`} style={{ ["--w" as string]: `${p}%` }} /></em></div><b className={low ? "is-low" : ""}>{q}</b></li>
      ))}</ul>
    </div>
  );
}

function Rules() {
  const rows: [string, string, boolean][] = [["Opening hours", "Tue to Sat · 9 to 6", true], ["Lunch blocked", "1:00 to 1:45", true], ["Minimum notice", "2 hours", true], ["Cancel up to", "24 hours before", false]];
  return (
    <div className="jw jw--dark">
      <div className="jw__top"><span className="jw__k">Your rules</span><span className="jw__pill">Set once</span></div>
      <ul className="jw__rules">{rows.map(([a, b, x]) => (<li key={a}><div><span>{a}</span><small>{b}</small></div><i className={x ? "on" : ""} aria-hidden="true"><s /></i></li>))}</ul>
    </div>
  );
}

function Messages() {
  return (
    <div className="jw jw--dark">
      <div className="jw__top"><span className="jw__k">Booking confirmed</span><span className="jw__pill">Email</span></div>
      <div className="jw__thread">
        <p className="jw__msg">Your skin fade is booked. Thu 14 March, 2:30pm.</p>
        <p className="jw__msg">See you at the shop. Need to change it? Use the link below.</p>
        <p className="jw__msg jw__msg--me">Can we move to 3pm?</p>
        <p className="jw__msg jw__msg--ok"><Check size={14} aria-hidden="true" /> Moved to 3:00pm</p>
      </div>
    </div>
  );
}

function Tracking({ on }: { on: boolean }) {
  const steps: [string, string, number][] = [["Booked in", "9:05am", 2], ["Set off", "2:08pm", 2], ["Arriving", "2:20pm", 1], ["Work starts", "We update this link", 0]];
  return (
    <div className="trk">
      <div className="trk__top"><span className="trk__live"><i aria-hidden="true" />Live</span><span className="trk__url">track.yourgarage.co.uk/j/4821</span></div>
      <p className="trk__k">Your mechanic is on the way</p>
      <div className="trk__eta"><strong>2:20<em>pm</em></strong><span>About <b><Count to={12} on={on} /></b> minutes away</span></div>
      <div className="trk__rail" aria-hidden="true">
        <span className="trk__end">Garage</span>
        <div className="trk__line"><u className={on ? "on" : ""} /><i className={on ? "on" : ""} /></div>
        <span className="trk__end">You</span>
      </div>
      <ol className="trk__steps">{steps.map(([t, d, st]) => (<li key={t} className={st === 2 ? "is-done" : st === 1 ? "is-now" : ""}><b aria-hidden="true">{st === 2 && <Check size={11} />}</b><span>{t}<small>{d}</small></span></li>))}</ol>
      <p className="trk__foot">A private link for each customer. No app to install.</p>
    </div>
  );
}

const TILT: Record<string, string> = { takings: "tl", diary: "tf", "next-up": "tr", fees: "tf", stock: "tl", rules: "tf", messages: "tr", tracking: "tf" };

type Bleed = "" | "l" | "r" | "b";

/** The widget rides the scroll: it slides in from the side it bleeds off (or rises from the bottom) and settles as the tile reaches the middle of the screen. */
export function JobWidget({ slug, bleed = "" }: { slug: string; bleed?: Bleed }) {
  const { ref, on } = useOnce<HTMLDivElement>();
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center 62%"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.6 });
  const fromX = bleed === "r" ? 120 : bleed === "l" ? -120 : 0;
  const x = useTransform(p, [0, 1], [reduce ? 0 : fromX, 0]);
  const y = useTransform(p, [0, 1], [reduce ? 0 : bleed === "b" ? 140 : 60, 0]);
  // Opacity only dips slightly: a widget must never be invisible, even if a phone is slow to report scroll.
  const o = useTransform(p, [0, 0.35, 1], [reduce ? 1 : 0.55, 1, 1]);
  const w: Record<string, React.ReactNode> = { takings: <Takings on={on} />, diary: <Diary />, "next-up": <NextUp />, fees: <Fees />, stock: <Stock on={on} />, rules: <Rules />, messages: <Messages />, tracking: <Tracking on={on} /> };
  return (
    <div ref={ref} className={`jwx ${TILT[slug] ?? "tf"} ${slug === "tracking" ? "trkx" : ""} ${bleed ? `bleed-${bleed}` : ""} ${on ? "is-on" : ""}`}>
      <motion.div className="jwx__in" style={{ x, y, opacity: o }}>{w[slug] ?? null}</motion.div>
    </div>
  );
}

export function JobsGrid() {
  const tiles: [string, string, string, Bleed][] = [["takings", "Takings", "t-wide", "b"], ["diary", "Diary", "t-wide", "r"], ["next-up", "Next up", "", "l"], ["fees", "Fees", "", ""], ["stock", "Stock", "", "r"], ["rules", "Rules", "", "l"], ["tracking", "Tracking", "t-big", ""], ["messages", "Messages", "", "b"]];
  return (
    <div className="jgrid">
      {tiles.map(([slug, label, cls, bleed]) => (
        <Link key={slug} to={`/small-jobs/${slug}`} className={`jt ${cls}`}>
          <div className="jt__v"><JobWidget slug={slug} bleed={bleed} /></div>
          <span className="jt__c">{label} <ArrowRight size={16} aria-hidden="true" /></span>
        </Link>
      ))}
    </div>
  );
}

export function JobVisual({ slug }: { slug: string }) {
  return <div className="jt__v jt__v--hero"><JobWidget slug={slug} /></div>;
}
