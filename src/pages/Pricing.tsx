import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock } from "@/components/v2/ui";
import { COMMERCE } from "@/data/solutions";
import imgDesk from "@/assets/photo/desk.webp";
import imgBarbershop from "@/assets/photo/barbershop.webp";
import imgCeramics from "@/assets/photo/ceramics.webp";
import imgVan from "@/assets/photo/van.webp";

const LANES = [
  {
    id: "websites", tab: "Websites", photo: imgDesk, alt: "A laptop on a desk", tone: "sand",
    big: ["£189", "£489"], bigLabel: ["Launch", "Growth"], kicker: "Fixed prices",
    lede: "Two packages with the price on the label. Pick the one that fits, add Hosting & Care for £29 a month if you want us to look after it.",
    points: ["Launch: up to 3 pages, delivered in 5 to 7 working days", "Growth: up to 10 pages, stronger search setup, business email and analytics", "Design, copywriting, an enquiry form and essential SEO in both"],
    cta: { to: "/packages", label: "Compare the packages" },
  },
  {
    id: "stores", tab: "Online stores", photo: imgCeramics, alt: "Handmade plates on a shelf", tone: "mint",
    big: [COMMERCE.build, COMMERCE.monthly], bigLabel: ["to build", "a month"], kicker: "One plan",
    lede: "A store built around your brand with a dashboard that shows what needs doing today. The written scope confirms everything before the build starts.",
    points: ["Storefront and merchant dashboard", "Payments set up and delivery configured", "Hosting, security and platform updates", "A real person when something needs attention"],
    cta: { to: "/solutions/commerce", label: "See OneSimpleCommerce" },
  },
  {
    id: "booking", tab: "Barbers and salons", photo: imgBarbershop, alt: "A barbershop with three chairs", tone: "dark",
    big: ["Quote"], bigLabel: ["written, after one conversation"], kicker: "By quotation",
    lede: "The booking system and client list depend on your chairs, staff and what you want to bring across, so we quote in writing after we talk.",
    points: ["People and places: chairs, staff, locations and logins", "Payments: deposits, full payments and refunds", "Messaging: the texts and emails and when they go", "Moving your customers and bookings across"],
    cta: { to: "/solutions/barbers-salons", label: "See the booking system" },
  },
  {
    id: "garages", tab: "Garages", photo: imgVan, alt: "A mobile mechanic van on the road", tone: "moss",
    big: ["Soon"], bigLabel: ["in development"], kicker: "In development",
    lede: "Jobs, estimates, invoices and live tracking links. We are building it from a working mobile mechanic business. Talk to us if you would like to be among the first.",
    points: ["Estimates and invoices in one place", "A private tracking link for every visit", "No public price yet"],
    cta: { to: "/contact", label: "Talk to us about your garage" },
  },
] as const;

const FACTORS = [
  ["People and places", "How many team members, chairs, locations and logins the system needs."],
  ["Payments", "Whether it takes deposits, full payments or refunds, and through which provider."],
  ["Messaging", "Texts, emails and the rules for when each is sent."],
  ["Moving data", "Customers and bookings coming from an existing app or spreadsheet."],
  ["Look and brand", "How much is designed from scratch, and any 3D or motion design."],
  ["Running costs", "Hosting, backups, support, and the SMS and payment fees paid to those providers."],
];

export default function Pricing() {
  const reduce = useReducedMotion();
  const [id, setId] = useState<(typeof LANES)[number]["id"]>("websites");
  const lane = LANES.find((l) => l.id === id)!;
  return (
    <Layout>
      <Seo path="/pricing" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <section className="pr">
        <div className="v-wrap">
          <span className="v-eyebrow">Pricing</span>
          <h1 className="pr__h">Clear where it can be. <span className="v-grad">Quoted where it has to be.</span></h1>
          <div className="pr__tabs" role="tablist" aria-label="What are you building?">
            {LANES.map((l) => (
              <button key={l.id} role="tab" aria-selected={l.id === id} className={l.id === id ? "on" : ""} onClick={() => setId(l.id)}>{l.tab}</button>
            ))}
          </div>
          <div className={`pr__panel pr__panel--${lane.tone}`} role="tabpanel">
            <div className="pr__photo">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img key={lane.id} src={lane.photo} alt={lane.alt} initial={reduce ? false : { opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.45 }} />
              </AnimatePresence>
              <div className="pr__big">
                {lane.big.map((b, i) => (<div key={b}><b>{b}</b><small>{lane.bigLabel[i]}</small></div>))}
              </div>
            </div>
            <div className="pr__txt">
              <span className="v-eyebrow">{lane.kicker}</span>
              <p className="pr__lede">{lane.lede}</p>
              <ul className="pr__list">{lane.points.map((p) => (<li key={p}><Check size={16} aria-hidden="true" />{p}</li>))}</ul>
              <p><Link className="v-btn v-btn--pri" to={lane.cta.to}>{lane.cta.label} <ArrowRight size={16} aria-hidden="true" /></Link></p>
            </div>
          </div>
        </div>
      </section>

      <section className="v-sec tone-bone">
        <div className="v-wrap">
          <span className="v-eyebrow">How a quote works</span>
          <h2 className="v-h2">What shapes the price of a system.</h2>
          <div className="pr__factors">
            {FACTORS.map(([t, d], i) => (<div key={t}><span>{String(i + 1).padStart(2, "0")}</span><b>{t}</b><p>{d}</p></div>))}
          </div>
          <p className="v-mut" style={{ marginTop: 22, maxWidth: "68ch" }}>Every quote states what is included, what is not, what you pay up front and what it costs to run each month. Third-party fees, such as card processing and SMS, are charged by those providers.</p>
        </div>
      </section>
      <CtaBlock title="Get a quote." lede="One conversation, then a written price." />
    </Layout>
  );
}
