import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, PageHero } from "@/components/v2/ui";
import { COMMERCE } from "@/data/solutions";

export default function Pricing() {
  return (
    <Layout>
      <Seo path="/pricing" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Pricing", path: "/pricing" }])} />
      <PageHero variant="compact" eyebrow="Pricing" title={<>Clear where it can be. <span className="v-grad">Quoted where it has to be.</span></>} lede="Websites and online stores have set prices. The barber and salon booking system is quoted in writing, because it depends on your chairs, staff and what you want to bring across." />
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <div className="v-grid v-grid--3" style={{ marginTop: 0 }}>
            <div className="v-card"><span className="v-chip">Websites</span><div className="v-price" style={{ marginTop: 16 }}><div className="n">£189 <small>Launch</small></div><div className="n">£489 <small>Growth</small></div></div><p>Fixed-price packages. Optional Hosting &amp; Care at £29 a month.</p><p style={{ marginTop: 16 }}><Link to="/packages" className="v-grad">Compare packages →</Link></p></div>
            <div className="v-card"><span className="v-chip">Online stores</span><div className="v-price" style={{ marginTop: 16 }}><div className="n">{COMMERCE.build} <small>to build</small></div><div className="n">{COMMERCE.monthly} <small>a month</small></div></div><p>OneSimpleCommerce. Your own store, catalogue and branding.</p><p style={{ marginTop: 16 }}><Link to="/solutions/commerce" className="v-grad">What is included →</Link></p></div>
            <div className="v-card"><span className="v-chip">Barbers and salons</span><div className="v-price" style={{ marginTop: 16 }}><div className="n">By quotation</div></div><p>Our booking system and CRM for barbers and salons. A written quote after one conversation.</p><p style={{ marginTop: 16 }}><Link to="/contact" className="v-grad">Ask for a quote →</Link></p></div>
          </div>
        </div>
      </section>
      <section className="v-sec tone-bone">
        <div className="v-wrap">
          <span className="v-eyebrow">How a quote works</span>
          <h2 className="v-h2">What shapes the price of a system.</h2>
          <table className="v-table">
            <thead><tr><th scope="col">Factor</th><th scope="col">Why it matters</th></tr></thead>
            <tbody>
              <tr><td>People and places</td><td>How many team members, chairs, locations and logins the system needs.</td></tr>
              <tr><td>Payments</td><td>Whether it takes deposits, full payments or refunds, and through which provider.</td></tr>
              <tr><td>Messaging</td><td>Texts, emails and the rules for when each is sent.</td></tr>
              <tr><td>Moving data</td><td>Customers and bookings coming from an existing app or spreadsheet.</td></tr>
              <tr><td>Look and brand</td><td>How much is designed from scratch, and any 3D or motion design.</td></tr>
              <tr><td>Running costs</td><td>Hosting, backups, support, and the SMS and payment fees paid to those providers.</td></tr>
            </tbody>
          </table>
          <p className="v-mut" style={{ marginTop: 20, maxWidth: "68ch" }}>Every quote states what is included, what is not, what you pay up front and what it costs to run each month. Third-party fees, such as card processing and SMS, are charged by those providers at their own rates.</p>
        </div>
      </section>
      <CtaBlock title="Get a quote." lede="One conversation, then a written price." />
    </Layout>
  );
}
