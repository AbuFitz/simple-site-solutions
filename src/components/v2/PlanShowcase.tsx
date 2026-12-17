import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check } from "@/components/icons";
import { ShaderGradient } from "@/components/v2/ShaderGradient";
import { hosting, packages } from "@/data/packages";

type Plan = { id: string; tab: string; name: string; price: string; unit: string; line: string; cta: { to: string; label: string }; tint: string; colors: string[]; tiles: { t: string; d?: string }[] };

function build(): Plan[] {
  const launch = packages.find((p) => p.id === "launch")!;
  const growth = packages.find((p) => p.id === "growth")!;
  const take = (f: { title: string; text?: string }[]) => f.slice(0, 4).map((x) => ({ t: x.title, d: x.text }));
  return [
    { id: "launch", tab: "Launch", name: launch.name, price: "£" + launch.price, unit: "one-off", line: launch.summary, cta: { to: "/start?package=launch", label: "Start with Launch" }, tint: "sand", colors: ["#2b1763","#ff6b4a","#ffc15a","#ff8fb8","#2fd08a"], tiles: [...take(launch.features), { t: "Design, copywriting and an enquiry form" }, { t: "Basic analytics setup" }, { t: launch.paymentText }] },
    { id: "growth", tab: "Growth", name: growth.name, price: "£" + growth.price, unit: "one-off", line: growth.summary, cta: { to: "/start?package=growth", label: "Start with Growth" }, tint: "sage", colors: ["#1b1450","#6a3fd8","#e0508f","#1fb5a4","#2fe08f"], tiles: take(growth.features) },
    { id: "care", tab: "Hosting & Care", name: hosting.name, price: "£" + hosting.price, unit: "a month", line: hosting.intro, cta: { to: "/packages", label: "See what is included" }, tint: "ink", colors: ["#070b1f","#1f3bb0","#29c4e0","#7a45e0","#26d68c"], tiles: hosting.features.slice(0, 4).map((t) => ({ t })) },
  ];
}

export function PlanShowcase() {
  const plans = build();
  const [id, setId] = useState(plans[0].id);
  const plan = plans.find((p) => p.id === id)!;
  return (
    <section className="pls" aria-label="Plan details">
      <div className="v-wrap">
        <div className="pls__tabs" role="tablist" aria-label="Choose a plan">
          {plans.map((p) => (
            <button key={p.id} role="tab" aria-selected={p.id === id} className={p.id === id ? "is-on" : ""} onClick={() => setId(p.id)} type="button">{p.tab}</button>
          ))}
        </div>
        <div className="pls__grid" role="tabpanel">
          <div className={"pls__hero pls__hero--" + plan.tint}>
            <ShaderGradient key={plan.id} colors={plan.colors} />
            <small>{plan.name}</small>
            <div className="pls__price"><b>{plan.price}</b><span>{plan.unit}</span></div>
            <p>{plan.line}</p>
            <Link className="v-btn v-btn--pri" to={plan.cta.to}>{plan.cta.label} <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
          <ul className="pls__tiles">
            {plan.tiles.map((x) => (
              <li key={x.t}><i><Check size={14} aria-hidden="true" /></i><b>{x.t}</b>{x.d && <p>{x.d}</p>}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
