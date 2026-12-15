import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock } from "@/components/v2/ui";
import { DEMO_URL } from "@/data/site";
import today from "@/assets/barber/today.webp";

const TRY = [
  { t: "Open as the owner", d: "See the whole shop: every chair, the settings and the client list." },
  { t: "Check who is next", d: "Today shows the next appointment, how full each chair is and the day's bookings." },
  { t: "Add a walk-in", d: "Use New booking to put someone in the diary in a few taps." },
  { t: "Block some time", d: "Block lunch or a day off and watch it disappear from the bookable times." },
  { t: "Open a client", d: "Customers holds visit history, the barber they prefer and any no-shows." },
  { t: "Read the messages", d: "Emails shows the confirmations and reminders the system has queued." },
  { t: "Look at the week", d: "Switch the diary to week view and see which chairs are full and where there are gaps to fill." },
];

export default function Demo() {
  const [live, setLive] = useState(false);
  return (
    <Layout>
      <Seo path="/demo" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Live demo", path: "/demo" }])} />
      <section className="v-dark bp-hero">
        <div className="v-wrap">
          <p className="bp-eyebrow">Live demo · barbers and salons</p>
          <div className="dm-top">
            <h1 className="bp-h1" style={{ marginBottom: 0 }}>Run a barbershop from the back office.</h1>
            <div className="v-actions" style={{ margin: 0 }}>
              <a className="v-btn v-btn--pri" href={`${DEMO_URL}/demo`} target="_blank" rel="noopener noreferrer">Open in a new tab <ExternalLink size={15} aria-hidden="true" /></a>
            </div>
          </div>
          <div className="sc__frame" style={{ marginTop: 28 }}>
            <div className="sc__chrome"><i /><i /><i /><span>{DEMO_URL.replace("https://", "")}/studio</span></div>
            <div className="dm-frame">
              {live ? (
                <iframe title="Halden & Co. studio" src={`${DEMO_URL}/demo`} />
              ) : (
                <button type="button" className="dm-poster" onClick={() => setLive(true)} aria-label="Load the studio here">
                  <img src={today} alt="" width={1920} height={1161} />
                  <span className="v-btn v-btn--pri">Load the studio here</span>
                </button>
              )}
            </div>
          </div>
          <p className="bp-foot" style={{ color: "#8d9792" }}>Halden & Co. is a fictional shop. Nothing is charged and no text is sent, so try anything. On a phone, open it in its own tab.</p>
        </div>
      </section>

      <section className="v-sec">
        <div className="v-wrap">
          <span className="v-eyebrow">Ten-minute tour</span>
          <h2 className="v-h2">Things worth trying.</h2>
          <ol className="dm-steps">{TRY.map((t, i) => <li key={t.t}><span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span><div><b>{t.t}</b><p>{t.d}</p></div></li>)}</ol>
        </div>
      </section>
      <CtaBlock title="Want this with your name on it?" lede="Your services, your prices, your team, your look. Same engine." secondary={{ to: "/solutions/barbers-salons", label: "How it works" }} />
    </Layout>
  );
}
