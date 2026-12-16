import { useRef, useState, useEffect } from "react";
import { motion, useInView, useReducedMotion, AnimatePresence } from "framer-motion";
import { MessageSquare, CalendarX2, Check } from "@/components/icons";

/** Reminder messages that arrive in sequence, ending with a customer moving their own booking. */
export function ReminderFlow() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const steps = [
    ["Straight away", "Hi Sam, you're booked: Skin fade, Sat 13:00 with Theo."],
    ["Day before", "Reminder: Skin fade tomorrow at 13:00. Can't make it? Tap to change."],
    ["Sam taps Change", "New time chosen: Sat 14:00. The old slot is open again for someone else."],
  ];
  return (
    <div className="bv-flow" ref={ref}>
      {steps.map(([t, m], i) => (
        <motion.div key={t} className={`bv-flow__row${i === 2 ? " me" : ""}`} initial={reduce ? false : { opacity: 0, y: 16 }} animate={inView || reduce ? { opacity: 1, y: 0 } : {}} transition={{ type: "spring", bounce: 0.2, duration: 0.7, delay: reduce ? 0 : 0.2 + i * 0.7 }}>
          <small>{i === 2 ? <Check size={13} aria-hidden="true" /> : <MessageSquare size={13} aria-hidden="true" />} {t}</small><p>{m}</p>
        </motion.div>
      ))}
    </div>
  );
}

/** Two people go for the same slot; the second is told straight away and offered the next one. */
export function SlotGuard() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [taken, setTaken] = useState(false);
  useEffect(() => { if (!inView) return; const t = setTimeout(() => setTaken(true), reduce ? 0 : 900); return () => clearTimeout(t); }, [inView, reduce]);
  const slots = ["10:30", "11:00", "11:30", "12:00"];
  return (
    <div className="bv-slot" ref={ref}>
      <div className="bv-slot__grid" role="img" aria-label="Sample slots for Marcus: 11:00 is taken">
        {slots.map((s) => <span key={s} className={s === "11:00" && taken ? "x" : ""}>{s}{s === "11:00" && taken && <em>Taken</em>}</span>)}
      </div>
      <AnimatePresence>
        {taken && (
          <motion.div className="bv-slot__msg" initial={reduce ? false : { opacity: 0, y: 14, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: "spring", bounce: 0.25, duration: 0.7, delay: reduce ? 0 : 0.5 }}>
            <CalendarX2 size={18} aria-hidden="true" /><span><b>Just taken.</b> Next free with Marcus: 11:30.</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/** Chair load bars, in the manner of the studio's Today screen. */
export function ChairLoad() {
  const rows: [string, number, string][] = [["Marcus", 53, "9 booked"], ["Theo", 67, "9 booked"], ["Jonah", 38, "7 booked"]];
  return (
    <div className="bv-load" role="img" aria-label="Sample chair load for the day">
      {rows.map(([n, v, b], i) => (
        <div key={n}><p><b>{n}</b><span>{b} · {v}% full</span></p><div><motion.i initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 1, delay: i * 0.15, ease: [0.2, 0.8, 0.2, 1] }} /></div></div>
      ))}
    </div>
  );
}
