import { useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { addDays, format, startOfDay } from "date-fns";
import { Check, CalendarPlus } from "lucide-react";
import { cancel, demoNow, reschedule, useDemo } from "../../lib/store";
import { slotsForDay } from "../../lib/availability";
import { gbp, longDay, timeLabel } from "../../lib/format";
import { downloadIcs, icsFor } from "../../lib/ics";
import { StatusChip, Sheet, toast } from "../../components/ui";
import { BUSINESS, VERTICALS } from "../../lib/verticals";

export function Booking() {
  const { ref } = useParams();
  const [q] = useSearchParams();
  const s = useDemo((x) => x);
  const a = s.appointments.find((x) => x.ref.toLowerCase() === (ref ?? "").toLowerCase());
  const [moving, setMoving] = useState(false);
  const [day, setDay] = useState<Date | null>(null);
  if (!a) return <div className="wrap sect"><h1 className="h2">We couldn't find that booking.</h1><p className="lede">The demo stores bookings in this browser only. Reset the demo or book again.</p><p style={{ marginTop: 16 }}><Link className="btn btn--brass" to="/book">Book an appointment</Link></p></div>;

  const service = s.services.find((x) => x.id === a.serviceId)!;
  const person = s.staff.find((x) => x.id === a.staffId)!;
  const customer = s.customers.find((x) => x.id === a.customerId)!;
  const start = new Date(a.start);
  const upcoming = a.status === "booked" && start > demoNow();
  const msgs = s.messages.filter((m) => m.appointmentId === a.id && m.channel === "sms" || (m.appointmentId === a.id && m.channel === "email" && s.settings.reminderChannel === "email")).sort((x, y) => +new Date(x.sendAt) - +new Date(y.sendAt));
  const policyEnd = new Date(start.getTime() - s.settings.cancelWindowHours * 3600000);
  const within = demoNow() > policyEnd;

  const doCancel = () => {
    const r = cancel(a.id, "customer");
    toast(r.refunded ? `Cancelled. ${gbp(r.refunded)} deposit refunded.` : r.kept ? `Cancelled. ${gbp(r.kept)} deposit kept under the notice policy.` : "Cancelled.");
  };
  const days = Array.from({ length: 10 }, (_, i) => addDays(startOfDay(demoNow()), i));
  const active = day ?? days.find((d) => slotsForDay({ day: d, staffId: a.staffId, service, state: s, now: demoNow(), ignoreId: a.id }).length) ?? days[0];
  const slots = slotsForDay({ day: active, staffId: a.staffId, service, state: s, now: demoNow(), ignoreId: a.id });

  return (
    <div className="wrap confirm">
      <div>
        {q.get("new") && <div className="tick" aria-hidden="true"><Check size={26} /></div>}
        <span className="eyebrow">Reference {a.ref}</span>
        <h1 className="h2">{q.get("new") ? "You're booked." : "Your booking"}</h1>
        <p style={{ marginTop: 10 }}><StatusChip status={a.status} /></p>
        <dl className="facts">
          <div><dt>Service</dt><dd>{service.name}</dd></div>
          <div><dt>With</dt><dd>{person.name}</dd></div>
          <div><dt>When</dt><dd>{longDay(start)}, {timeLabel(start)}</dd></div>
          <div><dt>Where</dt><dd>{BUSINESS.address}</dd></div>
          <div><dt>Price</dt><dd>{gbp(a.price)}{a.depositPaid ? ` (${gbp(a.deposit)} paid, ${gbp(a.price - a.deposit)} to pay)` : ""}</dd></div>
          <div><dt>Name</dt><dd>{customer.name}</dd></div>
        </dl>
        <div className="flow__nav">
          <button className="btn btn--sm" onClick={() => downloadIcs(`${a.ref}.ics`, icsFor({ ref: a.ref, title: `${service.name} at ${VERTICALS[s.vertical].business}`, start, mins: a.mins, where: `${BUSINESS.address}, ${BUSINESS.postcode}`, details: `With ${person.name}. Booking ${a.ref}.` }))}><CalendarPlus size={15} aria-hidden="true" /> Add to calendar</button>
          {upcoming && <button className="btn btn--sm" onClick={() => setMoving(true)}>Change time</button>}
          {upcoming && <button className="btn btn--sm btn--danger" onClick={doCancel}>Cancel booking</button>}
          <Link className="btn btn--sm btn--ghost" to="/">Back to the site</Link>
        </div>
        {upcoming && a.depositPaid && <p className="mut" style={{ marginTop: 14, fontSize: 13.5 }}>{within ? `You're inside the ${s.settings.cancelWindowHours}-hour notice window, so cancelling now keeps the deposit.` : `Cancel before ${format(policyEnd, "EEE d MMM, HH:mm")} and your ${gbp(a.deposit)} deposit is refunded automatically.`}</p>}
        <p className="mut" style={{ marginTop: 22, fontSize: 13.5, maxWidth: "58ch" }}>The messages on the right are what this customer's phone receives. In the demo they send on the demo clock: use Controls above to skip ahead and watch the reminders arrive. In a live build they go out through an SMS provider.</p>
      </div>

      <div className="phone" aria-label="Text messages for this booking">
        <div className="phone__in">
          <div className="phone__top"><b>{VERTICALS[s.vertical].business}</b>Text message</div>
          {msgs.map((m) => <div key={m.id} className={`bubble${m.status === "scheduled" ? " later" : ""}`}>{m.body}<small>{m.status === "scheduled" ? `Scheduled · ${format(new Date(m.sendAt), "EEE d MMM HH:mm")}` : m.status === "cancelled" ? "Cancelled" : `Sent · ${format(new Date(m.sendAt), "EEE HH:mm")}`}</small></div>)}
          {msgs.length === 0 && <p className="mut" style={{ textAlign: "center", fontSize: 13 }}>No messages yet.</p>}
        </div>
      </div>

      {moving && (
        <Sheet title="Change time" onClose={() => setMoving(false)}>
          <div className="days">{days.map((d) => { const n = slotsForDay({ day: d, staffId: a.staffId, service, state: s, now: demoNow(), ignoreId: a.id }).length; return <button key={+d} className="day" disabled={!n} aria-pressed={+d === +active} onClick={() => setDay(d)}><small>{format(d, "EEE")}</small><b>{format(d, "d")}</b><small>{format(d, "MMM")}</small></button>; })}</div>
          <div className="slots">{slots.map((sl) => <button key={+sl.start} className="slot" onClick={() => { try { reschedule(a.id, sl.start); toast("Moved. New reminders are scheduled."); setMoving(false); } catch (e) { toast((e as Error).message, "bad"); } }}>{timeLabel(sl.start)}</button>)}</div>
        </Sheet>
      )}
    </div>
  );
}
