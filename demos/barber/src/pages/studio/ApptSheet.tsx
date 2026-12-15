import { useState } from "react";
import { Link } from "react-router-dom";
import { addDays, format, startOfDay } from "date-fns";
import { addNote, cancel, demoNow, payDeposit, reschedule, sendDepositLink, setStatus, takeBalance, useDemo } from "../../lib/store";
import { slotsForDay } from "../../lib/availability";
import { gbp, longDay, timeLabel } from "../../lib/format";
import { Sheet, StatusChip, toast } from "../../components/ui";

export function ApptSheet({ id, onClose }: { id: string; onClose: () => void }) {
  const s = useDemo((x) => x);
  const a = s.appointments.find((x) => x.id === id);
  const [moving, setMoving] = useState(false);
  const [day, setDay] = useState<Date | null>(null);
  const [note, setNote] = useState(a?.notes ?? "");
  if (!a) return null;
  const service = s.services.find((x) => x.id === a.serviceId)!;
  const person = s.staff.find((x) => x.id === a.staffId)!;
  const c = s.customers.find((x) => x.id === a.customerId)!;
  const paid = s.payments.filter((p) => p.appointmentId === a.id).reduce((t, p) => t + p.amount, 0);
  const open = a.status === "booked" || a.status === "arrived" || a.status === "in_chair";
  const now = demoNow();
  const days = Array.from({ length: 10 }, (_, i) => addDays(startOfDay(now), i));
  const active = day ?? days[0];
  const slots = slotsForDay({ day: active, staffId: a.staffId, service, state: s, now, ignoreId: a.id });
  return (
    <Sheet title={`${c.name}`} onClose={onClose}>
      <p className="mut" style={{ marginTop: -8 }}>{service.name} with {person.name} · {longDay(new Date(a.start))}, {timeLabel(new Date(a.start))} · {a.ref}</p>
      <p style={{ margin: "10px 0" }}><StatusChip status={a.status} /> <span className="chip" style={{ marginLeft: 6 }}>{a.source === "online" ? "Online booking" : a.source === "walk_in" ? "Walk-in" : "Phone"}</span></p>
      <dl className="facts" style={{ marginTop: 6 }}>
        <div><dt>Price</dt><dd>{gbp(a.price)}</dd></div>
        <div><dt>Deposit</dt><dd>{a.deposit === 0 ? "None" : a.depositPaid ? `${gbp(a.deposit)} paid` : `${gbp(a.deposit)} not paid`}</dd></div>
        <div><dt>Paid so far</dt><dd>{gbp(paid)}</dd></div>
        <div><dt>Contact</dt><dd>{c.phone}</dd></div>
      </dl>
      {open && (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginTop: 16 }}>
          {a.status === "booked" && <button className="btn btn--sm" onClick={() => { setStatus(a.id, "arrived"); toast("Marked arrived."); }}>Arrived</button>}
          {(a.status === "booked" || a.status === "arrived") && <button className="btn btn--sm" onClick={() => { setStatus(a.id, "in_chair"); toast("In the chair."); }}>Start</button>}
          <button className="btn btn--sm btn--brass" onClick={() => { takeBalance(a.id, "card"); toast(`Complete. ${gbp(Math.max(0, a.price - paid))} taken by card. Thank-you text queued.`); onClose(); }}>Complete, take {gbp(Math.max(0, a.price - paid))} card</button>
          <button className="btn btn--sm" onClick={() => { takeBalance(a.id, "cash"); toast("Complete. Cash taken."); onClose(); }}>Cash</button>
          {a.deposit > 0 && !a.depositPaid && <button className="btn btn--sm" onClick={() => { sendDepositLink(a.id); toast("Deposit link texted."); }}>Text deposit link</button>}
          {a.deposit > 0 && !a.depositPaid && <button className="btn btn--sm btn--ghost" onClick={() => { payDeposit(a.id); toast("Deposit recorded as paid."); }}>Mark deposit paid</button>}
          <button className="btn btn--sm" onClick={() => setMoving((v) => !v)}>Move</button>
          <button className="btn btn--sm btn--danger" onClick={() => { setStatus(a.id, "no_show"); toast("Marked no-show. Deposit kept."); onClose(); }}>No-show</button>
          <button className="btn btn--sm btn--danger" onClick={() => { const r = cancel(a.id, "studio"); toast(r.refunded ? `Cancelled. ${gbp(r.refunded)} refunded.` : "Cancelled."); onClose(); }}>Cancel</button>
        </div>
      )}
      {moving && (
        <div style={{ marginTop: 14 }}>
          <div className="days">{days.map((d) => <button key={+d} className="day" aria-pressed={+d === +active} onClick={() => setDay(d)}><small>{format(d, "EEE")}</small><b>{format(d, "d")}</b></button>)}</div>
          <div className="slots">{slots.map((sl) => <button key={+sl.start} className="slot" onClick={() => { try { reschedule(a.id, sl.start); toast("Moved. Customer notified with new reminders."); setMoving(false); } catch (e) { toast((e as Error).message, "bad"); } }}>{timeLabel(sl.start)}</button>)}</div>
          {slots.length === 0 && <p className="mut">Nothing free that day for {person.name.split(" ")[0]}.</p>}
        </div>
      )}
      <label className="field" style={{ marginTop: 16 }}><span>Appointment note</span><textarea className="textarea" value={note} onChange={(e) => setNote(e.target.value)} onBlur={() => addNote(a.id, note)} placeholder="Add a note for the team" /></label>
      <p style={{ marginTop: 12 }}><Link to={`/studio/customers/${c.id}`} onClick={onClose}>Open customer record</Link></p>
    </Sheet>
  );
}
