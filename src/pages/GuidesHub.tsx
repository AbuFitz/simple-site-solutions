import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Seo } from "@/components/seo/Seo";
import { CtaBlock, PageHero } from "@/components/v2/ui";
import { SITE } from "@/data/site";
import guideData from "@/data/guides.json";
import { GUIDES_PATH, guidePath, guidesHubDescription, guidesHubJsonLd, guidesHubTitle, type GuideData } from "@/lib/guideSeo.mjs";

const data = guideData as GuideData;

export default function GuidesHub() {
  return (
    <Layout>
      <Seo path={GUIDES_PATH} title={guidesHubTitle} description={guidesHubDescription} jsonLd={guidesHubJsonLd(data, SITE.url)} />
      <PageHero variant="compact" eyebrow="Guides" title={<>Guides for <span className="v-grad">small businesses</span></>} lede="Plain guides to choosing between a do-it-yourself website builder and a web designer, written for UK small businesses." facts={[`${data.guides.length} plain-English guides`, "Written for UK small businesses"]} />
      <section className="v-sec">
        <div className="v-wrap">
          <div className="v-grid v-grid--2">
            {data.guides.map((g) => (
              <Link key={g.slug} to={guidePath(g.slug)} className="v-card v-card--link"><h3 className="v-h3">{g.h1}</h3><p>{g.dek}</p></Link>
            ))}
          </div>
          <p className="v-note">{data.disclaimer}</p>
        </div>
      </section>
      <CtaBlock />
    </Layout>
  );
}
