import { ReactNode, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

/** Fades a block in once as it scrolls into view. Content stays visible without JavaScript or with reduced motion. */
export function Reveal({ children, className = "", as: Tag = "div" }: { children: ReactNode; className?: string; as?: "div" | "section" | "li" }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    el.classList.add("v-rev");
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add("in"), io.disconnect())), { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const T = Tag as "div";
  return <T ref={ref as React.RefObject<HTMLDivElement>} className={className}>{children}</T>;
}

export function Marquee({ items }: { items: string[] }) {
  const row = [...items, ...items];
  return (
    <div className="v-marq" aria-label={items.join(", ")} role="group">
      <div className="v-marq__t" aria-hidden="true">{row.map((t, i) => <span className="v-chip" key={i}>{t}</span>)}</div>
    </div>
  );
}

/** A 3D stage that leans toward the pointer. Static when reduced motion is on or no hover is available. */
export function Stage3D({ children, height = 520, rx = 8, ry = -14, className = "" }: { children: ReactNode; height?: number; rx?: number; ry?: number; className?: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const s = stage.current, sc = scene.current;
    if (!s || !sc) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce), (hover: none)");
    if (mq.matches) return;
    const move = (e: PointerEvent) => {
      const r = s.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      sc.style.setProperty("--ry", `${ry + x * 14}deg`);
      sc.style.setProperty("--rx", `${rx - y * 12}deg`);
    };
    const leave = () => { sc.style.removeProperty("--ry"); sc.style.removeProperty("--rx"); };
    s.addEventListener("pointermove", move);
    s.addEventListener("pointerleave", leave);
    return () => { s.removeEventListener("pointermove", move); s.removeEventListener("pointerleave", leave); };
  }, [rx, ry]);
  return (
    <div ref={stage} className={`v3 ${className}`} style={{ minHeight: height }}>
      <div ref={scene} className="v3__scene" style={{ ["--rx" as string]: `${rx}deg`, ["--ry" as string]: `${ry}deg`, minHeight: height }}>{children}</div>
    </div>
  );
}

