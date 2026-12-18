import { useState } from "react";
import { SidCta } from "@/components/v2/SidCta";
import { Link } from "react-router-dom";
import { ArrowRight, Activity, FileSignature, CreditCard, LifeBuoy, Users, ShieldCheck, Globe, ShoppingBag, CalendarCheck, Wrench, MessageSquare, FileText, Hammer, Rocket, MousePointerClick, ClipboardList, Eye, Check } from "@/components/icons";
import type { LucideIcon } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";

type Step = { icon: LucideIcon; t: string; d: string };
type Route = { id: string; label: string; icon: LucideIcon; lede: string; time: string; steps: Step[]; you: string[]; we: string[]; cta: { to: string; label: string } };

const ROUTES: Route[] = [
  {
    id: "website", label: "Websites", icon: Globe,
    lede: "A fixed price and a short process. Pick a package, send one form, and we do the rest.",
    time: "5 to 7 working days for Launch, 10 to 14 for Growth, from when we have everything we need.",
    steps: [
      { icon: MousePointerClick, t: "Choose", d: "Launch or Growth, at a fixed price." },
      { icon: ClipboardList, t: "Send your brief", d: "One short form with your details, services and area." },
      { icon: Hammer, t: "We build", d: "We write, design and build the pages around your business." },
      { icon: Eye, t: "Review", d: "You see it, ask for changes, and approve when it is right." },
      { icon: Rocket, t: "Launch", d: "It goes live. Optional hosting and care keeps it running." },
    ],
    you: ["Your business details and services", "Photos and logo if you have them", "Feedback on the draft"],
    we: ["Design, copy and build", "Mobile layouts and essential SEO", "Launch and handover"],
    cta: { to: "/packages", label: "See packages" },
  },
  {
    id: "store", label: "Online stores", icon: ShoppingBag,
    lede: "OneSimpleCommerce: your own store, built around your products and looked after monthly.",
    time: "Timing is agreed in the written order before anything starts.",
    steps: [
      { icon: ClipboardList, t: "Send a short brief", d: "Tell us what you sell and how you deliver." },
      { icon: FileText, t: "Agree it in writing", d: "Scope, build fee and monthly price confirmed before the build." },
      { icon: Hammer, t: "We build the store", d: "Storefront, dashboard, payments and delivery set up." },
      { icon: Rocket, t: "Launch", d: "Go live with hosting, security and updates looked after." },
    ],
    you: ["Your products, prices and photos", "Your delivery and returns rules", "A Stripe account for payments"],
    we: ["Storefront and merchant dashboard", "Payments and delivery set up", "Hosting and platform updates"],
    cta: { to: "/start?package=enterprise&type=Online%20shop", label: "Plan my store" },
  },
  {
    id: "booking", label: "Barbers and salons", icon: CalendarCheck,
    lede: "Online booking and a diary for every chair, set up around your shop. Deposits and text reminders are optional extras.",
    time: "We confirm the plan and timing with you in writing.",
    steps: [
      { icon: MessageSquare, t: "Talk", d: "One conversation about your chairs, services and how bookings work now." },
      { icon: FileText, t: "Agree it in writing", d: "What you get and what it costs, before anything is built." },
      { icon: Hammer, t: "Set up", d: "Your services, prices and team added, with customers moved across." },
      { icon: Rocket, t: "Go live", d: "Your booking link replaces the old one, and old bookings are honoured." },
    ],
    you: ["Your services, prices and staff", "An export from your current booking app, if you have one", "Your deposit rules, if you add deposits"],
    we: ["Booking page and diary", "Deposits and text reminders, if you add them", "Moving your customers across"],
    cta: { to: "/contact?topic=booking", label: "Talk to us" },
  },
  {
    id: "garage", label: "Garages", icon: Wrench,
    lede: "Garage software is in development, being shaped with working garages and mobile mechanics.",
    time: "No launch date yet. Talk to us to be among the first.",
    steps: [
      { icon: MessageSquare, t: "Talk to us", d: "Tell us how a job runs from phone call to paid invoice." },
      { icon: Hammer, t: "Help shape it", d: "Your workflow guides what we build." },
      { icon: Rocket, t: "Early access", d: "We contact you when it is ready to use." },
    ],
    you: ["How your jobs run today", "What slows you down most"],
    we: ["Jobs, estimates and invoices", "Live tracking links for customers"],
    cta: { to: "/contact?topic=garage", label: "Talk to us" },
  },
];

