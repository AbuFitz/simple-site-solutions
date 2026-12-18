import { useEffect, useRef } from "react";

export type OrbState =
  | "idle" | "neutral" | "attentive" | "surprised" | "excited" | "happy" | "laughing" | "angry" | "sad"
  | "scared" | "suspicious" | "confused" | "curious" | "proud" | "shy" | "unimpressed" | "sleepy"
  | "thinking" | "talking";

/** x, y, width, height, roll, top-lid cover (0..1), top-lid slant (+ = inner corner lower, as when angry), cheek lift (0..1.2, pushes the lower edge up into a smile). All in body radii. */
type Eye = [number, number, number, number, number, number, number, number];
interface Face { l: Eye; r: Eye }
/** Two eyes as one cluster: centre, gap, size, roll, then lids. Every expression is carried by the eyes alone. */
const pair = (cx: number, cy: number, gap: number, w: number, h: number, roll = 0, lid = 0, slant = 0, cheek = 0, dh = 0, dy = 0): Face => ({
  l: [cx - gap / 2, cy + dy, w, h + dh, -roll, lid, slant, cheek], r: [cx + gap / 2, cy - dy, w, h - dh, roll, lid, slant, cheek],
});

const FACES: Record<Exclude<OrbState, "idle" | "thinking" | "talking">, Face> = {
  neutral: pair(0, -0.06, 0.58, 0.22, 0.4),
  attentive: pair(0, -0.08, 0.56, 0.23, 0.46, 0.06),
  surprised: pair(0, -0.08, 0.6, 0.27, 0.54),
  excited: pair(0, -0.1, 0.6, 0.25, 0.5, 0.14, 0, 0, 0.35),
  happy: pair(0, -0.02, 0.58, 0.28, 0.36, 0.06, 0, 0, 1),
  laughing: pair(0, -0.02, 0.6, 0.3, 0.32, 0.1, 0, 0, 1.1),
  angry: pair(0, -0.04, 0.54, 0.28, 0.36, 0, 0.46, 0.62),
  sad: pair(0, 0.04, 0.54, 0.25, 0.42, 0, 0.4, -0.7),
  scared: pair(0, -0.1, 0.5, 0.18, 0.62, 0, 0, 0, 0, 0, 0.02),
  suspicious: { l: [-0.3, -0.04, 0.3, 0.3, 0, 0.5, 0.15, 0], r: [0.3, -0.07, 0.22, 0.38, 0, 0.12, 0.25, 0] },
  confused: { l: [-0.3, -0.04, 0.24, 0.36, -0.3, 0.32, 0.4, 0], r: [0.3, -0.1, 0.26, 0.44, 0, 0, 0, 0] },
  curious: { l: [-0.3, -0.04, 0.2, 0.34, -0.12, 0, 0, 0], r: [0.3, -0.12, 0.27, 0.52, 0.1, 0, 0, 0] },
  proud: pair(0, -0.08, 0.58, 0.28, 0.34, 0, 0, 0, 0.9),
  shy: pair(-0.08, 0.1, 0.5, 0.2, 0.3, 0, 0.22, -0.3),
  unimpressed: pair(0, -0.02, 0.6, 0.3, 0.3, 0, 0.52),
  sleepy: pair(0, 0.02, 0.58, 0.3, 0.3, 0, 0.7, -0.08),
};
const THINKING: Face = { l: [-0.26, -0.22, 0.22, 0.34, -0.1, 0.22, 0.25, 0], r: [0.28, -0.25, 0.24, 0.42, 0.1, 0, 0, 0] };
const resolve = (s: OrbState): Face => (s === "thinking" ? THINKING : s === "idle" || s === "talking" ? FACES.neutral : FACES[s]);

/**
 * Sid as a small living character on a plain canvas (no library). Capsule eyes morph between sixteen expressions with a
 * matching colour; eyes follow the pointer, blink and glance about; the body squashes, bounces and leans. Visitors react
 * with him: hover cheers him up, a tap startles him, three quick taps tickle him, ignoring him sends him to sleep.
 * Reduced motion gets a still face.
 */
