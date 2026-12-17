import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "@/components/icons";
import { ShaderGradient } from "@/components/v2/ShaderGradient";
import { hosting, packages } from "@/data/packages";

type Tile = { k: string; t: string; d?: string };
type Plan = { id: string; tab: string; name: string; value: number; unit: string; line: string; cta: { to: string; label: string }; colors: string[]; tiles: Tile[] };

function build(): Plan[] {
  const launch = packages.find((p) => p.id === "launch")!;
  const growth = packages.find((p) => p.id === "growth")!;
  const g = growth.features;
  return [
    { id: "launch", tab: "Launch", name: launch.name, value: Number(launch.price), unit: "one-off", line: launch.summary, cta: { to: "/start?package=launch", label: "Start with Launch" }, colors: ["#2b1763", "#ff6b4a", "#ffc15a", "#ff8fb8", "#2fd08a"],
      tiles: [{ k: "Pages", t: launch.features[0].title, d: launch.features[0].text }, { k: "Build", t: "Design, copywriting and an enquiry form" }, { k: "Tracking", t: "Basic analytics setup" }, { k: "Payment", t: launch.paymentText }] },
    { id: "growth", tab: "Growth", name: growth.name, value: Number(growth.price), unit: "one-off", line: growth.summary, cta: { to: "/start?package=growth", label: "Start with Growth" }, colors: ["#1b1450", "#6a3fd8", "#e0508f", "#1fb5a4", "#2fe08f"],
      tiles: [{ k: "Pages", t: g[0].title, d: g[0].text }, { k: "Structure", t: g[1].title, d: g[1].text }, { k: "Search", t: g[2].title, d: g[2].text }, { k: "Email", t: g[3].title, d: g[3].text }] },
    { id: "care", tab: "Hosting & Care", name: hosting.name, value: Number(hosting.price), unit: "a month", line: hosting.intro, cta: { to: "/packages", label: "See what is included" }, colors: ["#070b1f", "#1f3bb0", "#29c4e0", "#7a45e0", "#26d68c"],
      tiles: hosting.features.slice(0, 4).map((t, i) => ({ k: ["Hosting", "Safety", "Changes", "Time"][i], t })) },
  ];
}

/** Counts the displayed price toward its new value so switching plans reads as one continuous movement. */
function useTween(to: number) {
  const [v, setV] = useState(to);
  const from = useRef(to);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { from.current = to; setV(to); return; }
    const a = from.current, t0 = performance.now(); let raf = 0;
    const step = (now: number) => { const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3); from.current = a + (to - a) * e; setV(Math.round(from.current)); if (k < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return v;
}

export function PlanShowcase() {
  const plans = build();
  const [id, setId] = useState(plans[0].id);
  const idx = plans.findIndex((p) => p.id === id);
  const plan = plans[idx];
  const price = useTween(plan.value);
  const tabs = useRef<HTMLDivElement>(null);
  const [thumb, setThumb] = useState({ x: 0, w: 0 });
  useLayoutEffect(() => {
    const measure = () => { const b = tabs.current?.querySelectorAll("button")[idx] as HTMLElement | undefined; if (b) setThumb({ x: b.offsetLeft, w: b.offsetWidth }); };
    measure(); window.addEventListener("resize", measure); return () => window.removeEventListener("resize", measure);
  }, [idx]);
  return (
    <section className="pls" aria-label="Plan details">
      <div className="v-wrap">
        <div className="pls__tabs" role="tablist" aria-label="Choose a plan" ref={tabs}>
          <span className="pls__thumb" style={{ transform: `translateX(${thumb.x}px)`, width: thumb.w }} aria-hidden="true" />
          {plans.map((p) => (
            <button key={p.id} role="tab" aria-selected={p.id === id} className={p.id === id ? "is-on" : ""} onClick={() => setId(p.id)} type="button">{p.tab}</button>
          ))}
        </div>
        <div className="pls__grid" role="tabpanel">
          <div className="pls__hero">
            <ShaderGradient colors={plan.colors} />
            <div className="pls__in" key={plan.id}>
              <small>{plan.name}</small>
              <div className="pls__price"><b>£{price}</b><span>{plan.unit}</span></div>
              <p>{plan.line}</p>
              <Link className="v-btn v-btn--pri" to={plan.cta.to}>{plan.cta.label} <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </div>
          <ul className="pls__tiles" key={plan.id + "t"}>
            {plan.tiles.map((x, i) => (
              <li key={x.t} style={{ animationDelay: i * 70 + "ms" }}><span className="pls__k">{x.k}</span><b>{x.t}</b>{x.d && <p>{x.d}</p>}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