/** Miniature of the real booking studio (demos/barber): same type, pills, tiles, meters and tags. Sample data, labelled where used. */
export function DashPreview() {
  const stats: [string, string][] = [["Booked", "20"], ["Done", "9"], ["No-shows", "1"], ["Booked value", "£612"]];
  const chairs: [string, number, string][] = [["Marcus", 82, "7 booked · 82% full"], ["Theo", 64, "5 booked · 64% full"]];
  const rail: [string, string, string, string, boolean][] = [
    ["09:15", "Finn C.", "Hot towel shave", "Completed", true],
    ["10:30", "Mei B.", "The works", "Booked", false],
    ["11:15", "Lola D.", "Skin fade", "Booked", false],
  ];
  return (
    <div className="sm" role="img" aria-label="Sample of the booking studio: the next appointment, the day in numbers, chair loads and today's appointments">
      <div className="sm__bar"><span className="sm__tag">Studio</span><b>Halden &amp; Co.</b><span className="sm__date">Today</span></div>
      <div className="sm__body">
        <section className="sm__next">
          <span className="sm__eye">Up next</span>
          <p className="sm__big">10:30</p>
          <p className="sm__line"><strong>Mei B.</strong> · The works</p>
          <p className="sm__small">With Marcus · 45 min · £35</p>
          <span className="sm__btn">Open appointment</span>
        </section>
        <dl className="sm__stats">{stats.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <section className="sm__card">
          <span className="sm__eye">Chairs today</span>
          <ul className="sm__chairs">{chairs.map(([n, p, t]) => <li key={n}><div><strong>{n}</strong><small>{t}</small></div><i><u style={{ width: `${p}%` }} /></i></li>)}</ul>
        </section>
        <section className="sm__card">
          <span className="sm__eye">The day</span>
          <ol className="sm__rail">{rail.map(([t, n, s, tag, past]) => <li key={t} data-past={past || undefined}><time>{t}</time><span><b>{n}</b> · {s}</span><em className={`sm__t sm__t--${tag === "Booked" ? "b" : "c"}`}>{tag}</em></li>)}</ol>
        </section>
      </div>
    </div>
  );
}

export function PhoneTexts({ variant = "reminders" }: { variant?: "reminders" | "deposit" }) {
  return (
    <div className="v-phone">
      <div className="v-phone__in">
        <div className="v-phone__hd"><i aria-hidden="true">B</i><b>Your barber</b><span>Text Message · Today 09:41</span></div>
        {variant === "reminders" ? (
          <>
            <div className="v-bub">Hi Sam, you're booked: Skin fade, Sat 12 at 13:00. Deposit of £5 received. Change or cancel: link<small>Sent straight away</small></div>
            <div className="v-bub">Reminder: Skin fade tomorrow at 13:00. Can't make it? Let us know here.<small>24 hours before</small></div>
            <div className="v-bub">See you soon Sam! We're expecting you at 13:00 today.<small>2 hours before</small></div>
            <div className="v-bub v-bub--me">Can I move it to 14:00?</div>
            <div className="v-bub">Done. New time 14:00. Your reminders have moved too.<small>Automatic</small></div>
          </>
        ) : (
          <>
            <div className="v-bub">Hi Sam, to hold your Saturday 13:00 slot please pay the deposit.</div>
            <div className="v-bub v-bub--pay"><span>Deposit</span><b>£5.00</b><u>Pay securely</u></div>
            <div className="v-bub">Deposit received. See you Saturday, Sam.<small>Confirmation</small></div>
          </>
        )}
      </div>
    </div>
  );
}

export function PayCard() {
  return (
    <div className="v-pay" role="img" aria-label="Example deposit checkout">
      <h4>Secure your slot</h4>
      <div className="row"><span>Skin fade · Sat 13:00</span><b>£28</b></div>
      <div className="row"><span>Deposit today</span><b>£5.00</b></div>
      <div className="card">4242 4242 4242 4242</div>
      <div className="go">Pay £5.00 deposit</div>
      <div className="ok">Comes off the price on the day</div>
    </div>
  );
}

export function PageHero({ eyebrow, title, lede, children, variant = "default", visual, facts }: { eyebrow: string; title: ReactNode; lede?: string; children?: ReactNode; variant?: "default" | "compact" | "split"; visual?: ReactNode; facts?: string[] }) {
  if (variant === "split" && visual) {
    return (
      <section className="v-hero">
        <div className="v-wrap v-hero__grid" style={{ textAlign: "left" }}>
          <div><p className="bp-eyebrow" style={{ color: "var(--acc)" }}>{eyebrow}</p><h1 className="bp-h1" style={{ maxWidth: "12em" }}>{title}</h1>{lede && <p className="v-lede" style={{ marginLeft: 0 }}>{lede}</p>}{children}</div>
          <div className="ph-vis">{visual}</div>
        </div>
      </section>
    );
  }
  if (variant === "compact") {
    return (
      <section className="v-page-hero pg-compact">
        <div className="v-wrap">
          <p className="bp-eyebrow" style={{ color: "var(--acc)" }}>{eyebrow}</p>
          <h1 className="pg-compact__h1">{title}</h1>
          {lede && <p className="v-lede">{lede}</p>}
          {facts && <ul className="pg-facts">{facts.map((f) => <li key={f}>{f}</li>)}</ul>}
          {children}
        </div>
      </section>
    );
  }
  return (
    <section className="v-page-hero">
      <div className="v-wrap">
        <h1 className="v-h1">{title}</h1>
        {lede && <p className="v-lede">{lede}</p>}
        {facts && <ul className="pg-facts">{facts.map((f) => <li key={f}>{f}</li>)}</ul>}
        {children}
      </div>
    </section>
  );
}

export function CtaBlock({ title = "Let's build yours.", lede = "Tell us how your business runs. We'll say honestly whether we are the right people, and what it would take.", primary = { to: "/contact", label: "Talk to us" }, secondary }: { title?: string; lede?: string; primary?: { to: string; label: string }; secondary?: { to: string; label: string } }) {
  return (
    <section className="v-sec">
      <div className="v-wrap">
        <div className="v-cta">
          <h2 className="v-h2">{title}</h2>
          <p className="v-lede">{lede}</p>
          <div className="v-actions">
            <Link className="v-btn v-btn--pri" to={primary.to}>{primary.label}</Link>
            {secondary && <Link className="v-btn" to={secondary.to}>{secondary.label}</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="v-faq" style={{ marginTop: 36 }}>
      {items.map((f) => (
        <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
      ))}
    </div>
  );
}

export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Large statement that fills in word by word as it scrolls into view. */
export function Statement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const spans = Array.from(el.querySelectorAll<HTMLElement>(".w"));
    const run = () => {
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.6 + r.height * 0.5)));
      const n = Math.round(p * spans.length);
      spans.forEach((s, i) => s.classList.toggle("on", i < n));
    };
    run();
    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", run);
    return () => {
      window.removeEventListener("scroll", run);
      window.removeEventListener("resize", run);
    };
  }, []);
  return (
    <p ref={ref}>{words.map((w, i) => <span key={i} className="w">{w}{" "}</span>)}</p>
  );
}

