import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, DashPreview, PageHero, Reveal } from "@/components/v2/ui";
import { projects } from "@/data/work";

export default function Work() {
  const Grid = ({ list }: { list: typeof projects }) => (
    <div className="v-work wk">
      {list.map((p) => (
        <Reveal key={p.slug}>
          <Link to={`/work/${p.slug}`}>
            <img src={p.img.d} alt={`${p.name} website`} loading="lazy" width={1440} height={900} />
            <div><h3 className="v-h3">{p.name}</h3><p>{p.line[1]}</p><small>{p.kind === "Ecommerce" ? "Online store" : "Website"}</small></div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
  return (
    <Layout>
      <Seo path="/work" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Our work", path: "/work" }])} />
      <PageHero variant="compact" eyebrow="Work" title={<>Real businesses. <span className="v-grad">Real sites.</span></>} lede="What each business needed, and what we built for it. No invented results." facts={["What was needed", "What we built", "No invented results"]} />

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <div className="v-card v-split" style={{ padding: "clamp(24px,4vw,48px)" }}>
            <div>
              <span className="v-chip">Barbers and salons demo</span>
              <h3 className="v-h3" style={{ marginTop: 14, fontSize: 28 }}>Booking platform for barbers and salons</h3>
              <p className="v-lede" style={{ marginTop: 10 }}>Online booking, customer records and a back office, plus the optional deposits and reminder texts, so you can try every part yourself.</p>
              <div className="v-actions"><Link className="v-btn v-btn--pri" to="/demo">Open the barbers and salons demo</Link><Link className="v-btn" to="/solutions/barbers-salons">How it works</Link></div>
            </div>
            <DashPreview />
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap sdl">
          <div className="sdl__h"><span className="v-eyebrow">Client work</span><h2 className="v-h2">The businesses we have built for.</h2><p className="v-lede">Stores and websites, each built around what that business sells.</p></div>
          <Grid list={projects} />
        </div>
      </section>
      <CtaBlock title="Next, yours." />
    </Layout>
  );
}
