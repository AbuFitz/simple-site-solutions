import { useSyncExternalStore } from "react";
import { addHours, addMinutes } from "date-fns";
import type { Appointment, Customer, DemoState, Message, Payment, Service, Settings, Source, Status, Vertical } from "./types";
import { buildState, STATE_VERSION } from "./seed";
import { ymd } from "./format";
import { hasClash } from "./availability";
import { messageFor, messagesForBooking } from "./messages";

const KEY = "oss-barber-demo-v1";

let state: DemoState = load();
const listeners = new Set<() => void>();

function load(): DemoState {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) {
      const s = JSON.parse(raw) as DemoState;
      if (s.version === STATE_VERSION && s.seededOn === ymd(new Date())) return s;
      return buildState(s.vertical ?? "barber");
    }
  } catch {
    /* private mode or corrupt data: start fresh */
  }
  return buildState("barber");
}

function commit(next: DemoState) {
  state = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    /* storage full or blocked: the demo still works for this visit */
  }
  listeners.forEach((l) => l());
}

export const getState = () => state;
export const subscribe = (l: () => void) => (listeners.add(l), () => listeners.delete(l));
export function useDemo<T>(sel: (s: DemoState) => T): T {
  return useSyncExternalStore(subscribe, () => sel(state), () => sel(state));
}

/** The demo clock: real time plus the skew chosen at seed time and any "skip ahead". */
export const demoNow = () => new Date(Date.now() + state.skewMs);

let n = 0;
const id = (p: string) => `${p}_${Date.now().toString(36)}${(n++).toString(36)}`;
const nextRef = (s: DemoState) => `HC-${Math.max(4200, ...s.appointments.map((a) => Number(a.ref.split("-")[1]) || 0)) + 1}`;

export const reset = (vertical: Vertical = state.vertical) => commit(buildState(vertical));
export const setVertical = (v: Vertical) => commit(buildState(v));

/** Marks scheduled messages as sent once their time has passed on the demo clock. */
export function processDue() {
  const now = demoNow();
  let changed = false;
  const messages = state.messages.map((m) => {
    if (m.status === "scheduled" && new Date(m.sendAt) <= now) {
      changed = true;
      return { ...m, status: "sent" as const, sentAt: m.sendAt };
    }
    return m;
  });
  if (changed) commit({ ...state, messages });
}

export function skipAhead(ms: number) {
  commit({ ...state, skewMs: state.skewMs + ms });
  processDue();
}

export interface CustomerInput {
  name: string;
  phone: string;
  email: string;
}

function upsertCustomer(s: DemoState, input: CustomerInput): { customers: Customer[]; customer: Customer } {
  const email = input.email.trim().toLowerCase();
  const found = s.customers.find((c) => c.email.toLowerCase() === email || (input.phone && c.phone.replace(/\s/g, "") === input.phone.replace(/\s/g, "")));
  if (found) return { customers: s.customers, customer: found };
  const customer: Customer = { id: id("c"), name: input.name.trim(), phone: input.phone.trim(), email, notes: "", tags: ["New"], marketing: false, createdAt: demoNow().toISOString() };
  return { customers: [...s.customers, customer], customer };
}

export interface BookInput {
  service: Service;
  staffId: string;
  start: Date;
  customer: CustomerInput;
  source: Source;
  /** Deposit paid at booking time (online). */
  depositPaid: boolean;
  notes?: string;
}

export function book(input: BookInput): Appointment {
  const now = demoNow();
  if (hasClash(state, input.staffId, input.start, input.service.mins)) throw new Error("That time has just been taken. Please pick another.");
  const { customers, customer } = upsertCustomer(state, input.customer);
  const deposit = state.settings.depositRule ? input.service.deposit : 0;
  const appt: Appointment = {
    id: id("a"), ref: nextRef(state), customerId: customer.id, staffId: input.staffId, serviceId: input.service.id,
    start: input.start.toISOString(), mins: input.service.mins, price: input.service.price, deposit,
    depositPaid: input.depositPaid && deposit > 0, status: "booked", source: input.source, notes: input.notes ?? "", createdAt: now.toISOString(),
  };
  const payments: Payment[] = appt.depositPaid ? [{ id: id("p"), appointmentId: appt.id, amount: deposit, kind: "deposit", method: "card", at: now.toISOString() }] : [];
  const draft = { ...state, customers, appointments: [...state.appointments, appt] };
  const messages: Message[] = messagesForBooking(draft, appt, now);
  commit({ ...draft, payments: [...state.payments, ...payments], messages: [...messages, ...state.messages] });
  return appt;
}

