import { Link } from "react-router-dom";
import { CalendarCheck, ShoppingBag, Wrench, Globe, Boxes } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, PageHero, Reveal } from "@/components/v2/ui";

const ITEMS = [
  { to: "/solutions/barbers-salons", icon: CalendarCheck, t: "Barbers & salons", d: "Online booking, deposits, text reminders, customer records and a diary for every chair.", s: "Live demo available" },
  { to: "/solutions/commerce", icon: ShoppingBag, t: "Online stores · OneSimpleCommerce", d: "A bespoke store with its own catalogue and your branding.", s: "Available" },
  { to: "/solutions/garages", icon: Wrench, t: "Garages & mobile mechanics", d: "Jobs, estimates, invoices, payments and live tracking links.", s: "In development" },
  { to: "/packages", icon: Globe, t: "Websites", d: "Fixed-price websites from £189 for businesses that need to be found and trusted.", s: "Available" },
  { to: "/solutions/custom", icon: Boxes, t: "Custom systems", d: "Portals, CRMs and dashboards built around the way your business works.", s: "By quotation" },
];

export default function Solutions() {
  return (
    <Layout>
      <Seo path="/solutions" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }])} />
      <PageHero eyebrow="Solutions" title={<>Pick the part of the business <span className="v-grad">you want to run better.</span></>} lede="We build bespoke software and websites for small businesses. Start where it hurts most." />
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap"><div className="v-grid v-grid--2" style={{ marginTop: 0 }}>
          {ITEMS.map((s) => <Reveal key={s.to}><Link to={s.to} className="v-card v-card--link" style={{ height: "100%" }}><div className="v-ico"><s.icon size={20} aria-hidden="true" /></div><h2 className="v-h3">{s.t}</h2><p>{s.d}</p><p style={{ marginTop: 14 }}><span className="v-chip">{s.s}</span></p></Link></Reveal>)}
        </div></div>
      </section>
      <CtaBlock />
    </Layout>
  );
}
