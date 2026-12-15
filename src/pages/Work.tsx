import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, DashPreview, PageHero, Reveal } from "@/components/v2/ui";
import { projects } from "@/data/work";

export default function Work() {
  const stores = projects.filter((p) => p.kind === "Ecommerce");
  const others = projects.filter((p) => p.kind !== "Ecommerce");
  const Grid = ({ list }: { list: typeof projects }) => (
    <div className="v-work">
      {list.map((p) => (
        <Reveal key={p.slug}>
          <Link to={`/work/${p.slug}`}>
            <img src={p.img.d} alt={`${p.name} website`} loading="lazy" width={1440} height={900} />
            <div><small>{p.sector} · {p.kind}</small><h3 className="v-h3">{p.name}</h3><p>{p.line[1]}</p></div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
  return (
    <Layout>
      <Seo path="/work" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Our work", path: "/work" }])} />
      <PageHero variant="compact" eyebrow="Work" title={<>Stores, systems and sites <span className="v-grad">we have built.</span></>} lede="Real businesses and our own platforms. We say what we built and what each project is for. We do not publish invented results." />

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">Platforms</span>
          <h2 className="v-h2">Systems you can use.</h2>
          <div className="v-card v-split" style={{ marginTop: 36, padding: "clamp(24px,4vw,48px)" }}>
            <div>
              <span className="v-chip">Live demo · fictional business</span>
              <h3 className="v-h3" style={{ marginTop: 14, fontSize: 28 }}>Booking platform for barbers and salons</h3>
              <p className="v-lede" style={{ marginTop: 10 }}>Online booking, deposits, reminder texts, customer records and a back office, shown with a fictional shop so you can try every part.</p>
              <div className="v-actions"><Link className="v-btn v-btn--pri" to="/demo">Open the demo</Link><Link className="v-btn" to="/solutions/barbers-salons">How it works</Link></div>
            </div>
            <DashPreview />
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap"><span className="v-eyebrow">Online stores</span><h2 className="v-h2">Storefront revamps and new builds.</h2><Grid list={stores} /></div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap"><span className="v-eyebrow">Service businesses and sites</span><h2 className="v-h2">Websites that earn their place.</h2><Grid list={others} /></div>
      </section>
      <CtaBlock title="Next, yours." />
    </Layout>
  );
}
