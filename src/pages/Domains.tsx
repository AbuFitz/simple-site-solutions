import { FormEvent, useEffect, useRef, useState } from "react";
import { sourceHeaders } from "@/lib/attribution";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Globe, Mail, ShieldCheck } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import imgA from "@/assets/guides/squarespace-or-web-designer.webp";
import imgB from "@/assets/photo/desk.webp";
import imgC from "@/assets/guides/diy-website-builder-or-web-designer.webp";
import { ShaderGradient } from "@/components/v2/ShaderGradient";
import { DomainJourney } from "@/components/v2/DomainJourney";
import { Faq, faqJsonLd } from "@/components/v2/ui";

const FAQ = [
  { q: "Can you buy the domain for me?", a: "We can check availability, register one standard-priced domain as part of Hosting & Care, and connect it to the website. The order and ownership details are confirmed with you first." },
  { q: "Who owns the domain?", a: "That is confirmed with you in writing before anything is registered. The aim is your business details and an email address you control, with us handling the technical settings." },
  { q: "Can I keep a domain I already have?", a: "Yes. It can normally stay with its current provider. We connect the DNS to the new site and keep email records in place." },
  { q: "Does a domain include email?", a: "A domain and a mailbox are separate. Growth includes setup for one customer-owned business email account; mailbox subscription charges are separate." },
  { q: "Is SSL included?", a: "Yes with OneSimpleSite Hosting & Care. SSL protects the connection to your website and is renewed as part of the managed hosting." },
  { q: "What if the name I want is taken?", a: "We check sensible alternatives: a clearer word, a useful UK ending, or a name that is easier to say. We do not add hyphens and filler words just to force a match." },
];

type Result = { domain: string; available: boolean };
const ENDINGS = [".co.uk", ".com", ".uk", ".shop", ".store"];

