import { addWeeks, format, startOfWeek } from "date-fns";
import { useDemo } from "../../lib/store";
import { gbp } from "../../lib/format";
import { useNow } from "../../lib/hooks";

export function Reports() {
  const s = useDemo((x) => x);
  const now = useNow();
  const wk0 = startOfWeek(now, { weekStartsOn: 1 });
  const weeks = Array.from({ length: 8 }, (_, i) => addWeeks(wk0, i - 7));
  const rows = weeks.map((w, i) => {
    const end = i === 7 ? addWeeks(w, 1) : weeks[i + 1];
    const as = s.appointments.filter((a) => new Date(a.start) >= w && new Date(a.start) < end);
    const done = as.filter((a) => a.status === "completed");
    return { w, booked: as.filter((a) => a.status !== "cancelled").length, rev: done.reduce((t, a) => t + a.price, 0), ns: as.filter((a) => a.status === "no_show").length };
  });
  const max = Math.max(1, ...rows.map((r) => r.rev));
  const past = s.appointments.filter((a) => new Date(a.start) < now && (a.status === "completed" || a.status === "no_show"));
  const rate = (arr: typeof past) => (arr.length ? (arr.filter((a) => a.status === "no_show").length / arr.length) * 100 : 0);
  const withDep = past.filter((a) => a.deposit > 0 && a.depositPaid), noDep = past.filter((a) => a.deposit === 0 || !a.depositPaid);
  const bySvc = s.services.map((sv) => ({ sv, n: past.filter((a) => a.serviceId === sv.id && a.status === "completed").length })).sort((a, b) => b.n - a.n);
  const bySt = s.staff.map((p) => ({ p, n: past.filter((a) => a.staffId === p.id && a.status === "completed").length }));
  const maxS = Math.max(1, ...bySvc.map((x) => x.n)), maxP = Math.max(1, ...bySt.map((x) => x.n));
  return (
    <div className="page">
      <div className="page__head"><div><span className="eyebrow">Last 8 weeks · sample data</span><h1>Reports</h1></div></div>
      <div className="card">
        <h2 className="sub" style={{ marginTop: 0 }}>Takings by week</h2>
        <div className="bars" role="img" aria-label="Weekly takings for the last eight weeks">
          {rows.map((r) => <div key={+r.w} className="bar"><span className="mono">{gbp(r.rev, { plain: true })}</span><i style={{ height: `${(r.rev / max) * 100}%` }} /><small>{format(r.w, "d MMM")}</small></div>)}
        </div>
      </div>
      <div className="kpis" style={{ marginTop: 16 }}>
        <div className="kpi"><span>No-show rate, deposit paid</span><b>{rate(withDep).toFixed(1)}%</b></div>
        <div className="kpi"><span>No-show rate, no deposit</span><b>{rate(noDep).toFixed(1)}%</b></div>
        <div className="kpi"><span>Appointments, 8 weeks</span><b>{rows.reduce((t, r) => t + r.booked, 0)}</b></div>
        <div className="kpi"><span>Takings, 8 weeks</span><b>{gbp(rows.reduce((t, r) => t + r.rev, 0))}</b></div>
      </div>
      <p className="mut" style={{ margin: "10px 0 0", fontSize: 13 }}>These figures come from invented sample data created for this demo. They show what the report measures, not what any real business achieved.</p>
      <div className="two">
        <div className="card"><h2 className="sub" style={{ marginTop: 0 }}>Most booked services</h2>{bySvc.map(({ sv, n }) => <div key={sv.id} className="hb"><span>{sv.name}</span><i style={{ width: `${(n / maxS) * 100}%` }} /><b className="mono">{n}</b></div>)}</div>
        <div className="card"><h2 className="sub" style={{ marginTop: 0 }}>By {s.vertical === "barber" ? "barber" : "stylist"}</h2>{bySt.map(({ p, n }) => <div key={p.id} className="hb"><span>{p.name}</span><i style={{ width: `${(n / maxP) * 100}%` }} /><b className="mono">{n}</b></div>)}</div>
      </div>
    </div>
  );
}
