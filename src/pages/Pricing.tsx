import { Link } from "react-router-dom";
import { ArrowRight, Check, Minus } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Reveal } from "@/components/v2/ui";
import { COMMERCE } from "@/data/solutions";
import imgDesk from "@/assets/photo/trade-site.webp";
import imgBarbershop from "@/assets/photo/barbershop.webp";
import imgCeramics from "@/assets/photo/ceramics.webp";
import imgVan from "@/assets/photo/garage-work.webp";

const PLANS = [
  { photo: imgDesk, alt: "A finished house extension at dusk", tag: "Fixed price", name: "Websites", price: "£189", unit: "from", line: "Launch £189 or Growth £489.", points: ["3 or 10 pages", "Design, copy and an enquiry form", "Live in 5 to 14 working days"], to: "/packages", cta: "Compare packages" },
  { photo: imgCeramics, alt: "Handmade plates on a shelf", tag: "One plan", name: "Online stores", price: COMMERCE.build, unit: `then ${COMMERCE.monthly} a month`, line: "Your own store and dashboard.", points: ["£0 platform fee", "Payments and delivery set up", "Hosting and updates looked after"], to: "/solutions/commerce", cta: "See OneSimpleCommerce" },
  { photo: imgBarbershop, alt: "A barbershop with three chairs", tag: "By quotation", name: "Barbers and salons", price: "Quote", unit: "in writing", line: "Priced after we talk about your shop.", points: ["Booking, deposits and reminders", "Client list and diary per chair", "We move your customers across"], to: "/solutions/barbers-salons", cta: "See the booking system" },
  { photo: imgVan, alt: "A mobile mechanic working under a van bonnet", tag: "In development", name: "Garages", price: "Soon", unit: "no public price yet", line: "Jobs, invoices and live tracking.", points: ["Estimates and invoices", "A tracking link for every visit", "Talk to us to be among the first"], to: "/contact", cta: "Talk to us" },
] as const;

type Cell = string | boolean;
const TABLE: { group: string; rows: [string, Cell, Cell][] }[] = [
  { group: "The basics", rows: [["Price", "£189", "£489"], ["Main pages", "Up to 3", "Up to 10"], ["Estimated delivery", "5 to 7 working days", "10 to 14 working days"], ["Revision rounds", "1", "3"]] },
  { group: "Found on Google", rows: [["Essential SEO", true, true], ["Advanced on-page SEO, one-off", false, true], ["Basic analytics setup", false, true]] },
  { group: "Set up for you", rows: [["Design, copywriting and an enquiry form", true, true], ["Content planning and navigation", false, true], ["Business email setup", false, true]] },
  { group: "Payment", rows: [["When you pay", "£189 before work begins", "£244.50 to begin, £244.50 before launch"], ["Hosting & Care, optional", "£29 a month", "£29 a month"]] },
];

const FACTORS = [["People and places", "Team, chairs, locations and logins."], ["Payments", "Deposits, full payments and refunds."], ["Messaging", "Which texts and emails, and when."], ["Moving data", "Customers and bookings from your old system."]];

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
                  <div className="pp__ph"><img src={pl.photo} alt={pl.alt} width={1400} height={930} loading="lazy" /><span>{pl.tag}</span></div>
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

      <section className="v-sec">
        <div className="v-wrap">
          <h2 className="v-h2">What shapes a quote.</h2>
          <div className="pr__factors pr__factors--4">
            {FACTORS.map(([t, d], i) => (<div key={t}><span>{String(i + 1).padStart(2, "0")}</span><b>{t}</b><p>{d}</p></div>))}
          </div>
        </div>
      </section>
      <CtaBlock title="Get a quote." lede="One conversation, then a written price." />
    </Layout>
  );
}
