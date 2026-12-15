import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { format } from "date-fns";
import { Clock, RotateCcw, ArrowUpRight } from "lucide-react";
import { demoNow, getState, processDue, reset, setVertical, skipAhead, useDemo } from "../lib/store";
import { toast } from "./ui";
import { at } from "../lib/format";
import { addDays } from "date-fns";

const MAIN = "https://onesimplesite.co.uk";

export function DemoBar() {
  const vertical = useDemo((s) => s.vertical);
  const skew = useDemo((s) => s.skewMs);
  const [open, setOpen] = useState(false);
  const [, tick] = useState(0);
  const loc = useLocation();
  const inStudio = loc.pathname.startsWith("/studio");

  useEffect(() => {
    const t = setInterval(() => {
      processDue();
      tick((n) => n + 1);
    }, 15000);
    return () => clearInterval(t);
  }, []);
  useEffect(() => { setOpen(false); }, [loc.pathname]);
  void skew;

  const now = demoNow();
  const skipTo = (label: string, target: Date) => {
    skipAhead(Math.max(0, target.getTime() - demoNow().getTime()));
    toast(`Skipped to ${label}. Due reminders have been sent.`);
    setOpen(false);
  };

  return (
    <>
      <header className="demobar">
        <span className="demobar__tag"><i className="demobar__dot" aria-hidden="true" />Live demo<span className="hide-s"> · sample data</span></span>
        <nav className="seg" aria-label="Choose a view">
          <Link to="/" aria-current={!inStudio ? "page" : undefined}>Website</Link>
          <Link to="/studio" aria-current={inStudio ? "page" : undefined}>Back office</Link>
        </nav>
        <span className="demobar__sp" />
        <span className="demobar__clock hide-s" title="The demo clock">{format(now, "EEE HH:mm")}</span>
        <button className="btn btn--sm" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-controls="demo-pop"><Clock size={15} aria-hidden="true" /><span className="hide-s">Controls</span></button>
        <a className="back hide-m" href={MAIN}>OneSimpleSite <ArrowUpRight size={13} aria-hidden="true" style={{ verticalAlign: "-2px" }} /></a>
      </header>
      {open && (
        <div className="pop" id="demo-pop" role="region" aria-label="Demo controls">
          <div className="row">
            <h3>Business type</h3>
            <div className="seg" role="group" aria-label="Business type">
              <button aria-pressed={vertical === "barber"} onClick={() => { setVertical("barber"); toast("Switched to a barbershop."); }}>Barbershop</button>
              <button aria-pressed={vertical === "salon"} onClick={() => { setVertical("salon"); toast("Switched to a hair studio."); }}>Hair studio</button>
            </div>
            <p className="mut" style={{ fontSize: 13 }}>The same platform runs both. Services, team, wording and rules change; the system stays the same.</p>
          </div>
          <div className="row">
            <h3>Demo clock · {format(now, "EEE d MMM, HH:mm")}</h3>
            <button className="btn btn--sm" onClick={() => { skipAhead(3600000); toast("Skipped ahead one hour."); }}>Skip ahead 1 hour</button>
            <button className="btn btn--sm" onClick={() => skipTo("tomorrow at 08:00", at(addDays(now, 1), "08:00"))}>Skip to tomorrow, 08:00</button>
            <p className="mut" style={{ fontSize: 13 }}>Reminders and thank-you texts send on schedule. Skip ahead, then open Messages in the back office to watch them go out.</p>
          </div>
          <button className="btn btn--sm btn--danger" onClick={() => { reset(getState().vertical); toast("Demo data reset."); setOpen(false); }}><RotateCcw size={14} aria-hidden="true" /> Reset demo data</button>
          <a className="btn btn--sm btn--ghost" href={MAIN} style={{ justifySelf: "start" }}>Back to onesimplesite.co.uk</a>
        </div>
      )}
    </>
  );
}

