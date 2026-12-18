import { Link } from "react-router-dom";
import { ArrowRight, Check, Mail, ShieldCheck } from "@/components/icons";
import owner from "@/assets/campaign/business-owner.png";
import diary from "@/assets/barber/diary.webp";
import mDiary from "@/assets/barber/m-diary.webp";
import shop from "@/assets/photo/barbershop.webp";
import roadside from "@/assets/campaign/frog-billboard-simple.jpg";

function Head({ icon, title, tag }: { icon?: React.ReactNode; title: string; tag?: string }) {
  return <div className="wg-head">{icon && <span className="wg-chip">{icon}</span>}<b>{title}</b>{tag && <em className="wg-pill">{tag}</em>}</div>;
}

/** Shared construction: shell (48) > frame (36) > panel (20) > control (12). Outer radius = inner radius + inset. */

export function HumanTrust() {
  return (
    <section className="cx cx--cream" aria-labelledby="human-title">
      <div className="v-wrap cx-human">
        <div className="cx-human__stage">
          <div className="cx-shell cx-human__shell">
            <div className="cx-frame cx-human__frame">
              <img src={owner} alt="" width={750} height={1000} loading="lazy" decoding="async" />
            </div>
            <div className="cx-human__fg" aria-hidden="true"><img src={owner} alt="" width={750} height={1000} loading="lazy" decoding="async" /></div>
          </div>
          <div className="cx-panel cx-human__card cx-human__card--a" aria-hidden="true">
            <Head title="Before it goes live" />
            <ul className="wg-list wg-list--check">
              <li className="is-done"><i><Check size={12} /></i><div><b>Copy</b></div><em className="wg-pill wg-pill--ok">Approved</em></li>
              <li className="is-done"><i><Check size={12} /></i><div><b>Design</b></div><em className="wg-pill wg-pill--ok">Approved</em></li>
              <li><i /><div><b>Launch</b></div><em className="wg-pill">Your call</em></li>
            </ul>
          </div>
          <div className="cx-panel cx-human__card cx-human__card--b" aria-hidden="true">
            <Head title="Update" />
            <p>Opening hours are changed on the site. Anything else this week?</p>
            <span className="wg-meta cx-m-hide">Replied in plain English</span>
          </div>
        </div>
        <div className="cx-human__copy">
          <p className="v-eyebrow">People create trust</p>
          <h2 id="human-title" className="h-title">You speak to the people who make the thing.</h2>
          <p className="v-lede">Tell us what is not working. We turn it into a clear page, store or system, show you the real result and explain what happens next.</p>
          <ol className="cx-steps">
            <li><span>01</span><div><b>We listen for the real job.</b><p>More enquiries, fewer missed bookings, less chasing.</p></div></li>
            <li><span>02</span><div><b>We make the work visible.</b><p>Copy, design and working screens reviewed together.</p></div></li>
            <li><span>03</span><div><b>You keep control.</b><p>Scope, price and launch agreed in writing.</p></div></li>
          </ol>
          <Link className="v-btn v-btn--pri" to="/how-it-works">See how we work <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function LayeredProductStory() {
  return (
    <section className="cx cx--paper" aria-labelledby="layered-title">
      <div className="v-wrap">
        <header className="cx__head">
          <p className="v-eyebrow">From page to product</p>
          <h2 id="layered-title" className="h-title">A booking system is more than one screen.</h2>
          <p className="v-lede">The public page, the diary, the reminder and the deposit are one connected thing. Here is our barber booking system pulled apart.</p>
        </header>
        <div className="cx-shell cx-stack" role="group" aria-label="Exploded view of the barber booking demo">
          <div className="cx-frame cx-stack__frame">
            <img className="cx-stack__bg" src={shop} alt="" loading="lazy" decoding="async" />
            <div className="cx-browser">
              <div className="cx-browser__bar"><i /><i /><i /><span>Halden &amp; Co · Diary</span></div>
              <img src={diary} alt="Diary view of the barber booking demo" width={1920} height={1161} loading="lazy" decoding="async" />
            </div>
            <div className="cx-phone"><span className="cx-phone__island" aria-hidden="true" /><img src={mDiary} alt="The same diary on a phone" width={780} height={1688} loading="lazy" decoding="async" /></div>
          </div>
          <div className="cx-panel cx-stack__p cx-stack__p--page">
            <Head title="Booking page" />
            <div className="wg-row"><div><b>Require a deposit</b><span>Held until the appointment</span></div><em className="wg-toggle is-on" /></div>
            <div className="wg-row cx-m-hide"><div><b>Text reminders</b><span>Optional extra</span></div><em className="wg-toggle is-on" /></div>
            <div className="wg-field cx-m-hide"><label>Deposit</label><b>£10.00</b></div>
          </div>
          <div className="cx-panel cx-stack__p cx-stack__p--sms cx-glass">
            <Head title="Reminder" />
            <p className="wg-msg">Hi Sam, you&rsquo;re booked: Skin fade, Sat 12 at 13:00. Reply to move it.</p>
            <span className="wg-meta cx-m-hide">Sent the day before</span>
          </div>
          <div className="cx-panel cx-stack__p cx-stack__p--metric">
            <Head title="Deposits held" />
            <b className="wg-num">£521</b>
            <svg className="wg-spark" viewBox="0 0 120 32" aria-hidden="true"><path d="M2 26 L20 22 L38 24 L56 14 L74 17 L92 8 L118 4" fill="none" stroke="#21825d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <span className="wg-meta cx-m-hide">This month</span>
          </div>
          <figure className="cx-panel cx-stack__p cx-stack__p--photo"><img src={shop} alt="" width={640} height={420} loading="lazy" decoding="async" /><figcaption>The shop it was made for</figcaption></figure>
        </div>
      </div>
    </section>
  );
}

/** The roadside billboard, framed as a soft card: copy left, rounded photo right. */
export function CampaignCard() {
  return (
    <section className="cx cx--paper cx-cmp" aria-labelledby="campaign-title">
      <div className="v-wrap">
        <div className="cx-cmp__card">
          <div className="cx-cmp__copy">
            <h2 id="campaign-title">Skip the faff.</h2>
            <p>Websites, stores and booking systems, built for you.</p>
          </div>
          <div className="cx-cmp__stage">
            <img className="is-on" src={roadside} alt="The Skip the Faff billboard beside a road, with traffic passing" width={1672} height={941} loading="lazy" decoding="async" />
          </div>
        </div>
      </div>
    </section>
  );
}

/* Re-exported for Domains */
export { ShieldCheck, Mail };
