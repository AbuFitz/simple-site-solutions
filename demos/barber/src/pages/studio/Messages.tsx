import { useState } from "react";
import { format } from "date-fns";
import { Mail, MessageSquare } from "lucide-react";
import { skipAhead, useDemo, demoNow } from "../../lib/store";
import { KIND_LABEL } from "../../lib/messages";
import { toast } from "../../components/ui";
import { byId } from "../../lib/hooks";

export function Messages() {
  const s = useDemo((x) => x);
  const [f, setF] = useState<"all" | "scheduled" | "sent">("all");
  const cust = byId(s.customers);
  const list = s.messages.filter((m) => f === "all" || m.status === f).sort((a, b) => f === "scheduled" ? +new Date(a.sendAt) - +new Date(b.sendAt) : +new Date(b.sendAt) - +new Date(a.sendAt)).slice(0, 80);
  const queued = s.messages.filter((m) => m.status === "scheduled").length;
  const next = s.messages.filter((m) => m.status === "scheduled").sort((a, b) => +new Date(a.sendAt) - +new Date(b.sendAt))[0];
  return (
    <div className="page">
      <div className="page__head"><div><span className="eyebrow">{queued} queued</span><h1>Messages</h1></div>
        {next && <button className="btn btn--sm" onClick={() => { skipAhead(Math.max(0, +new Date(next.sendAt) - +demoNow()) + 1000); toast("Skipped to the next send. It has gone out."); }}>Send next due ({format(new Date(next.sendAt), "EEE HH:mm")})</button>}
      </div>
      <div className="card" style={{ marginBottom: 16 }}>
        <p><b>How it works.</b> Every booking schedules its own texts. {s.settings.reminder24 ? "A reminder goes 24 hours before. " : ""}{s.settings.reminder2 ? "Another goes 2 hours before. " : ""}After the visit a thank-you with a rebook link follows. Cancel or move a booking and its queued texts are cancelled and rebuilt. Channel: <b>{s.settings.reminderChannel === "both" ? "SMS and email" : s.settings.reminderChannel === "sms" ? "SMS" : "Email"}</b> (change it in Settings).</p>
        <p className="mut" style={{ marginTop: 8, fontSize: 13 }}>In this demo nothing is actually sent. A live build connects an SMS provider and an email service and keeps this same log.</p>
      </div>
      <div className="seg" role="group" aria-label="Filter" style={{ marginBottom: 12 }}>
        {(["all", "scheduled", "sent"] as const).map((x) => <button key={x} aria-pressed={f === x} onClick={() => setF(x)}>{x[0].toUpperCase() + x.slice(1)}</button>)}
      </div>
      <ul className="list">
        {list.map((m) => (
          <li key={m.id}><div className="row" style={{ alignItems: "flex-start" }}>
            <span className="chip" style={{ padding: 8 }} aria-label={m.channel}>{m.channel === "sms" ? <MessageSquare size={14} /> : <Mail size={14} />}</span>
            <span className="grow"><small style={{ marginBottom: 2 }}>{cust.get(m.customerId)?.name} · {KIND_LABEL[m.kind]}</small><span style={{ whiteSpace: "normal" }}>{m.body}</span></span>
            <span style={{ display: "grid", justifyItems: "end", gap: 4 }}><span className={`chip ${m.status === "sent" ? "chip--ok" : m.status === "scheduled" ? "chip--warn" : ""}`}>{m.status}</span><span className="mono mut" style={{ fontSize: 12 }}>{format(new Date(m.sendAt), "d MMM HH:mm")}</span></span>
          </div></li>
        ))}
      </ul>
    </div>
  );
}
