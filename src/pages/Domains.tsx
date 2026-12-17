import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Globe, ShieldCheck } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { CtaBlock, Faq, faqJsonLd } from "@/components/v2/ui";

const FAQ = [
  { q: "Can you buy the domain for me?", a: "We can check availability, register one standard-priced domain as part of Hosting & Care, and connect it to the website. The order and ownership details are confirmed with you first." },
  { q: "Who owns the domain?", a: "You do. It should be registered using your business details and an email address you control. We can manage the technical settings while you keep ownership." },
  { q: "Can I keep a domain I already have?", a: "Yes. It can normally stay with its current provider. We connect the DNS to the new site and keep email records in place." },
  { q: "Does a domain include email?", a: "A domain and a mailbox are separate. Growth includes setup for one customer-owned business email account; mailbox subscription charges are separate." },
  { q: "Is SSL included?", a: "Yes with OneSimpleSite Hosting & Care. SSL protects the connection to your website and is renewed as part of the managed hosting." },
  { q: "What if the name I want is taken?", a: "We check sensible alternatives: a clearer word, a useful UK ending, or a name that is easier to say. We do not add hyphens and filler words just to force a match." },
];

function DomainFinder() {
  const [name, setName] = useState("");
  const submit = (e: FormEvent) => e.preventDefault();
  const query = name.trim().replace(/\s+/g, "");
  return (
    <form className="domain-search" onSubmit={submit} aria-label="Domain idea">
      <label htmlFor="domain-idea">Start with a name</label>
      <div><Globe size={20} aria-hidden="true" /><input id="domain-idea" value={name} onChange={(e) => setName(e.target.value)} placeholder="yourbusiness" autoComplete="off" /><span>.co.uk</span></div>
      <div className="domain-tlds" aria-hidden="true"><span>.com</span><span>.co.uk</span><span>.shop</span><span>.store</span></div>
      <p>This is a planning tool, not a live availability checker. We confirm availability and the registration price before buying anything.</p>
      <Link className="v-btn v-btn--pri" to={query ? `/contact?topic=domain&name=${encodeURIComponent(query)}` : "/contact?topic=domain"}>Ask us to check it <ArrowRight size={16} aria-hidden="true" /></Link>
    </form>
  );
}

export default function Domains() {
  const schema = [breadcrumb([{ name: "Home", path: "/" }, { name: "Domains", path: "/domains" }]), faqJsonLd(FAQ), { "@context": "https://schema.org", "@type": "Service", name: "Domain setup and connection", provider: { "@type": "Organization", name: "OneSimpleSite", url: "https://onesimplesite.co.uk" }, areaServed: "GB", serviceType: "Domain registration support and DNS setup" }];
  return (
    <Layout>
      <Seo path="/domains" jsonLd={schema} />
      <section className="domain-hero">
        <div className="v-wrap domain-hero__grid">
          <div><p className="bp-eyebrow">Domains, DNS and business email</p><h1>Your name online. <span>Properly yours.</span></h1><p className="v-lede">We help choose the address, register or connect it, keep email working and point everything at the right place.</p><div className="v-actions"><a className="v-btn v-btn--pri" href="#finder">Check a name</a><Link className="v-btn" to="/guides/how-to-choose-a-domain-name">Read the domain guide</Link></div></div>
          <div id="finder"><DomainFinder /></div>
        </div>
      </section>
      <section className="domain-bento v-sec" aria-labelledby="domain-included">
        <div className="v-wrap"><p className="v-eyebrow">From name to live site</p><h2 id="domain-included" className="h-title">The technical bits, handled in one place.</h2>
          <div className="domain-bento__grid">
            <article className="domain-bento__main"><small>01 · Name</small><h3>Short enough to say. Clear enough to remember.</h3><p>We check spelling, likely confusion, social handles and useful alternatives before you commit.</p><div className="domain-tabs"><span>onesimplesite.co.uk</span><span>.com</span><span>.studio</span></div></article>
            <article><small>02 · Ownership</small><ShieldCheck size={30} aria-hidden="true" /><h3>Registered to you.</h3><p>Your business details. Your recovery email. Your renewal date made visible.</p></article>
            <article><small>03 · Connection</small><div className="dns-lines"><i /><i /><i /></div><h3>DNS without the guesswork.</h3><p>Website, www address, email records and verification connected without breaking what already works.</p></article>
            <article className="domain-bento__wide"><small>04 · Included with Hosting &amp; Care</small><ul>{["One standard-priced domain", "SSL and managed hosting", "Weekly backups and security monitoring", "Google Search Console setup"].map((x) => <li key={x}><Check size={17} aria-hidden="true" />{x}</li>)}</ul><Link to="/packages">See hosting and website packages <ArrowRight size={15} /></Link></article>
          </div>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}><div className="v-wrap v-split"><div><p className="v-eyebrow">Keep what works</p><h2 className="h-title">Already own the domain? It can stay where it is.</h2><p className="v-lede">A new website rarely needs a rushed transfer. We can point the existing domain at the new site, preserve the records your email uses and switch over only after the site is checked.</p></div><ol className="domain-steps"><li><span>01</span><b>Record the current settings</b><p>We note the live site and email records first.</p></li><li><span>02</span><b>Connect a private preview</b><p>You approve the site before the domain changes.</p></li><li><span>03</span><b>Switch and test</b><p>Website, forms, SSL and email are checked after launch.</p></li></ol></div></section>
      <section className="v-sec" style={{ paddingTop: 0 }}><div className="v-wrap sdl"><div className="sdl__h"><p className="v-eyebrow">Straight answers</p><h2 className="h-title">Domain questions.</h2></div><Faq items={FAQ} /></div></section>
      <CtaBlock title="Have a name in mind?" lede="Send it over. We will check the sensible options and tell you what is available before anything is registered." primary={{ to: "/contact?topic=domain", label: "Check my domain idea" }} secondary={{ to: "/guides/how-to-choose-a-domain-name", label: "Read the guide" }} />
    </Layout>
  );
}

