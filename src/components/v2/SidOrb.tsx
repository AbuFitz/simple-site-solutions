import { useEffect, useRef } from "react";

export type OrbState = "idle" | "happy" | "thinking" | "talking" | "curious" | "surprised" | "sad" | "sleepy";

/** Body tint and under-glow per emotion (rgb), so his colour reacts with his mood. */
const MOOD: Record<OrbState, { body: [number, number, number]; glow: [number, number, number] }> = {
  idle: { body: [211, 227, 218], glow: [79, 227, 164] },
  happy: { body: [250, 232, 150], glow: [255, 200, 70] },
  thinking: { body: [196, 204, 250], glow: [120, 110, 255] },
  talking: { body: [190, 238, 214], glow: [47, 224, 143] },
  curious: { body: [190, 232, 244], glow: [60, 200, 240] },
  surprised: { body: [252, 214, 170], glow: [255, 150, 70] },
  sad: { body: [236, 196, 190], glow: [240, 110, 100] },
  sleepy: { body: [196, 206, 202], glow: [90, 130, 120] },
};

/**
 * Sid as a small living character, built as a tiny emotion state machine on a plain canvas (no library).
 * Eyes follow the pointer, blink and glance about; the body squashes and bounces; face, mouth and colour change with mood.
 * Moods come from the `state` prop and from the visitor: hover makes him happy, a tap startles him, he nods off when ignored.
 * Reduced motion gets a still, open-eyed frame.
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
    let lastMove = performance.now(), hover = false, startleUntil = 0, jump = 0;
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
    const down = () => { startleUntil = performance.now() + 900; jump = 1; };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("keydown", key, { passive: true });
    target.addEventListener("pointerenter", enter); target.addEventListener("pointerleave", leave); target.addEventListener("pointerdown", down);

    let raf = 0, last = performance.now(), blink = 0, nextBlink = last + 2400, nextGlance = last + 4000, visible = true;
    const cur = { body: [...MOOD.idle.body], glow: [...MOOD.idle.glow] };
    const w = { happy: 0, thinking: 0, talking: 0, curious: 0, surprised: 0, sad: 0, sleepy: 0 };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; }, { threshold: 0 });
    io.observe(c);

    const capsule = (x: number, y: number, ww: number, h: number, rot: number) => {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      ctx.beginPath(); ctx.roundRect(-ww / 2, -h / 2, ww, h, ww / 2); ctx.fill(); ctx.restore();
    };
    const draw = () => {
      const now = performance.now();
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      let mood = st.current;
      if (mood === "idle") {
        if (now < startleUntil) mood = "surprised";
        else if (hover) mood = "happy";
        else if (now - lastMove > 25000) mood = "sleepy";
      }
      for (const k of Object.keys(w) as (keyof typeof w)[]) w[k] += ((mood === k ? 1 : 0) - w[k]) * Math.min(1, dt * 7);
      const tint = MOOD[mood];
      for (let i = 0; i < 3; i++) { cur.body[i] += (tint.body[i] - cur.body[i]) * Math.min(1, dt * 5); cur.glow[i] += (tint.glow[i] - cur.glow[i]) * Math.min(1, dt * 5); }
      if (now - lastMove > 2500 && now > nextGlance && mood !== "sleepy") { look.tx = (Math.random() - 0.5) * 1.4; look.ty = (Math.random() - 0.7) * 0.8; nextGlance = now + 2500 + Math.random() * 3500; }
      if (mood === "thinking") { look.tx = Math.sin(now / 900) * 0.8; look.ty = -0.7; }
      look.x += (look.tx - look.x) * Math.min(1, dt * 7); look.y += (look.ty - look.y) * Math.min(1, dt * 7);
      if (now > nextBlink) { blink = 1; nextBlink = now + 2200 + Math.random() * 3800; }
      blink = Math.max(0, blink - dt * 7);
      jump = Math.max(0, jump - dt * 2.2);
      const closed = Math.sin(Math.min(1, blink) * Math.PI);

      const bounce = Math.abs(Math.sin(now / 170)) * w.talking + Math.abs(Math.sin(now / 240)) * w.happy * 0.8;
      const bob = Math.sin(now / (w.sleepy > 0.5 ? 1900 : 1100)) * R * 0.03 - bounce * R * 0.07 - Math.sin(jump * Math.PI) * R * 0.22 + w.sad * R * 0.05;
      const sq = 1 + Math.sin(now / 170) * 0.035 * w.talking + Math.sin(jump * Math.PI) * 0.06 - w.sad * 0.03;
      const lean = w.curious * (look.x * 0.18 + 0.1) + w.thinking * Math.sin(now / 520) * 0.12 + Math.sin(now / 1500) * 0.015;

      ctx.clearRect(0, 0, size, size);
      const g = cur.glow.map(Math.round);
      const glow = ctx.createRadialGradient(R, size * 0.97, 0, R, size * 0.97, R * 0.95);
      glow.addColorStop(0, `rgba(${g},.5)`); glow.addColorStop(1, `rgba(${g},0)`);
      ctx.fillStyle = glow; ctx.fillRect(0, size * 0.55, size, size * 0.45);

      ctx.save();
      ctx.translate(R, R + bob);
      ctx.rotate(lean);
      ctx.scale(1 / sq, sq);
      const bodyR = R * 0.84;
      const b = cur.body.map(Math.round);
      const body = ctx.createRadialGradient(-bodyR * 0.3, -bodyR * 0.4, bodyR * 0.1, 0, 0, bodyR);
      body.addColorStop(0, "#ffffff"); body.addColorStop(0.7, `rgb(${Math.min(255, b[0] + 30)},${Math.min(255, b[1] + 22)},${Math.min(255, b[2] + 28)})`); body.addColorStop(1, `rgb(${b})`);
      ctx.fillStyle = body;
      ctx.beginPath(); ctx.arc(0, 0, bodyR, 0, Math.PI * 2); ctx.fill();

      const fx = look.x * bodyR * 0.34, fy = look.y * bodyR * 0.3 - w.thinking * bodyR * 0.05 + w.sad * bodyR * 0.12;
      const gap = bodyR * 0.3, ew = bodyR * 0.17, base = bodyR * 0.36;
      ctx.fillStyle = "#101513"; ctx.strokeStyle = "#101513"; ctx.lineCap = "round";
      const open = 1 - Math.max(closed, w.sleepy * 0.85, w.happy * 0.0);
      for (const side of [-1, 1]) {
        const x = fx + side * gap;
        const curiousBoost = w.curious * (side > 0 ? 0.35 : -0.1);
        if (w.happy > 0.5) { // ^ ^ eyes
          ctx.lineWidth = ew * 0.8; ctx.beginPath();
          ctx.arc(x, fy + bodyR * 0.08, ew * 1.05, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
          continue;
        }
        if (w.surprised > 0.5) { ctx.beginPath(); ctx.arc(x, fy, ew * 0.95, 0, Math.PI * 2); ctx.fill(); continue; }
        const squash = w.talking ? 0.78 + 0.22 * Math.sin(now / 170 + (side > 0 ? 1.4 : 0)) : 1;
        const h = Math.max(ew * 0.5, base * open * (1 - w.thinking * 0.5) * (1 + curiousBoost) * squash * (1 - w.sad * 0.15));
        const tilt = side * (0.22 * (1 - w.thinking) * (1 - w.sad) - 0.45 * w.thinking + 0.5 * w.sad);
        capsule(x, fy + w.sleepy * bodyR * 0.06, ew, h, tilt);
      }
      // mouth
      ctx.lineWidth = Math.max(1.5, ew * 0.55); const my = fy + bodyR * 0.38;
      if (w.happy > 0.5) { ctx.beginPath(); ctx.arc(fx, my - bodyR * 0.06, bodyR * 0.14, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); }
      else if (w.surprised > 0.5) { ctx.beginPath(); ctx.ellipse(fx, my, bodyR * 0.07, bodyR * 0.1, 0, 0, Math.PI * 2); ctx.fill(); }
      else if (w.talking > 0.5) { const o = (0.4 + 0.6 * Math.abs(Math.sin(now / 130))) * bodyR * 0.09; ctx.beginPath(); ctx.ellipse(fx, my, bodyR * 0.1, o, 0, 0, Math.PI * 2); ctx.fill(); }
      else if (w.sad > 0.5) { ctx.beginPath(); ctx.arc(fx, my + bodyR * 0.12, bodyR * 0.12, 1.15 * Math.PI, 1.85 * Math.PI); ctx.stroke(); }
      if (w.happy > 0.5 || w.surprised > 0.5) { ctx.fillStyle = "rgba(255,120,120,.28)"; for (const side of [-1, 1]) { ctx.beginPath(); ctx.ellipse(fx + side * bodyR * 0.55, fy + bodyR * 0.3, bodyR * 0.12, bodyR * 0.07, 0, 0, Math.PI * 2); ctx.fill(); } }
      ctx.restore();
      if (w.sleepy > 0.5) { ctx.fillStyle = "rgba(160,190,180,.9)"; ctx.font = `700 ${size * 0.16}px sans-serif`; const zz = (now / 900) % 1; ctx.globalAlpha = 1 - zz; ctx.fillText("z", size * 0.68 + zz * size * 0.08, size * 0.28 - zz * size * 0.12); ctx.globalAlpha = 1; }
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
