import { FormEvent, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Globe, Mail, ShieldCheck } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import imgA from "@/assets/guides/squarespace-or-web-designer.webp";
import imgB from "@/assets/photo/desk.webp";
import imgC from "@/assets/guides/diy-website-builder-or-web-designer.webp";
import { CtaBlock, Faq, faqJsonLd } from "@/components/v2/ui";

const FAQ = [
  { q: "Can you buy the domain for me?", a: "We can check availability, register one standard-priced domain as part of Hosting & Care, and connect it to the website. The order and ownership details are confirmed with you first." },
  { q: "Who owns the domain?", a: "That is confirmed with you in writing before anything is registered. The aim is your business details and an email address you control, with us handling the technical settings." },
  { q: "Can I keep a domain I already have?", a: "Yes. It can normally stay with its current provider. We connect the DNS to the new site and keep email records in place." },
  { q: "Does a domain include email?", a: "A domain and a mailbox are separate. Growth includes setup for one customer-owned business email account; mailbox subscription charges are separate." },
  { q: "Is SSL included?", a: "Yes with OneSimpleSite Hosting & Care. SSL protects the connection to your website and is renewed as part of the managed hosting." },
  { q: "What if the name I want is taken?", a: "We check sensible alternatives: a clearer word, a useful UK ending, or a name that is easier to say. We do not add hyphens and filler words just to force a match." },
];

type Result = { domain: string; available: boolean };

function DomainFinder() {
  const [name, setName] = useState("");
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail">("idle");
  const [results, setResults] = useState<Result[]>([]);
  const query = name.trim().replace(/\s+/g, "");
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (query.length < 2) return;
    setState("busy");
    try {
      const r = await fetch("/api/domain-search", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: query }) });
      if (!r.ok) throw new Error(String(r.status));
      const d = (await r.json()) as { results: Result[] };
      setResults(d.results);
      setState("done");
    } catch {
      setState("fail");
    }
  };
  return (
    <form className="dm-search" onSubmit={submit} aria-label="Domain search">
      <label htmlFor="domain-idea">Start with a name</label>
      <div className="dm-bar"><Globe size={20} aria-hidden="true" /><input id="domain-idea" value={name} onChange={(e) => setName(e.target.value)} placeholder="yourbusiness" autoComplete="off" /><span>.co.uk</span></div>
      {state === "done" && (
        <ul className="dm-found" aria-live="polite">
          {results.map((x) => <li key={x.domain}><span>{x.domain}</span><em className={x.available ? "is-yes" : "is-no"}>{x.available ? "Available" : "Taken"}</em></li>)}
        </ul>
      )}
      {state === "fail" && <p aria-live="polite">We could not check that just now. Send it over and we will check it for you.</p>}
      <div className="dm-search__act">
        <button className="v-btn v-btn--pri" type="submit" disabled={state === "busy" || query.length < 2}>{state === "busy" ? "Checking" : "Check availability"}</button>
        <Link className="v-btn" to={query ? `/contact?topic=domain&name=${encodeURIComponent(query)}` : "/contact?topic=domain"}>Ask us to set it up</Link>
      </div>
    </form>
  );
}

