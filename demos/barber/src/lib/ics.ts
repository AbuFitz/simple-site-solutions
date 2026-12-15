import { format } from "date-fns";

const stamp = (d: Date) => format(new Date(d.getTime() + d.getTimezoneOffset() * 60000), "yyyyMMdd'T'HHmmss'Z'");
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export function icsFor(opts: { ref: string; title: string; start: Date; mins: number; where: string; details: string }) {
  const end = new Date(opts.start.getTime() + opts.mins * 60000);
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//OneSimpleSite//Barber demo//EN", "BEGIN:VEVENT",
    `UID:${opts.ref}@barber.onesimplesite.co.uk`, `DTSTAMP:${stamp(new Date())}`, `DTSTART:${stamp(opts.start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${esc(opts.title)}`, `LOCATION:${esc(opts.where)}`, `DESCRIPTION:${esc(opts.details)}`,
    "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:Appointment reminder", "END:VALARM", "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
}

export function downloadIcs(name: string, body: string) {
  const url = URL.createObjectURL(new Blob([body], { type: "text/calendar" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name}.ics`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