export function SidOrb({ size = 96, state = "idle", className = "" }: { size?: number; state?: OrbState; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const st = useRef<OrbState>(state);
  st.current = state;

  useEffect(() => {
    const c = ref.current;
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = size * dpr; c.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const look = { x: 0, y: 0, tx: 0, ty: 0 };
    const R = size / 2;
    let lastMove = performance.now(), hover = false, startleUntil = 0, tickleUntil = 0, jump = 0;
    const taps: number[] = [];
    const move = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.max(1, Math.hypot(dx, dy));
      const k = Math.min(1, d / 220);
      look.tx = (dx / d) * k; look.ty = (dy / d) * k;
      lastMove = performance.now();
    };
    const key = () => { lastMove = performance.now(); };
    const target = (c.closest("button, a") as HTMLElement | null) ?? c;
    const enter = () => { hover = true; };
    const leave = () => { hover = false; };
    const down = () => {
      const n = performance.now();
      taps.push(n); while (taps.length && n - taps[0] > 1300) taps.shift();
      jump = 1;
      if (taps.length >= 3) tickleUntil = n + 2200; else startleUntil = n + 800;
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("keydown", key, { passive: true });
    target.addEventListener("pointerenter", enter); target.addEventListener("pointerleave", leave); target.addEventListener("pointerdown", down);

    let raf = 0, last = performance.now(), blink = 0, nextBlink = last + 2400, nextGlance = last + 4000, visible = true;
    const first = resolve(st.current);
    const cur = { l: [...first.l] as number[], r: [...first.r] as number[] };
    const mw = { talk: 0 };
    const vl = new Array(8).fill(0), vr = new Array(8).fill(0);
    const lv = { x: 0, y: 0 };
    let prevS: OrbState = st.current, pop = 0, wig = 0, wigDir = 1, nextIdle = last + 3200, doubleBlink = 0;
    let paper = true, lumAt = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(c);

    let bodyFill = "#fff";
    const drawEye = (e: number[], x: number, y: number, bodyR: number, closed: number, side: number) => {
      const [dx, dy, w0, h0, roll, lid, slant, cheek] = e;
      const w = Math.max(0.02, w0) * bodyR * 1.35, h = Math.max(w * 0.42, h0 * bodyR * 1.35 * (1 - closed * 0.92));
      ctx.save(); ctx.translate(x + dx * bodyR, y + dy * bodyR); ctx.rotate(roll);
      ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, w / 2); ctx.fill();
      ctx.fillStyle = bodyFill;
      /* Top lid: a straight cut across the eye, slanted so angry reads inner-down and sad reads outer-down. */
      if (lid > 0.01) {
        const sl = -side * slant;
        const y0 = -h / 2 + lid * h, pad = w * 1.2;
        ctx.beginPath(); ctx.moveTo(-pad, y0 - pad * sl); ctx.lineTo(pad, y0 + pad * sl); ctx.lineTo(pad, -h); ctx.lineTo(-pad, -h); ctx.closePath(); ctx.fill();
      }
      /* Cheek lift: an arch from below pushes the lower edge up, which turns the eye into a smiling crescent. */
      if (cheek > 0.01) { ctx.beginPath(); ctx.ellipse(0, h * (1.22 - 0.5 * cheek), w * 0.8, h * 0.62, 0, 0, Math.PI * 2); ctx.fill(); }
      ctx.restore();
    };

    const draw = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      let s = st.current;
      if (s === "idle" || s === "neutral") {
        if (now < tickleUntil) s = "laughing";
        else if (now < startleUntil) s = "surprised";
        else if (hover) s = "happy";
        else if (now - lastMove > 150000) s = "sleepy";
      }
      const face = resolve(s);
      const k = Math.min(1, dt * 9);
      /* Underdamped springs: shapes overshoot a little and settle, so a change of mood has weight rather than snapping. */
      const K = 230, C = 17;
      /* Fixed 120 Hz sub-steps keep the springs identical on 60, 90 and 120 Hz screens, with no frame-time jitter. */
      const steps = Math.max(1, Math.ceil(dt * 120)), h = dt / steps;
      for (let n = 0; n < steps; n++) for (let i = 0; i < 8; i++) {
        vl[i] += ((face.l[i] - cur.l[i]) * K - vl[i] * C) * h; cur.l[i] += vl[i] * h;
        vr[i] += ((face.r[i] - cur.r[i]) * K - vr[i] * C) * h; cur.r[i] += vr[i] * h;
      }
      if (s !== prevS) { prevS = s; pop = 1; blink = Math.max(blink, 0.55); }
      pop = Math.max(0, pop - dt * 2.6); wig = Math.max(0, wig - dt * 1.6); doubleBlink = Math.max(0, doubleBlink - dt);
      if (now > nextIdle && s !== "sleepy" && s !== "thinking") {
        /* The only unprompted behaviour is a quick double blink, so he is alive but never fidgety. */
        if (Math.random() < 0.35) { blink = 1; doubleBlink = 0.32; }
        nextIdle = now + 4200 + Math.random() * 4200;
      }
      if (doubleBlink > 0 && doubleBlink < 0.08 && blink < 0.2) blink = 1;
      mw.talk += ((s === "talking" ? 1 : 0) - mw.talk) * k;
      if (now > lumAt) { lumAt = now + 600; const m = getComputedStyle(c).color.match(/[\d.]+/g); if (m) paper = (0.2126 * +m[0] + 0.7152 * +m[1] + 0.0722 * +m[2]) > 140; }

      if (now - lastMove > 2500 && now > nextGlance && s !== "sleepy") { look.tx = (Math.random() - 0.5) * 1.4; look.ty = (Math.random() - 0.7) * 0.8; nextGlance = now + 2500 + Math.random() * 3500; }
      if (s === "thinking") { look.tx = Math.sin(now / 900) * 0.6; look.ty = -0.4; }
      if (s === "shy") { look.tx = -0.9; look.ty = 0.5; }
      const gx = look.tx + Math.sin(now / 1300) * 0.05, gy = look.ty + Math.sin(now / 1700 + 1) * 0.04;
      for (let n = 0; n < steps; n++) {
        lv.x += ((gx - look.x) * 120 - lv.x * 14) * h; lv.y += ((gy - look.y) * 120 - lv.y * 14) * h;
        look.x += lv.x * h; look.y += lv.y * h;
      }
      if (now > nextBlink) { blink = 1; nextBlink = now + 2200 + Math.random() * 3800; }
      blink = Math.max(0, blink - dt * 7);
      jump = Math.max(0, jump - dt * 2.2);
      const closed = Math.sin(Math.min(1, blink) * Math.PI) * (s === "sleepy" ? 0.2 : 1);

      const T = now / 1000;
      const breath = Math.sin(now / 900) * 0.016;
      const ab = Math.abs;
      /* Motion stays quiet: a slow breath, and one small movement per mood. The body is always a circle; mood lives in the eyes. */
      const m = { ox: 0, oy: Math.sin(T * 1.6) * 0.012, rot: 0, sx: 1 + breath, sy: 1 + breath };
      switch (s) {
        case "excited": m.oy -= ab(Math.sin(T * 7)) * 0.05; break;
        case "laughing": m.oy += Math.sin(T * 20) * 0.015; break;
        case "angry": m.ox += Math.sin(T * 44) * 0.006; break;
        case "scared": m.ox += Math.sin(T * 48) * 0.01; break;
        case "sad": m.oy += 0.04; break;
        case "sleepy": m.oy += 0.03 + Math.sin(T * 0.75) * 0.02; break;
        case "confused": m.rot += Math.sin(T * 1.7) * 0.05; break;
        case "curious": m.rot += 0.05; break;
        default: break;
      }
      if (s === "unimpressed") { const ph = (T % 7) / 7; if (ph < 0.3) { const a2 = (ph / 0.3) * Math.PI * 2; look.tx = Math.cos(a2 + Math.PI / 2) * 0.75; look.ty = Math.sin(a2 + Math.PI / 2) * 0.6 - 0.2; } else { look.tx = 0.1; look.ty = 0.2; } }
      if (s === "suspicious") { look.tx = Math.sin(T * 0.9) * 0.85; look.ty = -0.1; }
      if (s === "scared") { look.tx = Math.sin(T * 6.5) * 0.9; look.ty = Math.sin(T * 4.1) * 0.35 - 0.2; }
      if (s === "curious") { look.ty = Math.min(look.ty, -0.1); }
      if (s === "thinking") { look.tx = Math.sin(T * 1.1) * 0.6; look.ty = -0.4; }
      const lively = (s === "excited" || s === "happy" || s === "laughing" ? 1 : 0);
      const bounce = Math.abs(Math.sin(now / 170)) * mw.talk;
      const bob = Math.sin(now / (s === "sleepy" ? 1900 : 1100)) * R * 0.02 - bounce * R * 0.07 - Math.sin(jump * Math.PI) * R * 0.1 + m.oy * R;
      const sq = 1 + Math.sin(now / 170) * 0.03 * mw.talk + Math.sin(jump * Math.PI) * 0.05 + Math.sin(pop * Math.PI) * 0.06;
      const us = 1 + ((m.sx + m.sy) / 2 - 1) * 0.6;
      const lean = m.rot;

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(R + m.ox * R, R + bob);
      ctx.rotate(lean);
      ctx.scale(us * sq, us * sq);
      const bodyR = R * 0.86;
      /* Dark surroundings: white body with ink eyes. Light surroundings: ink body with white eyes. Never tinted. */
      bodyFill = paper ? "#ffffff" : "#0d1110";
      ctx.fillStyle = bodyFill;
      const blob = () => { ctx.beginPath(); ctx.arc(0, 0, bodyR, 0, Math.PI * 2); ctx.closePath(); };
      blob(); ctx.fill();

      const fx = look.x * bodyR * 0.3, fy = look.y * bodyR * 0.26;
      const ink = paper ? "#0d1110" : "#ffffff";
      ctx.fillStyle = ink; ctx.strokeStyle = ink; ctx.lineCap = "round";
      const pulse = mw.talk * 0.3 * Math.sin(now / 130) + mw.talk * 0.08 * Math.sin(now / 53);
      ctx.save(); blob(); ctx.clip();
      drawEye(cur.l.map((v, i) => (i === 3 ? v * (1 + pulse) : v)), fx, fy, bodyR, closed, -1);
      drawEye(cur.r.map((v, i) => (i === 3 ? v * (1 - pulse) : v)), fx, fy, bodyR, closed, 1);
      ctx.restore();
      ctx.restore();

      if (!reduce) raf = requestAnimationFrame(visible ? draw : wait);
    };
    const wait = () => { last = performance.now(); raf = requestAnimationFrame(visible ? draw : wait); };
    draw();
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener("pointermove", move); window.removeEventListener("keydown", key);
      target.removeEventListener("pointerenter", enter); target.removeEventListener("pointerleave", leave); target.removeEventListener("pointerdown", down);
    };
  }, [size]);

  return <canvas ref={ref} className={`sid-orb ${className}`} style={{ width: size, height: size }} aria-hidden="true" />;
}

