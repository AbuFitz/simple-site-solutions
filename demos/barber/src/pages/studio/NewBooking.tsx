import { useMemo, useState } from "react";
import { addDays, format, startOfDay } from "date-fns";
import { book, demoNow, useDemo } from "../../lib/store";
import { slotsForDay } from "../../lib/availability";
import { timeLabel } from "../../lib/format";
import { Sheet, toast } from "../../components/ui";

export function NewBooking({ onClose, defaults }: { onClose: () => void; defaults?: { staffId?: string; day?: Date } }) {
  const s = useDemo((x) => x);
  const [serviceId, setServiceId] = useState(s.services[0].id);
  const [staffId, setStaffId] = useState(defaults?.staffId ?? "any");
  const [day, setDay] = useState((defaults?.day ?? startOfDay(demoNow())).getTime());
  const [slot, setSlot] = useState<{ start: Date; staffId: string } | null>(null);
  const [kind, setKind] = useState<"walk_in" | "phone">("phone");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const service = s.services.find((x) => x.id === serviceId)!;
  const days = useMemo(() => Array.from({ length: 10 }, (_, i) => addDays(startOfDay(demoNow()), i)), []);
  const slots = slotsForDay({ day: new Date(day), staffId, service, state: s, now: demoNow() });
  const ok = name.trim().length > 1 && slot;
  return (
    <Sheet title="New booking" onClose={onClose}>
      <div style={{ display: "grid", gap: 12 }}>
        <div className="seg" role="group" aria-label="Type"><button aria-pressed={kind === "phone"} onClick={() => setKind("phone")}>Phone</button><button aria-pressed={kind === "walk_in"} onClick={() => setKind("walk_in")}>Walk-in</button></div>
        <label className="field"><span>Service</span><select className="select" value={serviceId} onChange={(e) => { setServiceId(e.target.value); setSlot(null); }}>{s.services.map((x) => <option key={x.id} value={x.id}>{x.name} · {x.mins} min</option>)}</select></label>
        <label className="field"><span>With</span><select className="select" value={staffId} onChange={(e) => { setStaffId(e.target.value); setSlot(null); }}><option value="any">First available</option>{s.staff.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}</select></label>
        <div className="days">{days.map((d) => <button key={+d} className="day" aria-pressed={+d === day} onClick={() => { setDay(+d); setSlot(null); }}><small>{format(d, "EEE")}</small><b>{format(d, "d")}</b></button>)}</div>
        <div className="slots">{slots.map((sl) => <button key={+sl.start} className="slot" aria-pressed={slot ? +slot.start === +sl.start : false} onClick={() => setSlot(sl)}>{timeLabel(sl.start)}</button>)}</div>
        {slots.length === 0 && <p className="mut">Nothing free that day.</p>}
        <label className="field"><span>Customer name</span><input className="input" value={name} onChange={(e) => setName(e.target.value)} /></label>
        <label className="field"><span>Mobile (optional)</span><input className="input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} /></label>
        <button className="btn btn--brass" disabled={!ok} onClick={() => {
          try {
            const a = book({ service, staffId: slot!.staffId, start: slot!.start, customer: { name, phone, email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@walkin.example` }, source: kind, depositPaid: false });
            toast(`Booked ${a.ref}.`);
            onClose();
          } catch (e) { toast((e as Error).message, "bad"); }
        }}>Add to diary</button>
      </div>
    </Sheet>
  );
}
