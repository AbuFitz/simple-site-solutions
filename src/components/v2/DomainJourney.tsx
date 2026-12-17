import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Globe } from "@/components/icons";

type Stage = { t: string; d: string; ui: () => JSX.Element };
type Path = { id: string; tab: string; lead: string; stages: Stage[] };

const Rows = ({ head, rows }: { head: string; rows: [string, string, string?][] }) => (
  <div className="dmj-ui">
    <h4>{head}</h4>
    <ul>{rows.map(([a, b, c]) => <li key={a + b}><span>{a}</span><b>{b}</b>{c && <em>{c}</em>}</li>)}</ul>
  </div>
);

const PATHS: Path[] = [
  { id: "new", tab: "I need a domain", lead: "From a name idea to an address that works.",
    stages: [
      { t: "Choose the name", d: "We check spelling, likely confusion and sensible endings before you commit.", ui: () => (
        <div className="dmj-ui"><div className="dmj-bar"><Globe size={18} aria-hidden="true" /><span>yourbusiness</span><b>.co.uk</b></div>
          <ul><li><span>yourbusiness.co.uk</span><em>First suggestion</em></li><li><span>yourbusiness.com</span><em>Worth asking</em></li><li><span>your-business.co.uk</span><em className="is-no">Avoid</em></li></ul></div>) },
      { t: "Register it properly", d: "The registered details and recovery email are agreed with you before anything is bought.", ui: () => (
        <div className="dmj-ui"><h4>Registration details</h4><dl><dt>Registrant</dt><dd>Your business name</dd><dt>Recovery email</dt><dd>An address you control</dd><dt>Renews</dt><dd>Date shared with you</dd></dl><div className="dmj-tog"><i className="wg-toggle is-on" />Auto-renew, agreed with you first</div></div>) },
      { t: "Point it at the site", d: "Website, www address and verification records are set up so nothing is left half connected.", ui: () => (
        <div className="dmj-ui"><h4>DNS settings</h4><table><thead><tr><th>Host</th><th>Type</th><th>Points to</th></tr></thead><tbody>{[["@", "A", "Your website"], ["www", "CNAME", "Your website"], ["@", "TXT", "Verification"]].map(([h, t, p]) => <tr key={h + t}><td>{h}</td><td>{t}</td><td>{p}</td></tr>)}</tbody></table></div>) },
      { t: "Connect business email", d: "Growth includes setup for one email account on your domain. The mailbox subscription is separate.", ui: () => (
        <Rows head="Business email" rows={[["hello@yourbusiness.co.uk", "Connected"], ["Mail records", "Added to DNS"], ["Mailbox subscription", "Billed by the provider"]]} />) },
      { t: "Check it all, then launch", d: "Website, forms, SSL and email are tested before the address goes live.", ui: () => (
        <Rows head="Launch checks" rows={[["SSL certificate", "Active"], ["www redirect", "Working"], ["Enquiry form", "Tested"], ["Email", "Tested"]]} />) },
    ] },
  { id: "have", tab: "I already own one", lead: "Keep the domain where it is. We handle the switch.",
    stages: [
      { t: "Record what exists", d: "We note the live site and email records first, so nothing your email relies on is lost.", ui: () => (
        <Rows head="Current settings" rows={[["Website record", "Noted"], ["Email records", "Noted"], ["Verification records", "Noted"]]} />) },
      { t: "Preview privately", d: "You approve the new site on a private address before the domain changes.", ui: () => (
        <div className="dmj-ui dmj-ui--browser"><div className="dmj-chrome"><i /><i /><i /><span>Private preview</span></div><div className="dmj-page"><b>Your new website</b><p>Visible only to you until you approve it.</p></div></div>) },
      { t: "Switch the records", d: "The domain is pointed at the new site once you have said yes. Email records stay in place.", ui: () => (
        <div className="dmj-ui"><h4>Website record</h4><div className="dmj-swap"><span>Old host</span><ArrowRight size={18} aria-hidden="true" /><b>Your new website</b></div><p className="dmj-note">Email records are left as they are.</p></div>) },
      { t: "Test after launch", d: "Website, forms, SSL and email are checked once the change has taken effect.", ui: () => (
        <Rows head="After launch" rows={[["Website", "Loading"], ["SSL certificate", "Active"], ["Enquiry form", "Tested"], ["Email", "Tested"]]} />) },
    ] },
];

export function DomainJourney() {
  const [pid, setPid] = useState(PATHS[0].id);
  const [n, setN] = useState(0);
  const list = useRef<HTMLOListElement>(null);
  const path = PATHS.find((p) => p.id === pid)!;
  const stage = path.stages[Math.min(n, path.stages.length - 1)];
  const pick = (i: number) => { setN(i); const b = list.current?.children[i] as HTMLElement | undefined; b?.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" }); };
  const UI = stage.ui;
  return (
    <section className="dmj" aria-labelledby="dmj-h">
      <div className="v-wrap">
        <header className="dmj__head">
          <span className="v-eyebrow">The process</span>
          <h2 id="dmj-h" className="h-title">From name to live site, step by step.</h2>
          <div className="dmj__paths" role="tablist" aria-label="Where are you starting from">
            {PATHS.map((p) => <button key={p.id} role="tab" type="button" aria-selected={p.id === pid} className={p.id === pid ? "is-on" : ""} onClick={() => { setPid(p.id); setN(0); }}>{p.tab}</button>)}
          </div>
        </header>
        <div className="dmj__body">
          <ol className="dmj__list" ref={list} aria-label={path.lead}>
            {path.stages.map((s, i) => (
              <li key={pid + s.t}><button type="button" onClick={() => pick(i)} aria-current={i === n ? "step" : undefined} className={(i === n ? "is-on " : "") + (i < n ? "is-done" : "")}><b>{i + 1}</b><span>{s.t}</span></button></li>
            ))}
          </ol>
          <div className="dmj__stage">
            <div className="dmj__copy" key={pid + n + "c"}><small>Step {n + 1} of {path.stages.length}</small><h3>{stage.t}</h3><p>{stage.d}</p></div>
            <div className="dmj__panel"><div className="dmj__card" key={pid + n + "u"}><UI /></div></div>
            <div className="dmj__nav">
              <button type="button" className="v-btn" disabled={n === 0} onClick={() => pick(n - 1)}>Back</button>
              {n < path.stages.length - 1
                ? <button type="button" className="v-btn v-btn--pri" onClick={() => pick(n + 1)}>Next step <ArrowRight size={16} aria-hidden="true" /></button>
                : <Link className="v-btn v-btn--pri" to="/contact?topic=domain">Start with my domain <ArrowRight size={16} aria-hidden="true" /></Link>}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
