import { Link } from "react-router-dom";
import { ArrowRight, Check, ClipboardList, Eye, FileText, Globe, Package, Rocket, Search, ShieldCheck, Store, Wrench, Zap } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { Faq, faqJsonLd } from "@/components/v2/ui";
import { SidCta } from "@/components/v2/SidCta";
import imgStore from "@/assets/photo/store-collage.webp";
import imgSites from "@/assets/photo/sites-collage.webp";

type Platform = {
  path: string; name: string; eyebrow: string; h1: [string, string]; lede: string; hero: string; heroAlt: string;
  does: [string, string][]; fits: string[]; faq: { q: string; a: string }[]; own?: { doesTitle: string; isForLede: string; topic: string; ask: string }; review?: { quote: string[]; who: string; where: string };
};

const SHOPIFY: Platform = {
  path: "/solutions/shopify", name: "Shopify", eyebrow: "Shopify store support",
  h1: ["A Shopify store that sells,", "looked after properly."],
  lede: "New stores, redesigns, fixes and day-to-day changes for Shopify shops. We back up first, show you the result before it goes live, and write down what we changed.",
  hero: imgStore, heroAlt: "Shopify-style online stores shown on desktop and mobile",
  does: [
    ["New store build", "A storefront designed around your products and brand, with collections, product pages and a checkout that is easy to finish."],
    ["Redesigns and theme work", "A cleaner look, faster pages and layouts that work on a phone first, without losing the pages that already rank."],
    ["Products and catalogue", "Product set-up, variants, photos and collections, or a tidy-up of a catalogue that has grown messy."],
    ["Apps and integrations", "Reviews, email, shipping and stock tools connected and checked, and the ones you do not need removed."],
    ["Speed and search", "Cleaner page structure, sensible titles and descriptions, and image sizes that do not slow the store down."],
    ["Fixes and ongoing changes", "Broken pages, small edits and seasonal changes handled for you, so the store does not stall while you run the business."],
  ],
  fits: ["You already sell on Shopify and want it to look and work better", "You are moving from another platform to Shopify", "You want a developer who explains what they are doing in plain English", "You would rather not touch theme code yourself"],
  faq: [
    { q: "Do I have to move to OneSimpleCommerce?", a: "No. OneSimpleCommerce is our own store product, but many businesses are happy on Shopify. We work on your Shopify store as it is, and we will tell you honestly if a different route would suit you better." },
    { q: "What do you back up before you start?", a: "Your theme, products, collections and key store settings, so there is always a way back. We tell you what we have saved before any change is made." },
    { q: "Will my live store be affected while you work?", a: "We build changes on a separate copy of your theme, so your live store keeps trading. Nothing goes live until you have seen it and said yes." },
    { q: "Who owns the store?", a: "You do. It stays in your Shopify account, and we work through the access you give us. You can remove that access at any time." },
    { q: "What does it cost?", a: "It is quoted from a short conversation, because a small fix and a full rebuild are very different jobs. You see the scope and price in writing before we start." },
  ],
  review: {
    quote: ["I cannot recommend this company enough! From start to finish, they were absolutely amazing. They took the time to understand my vision, listened to my ideas and turned my plans into reality.", "Seeing my vision come to life through my website was such an amazing experience. I was extremely happy with the final result, and the attention to detail, professionalism and creativity throughout the process were exceptional."],
    who: "Tamara", where: "Google review for the Graceful Divine Melts store",
  },
};

const IONOS: Platform = {
  path: "/solutions/ionos", name: "IONOS", eyebrow: "IONOS website support",
  h1: ["Your IONOS website,", "built and fixed properly."],
  lede: "Help for websites, shops, domains and email that live on IONOS. We back up first, show you the changes before they go live, and leave you with notes on what was done.",
  hero: imgSites, heroAlt: "Client websites shown in browser windows",
  does: [
    ["Website builds and redesigns", "A new site or a fresh look on your IONOS plan, with clear pages, honest copy and layouts that work on a phone."],
    ["WordPress on IONOS hosting", "Theme and plugin set-up, clean-up and fixes for WordPress sites hosted with IONOS."],
    ["Online shops", "Product pages, delivery and payment set-up for a shop running on your IONOS plan."],
    ["Domains and email", "Pointing your domain at the right place, and sorting email addresses so they work and arrive."],
    ["Moving sites", "Moving a site onto or off IONOS with the old site kept safe until the new one is checked."],
    ["Fixes and updates", "Broken pages, slow pages, outdated plugins and small edits, handled without you having to learn the control panel."],
  ],
  fits: ["Your site is on IONOS and you are stuck with it", "You want a better-looking site without changing host", "You need a domain or email problem sorted", "You are moving to or from IONOS and cannot risk downtime"],
  faq: [
    { q: "Can you work on a site hosted with IONOS?", a: "Yes. You give us the access we need, we work on your site, and you can remove that access whenever you like." },
    { q: "Do I have to change host?", a: "No. We improve what you have first. If moving would genuinely help, we explain why and what it involves before you decide." },
    { q: "What do you back up first?", a: "A full copy of your site files and database, and a note of your domain and email settings, before we make any change." },
    { q: "Will my site go down while you work?", a: "We aim to build changes on a separate copy and show you them first. Switching over is a planned step that you approve." },
    { q: "What does it cost?", a: "It is quoted after a short conversation, with the scope and price in writing before work begins." },
  ],
};

