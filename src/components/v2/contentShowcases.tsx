import { Link } from "react-router-dom";
import { ArrowRight, Check, MessageSquare, ShieldCheck } from "@/components/icons";
import billboard from "@/assets/campaign/onesimplesite-billboard.jpg";
import owner from "@/assets/campaign/business-owner.png";
import wedsentDesktop from "@/assets/marquee/wedsent-d.webp";
import wedsentMobile from "@/assets/marquee/wedsent-m.webp";

export function BillboardStory() {
  return (
    <section className="campaign" aria-labelledby="campaign-title">
      <div className="v-wrap campaign__head">
        <p className="v-eyebrow">Made to be noticed</p>
        <h2 id="campaign-title" className="h-title">Your business should look bigger than the template it started from.</h2>
        <p className="v-lede">A clear idea, written properly and art-directed for the place it appears. Website, launch visual, campaign page or the screen over the road.</p>
      </div>
      <figure className="campaign__frame">
        <img src={billboard} alt="A OneSimpleSite campaign displayed on a roadside billboard" width={1402} height={1122} loading="lazy" decoding="async" />
        <figcaption>Campaign concept · OneSimpleSite, 2026</figcaption>
      </figure>
    </section>
  );
}

export function HumanTrust() {
  return (
    <section className="human" aria-labelledby="human-title">
      <div className="v-wrap human__grid">
        <div className="human__portrait" aria-hidden="true">
          <div className="human__note human__note--one"><ShieldCheck size={18} /><b>You approve it</b><span>Nothing goes live unseen.</span></div>
          <div className="human__note human__note--two"><MessageSquare size={18} /><b>Plain-English updates</b><span>No mystery handoff.</span></div>
          <div className="human__note human__note--three"><Check size={18} /><b>Built around the job</b><span>Not a template with your logo.</span></div>
          <img src={owner} alt="" width={750} height={1000} loading="lazy" decoding="async" />
        </div>
        <div className="human__copy">
          <p className="v-eyebrow">People create trust</p>
          <h2 id="human-title" className="h-title">You speak to people who can make the thing.</h2>
          <p className="v-lede">Tell us what is not working. We turn it into a clear page, store or system, show you the real result, and explain what happens next.</p>
          <ol>
            <li><span>01</span><div><b>We listen for the real job.</b><p>More enquiries, fewer missed bookings, simpler stock or less chasing.</p></div></li>
            <li><span>02</span><div><b>We make the work visible.</b><p>Copy, design and working screens are reviewed together.</p></div></li>
            <li><span>03</span><div><b>You keep control.</b><p>Scope, price, ownership and launch are agreed in writing.</p></div></li>
          </ol>
          <Link className="v-btn v-btn--pri" to="/how-it-works">See how we work <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
      </div>
    </section>
  );
}

export function LayeredProductStory() {
  return (
    <section className="layered" aria-labelledby="layered-title">
      <div className="v-wrap layered__head">
        <div>
          <p className="v-eyebrow">From page to product</p>
          <h2 id="layered-title" className="h-title">We design the experience behind the screen.</h2>
        </div>
        <p className="v-lede">Wedsent is a studio prototype for personalised digital wedding invitations: design, invite, guest-specific RSVP and private event details. It is shown as work in progress, not a launched service.</p>
      </div>
      <div className="v-wrap layered__stage" aria-label="Layered interface concept for the Wedsent prototype">
        <div className="layered__browser">
          <div className="layered__chrome"><i /><i /><i /><span>wedsent.vercel.app</span></div>
          <img src={wedsentDesktop} alt="Wedsent invitation prototype on desktop" width={1600} height={1000} loading="lazy" />
        </div>
        <div className="layered__phone"><img src={wedsentMobile} alt="Wedsent invitation prototype on a phone" width={780} height={1688} loading="lazy" /></div>
        <div className="layered__card layered__card--rsvp"><small>RSVP</small><b>2 attending</b><span>Reception · 18:30</span><em>Reply saved</em></div>
        <div className="layered__card layered__card--guest"><small>Guest link</small><b>Sarah &amp; Adam</b><span>Personal wording · private details</span><div><i /><i /><i /></div></div>
        <div className="layered__card layered__card--studio"><small>Studio</small><b>Design slots, not endless controls</b><span>Type · colour · wording · events</span></div>
      </div>
    </section>
  );
}

