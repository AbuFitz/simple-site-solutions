import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { DemoBar } from "../../components/DemoBar";
import { Logo } from "../../components/Logo";
import { useDemo } from "../../lib/store";
import { BUSINESS } from "../../lib/verticals";

export function SiteLayout() {
  const vertical = useDemo((s) => s.vertical);
  const loc = useLocation();
  const booking = loc.pathname === "/book";
  return (
    <>
      <DemoBar />
      <header className="site-h">
        <Link to="/" aria-label="Halden & Co. home"><Logo vertical={vertical} /></Link>
        <nav aria-label="Main">
          <NavLink to="/services">Services</NavLink>
          <a href="/#team">Team</a>
          <a href="/#visit">Visit</a>
        </nav>
        {!booking && <Link className="btn btn--brass btn--sm" to="/book">Book now</Link>}
      </header>
      <main id="main"><Outlet /></main>
      <footer className="site-f">
        <div className="wrap">
          <div>
            <Logo vertical={vertical} />
            <p style={{ marginTop: 14, maxWidth: 46 + "ch" }}>An example business built on the OneSimpleSite booking system. Halden &amp; Co. is fictional: the name, people, prices and photos are for demonstration only.</p>
          </div>
          <div>
            <p>{BUSINESS.address}, {BUSINESS.postcode}</p>
            <p>{BUSINESS.phone}</p>
            <p style={{ marginTop: 12 }}><Link to="/studio">Open the back office</Link></p>
          </div>
          <div>
            <p>Want one for your business?</p>
            <p><a href="https://onesimplesite.co.uk/solutions/barbers-salons">onesimplesite.co.uk</a></p>
            <p className="mut" style={{ fontSize: 12.5, marginTop: 10 }}>Photos: Unsplash (see credits file).</p>
          </div>
        </div>
      </footer>
      {!booking && <div className="bookbar"><Link className="btn btn--brass" to="/book">Book an appointment</Link></div>}
    </>
  );
}
