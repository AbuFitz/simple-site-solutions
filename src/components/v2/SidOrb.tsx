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
        else if (now - lastMove > 150000) s = "sleepy";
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

      const T = now / 1000;
      const breath = Math.sin(now / 900) * 0.016;
      const ab = Math.abs;
      /* Each mood has its own motion: offsets in body radii, a roll, a squash and a body shape (width, height, egg-ness). */
      const m = { ox: 0, oy: 0, rot: 0, sx: 1, sy: 1, bw: 1.03, bh: 0.98, egg: 0.05, amp: 0.022 };
      m.oy += Math.sin(T * 1.9) * 0.025; m.rot += Math.sin(T * 0.9) * 0.025; m.sx += breath; m.sy -= breath * 0.6;
      const burst = Math.max(0, Math.sin(T * 1.1)) ** 6;
      switch (s) {
        case "attentive": m.oy += Math.sin(T * 3.2) * 0.02 - 0.03; m.sy *= 1.03; m.rot += look.x * 0.06; break;
        case "surprised": m.sy *= 1.06; m.sx *= 0.96; m.oy -= 0.04 + Math.sin(T * 30) * 0.006; m.bh = 1.02; m.bw = 0.97; break;
        case "excited": m.oy -= ab(Math.sin(T * 8.5)) * 0.14; m.rot += Math.sin(T * 8.5) * 0.08; m.sy *= 1 + Math.sin(T * 17) * 0.04; m.sx *= 1 - Math.sin(T * 17) * 0.04; m.amp = 0.035; break;
        case "happy": m.oy -= ab(Math.sin(T * 4.6)) * 0.07; m.rot += Math.sin(T * 4.6) * 0.07; m.bw = 1.07; m.bh = 0.96; m.amp = 0.03; break;
        case "laughing": m.oy += Math.sin(T * 24) * 0.035 - ab(Math.sin(T * 6.5)) * 0.06; m.rot += Math.sin(T * 13) * 0.06; m.bw = 1.08; m.bh = 0.95; m.sy *= 1 + Math.sin(T * 24) * 0.03; m.amp = 0.04; break;
        case "angry": m.ox += Math.sin(T * 48) * 0.012; m.rot += Math.sin(T * 33) * 0.012; m.sx *= 1.05; m.sy *= 0.94; m.bh = 0.95; m.bw = 1.06; m.amp = 0.035; break;
        case "sad": m.oy += 0.07 + Math.sin(T * 0.9) * 0.02; m.rot += Math.sin(T * 0.8) * 0.04; m.sy *= 0.94; m.sx *= 1.02; m.oy += burst * Math.sin(T * 38) * 0.02; m.bh = 0.93; break;
        case "scared": m.ox += Math.sin(T * 52) * 0.02; m.oy += Math.sin(T * 41) * 0.012; m.sy *= 0.93; m.sx *= 0.96; m.amp = 0.04; break;
        case "suspicious": m.rot += -0.08 + Math.sin(T * 0.8) * 0.03; m.sx *= 1.05; m.sy *= 0.97; m.ox += Math.sin(T * 0.8) * 0.03; break;
        case "confused": m.rot += Math.sin(T * 1.7) * 0.14; m.ox += Math.sin(T * 1.7) * 0.03; m.bw = 0.99; break;
        case "curious": m.rot += look.x * 0.12 + 0.08; m.oy += Math.sin(T * 2.6) * 0.03 - 0.02; m.sy *= 1.04; break;
        case "proud": m.sy *= 1.06; m.sx *= 1.04; m.oy -= 0.05 + Math.sin(T * 1.4) * 0.015; m.bw = 1.0; m.bh = 1.0; break;
        case "shy": m.rot += Math.sin(T * 1.4) * 0.09; m.ox += Math.sin(T * 1.4) * 0.05 - 0.03; m.oy += 0.04; m.sy *= 0.97; break;
        case "unimpressed": m.oy += 0.05; m.sy *= 0.95; m.rot += Math.sin(T * 0.6) * 0.02; m.bw = 1.06; m.bh = 0.95; break;
        case "sleepy": m.oy += 0.06 + Math.sin(T * 0.75) * 0.05; m.rot += Math.sin(T * 0.75) * 0.1; m.sy *= 0.95; m.bh = 0.95; break;
        case "thinking": m.rot += Math.sin(T * 1.1) * 0.07; m.ox += Math.sin(T * 1.1) * 0.03; m.oy += Math.sin(T * 2.2) * 0.03; break;
        default: break;
      }
      if (s === "unimpressed") { const ph = (T % 7) / 7; if (ph < 0.3) { const a2 = (ph / 0.3) * Math.PI * 2; look.tx = Math.cos(a2 + Math.PI / 2) * 0.75; look.ty = Math.sin(a2 + Math.PI / 2) * 0.6 - 0.2; } else { look.tx = 0.1; look.ty = 0.2; } }
      if (s === "suspicious") { look.tx = Math.sin(T * 0.9) * 0.85; look.ty = -0.1; }
      if (s === "scared") { look.tx = Math.sin(T * 6.5) * 0.9; look.ty = Math.sin(T * 4.1) * 0.35 - 0.2; }
      if (s === "curious") { look.ty = Math.min(look.ty, -0.1); }
      if (s === "thinking") { look.tx = Math.sin(T * 1.1) * 0.8; look.ty = -0.7; }
      const lively = (s === "excited" || s === "happy" || s === "laughing" ? 1 : 0);
      const bounce = Math.abs(Math.sin(now / 170)) * mw.talk;
      const bob = Math.sin(now / (s === "sleepy" ? 1900 : 1100)) * R * 0.02 - bounce * R * 0.07 - Math.sin(jump * Math.PI) * R * 0.22 + m.oy * R;
      const sq = 1 + Math.sin(now / 170) * 0.05 * mw.talk + Math.sin(jump * Math.PI) * 0.07 + Math.sin(pop * Math.PI) * 0.09;
      const lean = m.rot + Math.sin(wig * Math.PI * 3) * wig * 0.16 * wigDir + look.x * 0.05 + mw.talk * Math.sin(now / 260) * 0.05;

      ctx.clearRect(0, 0, size, size);
      ctx.save();
      ctx.translate(R + m.ox * R, R + bob);
      ctx.rotate(lean);
      ctx.scale(m.sx / sq, m.sy * sq);
      const bodyR = R * 0.8;
      const t = cur.tint.map(Math.round);
      /* Light surroundings: ink body with tinted eyes. Dark surroundings: paper body (tinted by mood) with ink eyes. */
      ctx.fillStyle = paper ? `rgb(${t})` : "#0d1110";
      /* An organic body: wider than tall, a little heavier at the bottom, outline rippling gently (more when he talks or is thrilled). */
      const amp = m.amp + 0.03 * mw.talk + 0.012 * pop;
      const blob = () => {
        ctx.beginPath();
        for (let a = 0; a <= 56; a++) {
          const th = (a / 56) * Math.PI * 2;
          const rr = bodyR * (1 + amp * (Math.sin(th * 3 + now / 420) * 0.6 + Math.sin(th * 5 - now / 310) * 0.4 + Math.sin(th * 2 + now / 700) * 0.5));
          const y0 = Math.sin(th);
          const x = Math.cos(th) * rr * m.bw * (1 + m.egg * y0), y = y0 * rr * m.bh;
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
      /* Blush on shy and happy faces, inside the body. */
      if (s === "shy" || s === "happy" || s === "proud") {
        const a = (s === "shy" ? 0.5 + Math.sin(T * 2) * 0.15 : 0.22);
        ctx.fillStyle = paper ? `rgba(255,150,170,${a})` : `rgba(255,120,150,${a * 0.9})`;
        for (const sgn of [-1, 1]) { ctx.beginPath(); ctx.ellipse(sgn * bodyR * 0.62 + fx * 0.3, bodyR * 0.3, bodyR * 0.17, bodyR * 0.1, 0, 0, Math.PI * 2); ctx.fill(); }
        ctx.fillStyle = ink;
      }
      drawEye(cur.l.map((v, i) => (i === 3 ? v * (1 + pulse) : v)), fx, fy, bodyR, closed, -1);
      drawEye(cur.r.map((v, i) => (i === 3 ? v * (1 - pulse) : v)), fx, fy, bodyR, closed, 1);
      /* Tears: sad ones fall one at a time from the lower eye, happy ones spill from laughing eyes. */
      if (s === "sad" || s === "laughing") {
        ctx.fillStyle = "rgba(120,190,255,.9)";
        const drops = s === "sad" ? [[0.18, 0]] : [[-0.5, 0], [0.5, 0.5]];
        for (const [dx0, off] of drops) {
          const ph = ((T * (s === "sad" ? 0.55 : 1.3) + off) % 1);
          const sx0 = (s === "sad" ? 0.2 : dx0) * bodyR + fx, sy0 = (-0.1 + ph * 0.9) * bodyR;
          ctx.globalAlpha = Math.sin(Math.min(1, ph) * Math.PI) * 0.95;
          ctx.beginPath(); ctx.ellipse(sx0, sy0, bodyR * 0.045, bodyR * 0.075, 0, 0, Math.PI * 2); ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
      ctx.restore();
      ctx.restore();

      /* Corner extras outside the body: they punctuate a mood (question mark, sparkles, steam, sweat, thought dots, zzz). */
      const oc = paper ? "rgba(255,255,255,.92)" : "#0d1110";
      ctx.save(); ctx.translate(R, R); ctx.fillStyle = oc; ctx.strokeStyle = oc; ctx.lineCap = "round"; ctx.lineJoin = "round";
      const U = size * 0.1;
      const star = (x: number, y: number, r: number, a: number) => { ctx.globalAlpha = a; ctx.beginPath(); ctx.moveTo(x, y - r); ctx.quadraticCurveTo(x, y, x + r, y); ctx.quadraticCurveTo(x, y, x, y + r); ctx.quadraticCurveTo(x, y, x - r, y); ctx.quadraticCurveTo(x, y, x, y - r); ctx.fill(); ctx.globalAlpha = 1; };
      if (s === "confused" || s === "curious") { ctx.font = `700 ${U * 2.4}px Geist Variable, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.globalAlpha = 0.65 + Math.sin(T * 3) * 0.3; ctx.fillText("?", R * 0.74 + Math.sin(T * 2) * U * 0.2, -R * 0.62 + Math.sin(T * 3) * U * 0.3); ctx.globalAlpha = 1; }
      if (s === "surprised") { ctx.font = `800 ${U * 2.6}px Geist Variable, system-ui, sans-serif`; ctx.textAlign = "center"; ctx.globalAlpha = 0.9; ctx.fillText("!", R * 0.78, -R * 0.55 - ab(Math.sin(T * 12)) * U * 0.25); ctx.globalAlpha = 1; }
      if (s === "excited" || s === "proud" || (s === "happy" && Math.sin(T * 3) > 0.2)) {
        star(R * 0.78, -R * 0.66, U * (0.8 + Math.sin(T * 7) * 0.35), 0.5 + Math.sin(T * 7) * 0.5 > 0 ? 0.9 : 0.4);
        star(-R * 0.8, -R * 0.4, U * (0.55 + Math.sin(T * 6 + 2) * 0.3), 0.85);
        if (s === "excited") star(R * 0.82, R * 0.1, U * (0.5 + Math.sin(T * 8 + 4) * 0.3), 0.8);
      }
      if (s === "angry") for (let k = 0; k < 2; k++) { const ph = (T * 0.9 + k * 0.5) % 1; ctx.globalAlpha = (1 - ph) * 0.7; ctx.beginPath(); ctx.arc((k ? 1 : -1) * R * 0.66, -R * 0.56 - ph * U * 1.2, U * (0.5 + ph * 0.5), 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
      if (s === "scared") { const ph = (T * 0.8) % 1; ctx.fillStyle = "rgba(120,190,255,.9)"; ctx.globalAlpha = 1 - ph * 0.6; ctx.beginPath(); ctx.ellipse(R * 0.76, -R * 0.52 + ph * R * 0.3, U * 0.35, U * 0.55, 0, 0, Math.PI * 2); ctx.fill(); ctx.globalAlpha = 1; }
      if (s === "thinking") for (let k = 0; k < 3; k++) { const on = ((T * 1.6 - k * 0.35) % 3 + 3) % 3 < 1.6 ? 1 : 0.25; ctx.globalAlpha = on; ctx.beginPath(); ctx.arc(R * (0.52 + k * 0.17), -R * (0.72 + k * 0.1), U * (0.28 + k * 0.1), 0, Math.PI * 2); ctx.fill(); }
      ctx.globalAlpha = 1;
      if (s === "sleepy") { ctx.font = `700 ${U * 1.7}px sans-serif`; for (let k = 0; k < 2; k++) { const ph = ((T * 0.45 + k * 0.5) % 1); ctx.globalAlpha = Math.sin(ph * Math.PI) * 0.85; ctx.fillText("z", R * (0.62 + ph * 0.2), -R * (0.35 + ph * 0.45)); } ctx.globalAlpha = 1; }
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
