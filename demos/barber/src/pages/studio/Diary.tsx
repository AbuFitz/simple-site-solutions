import { useState } from "react";
import { addDays, format, isSameDay, startOfDay } from "date-fns";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { demoNow, useDemo } from "../../lib/store";
import { workingWindow } from "../../lib/availability";
import { timeLabel } from "../../lib/format";
import { useNow } from "../../lib/hooks";
import { Avatar } from "../../components/ui";
import { ApptSheet } from "./ApptSheet";
import { NewBooking } from "./NewBooking";

const START = 8, END = 21, PX = 1.7; // px per minute

export function Diary() {
  const s = useDemo((x) => x);
  const now = useNow(20000);
  const [day, setDay] = useState(() => startOfDay(demoNow()));
  const [open, setOpen] = useState<string | null>(null);
  const [add, setAdd] = useState<{ staffId?: string } | null>(null);
  const hours = Array.from({ length: END - START }, (_, i) => START + i);
  const top = (d: Date) => ((d.getHours() * 60 + d.getMinutes()) - START * 60) * PX;
  const nowLine = isSameDay(day, now) ? top(now) : null;
  const shopOpen = s.settings.hours[day.getDay()];
  return (
    <div className="page page--wide">
      <div className="page__head">
        <div><span className="eyebrow">Diary</span><h1>{format(day, "EEEE d MMMM")}</h1></div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <button className="btn btn--sm" aria-label="Previous day" onClick={() => setDay(addDays(day, -1))}><ChevronLeft size={16} /></button>
          <button className="btn btn--sm" onClick={() => setDay(startOfDay(demoNow()))}>Today</button>
          <button className="btn btn--sm" aria-label="Next day" onClick={() => setDay(addDays(day, 1))}><ChevronRight size={16} /></button>
          <button className="btn btn--brass btn--sm" onClick={() => setAdd({})}>New booking</button>
        </div>
      </div>
      {!shopOpen && <p className="paynote" style={{ marginBottom: 12 }}>The shop is closed on this day.</p>}
      <div className="diary" role="region" aria-label="Diary grid" tabIndex={0}>
        <div className="diary__inner" style={{ ["--cols" as string]: s.staff.length }}>
          <div className="diary__head"><span />{s.staff.map((p) => <div key={p.id}><Avatar staff={p} size={26} /> {p.name.split(" ")[0]}</div>)}</div>
          <div className="diary__body" style={{ height: (END - START) * 60 * PX }}>
            <div className="diary__times">{hours.map((h) => <span key={h} style={{ top: (h - START) * 60 * PX }}>{String(h).padStart(2, "0")}:00</span>)}</div>
            {s.staff.map((p) => {
              const win = workingWindow(p, s.settings.hours, day);
              const mine = s.appointments.filter((a) => a.staffId === p.id && a.status !== "cancelled" && isSameDay(new Date(a.start), day));
              return (
                <div className="diary__col" key={p.id} onDoubleClick={() => setAdd({ staffId: p.id })}>
                  {hours.map((h) => <i key={h} style={{ top: (h - START) * 60 * PX }} />)}
                  {!win && <div className="diary__off">Off</div>}
                  {win && <>
                    <div className="diary__closed" style={{ top: 0, height: Math.max(0, top(win[0])) }} />
                    <div className="diary__closed" style={{ top: top(win[1]), bottom: 0 }} />
                  </>}
                  {mine.map((a) => {
                    const st = new Date(a.start), c = s.customers.find((x) => x.id === a.customerId)!, sv = s.services.find((x) => x.id === a.serviceId)!;
                    return (
                      <button key={a.id} className={`blk blk--${a.status}`} style={{ top: top(st), height: Math.max(30, a.mins * PX - 2), ["--h" as string]: p.hue }} onClick={() => setOpen(a.id)} aria-label={`${timeLabel(st)} ${c.name}, ${sv.name}, ${a.status}`}>
                        <b>{timeLabel(st)} {c.name}</b>
                        <span>{sv.name}{a.deposit > 0 && !a.depositPaid ? " · no deposit" : ""}</span>
                      </button>
                    );
                  })}
                </div>
              );
            })}
            {nowLine !== null && nowLine > 0 && <div className="diary__now" style={{ top: nowLine }}><span>{timeLabel(now)}</span></div>}
          </div>
        </div>
      </div>
      <p className="mut" style={{ marginTop: 10, fontSize: 13 }}>Tap an appointment to manage it. Double-click or tap New booking to add a phone booking or walk-in. Clashes are refused by the database rule, not just the screen.</p>
      {open && <ApptSheet id={open} onClose={() => setOpen(null)} />}
      {add && <NewBooking defaults={{ staffId: add.staffId, day }} onClose={() => setAdd(null)} />}
    </div>
  );
}
