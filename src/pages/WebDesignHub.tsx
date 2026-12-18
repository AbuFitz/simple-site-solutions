import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { CtaBlock, PageHero } from "@/components/v2/ui";
import { SITE } from "@/data/site";
import locationData from "@/data/locations.json";
import { HUB_PATH, hubDescription, hubJsonLd, hubTitle, locationPath, type LocData } from "@/lib/locationSeo.mjs";

const data = locationData as LocData;
const counties = [...new Set(data.locations.map((l) => l.county))].sort((a, b) => Number(b === "UK counties") - Number(a === "UK counties"));

export default function WebDesignHub() {
  return (
    <Layout>
      <Seo path={HUB_PATH} title={hubTitle} description={hubDescription} jsonLd={hubJsonLd(data, SITE.url)} />
      <PageHero eyebrow="Web design" title={<>Web design <span className="v-grad">across the UK</span></>} lede={data.ukLine} facts={["Fixed-price packages", "Plain-English process", "UK small businesses"]} />
      <section className="v-sec">
        <div className="v-wrap">
          {counties.map((c) => (
            <div key={c} style={{ marginBottom: 48 }}>
              <h2 className="v-h3">{c}</h2>
              <div className="v-grid v-grid--3" style={{ marginTop: 16 }}>
                {data.locations.filter((l) => l.county === c).map((l) => (
                  <Link key={l.slug} to={locationPath(l.slug)} className="v-card v-card--link">
                    <h3 className="v-h3">Web design {l.name}</h3>
                    <p>{l.areas.slice(0, 4).join(", ")} and nearby</p>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <CtaBlock title="Somewhere else in the UK?" lede="Same packages, same fixed prices. Send us your brief." primary={{ to: "/contact", label: "Talk to us" }} secondary={{ to: "/packages", label: "Packages and prices" }} />
    </Layout>
  );
}
