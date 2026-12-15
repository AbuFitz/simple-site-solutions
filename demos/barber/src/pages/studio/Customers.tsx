import { useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { format } from "date-fns";
import { updateCustomer, useDemo } from "../../lib/store";
import { gbp, longDay, timeLabel } from "../../lib/format";
import { StatusChip } from "../../components/ui";

export function Customers() {
  const s = useDemo((x) => x);
  const [q, setQ] = useState("");
  const rows = useMemo(() => s.customers.map((c) => {
    const appts = s.appointments.filter((a) => a.customerId === c.id);
    const done = appts.filter((a) => a.status === "completed");
    const last = [...done].sort((a, b) => +new Date(b.start) - +new Date(a.start))[0];
    return { c, visits: done.length, spend: done.reduce((t, a) => t + a.price, 0), last: last ? new Date(last.start) : null, noShows: appts.filter((a) => a.status === "no_show").length };
  }).filter((r) => (r.c.name + r.c.phone + r.c.email).toLowerCase().includes(q.toLowerCase())).sort((a, b) => b.visits - a.visits), [s, q]);
  return (
    <div className="page">
      <div className="page__head"><div><span className="eyebrow">{s.customers.length} customers</span><h1>Customers</h1></div></div>
      <input className="input" type="search" placeholder="Search name, phone or email" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search customers" />
      <ul className="list" style={{ marginTop: 14 }}>
        {rows.slice(0, 60).map(({ c, visits, spend, last, noShows }) => (
          <li key={c.id}><Link className="row" to={`/studio/customers/${c.id}`}>
            <span className="grow"><b>{c.name}</b><small>{c.phone} · {last ? `last visit ${format(last, "d MMM")}` : "no visits yet"}</small></span>
            {noShows > 0 && <span className="chip chip--bad hide-s">{noShows} no-show</span>}
            {c.tags.slice(0, 1).map((t) => <span key={t} className="chip chip--brass hide-s">{t}</span>)}
            <span className="mono mut">{visits} visits · {gbp(spend, { plain: true })}</span>
          </Link></li>
        ))}
        {rows.length === 0 && <li className="mut" style={{ padding: 18 }}>No match.</li>}
      </ul>
    </div>
  );
}

export function CustomerDetail() {
  const { id } = useParams();
  const s = useDemo((x) => x);
  const c = s.customers.find((x) => x.id === id);
  if (!c) return <div className="page"><p>Customer not found. <Link to="/studio/customers">Back</Link></p></div>;
  const appts = s.appointments.filter((a) => a.customerId === c.id).sort((a, b) => +new Date(b.start) - +new Date(a.start));
  const done = appts.filter((a) => a.status === "completed");
  const msgs = s.messages.filter((m) => m.customerId === c.id).sort((a, b) => +new Date(b.sendAt) - +new Date(a.sendAt)).slice(0, 6);
  return (
    <div className="page">
      <p style={{ marginBottom: 10 }}><Link to="/studio/customers" className="mut">← Customers</Link></p>
      <div className="page__head"><div><span className="eyebrow">Customer since {format(new Date(c.createdAt), "MMM yyyy")}</span><h1>{c.name}</h1></div></div>
      <div className="kpis">
        <div className="kpi"><span>Visits</span><b>{done.length}</b></div>
        <div className="kpi"><span>Spent</span><b>{gbp(done.reduce((t, a) => t + a.price, 0))}</b></div>
        <div className="kpi"><span>No-shows</span><b>{appts.filter((a) => a.status === "no_show").length}</b></div>
        <div className="kpi"><span>Prefers</span><b style={{ fontSize: 18 }}>{s.staff.find((p) => p.id === c.preferredStaffId)?.name ?? "No preference"}</b></div>
      </div>
      <p className="mut" style={{ margin: "14px 0 6px" }}>{c.phone} · {c.email} · {c.marketing ? "OK to send offers" : "No marketing messages"}</p>
      <p style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{c.tags.map((t) => <span className="chip chip--brass" key={t}>{t}</span>)}</p>
      <label className="field" style={{ marginTop: 16 }}><span>Notes (private to the team)</span><textarea className="textarea" defaultValue={c.notes} onBlur={(e) => updateCustomer(c.id, { notes: e.target.value })} placeholder="Preferences, allergies, conversation starters…" /></label>
      <h2 className="sub">History</h2>
      <ul className="list">
        {appts.slice(0, 12).map((a) => (
          <li key={a.id}><div className="row"><span className="mono t" style={{ width: 96 }}>{format(new Date(a.start), "d MMM yy")}</span><span className="grow"><b>{s.services.find((x) => x.id === a.serviceId)?.name}</b><small>{s.staff.find((p) => p.id === a.staffId)?.name} · {longDay(new Date(a.start))} {timeLabel(new Date(a.start))}</small></span><StatusChip status={a.status} /></div></li>
        ))}
      </ul>
      <h2 className="sub">Recent messages</h2>
      <ul className="list">{msgs.map((m) => <li key={m.id}><div className="row"><span className="grow"><small style={{ marginBottom: 2 }}>{m.channel.toUpperCase()} · {m.status} · {format(new Date(m.sendAt), "d MMM HH:mm")}</small>{m.body}</span></div></li>)}{msgs.length === 0 && <li className="mut" style={{ padding: 18 }}>No messages.</li>}</ul>
    </div>
  );
}
