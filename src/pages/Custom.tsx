import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Faq, faqJsonLd, PageHero, Reveal } from "@/components/v2/ui";

const KINDS = [
  { t: "Customer portals", d: "A login where customers see their bookings, quotes, invoices, documents or order status, so they stop ringing to ask." },
  { t: "Simple CRMs", d: "Leads, customers and the conversation history in one place, with follow-up reminders, built around your sales steps." },
  { t: "Management dashboards", d: "The five numbers you check every morning, drawn from the tools you already use, on one page." },
  { t: "Booking and scheduling", d: "Appointments, classes, site visits or rentals, with rules for deposits, capacity and cancellations." },
  { t: "Quotes, jobs and invoices", d: "From enquiry to paid invoice, with the paperwork generated instead of retyped." },
  { t: "Internal tools", d: "The spreadsheet that has become the business, turned into something with logins, validation and a backup." },
];

const FAQ = [
  { q: "When is a custom system the right answer?", a: "When the way you work is the thing that sets you apart, or when you are stitching three tools and a spreadsheet together to do one job. If an off-the-shelf tool already does it well, we will say so." },
  { q: "How do you start?", a: "One conversation about how the work moves through your business. Then a written scope: what we will build, what it will cost, what is not included and what it costs to run. You decide before anything is built." },
  { q: "Who looks after it afterwards?", a: "We do, under a hosting and support arrangement agreed up front. You own your data throughout." },
  { q: "Can it connect to the tools we already use?", a: "Often, yes: payments, email, SMS, calendars and accounting tools commonly have the integrations needed. We check what is possible before quoting." },
];

export default function Custom() {
  return (
    <Layout>
      <Seo path="/solutions/custom" jsonLd={[breadcrumb([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }, { name: "Custom systems", path: "/solutions/custom" }]), faqJsonLd(FAQ)]} />
      <PageHero eyebrow="Custom systems" title={<>Software shaped around <span className="v-grad">how you work.</span></>} lede="Portals, CRMs, dashboards and operational systems for small businesses that have outgrown spreadsheets and generic apps." />
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <div className="v-grid v-grid--3">{KINDS.map((k) => <Reveal key={k.t}><div className="v-card" style={{ height: "100%" }}><h3 className="v-h3">{k.t}</h3><p>{k.d}</p></div></Reveal>)}</div>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}>
        <div className="v-wrap">
          <span className="v-eyebrow">How we work</span><h2 className="v-h2">Small, working pieces, shown early.</h2>
          <ol className="v-steps">
            <li><b>Understand</b><p>We follow one real job through your business and write down where time and information get lost.</p></li>
            <li><b>Scope</b><p>A written plan with a price. Core features first, the nice-to-haves clearly separate.</p></li>
            <li><b>Build</b><p>You see working screens in days, with your own data shapes, and steer as we go.</p></li>
            <li><b>Run</b><p>Hosting, backups and support agreed in writing, and a roadmap for what to add next.</p></li>
          </ol>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}><div className="v-wrap"><span className="v-eyebrow">Questions</span><h2 className="v-h2">Before you ask.</h2><Faq items={FAQ} /></div></section>
      <CtaBlock title="Got a job the business does badly?" lede="Describe it in a few lines. We will tell you honestly whether software would help." />
    </Layout>
  );
}
