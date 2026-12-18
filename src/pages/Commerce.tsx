import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { StickyStack } from "@/components/v2/StickyStack";
import storePhoto from "@/assets/photo/ceramics.webp";
import { PricePanel } from "@/components/v2/ui";
import { SidCta } from "@/components/v2/SidCta";
import { COMMERCE } from "@/data/solutions";
import { PhoneFrame } from "@/components/v2/showcase";
import { Arrive, Drift, RiseStage } from "@/components/v2/scrollfx";
import { ArrowRight, Check } from "@/components/icons";
import dOverview from "@/assets/commerce/d-overview.webp";
import dOrders from "@/assets/commerce/d-orders.webp";
import dProducts from "@/assets/commerce/d-products.webp";
import dInventory from "@/assets/commerce/d-inventory.webp";
import mOverview from "@/assets/commerce/m-overview.webp";
import mProducts from "@/assets/commerce/m-products.webp";

const START = "/start?package=enterprise&type=Online%20shop";
const URL = "dashboard.yourstore.co.uk";

const STEPS = [
  ["01", "List", "Add products, variants, stock and delivery rules from the dashboard.", dProducts, "The products list in the store dashboard"],
  ["02", "Sell", "Customers browse a store designed for the brand and pay through a proper checkout.", dOverview, "The store dashboard overview with the next order to ship"],
  ["03", "Fulfil", "Orders arrive in one queue. Update the status and keep the customer informed.", dOrders, "The orders list with payment and fulfilment status"],
  ["04", "Learn", "See sales, products and customers without stitching reports together.", dInventory, "Stock levels with low items flagged"],
] as const;

function Win({ src, alt, w = 1920, h = 1200 }: { src: string; alt: string; w?: number; h?: number }) {
  return (
    <div className="cwin">
      <div className="sc__chrome"><i /><i /><i /><span>{URL}</span></div>
      <img src={src} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
    </div>
  );
}

export default function Commerce() {
  return (
    <Layout>
      <Seo path="/solutions/commerce" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "OneSimpleCommerce", path: "/solutions/commerce" }])} />

      <section className="v-dark cx-hero">
        <div className="v-wrap">
          <p className="bp-eyebrow">OneSimpleCommerce · online stores</p>
          <h1 className="cx-h1">Your own store. <span className="v-grad">Run from your phone.</span></h1>
          <p className="cx-lede">A store built around your brand, and a dashboard to run it from a desk or a pocket. No platform fee on your sales.</p>
          <div className="v-actions"><Link className="v-btn v-btn--pri" to={START}>Plan my store</Link><a className="v-btn" href="#inside">See what is inside</a></div>
        </div>
        <RiseStage className="cx-stage">
          <div className="cx-stage__d"><Win src={dOverview} alt="The dashboard overview: the next order to ship, order status and sales" /></div>
          <Drift className="cx-stage__p" from={70} to={-50}><PhoneFrame><img src={mOverview} alt="The dashboard on a phone: the next order to ship" width={780} height={1688} loading="lazy" /></PhoneFrame></Drift>
        </RiseStage>
      </section>

      <section className="v-dark cx-sec" id="inside" aria-label="What is inside">
        <div className="v-wrap">
          <Arrive><h2 className="cx-h2">Everything your store needs, built in.</h2></Arrive>
          <div className="cgrid">
            <Arrive className="cgrid__t"><div className="cgrid__v"><Drift from={24} to={-24}><Win src={dOrders} alt="The orders list with payment and fulfilment status" /></Drift></div><span>Orders</span></Arrive>
            <Arrive className="cgrid__t" delay={0.08}><div className="cgrid__v"><Drift from={24} to={-24}><Win src={dProducts} alt="The products list" /></Drift></div><span>Products</span></Arrive>
            <Arrive className="cgrid__t" delay={0.16}><div className="cgrid__v cgrid__v--fee"><b>£0</b><small>platform fee on your sales</small></div><span>Fees</span></Arrive>
            <Arrive className="cgrid__t"><div className="cgrid__v"><Drift from={24} to={-24}><Win src={dInventory} alt="Stock levels with low items flagged" /></Drift></div><span>Stock</span></Arrive>
            <Arrive className="cgrid__t" delay={0.08}><div className="cgrid__v cgrid__v--phone"><PhoneFrame><img src={mProducts} alt="The products list on a phone" width={780} height={1688} loading="lazy" /></PhoneFrame></div><span>On your phone</span></Arrive>
            <Arrive className="cgrid__t" delay={0.16}><div className="cgrid__v cgrid__v--list"><ul>{["Hosting", "Security", "Updates", "Payments and delivery set up"].map((x) => <li key={x}><Check size={18} aria-hidden="true" />{x}</li>)}</ul></div><span>Looked after</span></Arrive>
          </div>
        </div>
      </section>

      <section className="v-dark cx-sec" aria-label="From product to parcel">
        <div className="v-wrap">
          <Arrive><h2 className="cx-h2">From product to parcel, in one place.</h2></Arrive>
          <StickyStack label="From product to parcel" items={STEPS.map(([n, t, d, img, alt], i) => ({ kicker: n + " · " + t, title: t === "List" ? "Add what you sell." : t === "Sell" ? "A store that looks like your brand." : t === "Fulfil" ? "Every order in one queue." : "Know what is working.", body: d, img: storePhoto, widget: <img className="ss__shot" src={img} alt={alt} width={1920} height={1200} loading="lazy" decoding="async" /> }))} />
        </div>
      </section>

      <section className="v-dark cx-fee" aria-label="Platform fee">
        <div className="v-wrap">
          <Arrive><b>£0</b><h2>Platform fee on your sales.</h2><p>You pay Stripe's rate. Nothing on top.</p></Arrive>
        </div>
      </section>

      <section className="v-dark cx-sec" aria-label="Already on another platform">
        <div className="v-wrap">
          <Arrive>
            <h2 className="cx-h2">Already on Shopify or IONOS?</h2>
            <p className="cx-lede">You do not have to move. We also build, fix and improve stores and sites on other platforms. We back up first and show you the result before it goes live.</p>
            <div className="v-actions"><Link className="v-btn" to="/solutions/shopify">Shopify support <ArrowRight size={15} aria-hidden="true" /></Link><Link className="v-btn" to="/solutions/ionos">IONOS support <ArrowRight size={15} aria-hidden="true" /></Link></div>
          </Arrive>
        </div>
      </section>

      <PricePanel eyebrow="Pricing" title="Pay once to build. Then £39 a month." lede="£479 builds your store. £39 a month keeps it hosted, updated and running. There is no platform fee on your sales." cta={{ to: START, label: "Plan my store" }} plan="OneSimpleCommerce" prices={[{ amount: COMMERCE.build, per: "one time", label: "Build", note: "Your store, designed and set up" }, { amount: COMMERCE.monthly, per: "per month", label: "Running it", note: "Hosting, updates and care" }]} points={["Storefront and dashboard", "Payments and delivery set up", "Hosting and updates looked after", "£0 platform fee on your sales"]} foot="Card processing is charged by Stripe." />

      <SidCta chips={["How much does an online store cost?", "Can you move my store from Etsy or Wix?", "What are the monthly fees?", "How long does a store take to build?"]} title="Questions about your store?" lede="Ask Sid, or send a short brief and get a written price." contact={{ to: START, label: "Start with the store brief" }} />
    </Layout>
  );
}