const PORTAL: [LucideIcon, string, string][] = [
  [Activity, "See where it is up to", "Your project stage, the date we are aiming for and a checklist of what is ready before launch."],
  [FileSignature, "Sign once, keep the copy", "Agreements are signed on any device and the signed PDF waits in your documents."],
  [CreditCard, "Pay and keep receipts", "Pay on a secure card page, see what is due, and find every receipt in one place."],
  [LifeBuoy, "Ask for changes", "Raise a request, get a reply by email and on the page, and see the whole history."],
  [Users, "Bring your team", "Add colleagues with the access level that suits them, such as view only or billing."],
  [ShieldCheck, "Two-step sign-in", "Switch on an authenticator app so only you can open your account."],
];

function RouteTabs() {
  const [id, setId] = useState(ROUTES[0].id);
  const r = ROUTES.find((x) => x.id === id) ?? ROUTES[0];
  return (
    <div className="hx">
      <div className="hx__tabs" role="tablist" aria-label="What are you getting?">
        {ROUTES.map((x) => (
          <button key={x.id} role="tab" type="button" id={`hx-t-${x.id}`} aria-selected={x.id === id} aria-controls="hx-panel" onClick={() => setId(x.id)}>
            <x.icon size={18} aria-hidden="true" />{x.label}
          </button>
        ))}
      </div>
      <div className="hx__panel" role="tabpanel" id="hx-panel" aria-labelledby={`hx-t-${r.id}`}>
        <p className="hx__lede">{r.lede}</p>
        <ol className="hx__steps" tabIndex={0} aria-label="Steps, swipe or scroll sideways">
          {r.steps.map((s, i) => (
            <li key={s.t}>
              <span className="hx__n">{String(i + 1).padStart(2, "0")}</span>
              <s.icon size={22} aria-hidden="true" />
              <h3>{s.t}</h3>
              <p>{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="hx__time">{r.time}</p>
        <div className="hx__split">
          <div><h4>You bring</h4><ul>{r.you.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul></div>
          <div><h4>We handle</h4><ul>{r.we.map((x) => <li key={x}><Check size={16} aria-hidden="true" />{x}</li>)}</ul></div>
        </div>
        <p><Link className="v-btn v-btn--pri" to={r.cta.to}>{r.cta.label} <ArrowRight size={16} aria-hidden="true" /></Link></p>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <Layout>
      <Seo path="/how-it-works" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "How it works", path: "/how-it-works" }])} />
      <section className="pr">
        <div className="v-wrap">
          <p className="v-eyebrow">How it works</p>
          <h1 className="pr__h">Talk first. <span className="v-grad">Build second.</span></h1>
          <p className="v-lede" style={{ maxWidth: "46ch" }}>Pick what you are getting and see exactly what happens, what we need from you and what we take care of.</p>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 8 }}>
        <div className="v-wrap"><RouteTabs /></div>
      </section>
      <section className="v-sec tone-bone">
        <div className="v-wrap">
          <p className="v-eyebrow">Client portal</p>
          <h2 className="h-title" style={{ maxWidth: "20ch" }}>Everything about your project, in one place.</h2>
          <p className="v-lede" style={{ maxWidth: "52ch" }}>Every customer gets a login to follow the work, so you never have to chase an email thread.</p>
          <ul className="pp-grid" tabIndex={0} aria-label="Client portal features, swipe or scroll sideways">
            {PORTAL.map(([Icon, t, d]) => <li key={t}><Icon size={20} aria-hidden="true" /><h3>{t}</h3><p>{d}</p></li>)}
          </ul>
          <div className="v-actions"><a className="v-btn" href="https://portal.onesimplesite.co.uk/login">Client login <ArrowRight size={15} aria-hidden="true" /></a></div>
        </div>
      </section>
      <SidCta title="Ready to start?" lede="Ask Sid how it works, or tell us about the business and we reply with next steps." chips={["How long does it take?", "What do you need from me?", "What happens after launch?", "Can I make changes later?"]} contact={{ to: "/start", label: "Start a website project" }} goText="Or start a website project" />
    </Layout>
  );
}