const patchAppt = (apptId: string, patch: Partial<Appointment>) => state.appointments.map((a) => (a.id === apptId ? { ...a, ...patch } : a));

export function setStatus(apptId: string, status: Status, method: "card" | "cash" = "card") {
  const a = state.appointments.find((x) => x.id === apptId);
  if (!a || a.status === status) return;
  const now = demoNow();
  let payments = state.payments;
  let messages = state.messages;
  const next = { ...state, appointments: patchAppt(apptId, { status }) };
  if (status === "completed") {
    const paid = state.payments.filter((p) => p.appointmentId === apptId).reduce((t, p) => t + p.amount, 0);
    const due = a.price - paid;
    if (due > 0) payments = [...payments, { id: id("p"), appointmentId: apptId, amount: due, kind: "balance", method, at: now.toISOString() }];
    messages = [messageFor(next, { ...a, status }, "thanks", addHours(now, 3), "sms", "scheduled"), ...messages];
  }
  if (status === "no_show") messages = [messageFor(next, { ...a, status }, "no_show", now), ...messages];
  commit({ ...next, payments, messages });
}

export interface CancelResult {
  refunded: number;
  kept: number;
}

/** Cancels an appointment. A paid deposit comes back when the cancellation is outside the policy window. */
export function cancel(apptId: string, by: "customer" | "studio"): CancelResult {
  const a = state.appointments.find((x) => x.id === apptId);
  if (!a) return { refunded: 0, kept: 0 };
  const now = demoNow();
  const start = new Date(a.start);
  const withinWindow = start.getTime() - now.getTime() < state.settings.cancelWindowHours * 3600000;
  let payments = state.payments;
  let refunded = 0;
  let kept = 0;
  if (a.depositPaid) {
    if (by === "studio" || !withinWindow) {
      refunded = a.deposit;
      payments = [...payments, { id: id("p"), appointmentId: a.id, amount: -a.deposit, kind: "refund", method: "card", at: now.toISOString() }];
    } else kept = a.deposit;
  }
  const messages = state.messages.map((m) => (m.appointmentId === apptId && m.status === "scheduled" ? { ...m, status: "cancelled" as const } : m));
  commit({ ...state, appointments: patchAppt(apptId, { status: "cancelled" }), payments, messages });
  return { refunded, kept };
}

export function reschedule(apptId: string, start: Date, staffId?: string) {
  const a = state.appointments.find((x) => x.id === apptId);
  if (!a) return;
  const who = staffId ?? a.staffId;
  if (hasClash({ appointments: state.appointments }, who, start, a.mins, apptId)) throw new Error("That time is no longer free.");
  const now = demoNow();
  const moved = { ...a, start: start.toISOString(), staffId: who };
  const keep = state.messages.filter((m) => !(m.appointmentId === apptId && m.status === "scheduled"));
  const draft = { ...state, appointments: patchAppt(apptId, { start: moved.start, staffId: who }) };
  const fresh = messagesForBooking(draft, moved, now).filter((m) => m.kind !== "confirmation");
  commit({ ...draft, messages: [...fresh, ...keep] });
}

export function takeBalance(apptId: string, method: "card" | "cash") {
  setStatus(apptId, "completed", method);
}

export function sendDepositLink(apptId: string) {
  const a = state.appointments.find((x) => x.id === apptId);
  if (!a) return;
  commit({ ...state, messages: [messageFor(state, a, "deposit_link", demoNow()), ...state.messages] });
}

export function payDeposit(apptId: string) {
  const a = state.appointments.find((x) => x.id === apptId);
  if (!a || a.depositPaid || a.deposit <= 0) return;
  commit({
    ...state,
    appointments: patchAppt(apptId, { depositPaid: true }),
    payments: [...state.payments, { id: id("p"), appointmentId: apptId, amount: a.deposit, kind: "deposit", method: "card", at: demoNow().toISOString() }],
  });
}

export function updateCustomer(cid: string, patch: Partial<Customer>) {
  commit({ ...state, customers: state.customers.map((c) => (c.id === cid ? { ...c, ...patch } : c)) });
}

export function updateService(sid: string, patch: Partial<Service>) {
  commit({ ...state, services: state.services.map((s) => (s.id === sid ? { ...s, ...patch } : s)) });
}

export function updateSettings(patch: Partial<Settings>) {
  commit({ ...state, settings: { ...state.settings, ...patch } });
}

export function addNote(apptId: string, note: string) {
  commit({ ...state, appointments: patchAppt(apptId, { notes: note }) });
}

export { addMinutes };
