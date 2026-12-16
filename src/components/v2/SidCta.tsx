import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUp } from "@/components/icons";

const CHIPS = ["How much does a website cost?", "Can you help with my Shopify store?", "Do you do booking for barbers?", "What happens after I get in touch?"];

/** Opens the real chat (Sid) from anywhere on the page. */
export const openSid = () => window.dispatchEvent(new CustomEvent("oss-open-chat"));

/** A call to action with Sid opened up: ask a question here and the chat takes over, or go to the contact form. */
export function SidCta({ title = "Ask Sid anything.", lede = "Sid is our assistant. Ask about prices, what we build or how it works. For anything specific, talk to us.", contact = { to: "/contact", label: "Talk to us" } }: { title?: string; lede?: string; contact?: { to: string; label: string } }) {
  const [q, setQ] = useState("");
  return (
    <section className="v-sec v-dark sidcta" aria-label="Ask Sid">
      <div className="v-wrap">
        <h2 className="sidcta__h">{title}</h2>
        <p className="sidcta__l">{lede}</p>
        <form className="sidcta__box" onSubmit={(e) => { e.preventDefault(); openSid(); }}>
          <label className="sr-only" htmlFor="sid-q">Your question for Sid</label>
          <textarea id="sid-q" rows={3} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask about a website, a store or a booking system…" />
          <div className="sidcta__bar"><span>Sid · OneSimpleSite assistant</span><button type="submit" aria-label="Open chat with Sid"><ArrowUp size={18} aria-hidden="true" /></button></div>
        </form>
        <div className="sidcta__chips">{CHIPS.map((c) => <button key={c} type="button" onClick={openSid}>{c}</button>)}</div>
        <p className="sidcta__go"><Link to={contact.to}>{contact.label} instead</Link></p>
      </div>
    </section>
  );
}