const SYSTEMS: Platform = {
  path: "/solutions/business-systems", name: "business systems", eyebrow: "Custom business systems",
  h1: ["Software built around", "how your business runs."],
  lede: "Customer records, jobs, quotes, invoices, bookings and a login for your team, in one system made for your trade instead of five tools stitched together. Quoted after a conversation, shown to you before it goes live.",
  hero: imgSites, heroAlt: "Client websites and dashboards shown in browser windows",
  own: { doesTitle: "What we build.", isForLede: "OneSimpleSite is an independent studio. We build the system with you, explain it in plain English, and quote it in writing before we start.", topic: "other", ask: "Describe the job you want off your plate" },
  does: [
    ["Customer records", "One place for customers, contact details, notes and history, so nothing lives in a notebook or a text thread."],
    ["Jobs and diaries", "Jobs, appointments and who is doing what, laid out so the day is easy to see on a phone or a desk."],
    ["Quotes and invoices", "Estimates and invoices that come from the same record as the job, with payments tracked against them."],
    ["Online booking", "Customers pick a time themselves, and the booking lands in your diary. Deposits and text reminders can be added as extras."],
    ["Team logins", "A separate, simpler view for the people doing the work, so they see their jobs and not your whole business."],
    ["Customer links", "A page a customer can open to follow a job or booking, so fewer calls start with where are you."],
  ],
  fits: ["You run on spreadsheets, paper or a pile of different apps", "Off-the-shelf software almost fits but not quite", "You run jobs, bookings or visits and need a clear record of each", "You want to own the way your business works, not rent someone else's"],
  faq: [
    { q: "Is this a ready-made product?", a: "Not usually. Our booking system for barbers and salons is a product. Anything wider is built to fit your business, after we have talked through how you work today." },
    { q: "Is this a CRM for my service business?", a: "It can include one. A CRM is the customer records, history and follow-up part, and we build it together with the jobs, quotes, invoices and bookings around it, so the whole day sits in one place rather than a CRM plus five other tools." },
    { q: "Can you build a custom CRM for a small business?", a: "Yes. We start from how you take enquiries, do the work and get paid, then build only what that needs. You see the scope and price in writing first." },
    { q: "What have you built like this?", a: "A booking and back-office system for barbers and salons, a merchant dashboard for online stores, and a back office for a mobile mechanic covering customers, vehicles, jobs, estimates, invoicing, payments, an engineer login and live tracking links." },
    { q: "What does it cost?", a: "It is quoted from a conversation, because a simple customer list and a full job system are very different jobs. You see the scope and price in writing before we start." },
    { q: "How long does it take?", a: "We give you a timeline in the written scope. It depends on what you need, so we do not promise a number before we have heard it." },
    { q: "Do I see it before it goes live?", a: "Yes. We show you a working version first, back up anything we change, and nothing goes live until you have said yes." },
  ],
};

const PROCESS = [
  { icon: ClipboardList, t: "We look first", d: "A short review of your store or site: what is working, what is slowing it down and what is in the way of sales." },
  { icon: ShieldCheck, t: "We back everything up", d: "Before anything is touched, we save a full copy, so there is always a way back." },
  { icon: Eye, t: "You see it before it goes live", d: "We show you the finished changes on a private copy, so you are happy with what happens before it happens." },
  { icon: Rocket, t: "We go live and check", d: "We launch at a sensible time, then test pages, forms, checkout and mobile on real devices." },
  { icon: FileText, t: "We hand over properly", d: "You get a plain-English note of what changed, and we stay on hand if anything needs a second look." },
] as const;

const AGENCY = [
  ["A written scope and price", "You know what is included and what it costs before work starts."],
  ["A backup before any change", "Nothing is edited on a live site without a copy to return to."],
  ["Work on a copy, not the live site", "Changes are built and tested away from your customers."],
  ["A sign-off before launch", "Nothing goes live until you have seen it and approved it."],
  ["Testing on real devices", "Phones, tablets and desktops, plus forms, checkout and links."],
  ["A handover note", "What changed, where, and who to ask if you need more."],
] as const;

const DOES_ICONS = [Store, Globe, Package, Zap, Search, Wrench] as const;

