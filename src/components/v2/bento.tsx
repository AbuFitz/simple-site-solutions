import { ReactNode, useEffect, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Check, ShoppingBag, MapPin, Package, Percent, CreditCard, Truck, Banknote } from "lucide-react";

/** Shopify-style feature card: pill badge, soft visual panel, black headline, grey subline. */
export function BentoCard({ badge, dark, title, sub, children, className = "" }: { badge: string; dark?: boolean; title: string; sub: string; children: ReactNode; className?: string }) {
  return (
    <article className={`bn ${className}`}>
      <div className="bn__vis">
        <span className={`bn__badge${dark ? " bn__badge--dark" : ""}`}>{badge}</span>
        {children}
      </div>
      <h3 className="bn__t">{title}</h3>
      <p className="bn__s">{sub}</p>
    </article>
  );
}

/** Stacked toggle pills, each switching on in turn when scrolled into view. */
export function ToggleStack({ items }: { items: { icon: ReactNode; label: string }[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  return (
    <div className="bn-tg" ref={ref} role="list">
      {items.map((it, i) => (
        <div className="bn-tg__row" role="listitem" key={it.label}>
          <motion.div className="bn-tg__track" initial={false} animate={{ backgroundColor: inView || reduce ? "#bff0d8" : "#e4e6e4" }} transition={{ delay: reduce ? 0 : 0.25 + i * 0.22, duration: 0.4 }}>
            <span className="bn-tg__label">{it.label}</span>
            <motion.span className="bn-tg__knob" initial={false} animate={{ x: inView || reduce ? 0 : -86 }} transition={{ type: "spring", bounce: 0.28, duration: 0.7, delay: reduce ? 0 : 0.25 + i * 0.22 }}>{it.icon}</motion.span>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
export const TOGGLES = [
  { icon: <CreditCard size={22} aria-hidden="true" />, label: "Card payments" },
  { icon: <Banknote size={22} aria-hidden="true" />, label: "Stripe payouts" },
  { icon: <Truck size={22} aria-hidden="true" />, label: "Delivery rules" },
  { icon: <Percent size={22} aria-hidden="true" />, label: "Discount codes" },
];

/** A storefront thumbnail with a floating order notification, in the manner of an in-product assistant card. */
export function StoreWithNotice() {
  const reduce = useReducedMotion();
  return (
    <div className="bn-store" role="img" aria-label="Sample storefront with a paid-order notification">
      <div className="bn-store__shop">
        <div className="bn-store__nav"><b>north/end</b><span>Shop · Journal · Bag</span></div>
        <div className="bn-store__hero"><small>Small-batch essentials</small><b>Objects for slower days.</b></div>
        <div className="bn-store__prods"><i style={{ background: "#d9cdb4" }} /><i style={{ background: "#0c6a49" }} /><i style={{ background: "#efebe3" }} /></div>
      </div>
      <motion.div className="bn-notice" initial={reduce ? false : { opacity: 0, y: 24, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ type: "spring", bounce: 0.2, duration: 0.9, delay: 0.3 }}>
        <span className="bn-notice__ic"><ShoppingBag size={20} aria-hidden="true" /></span>
        <b>New order · £86.00</b>
        <span>Paid. Ready to pack.</span>
        <em>View order</em>
      </motion.div>
    </div>
  );
}

const ORDERS = [["#1048", "A. Shah", "£86.00", "Paid"], ["#1047", "J. Miles", "£42.00", "Pack"], ["#1046", "R. Khan", "£116.00", "Sent"], ["#1045", "L. Doyle", "£29.50", "Paid"], ["#1044", "M. Cole", "£64.00", "Sent"]] as const;
export function OrderFeed() {
  const [n, setN] = useState(3);
  const reduce = useReducedMotion();
  useEffect(() => { if (reduce) return; const t = setInterval(() => setN((v) => (v % ORDERS.length) + 1 + 2), 2600); return () => clearInterval(t); }, [reduce]);
  const list = [0, 1, 2].map((k) => ({ k: n - k, o: ORDERS[(((n - k) % ORDERS.length) + ORDERS.length) % ORDERS.length] }));
  return (
    <div className="bn-feed" role="img" aria-label="Sample list of recent orders">
      <div className="bn-feed__kpi"><small>Sales today</small><b>£1,284.60</b></div>
      <AnimatePresence initial={false} mode="popLayout">
        {list.map(({ k, o }) => (
          <motion.div layout key={k} className="bn-feed__row" initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ type: "spring", bounce: 0.15, duration: 0.5 }}>
            <span className="bn-feed__dot"><Package size={15} aria-hidden="true" /></span><span><b>{o[0]}</b> {o[1]}</span><em className={o[3] === "Pack" ? "w" : ""}>{o[2]} · {o[3]}</em>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

export function StockBars() {
  const rows: [string, number, boolean?][] = [["Linen tote", 82], ["Brass dish", 46], ["Candle, large", 12, true], ["Notebook", 64]];
  return (
    <div className="bn-stock" role="img" aria-label="Sample stock levels with one low item flagged">
      {rows.map(([n, v, low], i) => (
        <div key={n} className="bn-stock__r"><span>{n}</span>
          <div><motion.i className={low ? "low" : ""} initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: 0.9, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }} /></div>
          <em>{low ? "Low" : v}</em></div>
      ))}
    </div>
  );
}

/** A fitted-service example: the customer checks a postcode, then chooses supply only or supply and fit. */
export function FitFlow() {
  const [fit, setFit] = useState(true);
  return (
    <div className="bn-fit">
      <label className="bn-fit__f"><MapPin size={16} aria-hidden="true" /><span>Postcode</span><b>WD24 6SX</b><Check size={16} aria-hidden="true" className="ok" /></label>
      <p className="bn-fit__ok">Fitting is available in your area.</p>
      <div className="bn-fit__opts" role="group" aria-label="Supply options">
        <button type="button" aria-pressed={!fit} onClick={() => setFit(false)}>Supply only</button>
        <button type="button" aria-pressed={fit} onClick={() => setFit(true)}>Supply and fit</button>
      </div>
      <p className="bn-fit__note">{fit ? "A fitting slot is chosen at checkout." : "Delivered to your door."}</p>
    </div>
  );
}
