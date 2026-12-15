import { addMinutes, addDays, startOfDay } from "date-fns";
import type { Appointment, DemoState, Hours, Service, Settings, Staff } from "./types";
import { at } from "./format";

export const ACTIVE = new Set(["booked", "arrived", "in_chair", "completed"]);

export const endOf = (a: Pick<Appointment, "start" | "mins">) => addMinutes(new Date(a.start), a.mins);

/** Hours a person works on a day, falling back to nothing when they are off or the shop is closed. */
export function workingWindow(staff: Staff, shop: Hours, day: Date): [Date, Date] | null {
  const dow = day.getDay();
  const mine = staff.hours[dow];
  const open = shop[dow];
  if (!mine || !open) return null;
  const start = mine[0] > open[0] ? mine[0] : open[0];
  const end = mine[1] < open[1] ? mine[1] : open[1];
  if (start >= end) return null;
  return [at(day, start), at(day, end)];
}

export interface Slot {
  start: Date;
  staffId: string;
}

interface SlotInput {
  day: Date;
  staffId: string | "any";
  service: Pick<Service, "mins">;
  state: Pick<DemoState, "staff" | "appointments" | "settings">;
  now: Date;
  /** Ignore this appointment's own time (used when rescheduling). */
  ignoreId?: string;
}

/** Free start times for one day. A person is free when no active appointment overlaps the whole service. */
export function slotsForDay({ day, staffId, service, state, now, ignoreId }: SlotInput): Slot[] {
  const { staff, appointments, settings } = state;
  const pool = staffId === "any" ? staff : staff.filter((s) => s.id === staffId);
  const earliest = addMinutes(now, settings.leadMins);
  const out = new Map<number, Slot>();
  const dayStart = startOfDay(day).getTime();
  const dayEnd = addDays(startOfDay(day), 1).getTime();

  // Pick the least busy person for "any".
  const load = (id: string) =>
    appointments.filter((a) => a.staffId === id && ACTIVE.has(a.status) && new Date(a.start).getTime() >= dayStart && new Date(a.start).getTime() < dayEnd).length;
  const ordered = [...pool].sort((a, b) => load(a.id) - load(b.id));

  for (const person of ordered) {
    const win = workingWindow(person, settings.hours, day);
    if (!win) continue;
    const mine = appointments.filter((a) => a.staffId === person.id && ACTIVE.has(a.status) && a.id !== ignoreId && new Date(a.start).getTime() < dayEnd && endOf(a).getTime() > dayStart);
    for (let t = win[0]; addMinutes(t, service.mins) <= win[1]; t = addMinutes(t, settings.slotStep)) {
      if (t < earliest) continue;
      const end = addMinutes(t, service.mins);
      const clash = mine.some((a) => new Date(a.start) < end && endOf(a) > t);
      if (clash) continue;
      const key = t.getTime();
      if (!out.has(key)) out.set(key, { start: t, staffId: person.id });
    }
  }
  return [...out.values()].sort((a, b) => a.start.getTime() - b.start.getTime());
}

/** Does a proposed appointment collide with someone else's? Used as the final check when booking. */
export function hasClash(state: Pick<DemoState, "appointments">, staffId: string, start: Date, mins: number, ignoreId?: string) {
  const end = addMinutes(start, mins);
  return state.appointments.some((a) => a.staffId === staffId && ACTIVE.has(a.status) && a.id !== ignoreId && new Date(a.start) < end && endOf(a) > start);
}

export const dayHasHours = (settings: Settings, day: Date) => Boolean(settings.hours[day.getDay()]);
