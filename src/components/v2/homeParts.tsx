import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { ArrowRight } from "@/components/icons";
import { PhoneFrame } from "./showcase";
import { useEffect, useState, type ReactNode } from "react";

/** Hero artwork: a real studio screen in a browser frame, with a phone showing the store dashboard overlapping it and two alerts that belong to the frames. */
export function HeroCollage({ desk, phone, url = "studio.yourshop.co.uk" }: { url?: string; desk: { src: string; alt: string; w: number; h: number }; phone: { src: string; alt: string; w: number; h: number } }) {
  return (
    <div className="hc">
      <div className="hc__desk">
        <div className="sc__chrome"><i /><i /><i /><span>{url}</span></div>
        <img src={desk.src} alt={desk.alt} width={desk.w} height={desk.h} fetchPriority="high" />
      </div>
      <PhoneFrame className="hc__pf"><img src={phone.src} alt={phone.alt} width={phone.w} height={phone.h} /></PhoneFrame>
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

/** Types short identities one letter at a time, holds, deletes and moves on. The longest word reserves the width so nothing jumps; reduced motion gets the first word only. */
export function Rotator({ words }: { words: string[] }) {
  const reduce = useReducedMotion();
  const [word, setWord] = useState(0);
  const [n, setN] = useState(reduce ? words[0].length : 0);
  const [dir, setDir] = useState<1 | -1>(1);
  useEffect(() => {
    if (reduce) return;
    const full = words[word].length;
    let delay = dir === 1 ? 85 + Math.random() * 60 : 38;
    if (dir === 1 && n === full) delay = 1700;
    if (dir === -1 && n === 0) delay = 320;
    const t = setTimeout(() => {
      if (dir === 1) { if (n < full) setN(n + 1); else setDir(-1); }
      else if (n > 0) setN(n - 1);
      else { setWord((word + 1) % words.length); setDir(1); }
    }, delay);
    return () => clearTimeout(t);
  }, [reduce, words, word, n, dir]);
  return (
    <span className="rot">
      <span className="rot__sizer">{words.reduce((a, b) => (b.length > a.length ? b : a), "")}</span>
      <span className={`rot__w on rot__type${reduce ? "" : " is-typing"}`}>{words[word].slice(0, n)}</span>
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
        <PhoneFrame className="pst__pf"><img src={phone.src} alt={phone.alt} width={phone.w} height={phone.h} loading="lazy" /></PhoneFrame>
      )}
    </div>
  );
}
