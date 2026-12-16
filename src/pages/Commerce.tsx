import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, PricePanel, Reveal } from "@/components/v2/ui";
import { COMMERCE } from "@/data/solutions";
import { BrowserShowcase, PhoneFrame, type Shot } from "@/components/v2/showcase";
import { ShoppingBag, PackageCheck, AlertTriangle } from "@/components/icons";
import dOverview from "@/assets/commerce/d-overview.webp";
import dOrders from "@/assets/commerce/d-orders.webp";
import dProducts from "@/assets/commerce/d-products.webp";
import dInventory from "@/assets/commerce/d-inventory.webp";
import { HeroCollage } from "@/components/v2/homeParts";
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
          <h1 className="bp-h1">Your own store. <span className="v-grad">Run from your phone.</span></h1>
          <div className="v-actions" style={{ marginBottom: 28 }}>
            <Link className="v-btn v-btn--pri" to={START}>Plan my store</Link>
            <a className="v-btn" href="#inside">See what is inside</a>
          </div>
          <BrowserShowcase shots={DESK} url="dashboard.yourstore.co.uk" />
        </div>
      </section>

      <section className="v-sec tone-mint" id="inside" aria-label="What you get">
        <div className="v-wrap">
          <h2 className="v-h2">Run the day from one screen.</h2>
          <div className="cm">
            {([[mOverview, "See what to ship.", "The dashboard on a phone: the next order to ship", "full"], [mOrders, "Every order, one queue.", "The orders list on a phone", "crop"], [mInventory, "Stock before it runs out.", "Stock levels on a phone", "tilt"]] as const).map(([src, cap, alt, mode]) => (
              <Reveal key={cap}>
                <figure className={`cm__f cm__f--${mode}`}>
                  <div className="cm__stage"><PhoneFrame className={mode === "tilt" ? "pf--tilt" : ""}><img src={src} alt={alt} width={780} height={1688} loading="lazy" /></PhoneFrame></div>
                  <figcaption>{cap}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="cf0" aria-label="Platform fee">
        <div className="v-wrap">
          <b>£0</b>
          <div><h2>Platform fee on your sales.</h2><p>You pay Stripe's rate. Nothing on top.</p></div>
        </div>
      </section>

      <section className="v-sec" aria-label="Your catalogue">
        <div className="v-wrap v-split cs-split">
          <div>
            <span className="v-eyebrow">Your catalogue</span>
            <h2 className="v-h2">Products, photos and prices in one place.</h2>
            <ul className="v-list">
              <li><span>Add a product in a minute</span></li>
              <li><span>Card, Apple Pay and Google Pay at checkout</span></li>
              <li><span>Delivery rules and discount codes</span></li>
            </ul>
          </div>
          <div className="cstage"><HeroCollage url="dashboard.yourstore.co.uk" desk={{ src: dOverview, alt: "The store dashboard on a desktop: the next order to ship, order status and sales", w: 1920, h: 1200 }} phone={{ src: mProducts, alt: "The products list on a phone", w: 780, h: 1688 }} /></div>
        </div>
      </section>

      <section className="v-sec" aria-label="Already on another platform" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <h2 className="h-title">Already on Shopify or IONOS?</h2>
          <p className="v-lede">You do not have to move. We also build, fix and improve stores and sites on other platforms. We back up first and show you the result before it goes live.</p>
          <div className="v-actions"><Link className="v-btn" to="/solutions/shopify">Shopify support</Link><Link className="v-btn" to="/solutions/ionos">IONOS support</Link></div>
        </div>
      </section>

      <PricePanel eyebrow="Pricing" title="Pay once to build. Then £39 a month." lede="£479 builds your store. £39 a month keeps it hosted, updated and running. There is no platform fee on your sales." cta={{ to: START, label: "Plan my store" }} plan="OneSimpleCommerce" prices={[{ amount: COMMERCE.build, per: "one time", label: "Build", note: "Your store, designed and set up" }, { amount: COMMERCE.monthly, per: "per month", label: "Running it", note: "Hosting, updates and care" }]} points={["Storefront and dashboard", "Payments and delivery set up", "Hosting and updates looked after", "£0 platform fee on your sales"]} foot="Card processing is charged by Stripe." />
      <CtaBlock title="Bring the business. We will build the shop around it." primary={{ to: START, label: "Start with the store brief" }} />
    </Layout>
  );
}
