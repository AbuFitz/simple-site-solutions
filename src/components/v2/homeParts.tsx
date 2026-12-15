import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CalendarCheck, ShoppingBag } from "lucide-react";
import { PhoneStatus } from "./showcase";
import { useEffect, useState, type ReactNode } from "react";

/** Hero artwork: a real studio screen in a browser frame, with a phone showing the store dashboard overlapping it and two alerts that belong to the frames. */
export function HeroCollage({ desk, phone }: { desk: { src: string; alt: string; w: number; h: number }; phone: { src: string; alt: string; w: number; h: number } }) {
  const reduce = useReducedMotion();
  const drop = (delay: number, x: number) => reduce ? { initial: false as const } : { initial: { opacity: 0, y: -14, x }, animate: { opacity: 1, y: 0, x: 0 }, transition: { type: "spring" as const, bounce: 0.25, duration: 0.8, delay } };
  return (
    <div className="hc">
      <div className="hc__desk">
        <div className="sc__chrome"><i /><i /><i /><span>studio.yourshop.co.uk</span></div>
        <img src={desk.src} alt={desk.alt} width={desk.w} height={desk.h} fetchPriority="high" />
        <motion.div className="sc__alert hc__a1" role="status" {...drop(1.1, 24)}>
          <span className="sc__alert-ic"><CalendarCheck size={17} aria-hidden="true" /></span><span><b>New booking</b><small>Jamie Cole · Sat 13:00 · with Theo</small></span>
        </motion.div>
      </div>
      <div className="hc__phone ph__body">
        <div className="ph__screen">
          <PhoneStatus />
          <img src={phone.src} alt={phone.alt} width={phone.w} height={phone.h} />
        </div>
        <motion.div className="sc__alert hc__a2" role="status" {...drop(1.9, -24)}>
          <span className="sc__alert-ic"><ShoppingBag size={17} aria-hidden="true" /></span><span><b>New order · £21.15</b><small>Paid. Ready to pack.</small></span>
        </motion.div>
      </div>
    </div>
  );
}

/** One product, told at full width: words on one side, the real thing on the other. */
export function Story({ flip, eyebrow, title, lede, points, to, cta, children }: { flip?: boolean; eyebrow: string; title: ReactNode; lede: string; points: string[]; to: string; cta: string; children: ReactNode }) {
  return (
    <div className={`hs ${flip ? "hs--flip" : ""}`}>
      <div className="hs__txt">
        <span className="v-eyebrow">{eyebrow}</span>
        <h2 className="hs__h">{title}</h2>
        <p className="v-lede">{lede}</p>
        <ul className="v-list">{points.map((p) => <li key={p}><span>{p}</span></li>)}</ul>
        <p><Link className="v-btn v-btn--pri" to={to}>{cta} <ArrowRight size={16} aria-hidden="true" /></Link></p>
      </div>
      <div className="hs__vis">{children}</div>
    </div>
  );
}

/** Cycles through short identities, Shopify-style. The longest word sets the width so nothing jumps; reduced motion gets the first word only. */
export function Rotator({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(t);
  }, [reduce, words.length]);
  return (
    <span className="rot">
      <span className="rot__sizer">{words.reduce((a, b) => (b.length > a.length ? b : a), "")}</span>
      {words.map((w, k) => <span key={w} className={`rot__w ${k === i ? "on" : ""}`}>{w}</span>)}
    </span>
  );
}

type Img = { src: string; alt: string; w: number; h: number };

/** A real photograph with a framed product screen layered over it, cut off by the edges so it reads as a scene, not a screenshot. */
export function PhotoStage({ photo, desk, phone, url, chip, tone = "dark" }: { photo: Img; desk: Img; phone?: Img; url: string; chip?: { icon: ReactNode; title: string; sub: string }; tone?: "dark" | "light" }) {
  const reduce = useReducedMotion();
  return (
    <div className={`pst pst--${tone}`}>
      <img className="pst__bg" src={photo.src} alt={photo.alt} width={photo.w} height={photo.h} loading="lazy" />
      <div className="pst__desk">
        <div className="sc__chrome"><i /><i /><i /><span>{url}</span></div>
        <img src={desk.src} alt={desk.alt} width={desk.w} height={desk.h} loading="lazy" />
      </div>
      {phone && (
        <div className="pst__phone ph__body">
          <div className="ph__screen"><PhoneStatus /><img src={phone.src} alt={phone.alt} width={phone.w} height={phone.h} loading="lazy" /></div>
        </div>
      )}
      {chip && (
        <motion.div className="sc__alert pst__chip" role="status" initial={reduce ? false : { opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ type: "spring", bounce: 0.25, duration: 0.8, delay: 0.5 }}>
          <span className="sc__alert-ic">{chip.icon}</span><span><b>{chip.title}</b><small>{chip.sub}</small></span>
        </motion.div>
      )}
    </div>
  );
}
