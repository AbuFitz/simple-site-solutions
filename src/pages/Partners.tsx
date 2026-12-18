import { trackEvent } from "@/lib/track";
import { sourceHeaders } from "@/lib/attribution";
import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Check, Handshake, Link2, Wallet, Loader2 } from "@/components/icons";
import { Layout } from "@/components/layout/Layout";
import { Seo, breadcrumb } from "@/components/seo/Seo";
import { SITE } from "@/data/site";

const KINDS = ["Web designer or agency", "Freelancer or consultant", "Business adviser or accountant", "Supplier or trade body", "Something else"];
const POINTS = [
  [Handshake, "Introduce, we deliver", "Send us businesses that need a website, online store or booking system. We run the project and keep you updated."],
  [Link2, "Your own link", "Share a personal link or tell us who you referred, so every introduction is credited to you."],
  [Wallet, "Paid for real work", "You are rewarded when an introduction becomes a paying customer, on terms we agree with you in writing first."],
] as const;

export default function Partners() {
  const [v, setV] = useState({ name: "", email: "", org: "", kind: KINDS[0], message: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const [err, setErr] = useState<Record<string, string>>({});
  const set = (k: keyof typeof v) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => setV((p) => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (v.name.trim().length < 2) next.name = "Enter your name.";
    if (!/^\S+@\S+\.\S+$/.test(v.email)) next.email = "Enter a valid email address.";
    setErr(next);
    if (Object.keys(next).length) return;
    const honeypot = (e.currentTarget.elements.namedItem("company_site") as HTMLInputElement).value;
    setStatus("sending");
    const message = `Partner enquiry\nType: ${v.kind}\nOrganisation: ${v.org || "n/a"}\n\n${v.message || "(no message)"}`.slice(0, 2000);
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json", ...sourceHeaders() }, body: JSON.stringify({ name: v.name, email: v.email, message, company_site: honeypot }) });
      if (r.ok && !honeypot) trackEvent("partner_enquiry_sent");
      setStatus(r.ok ? "sent" : "failed");
    } catch { setStatus("failed"); }
  };

  return (
    <Layout>
      <Seo path="/partners" jsonLd={breadcrumb([{ name: "Home", path: "/" }, { name: "Partners", path: "/partners" }])} />
      <section className="pg-compact">
        <div className="v-wrap">
          <p className="v-eyebrow">Partners</p>
          <h1 className="pg-compact__h1">Become a partner.</h1>
          <p className="v-lede" style={{ maxWidth: "56ch" }}>Know businesses that need a website, a store or a booking system? Introduce them to us and we look after the rest.</p>
        </div>
      </section>
      <section className="v-sec" style={{ paddingTop: 12 }}>
        <div className="v-wrap sdl">
          <div className="sdl__h">
            <ul className="pt-list">{POINTS.map(([Icon, t, d]) => <li key={t}><Icon size={20} aria-hidden="true" /><div><b>{t}</b><p>{d}</p></div></li>)}</ul>
          </div>
          <div className="cf__card">
            {status === "sent" ? (
              <div role="status" className="cf__done">
                <span><Check size={22} aria-hidden="true" /></span>
                <h2>Thanks, we have it</h2>
                <p>We'll reply to {v.email} by email.</p>
                <Link className="v-btn" to="/work">See our work <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <h2 className="cw__q">Tell us about you</h2>
                <div className="cf-f"><label htmlFor="pn">Your name</label><input id="pn" value={v.name} onChange={set("name")} aria-invalid={Boolean(err.name)} autoComplete="name" />{err.name && <p role="alert" className="cf-err">{err.name}</p>}</div>
                <div className="cf-f"><label htmlFor="pe">Email</label><input id="pe" type="email" value={v.email} onChange={set("email")} aria-invalid={Boolean(err.email)} autoComplete="email" />{err.email && <p role="alert" className="cf-err">{err.email}</p>}</div>
                <div className="cf-f"><label htmlFor="po">Business or organisation (optional)</label><input id="po" value={v.org} onChange={set("org")} autoComplete="organization" /></div>
                <div className="cf-f"><label htmlFor="pk">You are a</label><select id="pk" value={v.kind} onChange={set("kind")} className="pt-sel">{KINDS.map((k) => <option key={k}>{k}</option>)}</select></div>
                <div className="cf-f"><label htmlFor="pm">How would you like to work together? (optional)</label><textarea id="pm" rows={4} value={v.message} onChange={set("message")} /></div>
                <input type="text" name="company_site" tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px" }} />
                {status === "failed" && <div role="alert" className="cf-fail">We couldn't send that. You can also email <a className="underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</div>}
                <button type="submit" disabled={status === "sending"} className="v-btn v-btn--pri">{status === "sending" ? (<><Loader2 className="animate-spin" size={16} aria-hidden="true" /> Sending…</>) : (<>Send <ArrowRight size={16} aria-hidden="true" /></>)}</button>
                <p className="cw__fine">See our <Link className="underline underline-offset-2" to="/privacy">privacy policy</Link>.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </Layout>
  );
}
