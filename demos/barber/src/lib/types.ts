export type Vertical = "barber" | "salon";

export interface Service {
  id: string;
  name: string;
  /** Minutes in the chair. */
  mins: number;
  /** Pence. */
  price: number;
  /** Deposit taken online, in pence. 0 means none. */
  deposit: number;
  blurb: string;
  group: string;
}

/** Weekday index 0 (Sunday) to 6 (Saturday) to [start, end] as "HH:mm", or null when off. */
export type Hours = Record<number, [string, string] | null>;

export interface Staff {
  id: string;
  name: string;
  title: string;
  initials: string;
  hue: number;
  hours: Hours;
  bio: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
  tags: string[];
  preferredStaffId?: string;
  marketing: boolean;
  createdAt: string;
}

export type Status = "booked" | "arrived" | "in_chair" | "completed" | "no_show" | "cancelled";
export type Source = "online" | "walk_in" | "phone";

export interface Appointment {
  id: string;
  ref: string;
  customerId: string;
  staffId: string;
  serviceId: string;
  /** ISO instant. */
  start: string;
  mins: number;
  /** Snapshot of the price at booking, pence. */
  price: number;
  /** Snapshot of the deposit required, pence. */
  deposit: number;
  depositPaid: boolean;
  status: Status;
  source: Source;
  notes: string;
  createdAt: string;
}

export interface Payment {
  id: string;
  appointmentId: string;
  amount: number;
  kind: "deposit" | "balance" | "refund";
  method: "card" | "cash";
  at: string;
}

export type MessageKind = "confirmation" | "reminder_24h" | "reminder_2h" | "thanks" | "deposit_link" | "no_show";

export interface Message {
  id: string;
  appointmentId: string;
  customerId: string;
  channel: "sms" | "email";
  kind: MessageKind;
  status: "scheduled" | "sent" | "cancelled";
  sendAt: string;
  sentAt?: string;
  body: string;
}

export interface Settings {
  slotStep: number;
  leadMins: number;
  cancelWindowHours: number;
  depositRule: boolean;
  reminder24: boolean;
  reminder2: boolean;
  reminderChannel: "sms" | "email" | "both";
  hours: Hours;
}

export interface DemoState {
  version: number;
  seededOn: string;
  vertical: Vertical;
  /** demo clock = real clock + skewMs */
  skewMs: number;
  settings: Settings;
  services: Service[];
  staff: Staff[];
  customers: Customer[];
  appointments: Appointment[];
  payments: Payment[];
  messages: Message[];
}
