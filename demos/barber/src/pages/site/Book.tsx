import { useMemo, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { addDays, format, startOfDay } from "date-fns";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { book, demoNow, useDemo } from "../../lib/store";
import { slotsForDay } from "../../lib/availability";
import { gbp, longDay, timeLabel } from "../../lib/format";
import { useNow } from "../../lib/hooks";
import { PaymentSheet } from "../../components/PaymentSheet";
import { toast } from "../../components/ui";
import { VERTICALS } from "../../lib/verticals";

const STEPS = ["Service", "Time", "Your details", "Confirm"];

export function Book() {
  const s = useDemo((x) => x);
  const cfg = VERTICALS[s.vertical];
  const [q] = useSearchParams();
  const nav = useNavigate();
  const now = useNow(60000);
  const pre = s.services.find((x) => x.id === q.get("service"));
  const [step, setStep] = useState(pre ? 1 : 0);
  const [serviceId, setServiceId] = useState(pre?.id ?? "");
  const [staffId, setStaffId] = useState(s.staff.some((x) => x.id === q.get("staff")) ? q.get("staff")! : "any");
  const [day, setDay] = useState<Date | null>(null);
  const [slot, setSlot] = useState<{ start: Date; staffId: string } | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [pay, setPay] = useState(false);
  const service = s.services.find((x) => x.id === serviceId);
  const deposit = service && s.settings.depositRule ? service.deposit : 0;

  const days = useMemo(() => Array.from({ length: 14 }, (_, i) => addDays(startOfDay(now), i)), [now.getDate()]); // eslint-disable-line react-hooks/exhaustive-deps
  const slotsByDay = useMemo(() => {
    if (!service) return new Map<number, ReturnType<typeof slotsForDay>>();
    return new Map(days.map((d) => [d.getTime(), slotsForDay({ day: d, staffId, service, state: s, now: demoNow() })]));
  }, [days, service, staffId, s]);
  const activeDay = day ?? days.find((d) => (slotsByDay.get(d.getTime()) ?? []).length > 0) ?? days[0];
  const slots = slotsByDay.get(activeDay.getTime()) ?? [];
  const person = slot ? s.staff.find((p) => p.id === slot.staffId) : undefined;

  const valid = name.trim().length > 1 && /.+@.+\..+/.test(email) && phone.replace(/\D/g, "").length >= 10;
  const finish = (paid: boolean) => {
    if (!service || !slot) return;
    try {
      const appt = book({ service, staffId: slot.staffId, start: slot.start, customer: { name, phone, email }, source: "online", depositPaid: paid, notes });
      nav(`/booking/${appt.ref}?new=1`);
    } catch (e) {
      setPay(false);
      toast((e as Error).message, "bad");
      setSlot(null);
      setStep(1);
    }
  };

  return (
    <div className="wrap flow">
      <div className="flow__head">
        <div>
          <span className="eyebrow">Step {step + 1} of 4 · {STEPS[step]}</span>
          <h1>{["What are you booking?", "Pick a time", "Who's it for?", "Check and confirm"][step]}</h1>
        </div>
        {step > 0 && <button className="btn btn--sm btn--ghost" onClick={() => setStep(step - 1)}><ArrowLeft size={14} aria-hidden="true" /> Back</button>}
      </div>
      <div className="steps" aria-hidden="true">{STEPS.map((_, i) => <i key={i} className={i <= step ? "on" : ""} />)}</div>

      <div className="flow__grid">
        <div>
          {step === 0 && (
            <div className="opts" role="radiogroup" aria-label="Service">
              {s.services.map((x) => (
                <button key={x.id} role="radio" aria-checked={serviceId === x.id} className="opt" onClick={() => { setServiceId(x.id); setSlot(null); setStep(1); }}>
                  <span className="dot" aria-hidden="true" />
                  <span><b>{x.name}</b><small>{x.mins} min · {x.blurb}</small></span>
                  <span className="end">{gbp(x.price)}{s.settings.depositRule && x.deposit > 0 && <small>{gbp(x.deposit)} deposit</small>}</span>
                </button>
              ))}
            </div>
          )}

          {step === 1 && service && (
            <>
              <p className="group" style={{ marginTop: 0 }}>With</p>
              <div className="seg" role="group" aria-label={`Choose a ${cfg.staffWord}`} style={{ flexWrap: "wrap", borderRadius: 18 }}>
                <button aria-pressed={staffId === "any"} onClick={() => { setStaffId("any"); setSlot(null); }}>First available</button>
                {s.staff.map((p) => <button key={p.id} aria-pressed={staffId === p.id} onClick={() => { setStaffId(p.id); setSlot(null); }}>{p.name.split(" ")[0]}</button>)}
              </div>
              <p className="group">Day</p>
              <div className="days" role="group" aria-label="Day">
                {days.map((d) => {
                  const n = (slotsByDay.get(d.getTime()) ?? []).length;
                  return (
                    <button key={d.getTime()} className="day" disabled={n === 0} aria-pressed={d.getTime() === activeDay.getTime()} onClick={() => { setDay(d); setSlot(null); }} aria-label={`${longDay(d)}, ${n ? n + " times" : "fully booked or closed"}`}>
                      <small>{format(d, "EEE")}</small><b>{format(d, "d")}</b><small>{format(d, "MMM")}</small>
                    </button>
                  );
                })}
              </div>
              <p className="group">Time · {longDay(activeDay)}</p>
              {slots.length === 0 ? <p className="mut">Nothing free this day. Try another.</p> : (
                <div className="slots">
                  {slots.map((sl) => <button key={sl.start.getTime()} className="slot" aria-pressed={slot?.start.getTime() === sl.start.getTime()} onClick={() => setSlot(sl)}>{timeLabel(sl.start)}</button>)}
                </div>
              )}
              <div className="flow__nav"><button className="btn btn--brass" disabled={!slot} onClick={() => setStep(2)}>Continue</button></div>
            </>
          )}

          {step === 2 && (
            <form onSubmit={(e) => { e.preventDefault(); if (valid) setStep(3); }} style={{ display: "grid", gap: 14, maxWidth: 520 }}>
              <label className="field"><span>Full name</span><input className="input" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" required /></label>
              <label className="field"><span>Mobile number (for text reminders)</span><input className="input" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" placeholder="07700 900000" required /></label>
              <label className="field"><span>Email</span><input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" required /></label>
              <label className="field"><span>Anything we should know? (optional)</span><textarea className="textarea" value={notes} onChange={(e) => setNotes(e.target.value)} /></label>
              <div className="flow__nav" style={{ marginTop: 0 }}><button className="btn btn--brass" type="submit" disabled={!valid}>Continue</button></div>
            </form>
          )}

          {step === 3 && service && slot && (
            <>
              <dl className="facts">
                <div><dt>Service</dt><dd>{service.name}</dd></div>
                <div><dt>{cfg.staffWord[0].toUpperCase() + cfg.staffWord.slice(1)}</dt><dd>{person?.name}</dd></div>
                <div><dt>When</dt><dd>{longDay(slot.start)}, {timeLabel(slot.start)}</dd></div>
                <div><dt>Name</dt><dd>{name}</dd></div>
                <div><dt>Texts to</dt><dd>{phone}</dd></div>
              </dl>
              <div className="paynote" style={{ marginTop: 18 }}><ShieldCheck size={16} aria-hidden="true" /><span>{deposit > 0 ? `A ${gbp(deposit)} deposit holds the slot and comes off ${gbp(service.price)} on the day. Free cancellation up to ${s.settings.cancelWindowHours} hours before; inside that window the deposit is kept.` : `No deposit for this service. Pay ${gbp(service.price)} in the shop. Please let us know if you can't make it.`}</span></div>
              <div className="flow__nav">
                <button className="btn btn--brass" onClick={() => (deposit > 0 ? setPay(true) : finish(false))}>{deposit > 0 ? `Pay ${gbp(deposit)} deposit and book` : "Confirm booking"}</button>
              </div>
            </>
          )}
        </div>

        <aside className="summary" aria-label="Your booking">
          <h2>Your booking</h2>
          <dl>
            <div><dt>Service</dt><dd>{service?.name ?? "Not chosen"}</dd></div>
            <div><dt>Length</dt><dd>{service ? `${service.mins} min` : "–"}</dd></div>
            <div><dt>With</dt><dd>{person?.name ?? (staffId === "any" ? "First available" : s.staff.find((p) => p.id === staffId)?.name)}</dd></div>
            <div><dt>When</dt><dd>{slot ? `${format(slot.start, "EEE d MMM")}, ${timeLabel(slot.start)}` : "Not chosen"}</dd></div>
            <div className="tot"><dt>Price</dt><dd>{service ? gbp(service.price) : "–"}</dd></div>
            {deposit > 0 && <div><dt>Deposit now</dt><dd>{gbp(deposit)}</dd></div>}
          </dl>
          <Link to="/services" className="mut" style={{ fontSize: 13 }}>Prices and details</Link>
        </aside>
      </div>
      {pay && service && <PaymentSheet amount={deposit} label={`${service.name} with ${person?.name}, ${slot ? longDay(slot.start) + " " + timeLabel(slot.start) : ""}`} onClose={() => setPay(false)} onPaid={() => finish(true)} />}
    </div>
  );
}
