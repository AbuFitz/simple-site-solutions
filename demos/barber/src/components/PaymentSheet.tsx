import { useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { Sheet } from "./ui";
import { gbp } from "../lib/format";

/**
 * A stand-in for a real card form. Nothing is sent anywhere. In a live build this step is
 * a hosted payment page (for example Stripe Checkout) so card details never touch the site.
 */
export function PaymentSheet({ amount, label, onPaid, onClose }: { amount: number; label: string; onPaid: () => void; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  const [num, setNum] = useState("4242 4242 4242 4242");
  const [exp, setExp] = useState("12 / 34");
  const [cvc, setCvc] = useState("123");
  const [name, setName] = useState("");
  const fmt = (v: string) => v.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
  const ok = num.replace(/\s/g, "").length === 16 && exp.length >= 5 && cvc.length >= 3 && name.trim().length > 1;

  const pay = () => {
    setBusy(true);
    setTimeout(() => {
      onPaid();
    }, 1300);
  };

  return (
    <Sheet title={`Pay ${gbp(amount)} deposit`} onClose={busy ? () => undefined : onClose}>
      <p className="mut" style={{ marginBottom: 14 }}>{label}</p>
      <div className="paynote"><ShieldCheck size={16} aria-hidden="true" /> <span><b>Demo payment.</b> A test card is filled in. No money moves and nothing is stored.</span></div>
      <form onSubmit={(e) => { e.preventDefault(); if (ok && !busy) pay(); }} style={{ display: "grid", gap: 12, marginTop: 14 }}>
        <label className="field"><span>Name on card</span><input className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="cc-name" placeholder="Your name" /></label>
        <label className="field"><span>Card number</span><input className="input mono" inputMode="numeric" value={num} onChange={(e) => setNum(fmt(e.target.value))} autoComplete="cc-number" /></label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <label className="field"><span>Expiry</span><input className="input mono" value={exp} onChange={(e) => setExp(e.target.value)} autoComplete="cc-exp" /></label>
          <label className="field"><span>CVC</span><input className="input mono" inputMode="numeric" value={cvc} onChange={(e) => setCvc(e.target.value.replace(/\D/g, "").slice(0, 4))} autoComplete="cc-csc" /></label>
        </div>
        <button className="btn btn--brass" type="submit" disabled={!ok || busy} style={{ marginTop: 4 }}>
          {busy ? "Taking payment…" : <><Lock size={15} aria-hidden="true" /> Pay {gbp(amount)}</>}
        </button>
        <p className="mut" style={{ fontSize: 12.5, textAlign: "center" }}>Your deposit comes off the price on the day. Cancel outside the notice window and it is refunded automatically.</p>
      </form>
    </Sheet>
  );
}
