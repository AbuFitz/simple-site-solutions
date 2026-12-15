import { Link } from "react-router-dom";
import { useDemo } from "../../lib/store";
import { gbp } from "../../lib/format";

export function Services() {
  const services = useDemo((s) => s.services);
  const depositOn = useDemo((s) => s.settings.depositRule);
  const groups = [...new Set(services.map((s) => s.group))];
  return (
    <section className="sect">
      <div className="wrap">
        <span className="eyebrow">Services and prices</span>
        <h1 className="h2">What we do.</h1>
        <p className="lede">Prices are what you pay. {depositOn ? "Where a deposit applies it is taken when you book and comes off the price on the day." : "No deposits are required right now."}</p>
        {groups.map((g) => (
          <div key={g} style={{ marginTop: 34 }}>
            <p className="group" style={{ marginTop: 0 }}>{g}</p>
            <div className="prices" style={{ marginTop: 8 }}>
              {services.filter((s) => s.group === g).map((s) => (
                <div className="price" key={s.id}>
                  <div><h3>{s.name}</h3><p>{s.blurb}{depositOn && s.deposit > 0 ? ` ${gbp(s.deposit)} deposit.` : ""}</p></div>
                  <div><div className="pr">{gbp(s.price)}</div><div className="meta">{s.mins} min</div></div>
                  <Link className="btn btn--sm" to={`/book?service=${s.id}`}>Book</Link>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
