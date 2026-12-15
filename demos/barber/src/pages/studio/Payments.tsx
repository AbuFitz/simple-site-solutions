import { format, isSameDay, subDays } from "date-fns";
import { useDemo } from "../../lib/store";
import { gbp } from "../../lib/format";
import { byId, useNow } from "../../lib/hooks";

export function Payments() {
  const s = useDemo((x) => x);
  const now = useNow();
  const cust = byId(s.customers), appt = byId(s.appointments);
  const list = [...s.payments].sort((a, b) => +new Date(b.at) - +new Date(a.at)).slice(0, 60);
  const week = s.payments.filter((p) => new Date(p.at) > subDays(now, 7));
  const taken = week.filter((p) => p.amount > 0).reduce((t, p) => t + p.amount, 0);
  const refunds = week.filter((p) => p.amount < 0).reduce((t, p) => t + p.amount, 0);
  const held = s.appointments.filter((a) => a.status === "booked" && a.depositPaid && new Date(a.start) > now).reduce((t, a) => t + a.deposit, 0);
  const kept = s.appointments.filter((a) => a.status === "no_show" && a.depositPaid && new Date(a.start) > subDays(now, 28)).reduce((t, a) => t + a.deposit, 0);
  return (
    <div className="page">
      <div className="page__head"><div><span className="eyebrow">Last 7 days</span><h1>Payments</h1></div></div>
      <div className="kpis">
        <div className="kpi"><span>Taken</span><b>{gbp(taken)}</b></div>
        <div className="kpi"><span>Refunded</span><b>{gbp(Math.abs(refunds))}</b></div>
        <div className="kpi"><span>Deposits held</span><b>{gbp(held)}</b></div>
        <div className="kpi"><span>Kept from no-shows (28d)</span><b>{gbp(kept)}</b></div>
      </div>
      <p className="mut" style={{ margin: "12px 0", fontSize: 13 }}>Deposits are taken online at booking, come off the price on the day, refund automatically outside the notice window and are kept for no-shows. Demo figures; a live build reconciles with your payment provider.</p>
      <ul className="list">
        {list.map((p) => {
          const a = appt.get(p.appointmentId);
          return <li key={p.id}><div className="row"><span className="mono t" style={{ width: 118 }}>{isSameDay(new Date(p.at), now) ? "Today" : format(new Date(p.at), "d MMM")} {format(new Date(p.at), "HH:mm")}</span><span className="grow"><b>{a ? cust.get(a.customerId)?.name : "Customer"}</b><small>{p.kind} · {p.method}{a ? ` · ${a.ref}` : ""}</small></span><span className={`mono ${p.amount < 0 ? "neg" : ""}`} style={{ fontWeight: 600 }}>{p.amount < 0 ? "−" : ""}{gbp(Math.abs(p.amount))}</span></div></li>;
        })}
      </ul>
    </div>
  );
}