/** Real-proportion phone (about 9:19). Content sits inside the screen; it never stretches to fill a frame. */
export function Phone({ children, className = "", label }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <div className={`v-ph ${className}`} role={label ? "img" : undefined} aria-label={label}>
      <div className="v-ph__scr">
        <div className="v-ph__st"><b>9:41</b><i aria-hidden="true" /><span aria-hidden="true">5G ▮▮▮</span></div>
        {children}
        <div className="v-ph__home" aria-hidden="true" />
      </div>
    </div>
  );
}

/**
 * Hero illustration: a website, a phone and live activity, set at different depths so they read as one connected system.
 * Illustration only: names and figures are invented and labelled as such.
 */
export function DeviceScene() {
  return (
    <Stage3D height={560} rx={7} ry={-12} className="ds">
      <div className="v3__layer ds__site" style={{ transform: "translateZ(0)" }}>
        <div className="ds__bar"><i /><i /><i /><span>yourbusiness.co.uk</span></div>
        <div className="ds__nav"><b>Your Business</b><span>Services</span><span>About</span><span>Contact</span><u>Book now</u></div>
        <div className="ds__hero"><small>Local, trusted, easy to reach</small><b>Your headline goes here.</b><i>Get a quote</i></div>
        <div className="ds__cards"><i /><i /><i /></div>
      </div>
      <div className="v3__layer ds__chart v3__float v3__float--c" style={{ transform: "translateZ(70px)" }}>
        <small>Sales this week</small><b>£4,820</b>
        <div className="ds__bars" aria-hidden="true">{[34, 52, 41, 66, 58, 82, 94].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
      </div>
      <div className="v3__layer v3__float" style={{ transform: "translateZ(110px)", right: "5%", top: 24 }}>
        <Phone className="ds__phone" label="Illustration of a phone showing a booking confirmation">
          <div className="ds__app">
            <small>Booking confirmed</small>
            <b>Thursday, 14:30</b>
            <div className="ds__row"><span>Service</span><em>Consultation</em></div>
            <div className="ds__row"><span>Deposit</span><em className="ok">Paid £10</em></div>
            <div className="ds__row"><span>Reminder</span><em>24h before</em></div>
            <div className="ds__btn">Add to calendar</div>
            <div className="ds__bub">Reminder: see you tomorrow at 14:30.<small>Text message</small></div>
          </div>
        </Phone>
      </div>
      <div className="v3__layer ds__chip v3__float v3__float--b" style={{ transform: "translateZ(150px)", left: "1%", top: 8 }}><b>Order paid</b> £86.00 <small>just now</small></div>
      <div className="v3__layer ds__chip v3__float" style={{ transform: "translateZ(130px)", left: "34%", bottom: 4 }}><b>New enquiry</b> website form <small>2 min ago</small></div>
    </Stage3D>
  );
}

/** One price, shown properly: a dark panel with the pitch on the left and a single white price card on the right. */
export function PricePanel({ eyebrow, title, lede, cta, plan, prices, points, foot }: { eyebrow: string; title: string; lede: string; cta: { to: string; label: string }; plan: string; prices: { amount: string; per: string; label?: string; note?: string }[]; points: string[]; foot?: string }) {
  return (
    <section className="v-sec" aria-label="Pricing">
      <div className="v-wrap">
        <div className="pnl">
          <div className="pnl__t">
            <span className="v-eyebrow">{eyebrow}</span>
            <h2>{title}</h2>
            <p>{lede}</p>
            <Link className="v-btn" to={cta.to}>{cta.label}</Link>
          </div>
          <div className="pnl__c">
            <div className="pnl__in">
              {prices.some((x) => x.label) ? (
                <div className="pnl__rows">{prices.map((x) => <div key={x.per}><span><strong>{x.label}</strong>{x.note && <em>{x.note}</em>}</span><span><b>{x.amount}</b><small>{x.per}</small></span></div>)}</div>
              ) : (
                <div className="pnl__prices">{prices.map((x) => <div key={x.per}><b>{x.amount}</b><small>{x.per}</small></div>)}</div>
              )}
              <ul>{points.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
            {foot && <p className="pnl__f">{foot}</p>}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Open on desktop, collapsed behind a plain "label" toggle on phones. Server render and desktop keep everything visible. */
export function MobileFold({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(true);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 720px)");
    const sync = () => setOpen(!mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return (
    <details className="mfold" open={open} onToggle={(e) => setOpen((e.currentTarget as HTMLDetailsElement).open)}>
      <summary><span>{label}</span><i aria-hidden="true" /></summary>
      <div className="mfold__b">{children}</div>
    </details>
  );
}
