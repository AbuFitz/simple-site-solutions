import { addHours, format } from "date-fns";
import type { Appointment, Customer, DemoState, Message, MessageKind, Service, Staff } from "./types";
import { gbp } from "./format";
import { VERTICALS } from "./verticals";

export const KIND_LABEL: Record<MessageKind, string> = {
  confirmation: "Booking confirmation",
  reminder_24h: "Reminder, 24 hours before",
  reminder_2h: "Reminder, 2 hours before",
  thanks: "Thank you and rebook",
  deposit_link: "Deposit link",
  no_show: "Missed appointment",
};

interface Ctx {
  business: string;
  customer: Customer;
  appt: Appointment;
  service: Service;
  staff: Staff;
}

const first = (name: string) => name.split(" ")[0];

export function renderBody(kind: MessageKind, c: Ctx, channel: "sms" | "email" = "sms"): string {
  const when = `${format(new Date(c.appt.start), "EEE d MMM")} at ${format(new Date(c.appt.start), "HH:mm")}`;
  const name = first(c.customer.name);
  const link = `halden.demo/b/${c.appt.ref.toLowerCase()}`;
  switch (kind) {
    case "confirmation":
      return `Hi ${name}, you're booked with ${first(c.staff.name)} at ${c.business}: ${c.service.name}, ${when}.${c.appt.depositPaid ? ` Deposit of ${gbp(c.appt.deposit)} received.` : ""} Change or cancel: ${link}`;
    case "reminder_24h":
      return `Hi ${name}, a reminder: ${c.service.name} with ${first(c.staff.name)} tomorrow at ${format(new Date(c.appt.start), "HH:mm")}. Can't make it? Let us know: ${link}`;
    case "reminder_2h":
      return `See you soon ${name}! ${first(c.staff.name)} is expecting you at ${format(new Date(c.appt.start), "HH:mm")} today. ${c.business}, 27 Kingsway.`;
    case "thanks":
      return `Thanks for coming in, ${name}. Rebook your next ${c.service.name.toLowerCase()} in under a minute: ${link}`;
    case "deposit_link":
      return `Hi ${name}, to hold your ${when} appointment please pay the ${gbp(c.appt.deposit)} deposit: ${link}/pay`;
    case "no_show":
      return `Hi ${name}, we missed you today. ${c.appt.depositPaid ? "Your deposit has been kept under our cancellation policy. " : ""}Rebook any time: ${link}`;
  }
}

let counter = 0;
const mid = () => `m_${Date.now().toString(36)}_${(counter++).toString(36)}`;

/** The messages a new booking creates: confirmation now, plus timed reminders the customer's channel allows. */
export function messagesForBooking(state: DemoState, appt: Appointment, now: Date): Message[] {
  const customer = state.customers.find((c) => c.id === appt.customerId)!;
  const service = state.services.find((s) => s.id === appt.serviceId)!;
  const staff = state.staff.find((s) => s.id === appt.staffId)!;
  const ctx: Ctx = { business: VERTICALS[state.vertical].business, customer, appt, service, staff };
  const out: Message[] = [];
  const ch = state.settings.reminderChannel;
  const channels: ("sms" | "email")[] = ch === "both" ? ["sms", "email"] : [ch];
  const add = (kind: MessageKind, sendAt: Date, channel: "sms" | "email") =>
    out.push({
      id: mid(), appointmentId: appt.id, customerId: customer.id, channel, kind,
      status: sendAt <= now ? "sent" : "scheduled",
      sendAt: sendAt.toISOString(),
      sentAt: sendAt <= now ? sendAt.toISOString() : undefined,
      body: renderBody(kind, ctx, channel),
    });
  channels.forEach((c) => add("confirmation", now, c));
  const start = new Date(appt.start);
  if (state.settings.reminder24 && addHours(start, -24) > now) channels.forEach((c) => add("reminder_24h", addHours(start, -24), c));
  if (state.settings.reminder2 && addHours(start, -2) > now) channels.forEach((c) => add("reminder_2h", addHours(start, -2), c));
  return out;
}

export function messageFor(state: DemoState, appt: Appointment, kind: MessageKind, at: Date, channel: "sms" | "email" = "sms", status: Message["status"] = "sent"): Message {
  const customer = state.customers.find((c) => c.id === appt.customerId)!;
  const service = state.services.find((s) => s.id === appt.serviceId)!;
  const staff = state.staff.find((s) => s.id === appt.staffId)!;
  const ctx: Ctx = { business: VERTICALS[state.vertical].business, customer, appt, service, staff };
  return { id: mid(), appointmentId: appt.id, customerId: customer.id, channel, kind, status, sendAt: at.toISOString(), sentAt: status === "sent" ? at.toISOString() : undefined, body: renderBody(kind, ctx, channel) };
}