export default function Domains() {
  const schema = [breadcrumb([{ name: "Home", path: "/" }, { name: "Domains", path: "/domains" }]), faqJsonLd(FAQ), { "@context": "https://schema.org", "@type": "Service", name: "Domain setup and connection", provider: { "@type": "Organization", name: "OneSimpleSite", url: "https://onesimplesite.co.uk" }, areaServed: "GB", serviceType: "Domain registration support and DNS setup" }];
  return (
    <Layout>
      <Seo path="/domains" jsonLd={schema} />
      <section className="dm-hero">
        <div className="v-wrap dm-hero__grid">
          <div>
            <p className="v-eyebrow">Domains, DNS and business email</p>
            <h1>Your name online. Set up properly.</h1>
            <p className="v-lede">We help choose the address, register or connect it, keep email working and point everything at the right place.</p>
            <div className="v-actions"><a className="v-btn v-btn--pri" href="#finder">Check a name</a><Link className="v-btn" to="/guides/how-to-choose-a-domain-name">Read the domain guide</Link></div>
          </div>
          <div className="dm-shell" id="finder">
            <ul className="dm-tlds" aria-hidden="true">{[".co.uk", ".com", ".uk", ".shop", ".store", ".studio"].map((t) => <li key={t}>{t}</li>)}</ul>
            <DomainFinder />
          </div>
        </div>
      </section>
      <section className="dm-bento" aria-labelledby="domain-included">
        <div className="v-wrap">
          <p className="v-eyebrow">From name to live site</p>
          <h2 id="domain-included" className="h-title">The technical bits, handled in one place.</h2>
          <div className="dm-grid">
            <article className="dm-tile dm-tile--a">
              <img src={imgA} alt="" loading="lazy" decoding="async" />
              <div className="dm-tile__copy"><h3>Find a name people can say out loud</h3><p>We check spelling, likely confusion and sensible alternatives before you commit.</p></div>
              <div className="dm-ui dm-ui--search">
                <div className="dm-ui__bar"><Globe size={18} aria-hidden="true" /><span>yourbusiness</span><b>.co.uk</b></div>
                <ul>
                  <li><span>yourbusiness.co.uk</span><em>First suggestion</em></li>
                  <li><span>yourbusiness.com</span><em>Worth asking</em></li>
                  <li><span>your-business.co.uk</span><em className="is-no">Avoid</em></li>
                </ul>
              </div>
            </article>
            <article className="dm-tile dm-tile--b">
              <img src={imgB} alt="" loading="lazy" decoding="async" />
              <div className="dm-tile__copy"><h3>Registered details, made visible</h3><p>See who the domain is registered to, where recovery emails go and when it renews.</p></div>
              <div className="dm-ui-pair">
                <div className="dm-ui"><h4>Registration details</h4><dl><dt>Registrant</dt><dd>Your business name</dd><dt>Recovery email</dt><dd>An address you control</dd><dt>Renews</dt><dd>Date shared with you</dd></dl></div>
                <div className="dm-ui"><h4>Auto-renew</h4><p className="dm-ui__state">On</p><label className="dm-ui__tog"><em className="wg-toggle is-on" />Agreed with you first</label></div>
              </div>
            </article>
            <article className="dm-tile dm-tile--c">
              <img src={imgC} alt="" loading="lazy" decoding="async" />
              <div className="dm-tile__copy"><h3>DNS without the guesswork</h3><p>Website, www address, email and verification records connected without breaking what already works.</p></div>
              <div className="dm-ui dm-ui--dns">
                <div className="dm-ui__top"><h4>DNS settings</h4></div>
                <table><thead><tr><th>Host</th><th>Type</th><th>Points to</th></tr></thead><tbody>
                  {[["@", "A", "Your website"], ["www", "CNAME", "Your website"], ["@", "MX", "Your mailbox"], ["@", "TXT", "Verification"], ["_dmarc", "TXT", "Email protection"]].map(([h, t, d]) => <tr key={h + t + d}><td>{h}</td><td>{t}</td><td>{d}</td></tr>)}
                </tbody></table>
              </div>
            </article>
            <article className="dm-incl">
              <h3>Included with Hosting &amp; Care</h3>
              <ul>{["One standard-priced domain", "SSL and managed hosting", "Weekly backups and security monitoring", "Google Search Console setup"].map((x) => <li key={x}><i><Check size={13} aria-hidden="true" /></i>{x}</li>)}</ul>
              <Link className="v-btn v-btn--pri" to="/packages">Website packages and hosting <ArrowRight size={16} aria-hidden="true" /></Link>
            </article>
          </div>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 0 }}><div className="v-wrap v-split"><div><p className="v-eyebrow">Keep what works</p><h2 className="h-title">Already own the domain? It can stay where it is.</h2><p className="v-lede">A new website rarely needs a rushed transfer. We can point the existing domain at the new site, preserve the records your email uses and switch over only after the site is checked.</p></div><ol className="domain-steps"><li><span>01</span><b>Record the current settings</b><p>We note the live site and email records first.</p></li><li><span>02</span><b>Connect a private preview</b><p>You approve the site before the domain changes.</p></li><li><span>03</span><b>Switch and test</b><p>Website, forms, SSL and email are checked after launch.</p></li></ol></div></section>
      <section className="v-sec" style={{ paddingTop: 0 }}><div className="v-wrap sdl"><div className="sdl__h"><p className="v-eyebrow">Straight answers</p><h2 className="h-title">Domain questions.</h2></div><Faq items={FAQ} /></div></section>
      <CtaBlock title="Have a name in mind?" lede="Send it over. We will check the sensible options and tell you what is available before anything is registered." primary={{ to: "/contact?topic=domain", label: "Check my domain idea" }} secondary={{ to: "/guides/how-to-choose-a-domain-name", label: "Read the guide" }} />
    </Layout>
  );
}