function DomainFinder({ id = "finder" }: { id?: string }) {
  const [name, setName] = useState("");
  const [tld, setTld] = useState(ENDINGS[0]);
  const [state, setState] = useState<"idle" | "busy" | "done" | "fail">("idle");
  const [results, setResults] = useState<Result[]>([]);
  const [searched, setSearched] = useState("");
  const [pick, setPick] = useState<string | null>(null);
  const [step, setStep] = useState<0 | 1 | 2 | 3 | "sent">(0);
  const [form, setForm] = useState({ name: "", email: "", phone: "", note: "" });
  const [errs, setErrs] = useState<Record<string, string>>({});
  const [send, setSend] = useState<"idle" | "sending" | "failed">("idle");
  const [failMsg, setFailMsg] = useState("");
  const resRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (pick) resRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }); }, [pick, step]);
  const choose = (d: string) => { setPick(d); setStep(0); setErrs({}); setSend("idle"); };
  const back = () => { setPick(null); setSend("idle"); };
  const FLOW = [
    { q: "What should we call you?", key: "name" as const, type: "text", ph: "Your name", ac: "name" },
    { q: "Where do we reply?", key: "email" as const, type: "email", ph: "you@yourbusiness.co.uk", ac: "email" },
    { q: "Best number? Optional.", key: "phone" as const, type: "tel", ph: "07…", ac: "tel" },
  ];
  const advance = (e: FormEvent) => {
    e.preventDefault();
    if (typeof step !== "number" || step > 2) return;
    const f = FLOW[step];
    if (f.key === "name" && form.name.trim().length < 2) return setErrs({ name: "Pop your name in so we know who to reply to" });
    if (f.key === "email" && !/^\S+@\S+\.\S+$/.test(form.email.trim())) return setErrs({ email: "That email does not look right yet" });
    setErrs({}); setStep((step + 1) as 1 | 2 | 3);
  };
  const setF = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const submitDetails = async () => {
    const honey = "";
    setSend("sending");
    const message = `Domain request: ${pick}\nWanted: register it and connect it to my website\n${form.phone.trim() ? `Phone: ${form.phone.trim()}\n` : ""}${form.note.trim() ? `\nNote: ${form.note.trim()}` : ""}`.slice(0, 2000);
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json", ...sourceHeaders() }, body: JSON.stringify({ name: form.name.trim(), email: form.email.trim(), message, company_site: honey }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { setStep("sent"); setSend("idle"); return; }
      if (r.status === 400 && j.fields) { setErrs(j.fields); setStep(j.fields.email ? 1 : 0); }
      setFailMsg(r.status === 429 ? "Too many attempts. Please wait a few minutes and try again." : j.error || "We could not send that.");
      setSend("failed");
    } catch {
      setFailMsg("We could not reach the server. Check your connection and try again.");
      setSend("failed");
    }
  };
  const query = name.trim().toLowerCase().replace(/\.[a-z.]+$/, "").replace(/[^a-z0-9-]/g, "");
  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (query.length < 2) return;
    setState("busy");
    try {
      const r = await fetch("/api/domain-search", { method: "POST", headers: { "Content-Type": "application/json", ...sourceHeaders() }, body: JSON.stringify({ name: query }) });
      if (!r.ok) throw new Error(String(r.status));
      const d = (await r.json()) as { results: Result[] };
      setResults([...d.results].sort((a, b) => Number(b.domain.endsWith(tld)) - Number(a.domain.endsWith(tld))));
      setSearched(query);
      setState("done");
    } catch {
      setState("fail");
    }
  };
  if (pick) {
    const n = typeof step === "number" ? step : 3;
    const f = n < 3 ? FLOW[n] : null;
    return (
      <div className="dmh__finder dmh__flow" id={id} ref={resRef}>
        <div className="dmh__fhead">
          <span className="dmh__fdom">{pick}</span>
          {step !== "sent" && <button type="button" onClick={back}>Change</button>}
        </div>
        {step !== "sent" && <div className="dmh__prog" aria-hidden="true">{[0, 1, 2, 3].map((i) => <i key={i} className={i <= n ? "is-on" : ""} />)}</div>}
        {step === "sent" ? (
          <div className="dmh__fpane dmh__fdone" key="sent" aria-live="polite">
            <div className="dmh__tick"><Check size={26} aria-hidden="true" /></div>
            <h2>Request sent.</h2>
            <p>A copy is on its way to {form.email.trim()}. We will confirm the details with you before anything is registered.</p>
            <div className="dmh__acts"><Link to="/pricing">See Hosting &amp; Care</Link><button type="button" onClick={() => { setPick(null); setStep(0); setForm({ name: "", email: "", phone: "", note: "" }); }}>Check another name</button></div>
          </div>
        ) : f ? (
          <form className="dmh__fpane" key={"q" + n} onSubmit={advance} noValidate>
            <h2>{f.q}</h2>
            <div className="dmh__bar">
              <input autoFocus type={f.type} autoComplete={f.ac} aria-label={f.q} value={form[f.key]} onChange={setF(f.key)} placeholder={f.ph} aria-invalid={Boolean(errs[f.key])} />
              <button type="submit">{f.key === "phone" && !form.phone.trim() ? "Skip" : "Next"}</button>
            </div>
            {errs[f.key] && <p className="dmh__ferr" role="alert">{errs[f.key]}</p>}
            {n > 0 && <button type="button" className="dmh__fback" onClick={() => setStep((n - 1) as 0 | 1)}>Back</button>}
          </form>
        ) : (
          <div className="dmh__fpane" key="review">
            <h2>Looks right?</h2>
            <dl className="dmh__sum">
              <div><dt>Domain</dt><dd>{pick}</dd></div>
              <div><dt>Name</dt><dd>{form.name.trim()}</dd></div>
              <div><dt>Reply to</dt><dd>{form.email.trim()}</dd></div>
              {form.phone.trim() && <div><dt>Phone</dt><dd>{form.phone.trim()}</dd></div>}
            </dl>
            <ul className="dmh__next">
              <li><b>1</b>We check the name and your details by email.</li>
              <li><b>2</b>You confirm the order and who it is registered to.</li>
              <li><b>3</b>We register it and connect it to your site.</li>
            </ul>
            {send === "failed" && <p className="dmh__ferr" role="alert">{failMsg}</p>}
            <button type="button" className="dmh__send" disabled={send === "sending"} onClick={() => void submitDetails()}>{send === "sending" ? "Sending" : "Send request"}</button>
            <button type="button" className="dmh__fback" onClick={() => setStep(2)}>Back</button>
          </div>
        )}
      </div>
    );
  }
  return (
    <div className="dmh__finder" id={id}>
      <form className="dmh__bar" onSubmit={submit} aria-label="Domain search">
        <label htmlFor={id + "-idea"} className="v-sr">Your business name</label>
        <input id={id + "-idea"} value={name} onChange={(e) => setName(e.target.value)} placeholder="yourbusiness" autoComplete="off" autoCapitalize="off" spellCheck={false} />
        <span className="dmh__tld" aria-hidden="true">{tld}</span>
        <button type="submit" disabled={state === "busy" || query.length < 2}>{state === "busy" ? "Checking" : "Check availability"}</button>
      </form>
      <div className="dmh__chips" role="group" aria-label="Preferred ending">
        {ENDINGS.map((t) => <button key={t} type="button" className={t === tld ? "is-on" : ""} aria-pressed={t === tld} onClick={() => setTld(t)}>{t}</button>)}
      </div>
      {state === "done" && (
        <div className="dmh__res" aria-live="polite" ref={resRef}>
          <div className="dmh__pane" key="pick">
            <h2>Results for <b>{searched}</b></h2>
            <ul>
              {results.map((x, i) => (
                <li key={x.domain} className={i === 0 ? "is-top" : ""} style={{ animationDelay: i * 60 + "ms" }}>
                  <span className="dmh__dom">{x.domain}</span>
                  <em className={x.available ? "is-yes" : "is-no"}>{x.available ? "Available" : "Taken"}</em>
                  {x.available ? <button type="button" className="dmh__pick" onClick={() => choose(x.domain)}>Choose this one <ArrowRight size={14} aria-hidden="true" /></button> : <span className="dmh__na">Try another ending</span>}
                </li>
              ))}
            </ul>
            <p>Nothing is registered or charged until you have confirmed the details with us.</p>
          </div>
        </div>
      )}
      {state === "fail" && <div className="dmh__res" aria-live="polite"><p>We could not check that just now. <Link to={`/contact?topic=domain&name=${encodeURIComponent(query)}`}>Send it over and we will check it for you.</Link></p></div>}
    </div>
  );
}

