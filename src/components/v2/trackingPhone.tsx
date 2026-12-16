import { PhoneStatus } from "./showcase";
import { motion, useReducedMotion } from "framer-motion";
import { Navigation } from "@/components/icons";

/** The customer's tracking page: a van follows the route to the address while the status updates. Drawn in SVG, not a screenshot. */
export function TrackingPhone() {
  const reduce = useReducedMotion();
  const path = "M40 330 C 90 330, 110 250, 170 250 S 250 190, 250 130 S 300 70, 330 70";
  return (
    <div className="tp" role="img" aria-label="A customer's live tracking page showing the engineer driving to the address">
      <div className="tp__body">
        <div className="tp__screen">
          <PhoneStatus />
          <svg viewBox="0 0 360 520" className="tp__map" aria-hidden="true">
            <rect width="360" height="520" fill="#e9efe9" />
            {[60, 140, 220, 300, 380].map((y) => <path key={y} d={`M0 ${y} H360`} stroke="#fff" strokeWidth="14" />)}
            {[50, 130, 210, 290].map((x) => <path key={x} d={`M${x} 0 V520`} stroke="#fff" strokeWidth="14" />)}
            <path d="M0 450 C 120 400, 200 470, 360 410" stroke="#bfe0f0" strokeWidth="26" fill="none" />
            <path d={path} stroke="#0c6a49" strokeWidth="5" strokeDasharray="2 10" strokeLinecap="round" fill="none" />
            <g transform="translate(330 70)"><circle r="16" fill="#0c6a49" opacity=".18" /><circle r="8" fill="#0c6a49" /></g>
            <motion.g initial={{ x: 40, y: 330 }} animate={reduce ? { x: 170, y: 250 } : { x: [40, 110, 170, 250, 250, 330], y: [330, 300, 250, 190, 130, 70] }} transition={{ duration: 9, ease: "linear", repeat: Infinity, repeatDelay: 1.5 }}>
              <circle r="15" fill="#09090b" /><circle r="15" fill="none" stroke="#4fd9a0" strokeWidth="3" />
            </motion.g>
          </svg>
          <div className="tp__card">
            <small>On the way</small>
            <b>Your engineer is heading to you</b>
            <div className="tp__steps"><i className="on" /><i className="on" /><i /></div>
            <p><Navigation size={14} aria-hidden="true" /> Arriving about 14:20</p>
          </div>
        </div>
      </div>
    </div>
  );
}
