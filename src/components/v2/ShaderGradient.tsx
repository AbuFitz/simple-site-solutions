import { useEffect, useRef } from "react";

const flat = (cs: string[]) => cs.slice(0, 5).flatMap((c) => hex(c));

/* Flowing multicolour gradient rendered in a fragment shader (domain-warped noise).
   Pauses off-screen, renders a single still frame for reduced motion, and the parent keeps a CSS gradient as fallback. */
const VERT = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision mediump float;
uniform vec2 r;uniform float t;uniform vec3 c0,c1,c2,c3,c4;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}
void main(){
 vec2 uv=gl_FragCoord.xy/r;uv.x*=r.x/r.y;
 float s=t*.07;
 vec2 q=vec2(fbm(uv*1.4+vec2(0.,s)),fbm(uv*1.4+vec2(5.2,1.3)-s));
 vec2 w=vec2(fbm(uv*1.6+3.*q+vec2(1.7,9.2)+s*1.2),fbm(uv*1.6+3.*q+vec2(8.3,2.8)-s));
 float f=fbm(uv*1.2+3.2*w);
 vec3 col=mix(c0,c1,smoothstep(.15,.55,f));
 col=mix(col,c2,smoothstep(.35,.8,w.x));
 col=mix(col,c3,smoothstep(.4,.9,q.y)*.9);
 col=mix(col,c4,smoothstep(.55,.95,w.y*f*2.));
 col+=.05*(n(gl_FragCoord.xy*.9)-.5);
 gl_FragColor=vec4(col,1.);
}`;

function hex(s: string): [number, number, number] { const v = parseInt(s.slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; }

export function ShaderGradient({ colors }: { colors: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const target = useRef<number[]>(flat(colors));
  const redraw = useRef<(() => void) | null>(null);
  useEffect(() => { target.current = flat(colors); redraw.current?.(); }, [colors.join()]);
  useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) return;
    const mk = (type: number, src: string) => { const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); return s; };
    const pr = gl.createProgram()!; gl.attachShader(pr, mk(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, mk(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return;
    gl.useProgram(pr);
    const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    const u = (n: string) => gl.getUniformLocation(pr, n);
    const cur = target.current.slice();
    const push = () => { for (let i = 0; i < 5; i++) gl.uniform3f(u("c" + i), cur[i * 3], cur[i * 3 + 1], cur[i * 3 + 2]); };
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, visible = true, t0 = performance.now(), start = 0;
    const size = () => { const k = 0.5, w = Math.max(2, Math.round(cv.clientWidth * k)), h = Math.max(2, Math.round(cv.clientHeight * k)); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } gl.viewport(0, 0, w, h); gl.uniform2f(u("r"), w, h); };
    const draw = (ms: number) => { size(); const tg = target.current; for (let i = 0; i < 15; i++) cur[i] += (tg[i] - cur[i]) * (reduce ? 1 : 0.055); push(); gl.uniform1f(u("t"), start + ms / 1000); gl.drawArrays(gl.TRIANGLES, 0, 3); };
    const loop = (now: number) => { if (!visible) return; draw(now - t0); raf = requestAnimationFrame(loop); };
    cv.dataset.live = "1";
    redraw.current = () => { if (reduce) draw(0); };
    if (reduce) { start = 14; draw(0); } else { raf = requestAnimationFrame(loop); }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible && !reduce) { t0 = performance.now() - 0; cancelAnimationFrame(raf); raf = requestAnimationFrame(loop); } }, { threshold: 0 });
    io.observe(cv);
    const ro = new ResizeObserver(() => { if (reduce) draw(0); }); ro.observe(cv);
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); gl.getExtension("WEBGL_lose_context")?.loseContext(); };
  }, []);
  return <canvas ref={ref} className="pls__shader" aria-hidden="true" />;
}
