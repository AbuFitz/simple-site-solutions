import { updateService, updateSettings, useDemo } from "../../lib/store";
import { gbp } from "../../lib/format";
import { toast } from "../../components/ui";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const Toggle = ({ on, set, label }: { on: boolean; set: (v: boolean) => void; label: string }) => (
  <label className="tog"><span>{label}</span><button role="switch" aria-checked={on} onClick={() => set(!on)} className={on ? "on" : ""}><i /></button></label>
);

export function SettingsPage() {
  const s = useDemo((x) => x);
  const st = s.settings;
  return (
    <div className="page">
      <div className="page__head"><div><span className="eyebrow">Rules the booking system follows</span><h1>Settings</h1></div></div>
      <div className="card" style={{ display: "grid", gap: 14 }}>
        <Toggle label="Take deposits online" on={st.depositRule} set={(v) => { updateSettings({ depositRule: v }); toast(v ? "Deposits on for new bookings." : "Deposits off for new bookings."); }} />
        <Toggle label="Reminder 24 hours before" on={st.reminder24} set={(v) => updateSettings({ reminder24: v })} />
        <Toggle label="Reminder 2 hours before" on={st.reminder2} set={(v) => updateSettings({ reminder2: v })} />
        <label className="field"><span>Send reminders by</span><select className="select" value={st.reminderChannel} onChange={(e) => updateSettings({ reminderChannel: e.target.value as typeof st.reminderChannel })}><option value="sms">SMS</option><option value="email">Email</option><option value="both">SMS and email</option></select></label>
        <label className="field"><span>Free cancellation notice (hours)</span><select className="select" value={st.cancelWindowHours} onChange={(e) => updateSettings({ cancelWindowHours: Number(e.target.value) })}>{[2, 6, 12, 24, 48].map((h) => <option key={h} value={h}>{h} hours</option>)}</select></label>
        <label className="field"><span>Time between slots</span><select className="select" value={st.slotStep} onChange={(e) => updateSettings({ slotStep: Number(e.target.value) })}>{[10, 15, 30].map((m) => <option key={m} value={m}>{m} minutes</option>)}</select></label>
        <label className="field"><span>Shortest notice for online bookings</span><select className="select" value={st.leadMins} onChange={(e) => updateSettings({ leadMins: Number(e.target.value) })}>{[0, 30, 60, 120].map((m) => <option key={m} value={m}>{m === 0 ? "None" : `${m} minutes`}</option>)}</select></label>
      </div>
      <p className="mut" style={{ margin: "10px 0 0", fontSize: 13 }}>Settings apply to bookings made from now on, and change what the customer site offers straight away. Try switching deposits off, then book from the customer site.</p>
      <h2 className="sub">Services</h2>
      <ul className="list">
        {s.services.map((sv) => (
          <li key={sv.id}><div className="row"><span className="grow"><b>{sv.name}</b><small>{sv.mins} min · {gbp(sv.price)} · deposit {sv.deposit ? gbp(sv.deposit) : "none"}</small></span>
            <label className="sr" htmlFor={`p-${sv.id}`}>Price in pounds</label>
            <input id={`p-${sv.id}`} className="input mono" style={{ width: 84 }} type="number" min={0} step={1} defaultValue={sv.price / 100} onBlur={(e) => updateService(sv.id, { price: Math.round(Number(e.target.value) * 100) })} />
            <label className="sr" htmlFor={`d-${sv.id}`}>Deposit in pounds</label>
            <input id={`d-${sv.id}`} className="input mono" style={{ width: 84 }} type="number" min={0} step={1} defaultValue={sv.deposit / 100} onBlur={(e) => updateService(sv.id, { deposit: Math.round(Number(e.target.value) * 100) })} />
          </div></li>
        ))}
      </ul>
      <p className="mut" style={{ margin: "8px 0 0", fontSize: 13 }}>Left box price, right box deposit (pounds). Change one and the booking page updates.</p>
      <h2 className="sub">Opening hours</h2>
      <ul className="list">
        {[1, 2, 3, 4, 5, 6, 0].map((d) => { const h = st.hours[d]; return <li key={d}><div className="row"><span className="grow">{DAYS[d]}</span>{h ? <span className="mono">{h[0]} – {h[1]}</span> : <span className="mut">Closed</span>}<button className="btn btn--sm" onClick={() => updateSettings({ hours: { ...st.hours, [d]: h ? null : ["09:00", "17:00"] } })}>{h ? "Close" : "Open 9–5"}</button></div></li>; })}
      </ul>
    </div>
  );
}
