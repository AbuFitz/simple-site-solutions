import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PhoneStatus } from "./showcase";
import { useEffect, useState, type ReactNode } from "react";

/** Hero artwork: a real studio screen in a browser frame, with a phone showing the store dashboard overlapping it and two alerts that belong to the frames. */
export function HeroCollage({ desk, phone }: { desk: { src: string; alt: string; w: number; h: number }; phone: { src: string; alt: string; w: number; h: number } }) {
  return (
    <div className="hc">
      <div className="hc__desk">
        <div className="sc__chrome"><i /><i /><i /><span>studio.yourshop.co.uk</span></div>
        <img src={desk.src} alt={desk.alt} width={desk.w} height={desk.h} fetchPriority="high" />
      </div>
      <div className="hc__phone ph__body">
        <div className="ph__screen">
          <PhoneStatus />
          <img src={phone.src} alt={phone.alt} width={phone.w} height={phone.h} />
        </div>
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
  const [prev, setPrev] = useState(-1);
  useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => { setPrev(v); return (v + 1) % words.length; }), 2600);
    return () => clearInterval(t);
  }, [reduce, words.length]);
  return (
    <span className="rot">
      <span className="rot__sizer">{words.reduce((a, b) => (b.length > a.length ? b : a), "")}</span>
      {words.map((w, k) => <span key={w} className={`rot__w ${k === i ? "on" : k === prev ? "out" : ""}`}>{w}</span>)}
    </span>
  );
}

type Img = { src: string; alt: string; w: number; h: number };

/** A real photograph with a framed product screen layered over it, cut off by the edges so it reads as a scene, not a screenshot. */
export function PhotoStage({ photo, desk, phone, url, tone = "dark" }: { photo: Img; desk: Img; phone?: Img; url: string; tone?: "dark" | "light" }) {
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
    </div>
  );
}