function Page({ p }: { p: Platform }) {
  return (
    <Layout>
      <Seo path={p.path} jsonLd={[breadcrumb([{ name: "Home", path: "/" }, { name: p.own ? "Business systems" : `${p.name} support`, path: p.path }]), faqJsonLd(p.faq), { "@context": "https://schema.org", "@type": "Service", name: p.own ? "Custom business systems" : `${p.name} website and store support`, provider: { "@type": "Organization", name: "OneSimpleSite", url: "https://onesimplesite.co.uk" }, areaServed: "GB", serviceType: p.own ? "Custom business software" : `${p.name} support` }]} />
      <section className="v-dark bp-hero">
        <div className="v-wrap ps-hero">
          <div>
            <p className="bp-eyebrow">{p.eyebrow}</p>
            <h1 className="bp-h1">{p.h1[0]} <span className="v-grad">{p.h1[1]}</span></h1>
            <p className="gh__lede">{p.lede}</p>
            <div className="v-actions"><Link className="v-btn v-btn--pri" to={`/contact?topic=${p.own?.topic ?? "store"}`}>Tell us what you need <ArrowRight size={16} aria-hidden="true" /></Link><a className="v-btn" href="#how">How we work</a></div>
          </div>
          <img className="ps-hero__img" src={p.hero} alt={p.heroAlt} width={1400} height={900} fetchPriority="high" />
        </div>
      </section>

      <section className="v-sec" aria-label={p.own ? "What we build" : `What we do for ${p.name} sites`}>
        <div className="v-wrap">
          <h2 className="h-title">{p.own ? p.own.doesTitle : `What we do on ${p.name}.`}</h2>
          <ul className="ps-grid">{p.does.map(([t, d], i) => { const I = DOES_ICONS[i % DOES_ICONS.length]; return (<li key={t}><I size={26} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></li>); })}</ul>
        </div>
      </section>

      <section className="v-sec" id="how" style={{ paddingTop: 0 }} aria-label="How we work">
        <div className="v-wrap">
          <h2 className="h-title">Safe changes, in the open.</h2>
          <p className="v-lede">We back up before we do anything, and we show you the result before it goes live. That is the part that lets you relax.</p>
          <ol className="ps-steps">{PROCESS.map((s, i) => { const I = s.icon; return (<li key={s.t}><span className="ps-steps__n">{String(i + 1).padStart(2, "0")}</span><I size={24} aria-hidden="true" /><h3>{s.t}</h3><p>{s.d}</p></li>); })}</ol>
        </div>
      </section>

      <section className="v-sec" style={{ paddingTop: 0 }} aria-label="How a good agency works">
        <div className="v-wrap v-split">
          <div>
            <h2 className="h-title">What a good agency does. We do it too.</h2>
            <p className="v-lede">Good studios do not just edit and hope. We follow the same habits, at a size that suits a small business.</p>
          </div>
          <ul className="ps-ag">{AGENCY.map(([t, d]) => (<li key={t}><Check size={18} aria-hidden="true" /><span><b>{t}</b>{d}</span></li>))}</ul>
        </div>
      </section>

      {p.review && (
        <section className="v-sec" style={{ paddingTop: 0 }} aria-label="Customer feedback">
          <div className="v-wrap">
            <figure className="ps-rev">
              <blockquote>{p.review.quote.map((q, i, a) => <p key={q}>{i === 0 ? "\u201C" : ""}{q}{i === a.length - 1 ? "\u201D" : ""}</p>)}</blockquote>
              <figcaption><b>{p.review.who}</b><span>{p.review.where}</span></figcaption>
            </figure>
          </div>
        </section>
      )}

      <section className="v-sec" style={{ paddingTop: 0 }} aria-label="Who this is for">
        <div className="v-wrap sdl">
          <div className="sdl__h">
            <h2 className="h-title">Is this for you?</h2>
            <p className="v-lede">{p.own ? p.own.isForLede : `OneSimpleSite is an independent studio. We are not part of ${p.name} and we do not sell it. We help you get more from it.`}</p>
            <ul className="v-list">{p.fits.map((f) => <li key={f}><span>{f}</span></li>)}</ul>
          </div>
          <Faq items={p.faq} />
        </div>
      </section>

      <SidCta title={p.own ? "Not sure what you need yet?" : `Questions about your ${p.name} site?`} lede="Ask Sid, or tell us what you have and what is not working. We will say honestly what we would do and what it costs." contact={{ to: `/contact?topic=${p.own?.topic ?? "store"}`, label: "Talk to us" }} />
    </Layout>
  );
}

export const ShopifySupport = () => <Page p={SHOPIFY} />;
export const IonosSupport = () => <Page p={IONOS} />;
export const SystemsSupport = () => <Page p={SYSTEMS} />;
export default ShopifySupport;
