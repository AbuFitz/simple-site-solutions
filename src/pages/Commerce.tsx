import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Reveal } from "@/components/v2/ui";
import { COMMERCE } from "@/data/solutions";
import { BrowserShowcase, PhoneShowcase, type Shot } from "@/components/v2/showcase";
import { ShoppingBag, PackageCheck, AlertTriangle } from "lucide-react";
import dOverview from "@/assets/commerce/d-overview.webp";
import dOrders from "@/assets/commerce/d-orders.webp";
import dProducts from "@/assets/commerce/d-products.webp";
import dInventory from "@/assets/commerce/d-inventory.webp";
import imgCeramics from "@/assets/photo/ceramics.webp";
import { PhotoStage } from "@/components/v2/homeParts";
import mOverview from "@/assets/commerce/m-overview.webp";
import mOrders from "@/assets/commerce/m-orders.webp";
import mProducts from "@/assets/commerce/m-products.webp";
import mInventory from "@/assets/commerce/m-inventory.webp";
import { BentoCard, FitFlow, OrderFeed, StockBars, TOGGLES, ToggleStack } from "@/components/v2/bento";

const DESK: Shot[] = [
  { src: dOverview, label: "Overview", alt: "The dashboard overview: the next order to ship, order status and sales", w: 1920, h: 1200 },
  { src: dOrders, label: "Orders", alt: "The orders list with payment and fulfilment status", w: 1920, h: 1200 },
  { src: dProducts, label: "Products", alt: "The products list", w: 1920, h: 1200 },
  { src: dInventory, label: "Stock", alt: "Stock levels with low items flagged", w: 1920, h: 1200 },
];
const ALERTS = [
  { icon: <ShoppingBag size={17} aria-hidden="true" />, title: "New order · £21.15", sub: "Paid. Ready to pack." },
  { icon: <PackageCheck size={17} aria-hidden="true" />, title: "Order sent", sub: "Tracking added. Customer told." },
  { icon: <ShoppingBag size={17} aria-hidden="true" />, title: "New order · £68.00", sub: "Paid with Apple Pay." },
  { icon: <AlertTriangle size={17} aria-hidden="true" />, title: "Running low", sub: "Stoneware mug, small: 9 left" },
];
const PHONE: Shot[] = [
  { src: mOverview, label: "Overview", alt: "The dashboard on a phone: the next order to ship", w: 780, h: 1688 },
  { src: mOrders, label: "Orders", alt: "The orders list on a phone", w: 780, h: 1688 },
  { src: mProducts, label: "Products", alt: "The products list on a phone", w: 780, h: 1688 },
  { src: mInventory, label: "Stock", alt: "Stock levels on a phone", w: 780, h: 1688 },
];
const START = "/start?package=enterprise&type=Online%20shop";

const LOOP = [
  ["01", "List", "Add products, variants, stock and delivery rules from the dashboard."],
  ["02", "Sell", "Customers browse a store designed for the brand and pay through a proper checkout."],
  ["03", "Fulfil", "Orders arrive in one queue. Update the status and keep the customer informed."],
  ["04", "Learn", "See sales, products and customers without stitching reports together."],
] as const;

const COMPARE = [
  { name: "A DIY builder", lead: "You assemble it", points: ["Start from a shared theme", "Choose and connect the moving parts", "Maintain the setup yourself"] },
  { name: "A traditional agency", lead: "They hand it over", points: ["A custom project and a larger scope", "Platform and maintenance priced separately", "Changes return to the agency"] },
  { name: "OneSimpleCommerce", lead: "We build it, then run the platform", points: ["A storefront shaped around the business", "Dashboard, payments and operations together", "Hosting, security and updates included"], ours: true },
] as const;

