import { useEffect, useRef } from "react";

export type OrbState =
  | "idle" | "neutral" | "attentive" | "surprised" | "excited" | "happy" | "laughing" | "angry" | "sad"
  | "scared" | "suspicious" | "confused" | "curious" | "proud" | "shy" | "unimpressed" | "sleepy"
  | "thinking" | "talking";

type Eye = [number, number, number, number, number, number]; // x, y, width, height, rotation, arc (0 capsule, 1 happy arc, -1 smile arc), all in body radii
interface Face { l: Eye; r: Eye; mouth?: "talk" | "laugh" | "o" | "grin"; blush?: number; body: [number, number, number]; glow: [number, number, number] }
const eyes = (l: Eye, r: Eye) => ({ l, r });
const cap = (x: number, y: number, w: number, h: number, rot: number): Eye => [x, y, w, h, rot, 0];

/** Expressions modelled on the common emoji-face vocabulary: small capsule eyes carry everything, with colour reacting to mood. */
const FACES: Record<Exclude<OrbState, "idle" | "thinking" | "talking">, Face> = {
  neutral: { ...eyes(cap(-0.3, 0, 0.17, 0.36, -0.12), cap(0.3, 0, 0.17, 0.36, 0.12)), body: [211, 227, 218], glow: [79, 227, 164] },
  attentive: { ...eyes(cap(-0.28, 0, 0.21, 0.27, 0), cap(0.28, -0.05, 0.21, 0.27, 0)), body: [205, 232, 226], glow: [79, 227, 190] },
  surprised: { ...eyes(cap(-0.27, 0, 0.25, 0.36, 0), cap(0.27, 0, 0.25, 0.36, 0)), mouth: "o", body: [214, 236, 246], glow: [90, 190, 255] },
  excited: { ...eyes(cap(-0.34, -0.05, 0.17, 0.44, -0.2), cap(0.34, -0.05, 0.17, 0.44, 0.2)), mouth: "grin", blush: 0.8, body: [196, 246, 222], glow: [47, 224, 143] },
  happy: { l: [-0.3, 0.04, 0.3, 0.14, 0, 1], r: [0.3, 0.04, 0.3, 0.14, 0, 1], blush: 1, body: [206, 244, 226], glow: [79, 227, 164] },
  laughing: { l: [-0.3, 0.02, 0.3, 0.14, 0.5, -1], r: [0.3, 0.02, 0.3, 0.14, -0.5, -1], mouth: "laugh", blush: 1, body: [200, 246, 224], glow: [47, 224, 143] },
  angry: { ...eyes(cap(-0.3, 0.02, 0.17, 0.3, -0.62), cap(0.3, 0.02, 0.17, 0.3, 0.62)), body: [240, 190, 176], glow: [255, 90, 70] },
  sad: { ...eyes(cap(-0.3, 0.1, 0.17, 0.3, 0.5), cap(0.3, 0.1, 0.17, 0.3, -0.5)), body: [200, 212, 236], glow: [110, 140, 230] },
  scared: { ...eyes(cap(-0.2, -0.04, 0.2, 0.46, 0.1), cap(0.2, -0.04, 0.2, 0.46, -0.1)), body: [214, 222, 238], glow: [150, 150, 240] },
  suspicious: { ...eyes(cap(-0.3, 0.02, 0.3, 0.09, 0.05), cap(0.3, 0, 0.17, 0.3, 0.1)), body: [205, 214, 224], glow: [120, 130, 160] },
  confused: { ...eyes(cap(-0.3, -0.03, 0.17, 0.32, -0.55), cap(0.3, 0.05, 0.2, 0.2, 0)), body: [226, 214, 240], glow: [170, 120, 240] },
  curious: { ...eyes(cap(-0.29, 0.02, 0.17, 0.28, -0.1), cap(0.3, -0.03, 0.2, 0.46, 0.14)), body: [190, 232, 244], glow: [60, 200, 240] },
  proud: { l: [-0.3, -0.04, 0.28, 0.14, 0, 1], r: [0.3, -0.04, 0.28, 0.14, 0, 1], blush: 0.5, body: [222, 218, 246], glow: [150, 130, 240] },
  shy: { ...eyes(cap(-0.3, 0.1, 0.15, 0.22, 0.2), cap(0.3, 0.1, 0.15, 0.22, -0.2)), blush: 1.2, body: [250, 214, 214], glow: [255, 130, 150] },
  unimpressed: { ...eyes(cap(-0.3, 0.02, 0.3, 0.09, 0), cap(0.3, 0.02, 0.3, 0.09, 0)), body: [208, 214, 212], glow: [120, 140, 130] },
  sleepy: { ...eyes(cap(-0.3, 0.07, 0.27, 0.07, 0.12), cap(0.3, 0.07, 0.27, 0.07, -0.12)), body: [196, 206, 202], glow: [90, 130, 120] },
};
const THINKING: Face = { ...eyes(cap(-0.28, -0.1, 0.15, 0.26, -0.5), cap(0.28, -0.1, 0.15, 0.26, 0.5)), body: [196, 204, 250], glow: [120, 110, 255] };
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
    const cur = { l: [...first.l] as number[], r: [...first.r] as number[], body: [...first.body], glow: [...first.glow], blush: 0 };
    const mw = { talk: 0, laugh: 0, o: 0, grin: 0 };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(c);

    const drawEye = (e: number[], x: number, y: number, bodyR: number, closed: number, mirrorSign: number) => {
      const [dx, dy, w, h0, rot, arc] = e;
      const ex = x + dx * bodyR, ey = y + dy * bodyR;
      if (Math.abs(arc) > 0.5) {
        ctx.lineWidth = Math.max(1.6, bodyR * 0.13);
        ctx.beginPath();
        const r = (w * bodyR) / 2;
        if (arc > 0) ctx.arc(ex, ey + r * 0.45, r, Math.PI * 1.12, Math.PI * 1.88); else ctx.arc(ex, ey - r * 0.45, r, Math.PI * 0.12, Math.PI * 0.88);
        ctx.stroke();
        return;
      }
      const ww = w * bodyR, hh = Math.max(ww * 0.5, h0 * bodyR * (1 - closed * 0.9));
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(rot); void mirrorSign;
      ctx.beginPath(); ctx.roundRect(-ww / 2, -hh / 2, ww, hh, ww / 2); ctx.fill(); ctx.restore();
    };

    const draw = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      let s = st.current;
      if (s === "idle" || s === "neutral") {
        if (now < tickleUntil) s = "laughing";
        else if (now < startleUntil) s = "surprised";
        else if (hover) s = "happy";
        else if (now - lastMove > 25000) s = "sleepy";
      }
      const face = resolve(s);
      const k = Math.min(1, dt * 9);
      for (let i = 0; i < 6; i++) { cur.l[i] += (face.l[i] - cur.l[i]) * k; cur.r[i] += (face.r[i] - cur.r[i]) * k; }
      for (let i = 0; i < 3; i++) { cur.body[i] += (face.body[i] - cur.body[i]) * k * 0.6; cur.glow[i] += (face.glow[i] - cur.glow[i]) * k * 0.6; }
      cur.blush += ((face.blush ?? 0) - cur.blush) * k;
      const want = { talk: s === "talking" ? 1 : 0, laugh: face.mouth === "laugh" ? 1 : 0, o: face.mouth === "o" ? 1 : 0, grin: face.mouth === "grin" ? 1 : 0 };
      for (const m of Object.keys(mw) as (keyof typeof mw)[]) mw[m] += (want[m] - mw[m]) * k;

      if (now - lastMove > 2500 && now > nextGlance && s !== "sleepy") { look.tx = (Math.random() - 0.5) * 1.4; look.ty = (Math.random() - 0.7) * 0.8; nextGlance = now + 2500 + Math.random() * 3500; }
      if (s === "thinking") { look.tx = Math.sin(now / 900) * 0.8; look.ty = -0.7; }
      if (s === "shy") { look.tx = -0.9; look.ty = 0.5; }
      look.x += (look.tx - look.x) * Math.min(1, dt * 7); look.y += (look.ty - look.y) * Math.min(1, dt * 7);
      if (now > nextBlink) { blink = 1; nextBlink = now + 2200 + Math.random() * 3800; }
      blink = Math.max(0, blink - dt * 7);
      jump = Math.max(0, jump - dt * 2.2);
      const closed = Math.sin(Math.min(1, blink) * Math.PI) * (s === "sleepy" ? 0.2 : 1);

      const lively = (s === "excited" || s === "happy" || s === "laughing" ? 1 : 0);
      const bounce = Math.abs(Math.sin(now / 170)) * mw.talk + Math.abs(Math.sin(now / (s === "laughing" ? 110 : 240))) * lively * 0.8;
      const shiver = s === "scared" ? Math.sin(now / 35) * R * 0.012 : 0;
      const bob = Math.sin(now / (s === "sleepy" ? 1900 : 1100)) * R * 0.03 - bounce * R * 0.07 - Math.sin(jump * Math.PI) * R * 0.22 + (s === "sad" || s === "shy" ? R * 0.05 : 0);
      const sq = 1 + Math.sin(now / 170) * 0.035 * mw.talk + Math.sin(jump * Math.PI) * 0.06 + (s === "excited" ? Math.sin(now / 120) * 0.025 : 0);
      const lean = (s === "curious" || s === "confused" ? look.x * 0.14 + (s === "confused" ? -0.12 : 0.1) : 0) + (s === "thinking" ? Math.sin(now / 520) * 0.12 : 0) + (s === "proud" ? -0.05 : 0) + Math.sin(now / 1500) * 0.015 + (s === "angry" ? Math.sin(now / 60) * 0.012 : 0);

      ctx.clearRect(0, 0, size, size);
      const g = cur.glow.map(Math.round);
      const glow = ctx.createRadialGradient(R, size * 0.97, 0, R, size * 0.97, R * 0.95);
      glow.addColorStop(0, `rgba(${g},.5)`); glow.addColorStop(1, `rgba(${g},0)`);
      ctx.fillStyle = glow; ctx.fillRect(0, size * 0.55, size, size * 0.45);

      ctx.save();
      ctx.translate(R + shiver, R + bob);
      ctx.rotate(lean);
      ctx.scale(1 / sq, sq);
      const bodyR = R * 0.84;
      const b = cur.body.map(Math.round);
      const body = ctx.createRadialGradient(-bodyR * 0.3, -bodyR * 0.4, bodyR * 0.1, 0, 0, bodyR);
      body.addColorStop(0, "#ffffff"); body.addColorStop(0.7, `rgb(${Math.min(255, b[0] + 30)},${Math.min(255, b[1] + 22)},${Math.min(255, b[2] + 28)})`); body.addColorStop(1, `rgb(${b})`);
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.arc(0, 0, bodyR, 0, Math.PI * 2); ctx.fill();

      const fx = look.x * bodyR * 0.34, fy = look.y * bodyR * 0.3 + (s === "proud" ? -bodyR * 0.08 : 0);
      ctx.fillStyle = "#101513"; ctx.strokeStyle = "#101513"; ctx.lineCap = "round";
      const talkSquash = mw.talk * (0.15 * Math.sin(now / 170));
      drawEye(cur.l.map((v, i) => (i === 3 ? v * (1 + talkSquash) : v)), fx, fy, bodyR, closed, -1);
      drawEye(cur.r.map((v, i) => (i === 3 ? v * (1 - talkSquash) : v)), fx, fy, bodyR, closed, 1);

      const my = fy + bodyR * 0.42;
      ctx.lineWidth = Math.max(1.5, bodyR * 0.09);
      if (mw.talk > 0.4) { const o = (0.4 + 0.6 * Math.abs(Math.sin(now / 130))) * bodyR * 0.09; ctx.globalAlpha = mw.talk; ctx.beginPath(); ctx.ellipse(fx, my, bodyR * 0.1, o, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
      if (mw.o > 0.4) { ctx.globalAlpha = mw.o; ctx.beginPath(); ctx.ellipse(fx, my, bodyR * 0.07, bodyR * 0.1, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
      if (mw.laugh > 0.4 || mw.grin > 0.4) { const a = Math.max(mw.laugh, mw.grin); const open = mw.laugh > 0.4 ? 0.5 + 0.5 * Math.abs(Math.sin(now / 110)) : 0.55; ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(fx - bodyR * 0.2, my - bodyR * 0.04); ctx.quadraticCurveTo(fx, my + bodyR * 0.3 * open, fx + bodyR * 0.2, my - bodyR * 0.04); ctx.closePath(); ctx.fill(); ctx.globalAlpha = 1; }
      if (cur.blush > 0.05) { ctx.fillStyle = `rgba(255,110,120,${Math.min(0.4, cur.blush * 0.3)})`; for (const side of [-1, 1]) { ctx.beginPath(); ctx.ellipse(fx + side * bodyR * 0.58, fy + bodyR * 0.3, bodyR * 0.13, bodyR * 0.075, 0, 0, Math.PI * 2); ctx.fill(); } }
      ctx.restore();
      if (s === "sleepy") { ctx.fillStyle = "rgba(160,190,180,.9)"; ctx.font = `700 ${size * 0.16}px sans-serif`; const zz = (now / 900) % 1; ctx.globalAlpha = 1 - zz; ctx.fillText("z", size * 0.68 + zz * size * 0.08, size * 0.28 - zz * size * 0.12); ctx.globalAlpha = 1; }
      ctx.strokeStyle = "rgba(11,15,13,.12)"; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.arc(R, R + bob, R * 0.84, 0, Math.PI * 2); ctx.stroke();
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

/** A mood for a visitor's message, so Sid reacts to what was said. */
export function moodForText(t: string): OrbState | null {
  const s = t.toLowerCase();
  if (/\b(thanks|thank you|cheers|brilliant|great|perfect|love it|amazing|awesome)\b/.test(s)) return "excited";
  if (/\b(lol|haha|funny|joke)\b/.test(s)) return "laughing";
  if (/\b(confus|don't understand|dont understand|what do you mean|not sure)\b/.test(s)) return "confused";
  if (/\b(rubbish|useless|terrible|awful|stupid|hate)\b/.test(s)) return "sad";
  if (/\b(cheap|price|cost|how much|expensive|£)\b/.test(s)) return "attentive";
  if (/\b(really|sure\?|prove|guarantee)\b/.test(s)) return "suspicious";
  if (/\b(hi|hello|hey)\b/.test(s)) return "happy";
  return null;
}