export default function Domains() {
  const schema = [breadcrumb([{ name: "Home", path: "/" }, { name: "Domains", path: "/domains" }]), faqJsonLd(FAQ), { "@context": "https://schema.org", "@type": "Service", name: "Domain setup and connection", provider: { "@type": "Organization", name: "OneSimpleSite", url: "https://onesimplesite.co.uk" }, areaServed: "GB", serviceType: "Domain registration support and DNS setup" }];
  return (
    <Layout>
      <Seo path="/domains" jsonLd={schema} />
      <section className="dmh" aria-labelledby="dmh-h">
        <div className="v-wrap">
          <div className="dmh__stage">
            <ShaderGradient colors={["#0a1f17", "#1f6b4d", "#2a3f9e", "#8a4fd0", "#2fe08f"]} />
            <div className="dmh__in">
              <p className="v-eyebrow">Domains, DNS and business email</p>
              <h1 id="dmh-h">Find the name.<br /> We handle the rest.</h1>
              <p className="dmh__lede">Check what is available, then we register or connect it, keep your email working and point everything at the right place.</p>
              <DomainFinder />
            </div>
          </div>
          <ul className="dmh__facts">
            <li><span>SSL and one standard-priced domain with Hosting &amp; Care</span></li>
            <li><span>Business email setup included with Growth</span></li>
            <li><span>Already own one? It can stay where it is</span></li>
          </ul>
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
                <div className="dm-ui__bar"><span>yourbusiness</span><b>.co.uk</b></div>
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
      <DomainJourney />

      <section className="v-sec dm-faq"><div className="v-wrap sdl"><div className="sdl__h"><p className="v-eyebrow">Straight answers</p><h2 className="h-title">Domain questions.</h2></div><Faq items={FAQ} /></div></section>
      <section className="dmh dmh--end" aria-labelledby="dmh-end-h">
        <div className="v-wrap">
          <div className="dmh__stage">
            <ShaderGradient colors={["#0a1424", "#2a3f9e", "#8a4fd0", "#1f6b4d", "#2fe08f"]} />
            <div className="dmh__in">
              <p className="v-eyebrow">Have a name in mind?</p>
              <h2 id="dmh-end-h" className="dmh__title">Type it in.<br /> See what is free.</h2>
              <p className="dmh__lede">Check it now. If it is available, tell us where to reach you and we will take it from there. Nothing is registered until you have confirmed.</p>
              <DomainFinder id="finder-end" />
              <div className="dmh__alt"><Link to="/guides/how-to-choose-a-domain-name">How to choose a name</Link><Link to="/contact?topic=domain">Talk it through with us</Link></div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}

