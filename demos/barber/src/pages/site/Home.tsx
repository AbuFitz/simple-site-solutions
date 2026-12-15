import { Link } from "react-router-dom";
import { Clock, MapPin, Scissors, Smartphone, CreditCard } from "lucide-react";
import { useDemo } from "../../lib/store";
import { VERTICALS, BUSINESS } from "../../lib/verticals";
import { useNextFree, useNow } from "../../lib/hooks";
import { dayLabel, gbp, timeLabel } from "../../lib/format";
import { Avatar } from "../../components/ui";

const DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export function Home() {
  const vertical = useDemo((s) => s.vertical);
  const settings = useDemo((s) => s.settings);
  const services = useDemo((s) => s.services);
  const staff = useDemo((s) => s.staff);
  const cfg = VERTICALS[vertical];
  const next = useNextFree();
  const now = useNow();
  const order = [1, 2, 3, 4, 5, 6, 0];
  return (
    <>
      <section className="hero">
        <img src={cfg.heroImg} alt="" width={1600} height={1000} fetchPriority="high" />
        <div className="wrap hero__in">
          <span className="eyebrow">{cfg.descriptor} · {BUSINESS.address}</span>
          <h1>{vertical === "barber" ? <>Sharp cuts, <em>properly</em> done.</> : <>Hair you'll <em>love</em>, properly done.</>}</h1>
          <p className="lede" style={{ color: "#d9cdb6" }}>{cfg.tagline} Pick a time, pay a small deposit if the service needs one, and get a text before you come in.</p>
          <div className="hero__actions">
            <Link className="btn btn--brass" to="/book">Book an appointment</Link>
            <Link className="btn" to="/services">See services and prices</Link>
          </div>
          {next && (
            <span className="nextfree"><i aria-hidden="true" />Next free: <b>{dayLabel(next.day, now)} at {timeLabel(next.slot.start)}</b></span>
          )}
        </div>
      </section>

      <section className="sect">
        <div className="wrap">
          <span className="eyebrow">How booking works</span>
          <h2 className="h2">Booked in under a minute.</h2>
          <div className="team" style={{ marginTop: 28 }}>
            {[
              { i: <Scissors size={20} />, t: "Choose and pick a time", d: `Only genuinely free times are shown, for the ${cfg.staffWord} you pick or the first available.` },
              { i: <CreditCard size={20} />, t: "Secure the slot", d: "Longer or busier services take a small deposit that comes off the price on the day." },
              { i: <Smartphone size={20} />, t: "Get the texts", d: "A confirmation straight away, then reminders the day before and on the morning. Reply to cancel or change." },
            ].map((x) => (
              <div className="member" key={x.t}><span className="chip chip--brass" style={{ width: "fit-content", padding: 8 }}>{x.i}</span><h3>{x.t}</h3><p>{x.d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow">Services</span>
          <h2 className="h2">Simple, upfront prices.</h2>
          <div className="prices">
            {services.slice(0, 5).map((s) => (
              <div className="price" key={s.id}>
                <div><h3>{s.name}</h3><p>{s.blurb}</p></div>
                <div><div className="pr">{gbp(s.price)}</div><div className="meta">{s.mins} min</div></div>
                <Link className="btn btn--sm" to={`/book?service=${s.id}`}>Book</Link>
              </div>
            ))}
          </div>
          <p style={{ marginTop: 18 }}><Link to="/services" className="btn btn--ghost btn--sm">All services</Link></p>
        </div>
      </section>

      <section className="sect" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="mosaic">{cfg.gallery.slice(0, 3).map((g) => <img key={g} src={g} alt="" loading="lazy" width={800} height={600} />)}</div>
        </div>
      </section>

      <section className="sect" id="team" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <span className="eyebrow">The team</span>
          <h2 className="h2">Pick your {cfg.staffWord}, or take the first free chair.</h2>
          <div className="team">
            {staff.map((p) => (
              <div className="member" key={p.id}>
                <Avatar staff={p} size={52} />
                <div><h3>{p.name}</h3><div className="t">{p.title}</div></div>
                <p>{p.bio}</p>
                <Link className="btn btn--sm" to={`/book?staff=${p.id}`}>Book with {p.name.split(" ")[0]}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sect" id="visit" style={{ paddingTop: 0 }}>
        <div className="wrap visit">
          <div>
            <span className="eyebrow">Visit</span>
            <h2 className="h2">Find us.</h2>
            <p className="lede"><MapPin size={16} aria-hidden="true" style={{ verticalAlign: "-3px" }} /> {BUSINESS.address}, {BUSINESS.postcode}<br />{BUSINESS.phone}</p>
            <p className="mut" style={{ marginTop: 12, maxWidth: "48ch" }}>Walk-ins are welcome when there is a gap. Booking guarantees your time.</p>
          </div>
          <ul className="hours" aria-label="Opening hours">
            {order.map((d) => {
              const h = settings.hours[d];
              return <li key={d} className={d === now.getDay() ? "today" : ""}><span><Clock size={13} aria-hidden="true" style={{ verticalAlign: "-2px", marginRight: 8 }} />{DAYS[d]}</span><b>{h ? `${h[0]} – ${h[1]}` : "Closed"}</b></li>;
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
