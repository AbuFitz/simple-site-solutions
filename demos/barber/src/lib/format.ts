import { format, isSameDay, addDays, startOfDay } from "date-fns";

export const gbp = (pence: number, opts: { plain?: boolean } = {}) => {
  const neg = pence < 0;
  const v = Math.abs(pence) / 100;
  const s = Number.isInteger(v) ? `£${v}` : `£${v.toFixed(2)}`;
  return neg ? `-${s}` : s;
};

export const dayLabel = (d: Date, now: Date) => {
  if (isSameDay(d, now)) return "Today";
  if (isSameDay(d, addDays(now, 1))) return "Tomorrow";
  return format(d, "EEE d MMM");
};

export const timeLabel = (d: Date) => format(d, "HH:mm");
export const longDay = (d: Date) => format(d, "EEEE d MMMM");
export const ymd = (d: Date) => format(d, "yyyy-MM-dd");

/** Combine a day with an "HH:mm" string, in local time. */
export const at = (day: Date, hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  const d = startOfDay(day);
  d.setHours(h, m, 0, 0);
  return d;
};

export const initials = (name: string) => name.split(/\s+/).map((p) => p[0]).join("").slice(0, 2).toUpperCase();

export const pad = (n: number) => String(n).padStart(2, "0");
