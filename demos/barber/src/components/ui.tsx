import { ReactNode, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import type { Status, Staff } from "../lib/types";

/* ---------- toasts ---------- */
interface T { id: number; text: string; tone: "ok" | "bad" | "info" }
let toasts: T[] = [];
const subs = new Set<() => void>();
let tid = 0;
export function toast(text: string, tone: T["tone"] = "ok") {
  const t = { id: ++tid, text, tone };
  toasts = [...toasts, t];
  subs.forEach((s) => s());
  setTimeout(() => {
    toasts = toasts.filter((x) => x.id !== t.id);
    subs.forEach((s) => s());
  }, 3800);
}
export function Toasts() {
  const list = useSyncExternalStore((l) => (subs.add(l), () => subs.delete(l)), () => toasts, () => toasts);
  return (
    <div className="toasts" aria-live="polite">
      {list.map((t) => (
        <div key={t.id} className={`toast toast--${t.tone}`}>{t.text}</div>
      ))}
    </div>
  );
}

/* ---------- sheet ---------- */
export function Sheet({ title, onClose, children, label }: { title: string; onClose: () => void; children: ReactNode; label?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    ref.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", key);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", key);
      document.body.style.overflow = "";
      prev?.focus?.();
    };
  }, [onClose]);
  return (
    <div className="scrim" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={label ?? title} tabIndex={-1} ref={ref}>
        <div className="sheet__top">
          <h2>{title}</h2>
          <button className="btn btn--sm btn--ghost" onClick={onClose} aria-label="Close"><X size={16} aria-hidden="true" /></button>
        </div>
        {children}
      </div>
    </div>
  );
}

/* ---------- small pieces ---------- */
export function Avatar({ staff, size = 32 }: { staff: Pick<Staff, "initials" | "hue">; size?: number }) {
  return (
    <span aria-hidden="true" style={{ width: size, height: size, borderRadius: "50%", display: "inline-grid", placeItems: "center", flex: "none", fontSize: size * 0.38, fontWeight: 650, background: `hsl(${staff.hue} 38% 24%)`, color: `hsl(${staff.hue} 70% 82%)`, border: `1px solid hsl(${staff.hue} 40% 36%)` }}>
      {staff.initials}
    </span>
  );
}

export const STATUS: Record<Status, { label: string; cls: string }> = {
  booked: { label: "Booked", cls: "chip--blue" },
  arrived: { label: "Arrived", cls: "chip--warn" },
  in_chair: { label: "In the chair", cls: "chip--brass" },
  completed: { label: "Completed", cls: "chip--ok" },
  no_show: { label: "No-show", cls: "chip--bad" },
  cancelled: { label: "Cancelled", cls: "" },
};

export const StatusChip = ({ status }: { status: Status }) => <span className={`chip ${STATUS[status].cls}`}>{STATUS[status].label}</span>;

export function useMedia(q: string) {
  const [m, setM] = useState(() => (typeof window === "undefined" ? false : window.matchMedia(q).matches));
  useEffect(() => {
    const mq = window.matchMedia(q);
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    on();
    return () => mq.removeEventListener("change", on);
  }, [q]);
  return m;
}
