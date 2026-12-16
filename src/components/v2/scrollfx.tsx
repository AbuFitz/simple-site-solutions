import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** A product shot that tilts up and settles as it scrolls into view, with its bottom edge fading into the page. */
export function RiseStage({ children, className = "" }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 95%", "start 25%"] });
  const rotateX = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 24, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? 0 : 90, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [reduce ? 1 : 0.2, 1]);
  return (
    <div ref={ref} className={`rise ${className}`}>
      <motion.div className="rise__in" style={{ rotateX, scale, y, opacity }}>{children}</motion.div>
    </div>
  );
}

/** Moves its child at a different pace to the page, so layers drift past each other while scrolling. */
export function Drift({ children, from = 40, to = -40, className = "" }: { children: ReactNode; from?: number; to?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [from, to]);
  return <div ref={ref} className={className}><motion.div style={{ y }}>{children}</motion.div></div>;
}

/** Fades and lifts into place once, with a small delay so a row of items arrives one after another. */
export function Arrive({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
