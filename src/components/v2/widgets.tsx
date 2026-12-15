import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Check, MessageSquare, Truck } from "lucide-react";

/** Small, self-contained "widgets" in different colours and typefaces. Each shows one real behaviour of the products. */

function useLoop(ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!inView || reduce) { setOn(!!reduce); return; }
    const t = setInterval(() => setOn((v) => !v), ms);
    const first = setTimeout(() => setOn(true), 700);
    return () => { clearInterval(t); clearTimeout(first); };
  }, [inView, reduce, ms]);
  return { ref, on };
}

function Switch({ on }: { on: boolean }) {
  return (
    <span className={`wg-sw ${on ? "on" : ""}`} aria-hidden="true">
      <motion.i animate={{ x: on ? 22 : 0 }} transition={{ type: "spring", stiffness: 500, damping: 28 }} />
    </span>
  );
}

export function WidgetWall() {
  const dep = useLoop(2600);
  const sms = useLoop(3400);
  return (
    <div className="wg">
      <div className="wg-t wg-next">
        <small>Next up</small>
        <b>10:30</b>
        <span>Stefan · Hot towel shave</span>
        <i className="wg-bar"><u /></i>
      </div>

      <div className="wg-t wg-fee">
        <small>Platform fee on your sales</small>
        <b>£0<em>.00</em></b>
        <span>You pay Stripe's rate. We take nothing on top.</span>
      </div>

      <div className="wg-t wg-eta">
        <Truck size={22} aria-hidden="true" />
        <small>Your engineer is heading to you</small>
        <b>14:20</b>
        <div className="wg-dots"><i className="on" /><i className="on" /><i /></div>
      </div>

      <div className="wg-t wg-toggle" ref={dep.ref}>
        <div className="wg-row"><span>Take a deposit</span><Switch on={dep.on} /></div>
        <div className="wg-row"><span>Text a reminder</span><Switch on={!dep.on || sms.on} /></div>
        <div className="wg-row"><span>Block lunch</span><Switch on={true} /></div>
        <small>Rules you set once.</small>
      </div>

      <div className="wg-t wg-bubble" ref={sms.ref}>
        <MessageSquare size={20} aria-hidden="true" />
        <motion.p initial={false} animate={{ opacity: sms.on ? 1 : 0.35, y: sms.on ? 0 : 6 }}>Hi Sam, you are booked: Skin fade, Sat 13:00 with Theo.</motion.p>
        <span><Check size={14} aria-hidden="true" /> Delivered</span>
      </div>



    </div>
  );
}
