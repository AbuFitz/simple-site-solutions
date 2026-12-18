import { useEffect, useRef } from "react";

export type OrbState =
  | "idle" | "neutral" | "attentive" | "surprised" | "excited" | "happy" | "laughing" | "angry" | "sad"
  | "scared" | "suspicious" | "confused" | "curious" | "proud" | "shy" | "unimpressed" | "sleepy"
  | "thinking" | "talking";

type Eye = [number, number, number, number, number, number]; // x, y, w, h, rotation, arc (0 capsule, 1 arc up, -1 arc down), in body radii
interface Face { l: Eye; r: Eye; tint: [number, number, number] }
/** Two eyes as one cluster: centre, gap, size and a tilt each. Faces are drawn turned slightly up-left, like a flat character glancing off-frame. */
const pair = (cx: number, cy: number, gap: number, w: number, h: number, rl: number, rr: number, arc = 0, tint: [number, number, number] = [255, 255, 255], dh = 0, dy = 0): Face => ({
  l: [cx + 0.14 - gap / 2, cy + 0.12 + dy, w, h + dh, rl, arc], r: [cx + 0.14 + gap / 2, cy + 0.12 - dy, w, h - dh, rr, arc], tint,
});

/* Flat, graphic expressions: no mouth, no shading, the eyes say everything. Tint colours the body (light) or the eyes (dark). */
const FACES: Record<Exclude<OrbState, "idle" | "thinking" | "talking">, Face> = {
  neutral: pair(-0.14, -0.2, 0.56, 0.2, 0.4, 0.14, -0.14, 0, [255, 255, 255]),
  attentive: pair(-0.12, -0.2, 0.5, 0.2, 0.38, 0.1, 0.1, 0, [214, 246, 234]),
  surprised: pair(-0.14, -0.22, 0.52, 0.26, 0.3, 0, 0, 0, [208, 232, 255]),
  excited: pair(-0.16, -0.3, 0.5, 0.18, 0.54, 0.34, 0.34, 0, [190, 245, 218]),
  happy: pair(-0.18, -0.24, 0.54, 0.32, 0.18, 0.1, 0.1, 1, [196, 247, 222]),
  laughing: pair(-0.14, -0.2, 0.54, 0.32, 0.18, 0, 0, 1, [180, 244, 214]),
  angry: pair(-0.18, -0.26, 0.48, 0.17, 0.36, -0.8, 0.85, 0, [255, 205, 196]),
  sad: pair(-0.18, -0.12, 0.5, 0.16, 0.34, 0.75, -0.75, 0, [208, 218, 246]),
  scared: pair(-0.12, -0.3, 0.4, 0.15, 0.6, 0.12, -0.12, 0, [220, 224, 244]),
  suspicious: { l: [-0.42, -0.2, 0.3, 0.09, 0.08, 0], r: [0.0, -0.26, 0.17, 0.36, 0.2, 0], tint: [214, 220, 228] },
  confused: { l: [-0.42, -0.3, 0.16, 0.38, 0.95, 0], r: [-0.02, -0.18, 0.22, 0.22, 0, 0], tint: [228, 218, 246] },
  curious: { l: [-0.4, -0.24, 0.15, 0.2, 0.2, 0], r: [-0.04, -0.3, 0.26, 0.34, 0.15, 0], tint: [204, 236, 248] },
  proud: pair(-0.14, -0.3, 0.54, 0.3, 0.17, -0.12, 0.12, 1, [226, 218, 250]),
  shy: pair(-0.34, -0.06, 0.4, 0.14, 0.24, 0.3, -0.3, 0, [255, 214, 220]),
  unimpressed: pair(-0.16, -0.18, 0.5, 0.3, 0.09, 0.12, 0.12, 0, [222, 226, 224]),
  sleepy: pair(-0.16, -0.12, 0.5, 0.28, 0.07, -0.1, 0.1, 0, [206, 214, 210]),
};
const THINKING: Face = pair(-0.1, -0.52, 0.46, 0.15, 0.3, 0.7, 0.55, 0, [214, 210, 252]);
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
    const cur = { l: [...first.l] as number[], r: [...first.r] as number[], tint: [...first.tint] };
    const mw = { talk: 0 };
    const vl = [0, 0, 0, 0, 0, 0], vr = [0, 0, 0, 0, 0, 0];
    const lv = { x: 0, y: 0 };
    let prevS: OrbState = st.current, pop = 0, wig = 0, wigDir = 1, nextIdle = last + 3200, doubleBlink = 0;
    let paper = true, lumAt = 0;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(c);

    const drawEye = (e: number[], x: number, y: number, bodyR: number, closed: number, mirrorSign: number) => {
      const [dx, dy, w0, h00, rot, arc] = e; const w = w0 * 1.22, h0 = h00 * 1.22;
      const ex = x + dx * bodyR, ey = y + dy * bodyR;
      if (Math.abs(arc) > 0.5) {
        ctx.lineWidth = Math.max(1.8, bodyR * 0.15);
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
      /* Underdamped springs: shapes overshoot a little and settle, so a change of mood has weight rather than snapping. */
      const K = 230, C = 17;
      for (let i = 0; i < 6; i++) {
        vl[i] += ((face.l[i] - cur.l[i]) * K - vl[i] * C) * dt; cur.l[i] += vl[i] * dt;
        vr[i] += ((face.r[i] - cur.r[i]) * K - vr[i] * C) * dt; cur.r[i] += vr[i] * dt;
      }
      for (let i = 0; i < 3; i++) cur.tint[i] += (face.tint[i] - cur.tint[i]) * k * 0.6;
      if (s !== prevS) { prevS = s; pop = 1; blink = Math.max(blink, 0.55); wig = 1; wigDir = Math.random() > 0.5 ? 1 : -1; }
      pop = Math.max(0, pop - dt * 2.6); wig = Math.max(0, wig - dt * 1.6); doubleBlink = Math.max(0, doubleBlink - dt);
      if (now > nextIdle && s !== "sleepy" && s !== "thinking" && now - lastMove > 1800) {
        /* Small unprompted behaviours so he is never a held pose: a hop, a head wiggle, a quick double blink, a peek aside. */
        const r = Math.random();
        if (r < 0.28) jump = 0.7; else if (r < 0.55) { wig = 1; wigDir = Math.random() > 0.5 ? 1 : -1; } else if (r < 0.78) { blink = 1; doubleBlink = 0.32; } else { look.tx = (Math.random() > 0.5 ? 1 : -1) * 0.9; look.ty = -0.1; nextGlance = now + 1800; }
        nextIdle = now + 2600 + Math.random() * 3600;
      }
      if (doubleBlink > 0 && doubleBlink < 0.08 && blink < 0.2) blink = 1;
      mw.talk += ((s === "talking" ? 1 : 0) - mw.talk) * k;
      if (now > lumAt) { lumAt = now + 600; const m = getComputedStyle(c).color.match(/[\d.]+/g); if (m) paper = (0.2126 * +m[0] + 0.7152 * +m[1] + 0.0722 * +m[2]) > 140; }

      if (now - lastMove > 2500 && now > nextGlance && s !== "sleepy") { look.tx = (Math.random() - 0.5) * 1.4; look.ty = (Math.random() - 0.7) * 0.8; nextGlance = now + 2500 + Math.random() * 3500; }
      if (s === "thinking") { look.tx = Math.sin(now / 900) * 0.8; look.ty = -0.7; }
      if (s === "shy") { look.tx = -0.9; look.ty = 0.5; }
      const gx = look.tx + Math.sin(now / 1300) * 0.05, gy = look.ty + Math.sin(now / 1700 + 1) * 0.04;
      lv.x += ((gx - look.x) * 120 - lv.x * 14) * dt; lv.y += ((gy - look.y) * 120 - lv.y * 14) * dt;
      look.x += lv.x * dt; look.y += lv.y * dt;
      if (now > nextBlink) { blink = 1; nextBlink = now + 2200 + Math.random() * 3800; }
      blink = Math.max(0, blink - dt * 7);
      jump = Math.max(0, jump - dt * 2.2);
      const closed = Math.sin(Math.min(1, blink) * Math.PI) * (s === "sleepy" ? 0.2 : 1);

      const lively = (s === "excited" || s === "happy" || s === "laughing" ? 1 : 0);
      const bounce = Math.abs(Math.sin(now / 170)) * mw.talk + Math.abs(Math.sin(now / (s === "laughing" ? 110 : 240))) * lively * 0.8;
      const shiver = s === "scared" ? Math.sin(now / 35) * R * 0.012 : 0;
      const bob = Math.sin(now / (s === "sleepy" ? 1900 : 1100)) * R * 0.03 - bounce * R * 0.07 - Math.sin(jump * Math.PI) * R * 0.22 + (s === "sad" || s === "shy" ? R * 0.05 : 0);
      const breath = Math.sin(now / 900) * 0.016;
      const sq = 1 + breath + Math.sin(now / 170) * 0.05 * mw.talk + Math.sin(jump * Math.PI) * 0.07 + Math.sin(pop * Math.PI) * 0.09 + (s === "excited" ? Math.sin(now / 120) * 0.03 : 0);
      const lean = (s === "curious" || s === "confused" ? look.x * 0.14 + (s === "confused" ? -0.12 : 0.1) : 0) + (s === "thinking" ? Math.sin(now / 520) * 0.12 : 0) + (s === "proud" ? -0.05 : 0) + Math.sin(now / 1500) * 0.015 + (s === "angry" ? Math.sin(now / 60) * 0.012 : 0) + Math.sin(wig * Math.PI * 3) * wig * 0.16 * wigDir + look.x * 0.06 + mw.talk * Math.sin(now / 260) * 0.05;

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(R + shiver, R + bob);
      ctx.rotate(lean);
      ctx.scale(1 / sq, sq);
      const bodyR = R * 0.9;
      const t = cur.tint.map(Math.round);
      /* Light surroundings: ink body with tinted eyes. Dark surroundings: paper body (tinted by mood) with ink eyes. */
      ctx.fillStyle = paper ? `rgb(${t})` : "#0d1110";
      /* The body is a soft blob, not a perfect disc: its outline ripples gently, more when he talks or is excited. */
      const amp = 0.012 + 0.04 * mw.talk + 0.03 * lively + 0.02 * pop;
      const blob = () => {
        ctx.beginPath();
        for (let a = 0; a <= 48; a++) {
          const th = (a / 48) * Math.PI * 2;
          const rr = bodyR * (1 + amp * (Math.sin(th * 3 + now / 420) * 0.6 + Math.sin(th * 5 - now / 310) * 0.4 + Math.sin(th * 2 + now / 700) * 0.5));
          const x = Math.cos(th) * rr, y = Math.sin(th) * rr;
          if (a === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.closePath();
      };
      blob(); ctx.fill();

      const fx = look.x * bodyR * 0.46, fy = look.y * bodyR * 0.4 - bob * 0.15;
      const ink = paper ? "#0d1110" : `rgb(${t})`;
      ctx.fillStyle = ink; ctx.strokeStyle = ink; ctx.lineCap = "round";
      const pulse = mw.talk * 0.3 * Math.sin(now / 130) + mw.talk * 0.08 * Math.sin(now / 53);
      ctx.save(); blob(); ctx.clip();
      drawEye(cur.l.map((v, i) => (i === 3 ? v * (1 + pulse) : v)), fx, fy, bodyR, closed, -1);
      drawEye(cur.r.map((v, i) => (i === 3 ? v * (1 - pulse) : v)), fx, fy, bodyR, closed, 1);
      ctx.restore();
      ctx.restore();
      if (s === "sleepy") { ctx.fillStyle = paper ? "rgba(255,255,255,.85)" : "rgba(20,28,24,.7)"; ctx.font = `700 ${size * 0.16}px sans-serif`; const zz = (now / 900) % 1; ctx.globalAlpha = 1 - zz; ctx.fillText("z", size * 0.68 + zz * size * 0.08, size * 0.28 - zz * size * 0.12); ctx.globalAlpha = 1; }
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
