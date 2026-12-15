import { describe, expect, it } from "vitest";
import { addDays, startOfDay } from "date-fns";
import { buildState } from "../src/lib/seed";
import { hasClash, slotsForDay, ACTIVE, endOf } from "../src/lib/availability";

const real = new Date("2026-12-16T14:20:00");

describe("seed", () => {
  const s = buildState("barber", real);
  const now = new Date(real.getTime() + s.skewMs);

  it("starts the demo clock at 10:30 today", () => {
    expect(now.getHours()).toBe(10);
    expect(now.getMinutes()).toBe(30);
  });

  it("has history, today and the future", () => {
    expect(s.customers.length).toBeGreaterThan(40);
    const day = startOfDay(now).getTime();
    expect(s.appointments.some((a) => new Date(a.start).getTime() < day)).toBe(true);
    expect(s.appointments.some((a) => new Date(a.start).getTime() >= addDays(day, 1).getTime())).toBe(true);
    expect(s.appointments.filter((a) => new Date(a.start).toDateString() === now.toDateString()).length).toBeGreaterThan(5);
  });

  it("never double-books a person", () => {
    for (const p of s.staff) {
      const mine = s.appointments.filter((a) => a.staffId === p.id && ACTIVE.has(a.status)).sort((a, b) => +new Date(a.start) - +new Date(b.start));
      for (let i = 1; i < mine.length; i++) expect(+new Date(mine[i].start)).toBeGreaterThanOrEqual(+endOf(mine[i - 1]));
    }
  });

  it("keeps deposits consistent with payments", () => {
    for (const a of s.appointments.filter((x) => x.depositPaid && x.status === "completed")) {
      const paid = s.payments.filter((p) => p.appointmentId === a.id).reduce((t, p) => t + p.amount, 0);
      expect(paid).toBe(a.price);
    }
  });
});

describe("availability", () => {
  const s = buildState("barber", real);
  const now = new Date(real.getTime() + s.skewMs);
  const service = s.services.find((x) => x.id === "haircut")!;

  it("offers only future slots that fit and do not clash", () => {
    const day = addDays(now, 3);
    const slots = slotsForDay({ day, staffId: "any", service, state: s, now });
    expect(slots.length).toBeGreaterThan(0);
    for (const sl of slots) {
      expect(sl.start.getTime()).toBeGreaterThan(now.getTime());
      expect(hasClash(s, sl.staffId, sl.start, service.mins)).toBe(false);
    }
  });

  it("offers nothing in the past or inside the lead time", () => {
    const slots = slotsForDay({ day: now, staffId: "any", service, state: s, now });
    for (const sl of slots) expect(sl.start.getTime()).toBeGreaterThanOrEqual(now.getTime() + s.settings.leadMins * 60000);
  });

  it("a booked time stops being offered for that person", () => {
    const day = addDays(now, 5);
    const first = slotsForDay({ day, staffId: "jonah", service, state: s, now })[0];
    expect(first).toBeTruthy();
    const next = { ...s, appointments: [...s.appointments, { id: "x", ref: "HC-1", customerId: "c1", staffId: "jonah", serviceId: service.id, start: first.start.toISOString(), mins: service.mins, price: service.price, deposit: 0, depositPaid: false, status: "booked" as const, source: "online" as const, notes: "", createdAt: now.toISOString() }] };
    const after = slotsForDay({ day, staffId: "jonah", service, state: next, now });
    expect(after.some((x) => x.start.getTime() === first.start.getTime())).toBe(false);
  });
});
