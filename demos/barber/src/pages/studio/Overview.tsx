import { useState } from "react";
import { Link } from "react-router-dom";
import { isSameDay, startOfWeek } from "date-fns";
import { demoNow, setStatus, useDemo } from "../../lib/store";
import { ACTIVE } from "../../lib/availability";
import { byId, useNow } from "../../lib/hooks";
import { gbp, timeLabel } from "../../lib/format";
import { Avatar, StatusChip } from "../../components/ui";
import { ApptSheet } from "./ApptSheet";
import { NewBooking } from "./NewBooking";

export function Overview() {
  const s = useDemo((x) => x);
  const now = useNow(20000);
  const [open, setOpen] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const staff = byId(s.staff), services = byId(s.services), customers = byId(s.customers);
  const today = s.appointments.filter((a) => isSameDay(new Date(a.start), now) && a.status !== "cancelled").sort((a, b) => +new Date(a.start) - +new Date(b.start));
  const live = today.filter((a) => ACTIVE.has(a.status));
  const takenToday = s.payments.filter((p) => isSameDay(new Date(p.at), now) && p.amount > 0).reduce((t, p) => t + p.amount, 0);
  const upcomingDeposits = s.appointments.filter((a) => a.status === "booked" && new Date(a.start) > now && a.depositPaid).reduce((t, a) => t + a.deposit, 0);
  const weekStart = startOfWeek(now, { weekStartsOn: 1 });
  const noShows = s.appointments.filter((a) => a.status === "no_show" && new Date(a.start) >= weekStart).length;
  const nextUp = today.find((a) => a.status === "booked" && new Date(a.start) >= now);
  const unconfirmed = today.filter((a) => a.status === "booked" && a.deposit > 0 && !a.depositPaid);
  return (
    <div className="page">
      <div className="page__head">
        <div><span className="eyebrow">{now.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" })}</span><h1>Today</h1></div>
        <button className="btn btn--brass btn--sm" onClick={() => setAdding(true)}>New booking</button>
      </div>
      <div className="kpis">
        <div className="kpi"><span>Appointments today</span><b>{live.length}</b></div>
        <div className="kpi"><span>Taken today</span><b>{gbp(takenToday)}</b></div>
        <div className="kpi"><span>Deposits held</span><b>{gbp(upcomingDeposits)}</b></div>
        <div className="kpi"><span>No-shows this week</span><b>{noShows}</b></div>
      </div>
      {nextUp && <div className="card" style={{ marginTop: 16, display: "flex", gap: 14, alignItems: "center", flexWrap: "wrap" }}><span className="chip chip--brass">Next up</span><span><b>{timeLabel(new Date(nextUp.start))}</b> {customers.get(nextUp.customerId)?.name}, {services.get(nextUp.serviceId)?.name} with {staff.get(nextUp.staffId)?.name.split(" ")[0]}</span><button className="btn btn--sm" style={{ marginLeft: "auto" }} onClick={() => { setStatus(nextUp.id, "arrived"); }}>Mark arrived</button></div>}
      {unconfirmed.length > 0 && <p className="paynote" style={{ marginTop: 12 }}>{unconfirmed.length} booking{unconfirmed.length > 1 ? "s" : ""} today without a paid deposit. Open one to text a payment link.</p>}
      <h2 className="sub">Running order</h2>
      <ul className="list">
        {today.length === 0 && <li className="mut" style={{ padding: 18 }}>Nothing booked today.</li>}
        {today.map((a) => {
          const p = staff.get(a.staffId)!;
          return (
            <li key={a.id}>
              <button className="row" onClick={() => setOpen(a.id)}>
                <span className="mono t">{timeLabel(new Date(a.start))}</span>
                <Avatar staff={p} size={30} />
                <span className="grow"><b>{customers.get(a.customerId)?.name}</b><small>{services.get(a.serviceId)?.name} · {p.name.split(" ")[0]}{a.source !== "online" ? ` · ${a.source === "walk_in" ? "walk-in" : "phone"}` : ""}</small></span>
                <span className="hide-s mono mut">{a.deposit > 0 ? (a.depositPaid ? "deposit ✓" : "no deposit") : ""}</span>
                <StatusChip status={a.status} />
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mut" style={{ marginTop: 14, fontSize: 13 }}>Need more? <Link to="/studio/diary">Open the diary</Link>. The demo clock is {timeLabel(demoNow())}; skip it forward from Controls.</p>
      {open && <ApptSheet id={open} onClose={() => setOpen(null)} />}
      {adding && <NewBooking onClose={() => setAdding(false)} />}
    </div>
  );
}