export const EMOTIONS = Object.keys(FACES) as OrbState[];

/** How Sid feels about what was said to him (not a mirror of it: a rude message makes him sad, a question makes him keen). */
export function moodForText(t: string): OrbState | null {
  const s = t.toLowerCase();
  if (/\b(rubbish|useless|terrible|awful|stupid|hate|worst|crap)\b/.test(s)) return "sad";
  if (/\b(thanks|thank you|cheers|brilliant|great|perfect|love it|amazing|awesome|nice one)\b/.test(s)) return "proud";
  if (/\b(lol|haha|funny|joke|lmao)\b/.test(s)) return "laughing";
  if (/\b(hi|hello|hey|morning|afternoon|evening|bye|goodbye)\b/.test(s)) return "happy";
  if (/\b(cheap|price|cost|how much|expensive|£|quote|budget)\b/.test(s)) return "attentive";
  return null;
}

/** How Sid feels about his own answer: unsure when he could not help, pleased when he gave a firm answer. */
export function moodForReply(r: string): OrbState {
  if (/\b(not sure|don'?t know|can'?t find|could not find|no answer|rephrase)\b/i.test(r)) return "confused";
  if (/\b(sorry|unfortunately|can'?t|cannot)\b/i.test(r)) return "shy";
  return "happy";
}