export default function Commerce() {
  return (
    <Layout>
      <Seo path="/solutions/commerce" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "OneSimpleCommerce", path: "/solutions/commerce" }])} />
      <section className="v-dark bp-hero">
        <div className="v-wrap">
          <p className="bp-eyebrow">OneSimpleCommerce · online stores</p>
          <h1 className="bp-h1">A store built around how you sell. <span className="v-grad">Run from your phone.</span></h1>
          <div className="v-actions" style={{ marginBottom: 28 }}>
            <Link className="v-btn v-btn--pri" to={START}>Plan my store</Link>
            <a className="v-btn" href="#inside">See what is inside</a>
          </div>
          <BrowserShowcase shots={DESK} alerts={ALERTS} url="dashboard.yourstore.co.uk" />
        </div>
      </section>

      <section className="v-sec" id="inside" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="v-h2" style={{ maxWidth: 760 }}>Everything a shop needs, built around yours.</h2>
          <div className="bn-grid">
            <Reveal><BentoCard badge="Your catalogue" title="Products, photos and prices in one place." sub="Add a product, set the price and the stock, and it is on your store."><PhotoStage tone="light" photo={{ src: imgCeramics, alt: "Handmade ceramics on a wooden shelf", w: 1400, h: 933 }} desk={{ src: dProducts, alt: "The products screen of the store dashboard", w: 1920, h: 1200 }} url="dashboard.yourstore.co.uk" /></BentoCard></Reveal>
            <Reveal><BentoCard dark badge="All-in-one" title="Getting the basics done? Done." sub="Payments set up around Stripe, delivery rules and discount codes, together from day one."><ToggleStack items={TOGGLES} /></BentoCard></Reveal>
          </div>
        </div>
      </section>

      <section className="v-sec tone-mint">
        <div className="v-wrap v-split">
          <div>
            <span className="v-eyebrow">On the go</span>
            <h2 className="v-h2">Pack orders from the van, the market or the sofa.</h2>
            <p className="v-lede">The dashboard rearranges itself for a phone. See what needs sending, add tracking and mark it sent in a couple of taps. The customer is told automatically.</p>
            <ul className="v-list">
              <li><span><b>Know when someone buys.</b> A paid order shows up the moment it lands.</span></li>
              <li><span><b>Fix stock on the spot.</b> A low-stock warning before you run out, and a count mode for the shelf.</span></li>
              <li><span><b>Switch a discount on or off</b> in a tap while a post is going out.</span></li>
            </ul>
          </div>
          <PhoneShowcase shots={PHONE} push={{ app: "Dashboard", title: "New order · £21.15", sub: "Maya Okafor · 1 x Stoneware mug" }} />
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap v-split v-split--flip">
          <div className="bn__vis" style={{ minHeight: 360 }}>
            <span className="bn__badge bn__badge--dark">Straight pricing</span>
            <div className="bn-feed" role="img" aria-label="Example order breakdown with no platform fee">
              <div className="bn-feed__kpi"><small>Customer pays</small><b>£50.00</b></div>
              <div className="bn-feed__row"><span className="bn-feed__dot">£</span><span>Platform fee</span><em>£0.00</em></div>
              <div className="bn-feed__row"><span className="bn-feed__dot">S</span><span>Stripe processing</span><em className="w">Stripe's standard rate</em></div>
              <div className="bn-feed__row"><span className="bn-feed__dot">✓</span><span>Paid to your Stripe account</span><em>The rest</em></div>
            </div>
          </div>
          <div>
            <span className="v-eyebrow">What stays yours</span>
            <h2 className="v-h2">No cut of your sales.</h2>
            <p className="v-lede">You pay Stripe's own processing cost and nothing on top. Payments go straight to your own Stripe account, and your domain, products and customers are yours to take with you.</p>
            <ul className="v-list">
              <li><span><b>One plan:</b> {COMMERCE.build} to build and {COMMERCE.monthly} a month.</span></li>
              <li><span><b>Customers can pay</b> by card, with Apple Pay and Google Pay on devices that support them.</span></li>
              <li><span><b>Export or erase</b> customer data when you need to.</span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="v-sec tone-bone">
        <div className="v-wrap">
          <span className="v-eyebrow">Behind the counter</span>
          <h2 className="v-h2" style={{ maxWidth: 760 }}>A dashboard that is quiet to run.</h2>
          <div className="bn-grid bn-grid--3">
            <Reveal><BentoCard badge="Orders" title="Every order in one queue." sub="Paid, packed, sent. Update the status and the customer is kept informed."><OrderFeed /></BentoCard></Reveal>
            <Reveal><BentoCard dark badge="Stock" title="Know before it runs out." sub="Stock moves with every sale, with low items flagged."><StockBars /></BentoCard></Reveal>
            <Reveal><BentoCard badge="Made for you" title="Sell a service, not just a product." sub="Check coverage by postcode, then supply or supply and fit, in one flow."><FitFlow /></BentoCard></Reveal>
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">The operating loop</span>
          <h2 className="v-h2">From product to parcel, without the platform sprawl.</h2>
          <ol className="v-steps">{LOOP.map(([n, t, d]) => <li key={n}><b>{t}</b><p>{d}</p></li>)}</ol>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap v-split">
          <div><span className="v-eyebrow">Built to your brand</span><h2 className="v-h2">Your catalogue, your look, your checkout.</h2><p className="v-lede">The platform covers the dependable commerce work. The build can add the parts that make the business different.</p></div>
          <ul className="v-list">
            <li><span><b>Sell a fitted service by postcode.</b> Check coverage, choose supply or fitting, and keep the purchase in one flow.</span></li>
            <li><span><b>Personalise before checkout.</b> Collect the options a maker needs without a form maze.</span></li>
            <li><span><b>Run timed offers and drops.</b> Schedule what appears and when, with stock and orders in one system.</span></li>
          </ul>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">Where it fits</span>
          <h2 className="v-h2">Not another builder. Not a hand-off.</h2>
          <p className="v-lede">For an independent business that wants something distinctive without becoming its own ecommerce department.</p>
          <div className="v-grid v-grid--3">{COMPARE.map((c) => <div key={c.name} className="v-card" style={"ours" in c ? { borderColor: "rgba(140,153,255,0.55)" } : undefined}><span className="v-chip">{c.name}</span><h3 className="v-h3" style={{ marginTop: 14 }}>{c.lead}</h3><ul className="v-list">{c.points.map((p) => <li key={p}><span>{p}</span></li>)}</ul></div>)}</div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap v-split">
          <div><span className="v-eyebrow">Straightforward pricing</span><h2 className="v-h2">One build. One monthly price.</h2><p className="v-lede">The written scope confirms the storefront, data, integrations and custom work before the build starts.</p></div>
          <div className="v-card">
            <div className="v-price"><div className="n">{COMMERCE.build} <small>one time</small></div><div className="n">{COMMERCE.monthly} <small>per month</small></div></div>
            <ul className="v-list"><li><span>Storefront and merchant dashboard</span></li><li><span>Payments setup and delivery configuration</span></li><li><span>Hosting, security and platform updates</span></li><li><span>A real person when something needs attention</span></li></ul>
            <p style={{ marginTop: 22 }}><Link className="v-btn v-btn--pri" to={START}>Plan my store</Link></p>
          </div>
        </div>
      </section>
      <CtaBlock title="Bring the business. We will build the shop around it." primary={{ to: START, label: "Start with the store brief" }} />
    </Layout>
  );
}
