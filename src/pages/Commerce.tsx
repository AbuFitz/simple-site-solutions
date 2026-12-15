import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Reveal } from "@/components/v2/ui";
import { COMMERCE } from "@/data/solutions";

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

function Canvas() {
  return (
    <div className="h-store" role="img" aria-label="Illustration of a customer storefront and merchant order dashboard">
      <div className="h-store__shop" aria-hidden="true">
        <div className="h-store__nav"><b>north/end</b><span>Shop · Journal · Bag (2)</span></div>
        <div className="h-store__hero"><small>Small-batch essentials</small><b>Objects for slower days.</b><i>Shop the collection</i></div>
        <div className="h-store__prods"><i /><i /><i /></div>
      </div>
      <div className="h-store__orders" aria-hidden="true">
        <p><span>Sales today</span><b>£1,284.60</b></p>
        <div className="h-mini">
          <div>#1048 · A. Shah · £86.00<em>Paid</em></div>
          <div>#1047 · J. Miles · £42.00<em className="w">Pack</em></div>
          <div>#1046 · R. Khan · £116.00<em>Sent</em></div>
        </div>
      </div>
    </div>
  );
}

export default function Commerce() {
  return (
    <Layout>
      <Seo path="/solutions/commerce" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: "OneSimpleCommerce", path: "/solutions/commerce" }])} />
      <section className="v-hero">
        <div className="v-wrap v-hero__grid">
          <div>
            <span className="v-eyebrow">OneSimpleCommerce · by OneSimpleSite</span>
            <h1 className="v-h1" style={{ marginTop: 18 }}>A store built around <span className="v-grad">how you sell.</span></h1>
            <p className="v-lede">A bespoke online store, a calm dashboard, payments and delivery set up together, then hosting, security and updates looked after.</p>
            <div className="v-actions"><Link className="v-btn v-btn--pri" to={START}>Plan my store</Link><a className="v-btn" href="#inside">See what is inside</a></div>
            <p className="v-trust"><span className="v-chip">{COMMERCE.build} one-time build</span><span className="v-chip">{COMMERCE.monthly} a month</span></p>
          </div>
          <div className="h-win"><div className="h-win__bar"><i /><i /><i /><span>&nbsp;Live orders</span><b>Sample data</b></div><div className="h-win__body" style={{ gridTemplateColumns: "1fr" }}><Canvas /></div></div>
        </div>
      </section>

      <section className="v-sec" id="inside" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">One platform, four jobs</span>
          <h2 className="v-h2">Good for the customer. Quiet for the merchant.</h2>
          <div className="v-grid v-grid--4">
            {[["Storefront", "Designed for the brand: products, collections, basket and checkout that follow the business."], ["Dashboard", "Orders, stock and customers in one operating view, on phone or desktop."], ["Payments", "Set up around Stripe, with delivery configured alongside."], ["Operations", "Hosting, security and platform updates looked after."]].map(([t, d]) => <Reveal key={t}><div className="v-card" style={{ height: "100%" }}><h3 className="v-h3">{t}</h3><p>{d}</p></div></Reveal>)}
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
          <div><span className="v-eyebrow">Custom by default</span><h2 className="v-h2">If it is how the business works, it belongs in the store.</h2><p className="v-lede">The platform covers the dependable commerce work. The build can add the parts that make the business different.</p></div>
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
