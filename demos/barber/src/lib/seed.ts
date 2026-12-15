import { addDays, addMinutes, startOfDay, subDays } from "date-fns";
import type { Appointment, Customer, DemoState, Message, Payment, Settings, Source, Status, Vertical } from "./types";
import { chance, mulberry32, pick } from "./prng";
import { at, ymd } from "./format";
import { ACTIVE, endOf, workingWindow } from "./availability";
import { DEFAULT_HOURS, VERTICALS } from "./verticals";
import { messageFor } from "./messages";

export const STATE_VERSION = 3;

const FIRST = ["Aaron", "Aisha", "Alex", "Amara", "Ben", "Bella", "Callan", "Chloe", "Dan", "Dami", "Eli", "Ella", "Finn", "Farah", "George", "Grace", "Hamza", "Holly", "Ian", "Isla", "Jack", "Jade", "Kai", "Kiera", "Liam", "Leah", "Matt", "Maya", "Noah", "Nina", "Omar", "Olivia", "Pete", "Poppy", "Rory", "Rosa", "Sam", "Sana", "Tom", "Tia", "Umar", "Una", "Vince", "Wren", "Yusuf", "Zara", "Theo", "Lola", "Hugo", "Mei"];
const LAST = ["Adams", "Baker", "Chowdhury", "Dixon", "Evans", "Foster", "Grant", "Hughes", "Iqbal", "James", "Khan", "Lewis", "Murphy", "Nolan", "Owens", "Price", "Quinn", "Reid", "Singh", "Turner", "Usher", "Vaughan", "Walsh", "Young", "Zhang", "Abbott", "Bailey", "Cole", "Dunn", "Ellis"];
const NOTES = ["Likes it a little longer on top.", "Sensitive skin: no hot towel.", "Always books the first slot.", "Brings his son on Saturdays.", "Prefers a quiet chair.", "Allergic to a particular fragrance. Ask first.", "", "", "", ""];
const TAGS = [["Regular"], ["Regular", "Prefers Saturdays"], ["New"], ["VIP"], [], [], ["Kids"], ["Student"]];

export function defaultSettings(): Settings {
  return {
    slotStep: 15,
    leadMins: 30,
    cancelWindowHours: 24,
    depositRule: true,
    reminder24: true,
    reminder2: true,
    reminderChannel: "sms",
    hours: DEFAULT_HOURS,
  };
}

/** The demo clock starts at 10:30 today, so there is always a live morning to look at. */
export function demoSkew(realNow: Date): number {
  const target = at(realNow, "10:30");
  return target.getTime() - realNow.getTime();
}

let idc = 0;
const uid = (p: string) => `${p}_${(idc++).toString(36)}${Math.floor(Math.random() * 1e4).toString(36)}`;

