import { Link } from "react-router-dom";
import { SidCta } from "@/components/v2/SidCta";
import { ArrowRight, Check, Minus } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { PlanShowcase } from "@/components/v2/PlanShowcase";
import { Reveal } from "@/components/v2/ui";
import { COMMERCE } from "@/data/solutions";
import imgDesk from "@/assets/photo/sites-collage.webp";
import imgBarbershop from "@/assets/photo/barbershop.webp";
import imgCeramics from "@/assets/photo/store-collage.webp";
import imgVan from "@/assets/photo/garage-work.webp";

const PLANS = [
  { photo: imgDesk, alt: "Client websites shown in browser windows", name: "Websites", price: "£189", unit: "from", line: "Launch £189 or Growth £489.", points: ["3 or 10 pages", "Design, copy and an enquiry form", "Live in 5 to 14 working days"], to: "/packages", cta: "Compare packages" },
  { photo: imgCeramics, alt: "A FixNow online store on desktop and mobile", name: "Online stores", price: COMMERCE.build, unit: `then ${COMMERCE.monthly} a month`, line: "Your own store and dashboard.", points: ["£0 platform fee", "Payments and delivery set up", "Hosting and updates looked after"], to: "/solutions/commerce", cta: "See OneSimpleCommerce" },
  { photo: imgBarbershop, alt: "A barbershop with three chairs", name: "Barbers and salons", price: "£29", unit: "a month", line: "Everything for the shop owner, one price.", points: ["Online booking and a diary for every chair", "Client list and booking emails", "We move your customers across"], to: "/solutions/barbers-salons", cta: "See the booking system" },
  { photo: imgVan, alt: "A mechanic working under a vehicle bonnet", tag: "In development", name: "Garages", price: "Coming soon", unit: "no public price yet", line: "Jobs, invoices and live tracking.", points: ["Estimates and invoices", "A tracking link for every visit", "Talk to us to be among the first"], to: "/contact", cta: "Talk to us" },
] as const;

type Cell = string | boolean;
const TABLE: { group: string; rows: [string, Cell, Cell][] }[] = [
  { group: "The basics", rows: [["Price", "£189", "£489"], ["Main pages", "Up to 3", "Up to 10"], ["Estimated delivery", "5 to 7 working days", "10 to 14 working days"], ["Revision rounds", "1", "3"]] },
  { group: "Found on Google", rows: [["Essential SEO", true, true], ["Advanced on-page SEO, one-off", false, true], ["Basic analytics setup", false, true]] },
  { group: "Set up for you", rows: [["Design, copywriting and an enquiry form", true, true], ["Content planning and navigation", false, true], ["Business email setup", false, true]] },
  { group: "Payment", rows: [["When you pay", "£189 before work begins", "£244.50 to begin, £244.50 before launch"], ["Hosting & Care, optional", "£29 a month", "£29 a month"]] },
];


function Val({ v }: { v: Cell }) {
  if (v === true) return <Check size={18} aria-label="Included" />;
  if (v === false) return <Minus size={18} aria-label="Not included" className="pt__no" />;
  return <>{v}</>;
}

export default function Pricing() {
  return (
    <Layout>
      <Seo path="/pricing" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <section className="pr">
        <div className="v-wrap">
          <h1 className="pr__h">Clear where it can be. <span className="v-grad">Quoted where it has to be.</span></h1>
          <div className="pp">
            {PLANS.map((pl) => (
              <Reveal key={pl.name}>
                <Link to={pl.to} className="pp__c">
                  <div className="pp__ph"><img src={pl.photo} alt={pl.alt} width={1400} height={930} loading="lazy" />{"tag" in pl ? <span>{pl.tag}</span> : null}</div>
                  <div className="pp__b">
                    <h2>{pl.name}</h2>
                    <div className="pp__price"><b>{pl.price}</b><small>{pl.unit}</small></div>
                    <p>{pl.line}</p>
                    <ul>{pl.points.map((x) => (<li key={x}><Check size={15} aria-hidden="true" />{x}</li>))}</ul>
                    <span className="pp__go">{pl.cta} <ArrowRight size={15} aria-hidden="true" /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PlanShowcase />

      <section className="v-sec" aria-label="How payment works">
        <div className="v-wrap">
          <h2 className="v-h2">Pay in step with the work.</h2>
          <p className="v-lede">Nothing is taken before you have agreed the scope in writing. Here is when each website package is paid.</p>
          <div className="payf" role="list">
            <div className="payf__ax" aria-hidden="true"><span>Work begins</span><span>Launch</span><span>After launch</span></div>
            <div className="payf__row" role="listitem"><h3>Launch</h3><div className="payf__bar"><span className="payf__s payf__s--full"><b>£189</b>before work begins</span><span className="payf__live">Live in 5 to 7 working days</span></div></div>
            <div className="payf__row" role="listitem"><h3>Growth</h3><div className="payf__bar"><span className="payf__s"><b>£244.50</b>to begin</span><span className="payf__s payf__s--b"><b>£244.50</b>before launch</span><span className="payf__live">Live in 10 to 14 working days</span></div></div>
            <div className="payf__row" role="listitem"><h3>Hosting &amp; Care</h3><div className="payf__bar payf__bar--m"><span className="payf__m"><b>£29 a month</b>Optional. Month to month, cancel with 30 days&apos; notice.</span></div></div>
          </div>
          <p className="v-note">Delivery times start once we have the agreed information, assets, account access and initial payment.</p>
        </div>
      </section>

      <section className="v-sec tone-bone" aria-label="Compare website packages">
        <div className="v-wrap">
          <h2 className="v-h2">Launch or Growth.</h2>
          <div className="pt" role="table" aria-label="Launch and Growth compared">
            <div className="pt__h" role="row"><span role="columnheader">Websites</span><span role="columnheader">Launch</span><span role="columnheader">Growth</span></div>
            {TABLE.map((g) => (
              <div key={g.group} className="pt__g" role="rowgroup">
                <div className="pt__t">{g.group}</div>
                {g.rows.map(([l, a, b]) => (
                  <div className="pt__r" role="row" key={l}><span role="rowheader">{l}</span><span role="cell"><Val v={a} /></span><span role="cell"><Val v={b} /></span></div>
                ))}
              </div>
            ))}
          </div>
          <p style={{ marginTop: 22 }}><Link className="v-btn v-btn--pri" to="/packages">Choose a package <ArrowRight size={16} aria-hidden="true" /></Link></p>
        </div>
      </section>

      <SidCta title="Not sure which fits?" lede="Ask Sid about prices and what is included. Anything specific, we confirm in writing." chips={["Launch or Growth?", "What are the monthly costs?", "Are there extras I might need?", "How do deposits and payment work?"]} />
    </Layout>
  );
}
