import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, PageHero, PhoneTexts } from "@/components/v2/ui";
import { DEMO_URL } from "@/data/site";

const TRY = [
  { t: "Book as a customer", d: "Choose Skin fade, pick a time, pay the sample £5 deposit with the pre-filled test card." },
  { t: "Watch the text arrive", d: "The confirmation appears on the phone preview straight away. Reminders are queued." },
  { t: "Skip the clock", d: "Open Controls, skip to tomorrow at 08:00 and watch the reminders send." },
  { t: "Run the day in the back office", d: "Switch to Back office. Mark arrivals, complete the appointment and take the balance." },
  { t: "Change a rule", d: "In Settings turn deposits off or change the notice window, then book again." },
  { t: "Switch business type", d: "Swap between a barbershop and a hair studio to see the same platform with different services." },
];

export default function Demo() {
  const [live, setLive] = useState(false);
  return (
    <Layout>
      <Seo path="/demo" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Live demo", path: "/demo" }])} />
      <PageHero eyebrow="Live demo" title={<>Use it. <span className="v-grad">Don't take our word.</span></>} lede="A working barbershop booking system and back office for a fictional business, Halden & Co. Book an appointment, take a deposit, watch the texts go out, then run the day from the other side.">
        <div className="v-actions">
          <a className="v-btn v-btn--pri" href={DEMO_URL} target="_blank" rel="noopener noreferrer">Open the demo <ExternalLink size={15} aria-hidden="true" /></a>
          <a className="v-btn" href={`${DEMO_URL}/studio`} target="_blank" rel="noopener noreferrer">Go straight to the back office</a>
        </div>
        <p className="v-mut" style={{ marginTop: 18, fontSize: 14, maxWidth: "62ch" }}>Sample data only. Halden &amp; Co. is invented. No card is charged and no text is sent: deposits and messages are simulated so you can try everything safely. A real system for your business runs on a real database, payment provider and SMS provider.</p>
      </PageHero>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <div className="v-frame">
            <div className="v-frame__bar"><i /><i /><i /><span>{DEMO_URL.replace("https://", "")}</span></div>
            {live ? (
              <iframe title="Halden & Co. live demo" src={DEMO_URL} loading="lazy" />
            ) : (
              <div style={{ minHeight: 360, display: "grid", placeItems: "center", padding: 32, textAlign: "center", background: "radial-gradient(60% 80% at 50% 0%, rgba(140,153,255,0.16), transparent), #0b0b0f" }}>
                <div style={{ maxWidth: 440 }}>
                  <h2 className="v-h3">Interactive preview</h2>
                  <p className="v-mut" style={{ marginTop: 8 }}>Loads the demo inside this page. For the full experience, especially on a phone, open it in its own tab.</p>
                  <div className="v-actions" style={{ justifyContent: "center" }}><button className="v-btn v-btn--pri" onClick={() => setLive(true)}>Load preview here</button></div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap v-split">
          <div>
            <span className="v-eyebrow">Five-minute tour</span>
            <h2 className="v-h2">Things worth trying.</h2>
            <ol className="v-list">{TRY.map((t) => <li key={t.t}><span><b>{t.t}.</b> {t.d}</span></li>)}</ol>
          </div>
          <div style={{ display: "grid", justifyItems: "center" }}><PhoneTexts variant="reminders" /></div>
        </div>
      </section>
      <CtaBlock title="Want this with your name on it?" lede="Your services, your prices, your team, your look. Same engine." secondary={{ to: "/solutions/barbers-salons", label: "How it works" }} />
    </Layout>
  );
}