export function buildState(vertical: Vertical, realNow: Date = new Date()): DemoState {
  const cfg = VERTICALS[vertical];
  const r = mulberry32(vertical === "barber" ? 20261215 : 20261216);
  const skewMs = demoSkew(realNow);
  const now = new Date(realNow.getTime() + skewMs);

  const state: DemoState = {
    version: STATE_VERSION,
    seededOn: ymd(realNow),
    vertical,
    skewMs,
    settings: defaultSettings(),
    services: cfg.services.map((s) => ({ ...s })),
    staff: cfg.staff.map((s) => ({ ...s, hours: { ...s.hours } })),
    customers: [],
    appointments: [],
    payments: [],
    messages: [],
  };

  // Customers.
  const count = 56;
  const used = new Set<string>();
  for (let i = 0; i < count; i++) {
    let name = "";
    do name = `${pick(r, FIRST)} ${pick(r, LAST)}`; while (used.has(name));
    used.add(name);
    const created = subDays(now, Math.floor(r() * 300) + 20);
    const c: Customer = {
      id: `c${i + 1}`,
      name,
      phone: `07700 900${String(100 + Math.floor(r() * 899)).padStart(3, "0")}`,
      email: `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@example.com`,
      notes: pick(r, NOTES),
      tags: [...pick(r, TAGS)],
      preferredStaffId: chance(r, 0.6) ? pick(r, state.staff).id : undefined,
      marketing: chance(r, 0.7),
      createdAt: created.toISOString(),
    };
    state.customers.push(c);
  }

  // Appointments: eight weeks of history and two weeks ahead.
  let ref = 4200;
  const place = (staffId: string, start: Date, past: boolean, today: boolean) => {
    const service = pick(r, state.services);
    const mins = service.mins;
    const cust = chance(r, 0.55) ? pick(r, state.customers.filter((c) => c.preferredStaffId === staffId).concat(state.customers.slice(0, 1))) : pick(r, state.customers);
    const source: Source = chance(r, 0.62) ? "online" : chance(r, 0.6) ? "walk_in" : "phone";
    const depositPaid = source === "online" && service.deposit > 0;
    let status: Status = "booked";
    if (past) status = chance(r, depositPaid ? 0.025 : 0.085) ? "no_show" : chance(r, 0.035) ? "cancelled" : "completed";
    else if (today) {
      const end = addMinutes(start, mins);
      if (end <= now) status = "completed";
      else if (start <= now) status = "in_chair";
      else if (addMinutes(start, -20) <= now && chance(r, 0.5)) status = "arrived";
    }
    const a: Appointment = {
      id: uid("a"), ref: `HC-${++ref}`, customerId: cust.id, staffId, serviceId: service.id, start: start.toISOString(), mins,
      price: service.price, deposit: service.deposit && source === "online" ? service.deposit : 0, depositPaid,
      status, source, notes: chance(r, 0.08) ? "Bringing a reference photo." : "",
      createdAt: subDays(start, Math.floor(r() * 6) + (source === "online" ? 1 : 0)).toISOString(),
    };
    return a;
  };

  for (let d = -56; d <= 14; d++) {
    const day = addDays(startOfDay(now), d);
    const past = d < 0;
    const today = d === 0;
    for (const person of state.staff) {
      const win = workingWindow(person, state.settings.hours, day);
      if (!win) continue;
      const fill = past ? 0.4 : today ? 0.34 : d <= 3 ? 0.24 : 0.1;
      let t = win[0];
      while (t < win[1]) {
        if (chance(r, fill)) {
          const a = place(person.id, t, past, today);
          if (endOf(a) <= win[1]) {
            state.appointments.push(a);
            t = new Date(endOf(a).getTime() + (chance(r, 0.25) ? 15 * 60000 : 0));
            continue;
          }
        }
        t = addMinutes(t, 15);
      }
    }
  }

  // Payments and messages follow the appointments.
  for (const a of state.appointments) {
    const when = new Date(a.start);
    if (a.depositPaid && a.status !== "cancelled") {
      state.payments.push({ id: uid("p"), appointmentId: a.id, amount: a.deposit, kind: "deposit", method: "card", at: a.createdAt });
    }
    if (a.status === "completed") {
      const due = a.price - (a.depositPaid ? a.deposit : 0);
      if (due > 0) state.payments.push({ id: uid("p"), appointmentId: a.id, amount: due, kind: "balance", method: chance(r, 0.6) ? "card" : "cash", at: endOf(a).toISOString() });
    }
    if (a.status === "cancelled" && a.depositPaid) {
      state.payments.push({ id: uid("p"), appointmentId: a.id, amount: a.deposit, kind: "deposit", method: "card", at: a.createdAt });
      state.payments.push({ id: uid("p"), appointmentId: a.id, amount: -a.deposit, kind: "refund", method: "card", at: subDays(when, 1).toISOString() });
    }
    // Message log for the recent past and the near future only, so the log stays readable.
    const recent = when >= subDays(now, 4) && when <= addDays(now, 8);
    if (!recent || !ACTIVE.has(a.status) && a.status !== "no_show") continue;
    const created = new Date(a.createdAt);
    state.messages.push(messageFor(state, a, "confirmation", created));
    const r24 = new Date(when.getTime() - 24 * 3600000);
    const r2 = new Date(when.getTime() - 2 * 3600000);
    {
      state.messages.push(messageFor(state, a, "reminder_24h", r24, "sms", r24 <= now ? "sent" : "scheduled"));
      state.messages.push(messageFor(state, a, "reminder_2h", r2, "sms", r2 <= now ? "sent" : "scheduled"));
    }
    if (a.status === "completed") state.messages.push(messageFor(state, a, "thanks", new Date(endOf(a).getTime() + 3 * 3600000), "sms", endOf(a).getTime() + 3 * 3600000 <= now.getTime() ? "sent" : "scheduled"));
    if (a.status === "no_show") state.messages.push(messageFor(state, a, "no_show", new Date(endOf(a).getTime() + 30 * 60000)));
  }
  state.messages.sort((x, y) => new Date(y.sendAt).getTime() - new Date(x.sendAt).getTime());
  return state;
}
