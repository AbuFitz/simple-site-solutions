import type { Hours, Service, Staff, Vertical } from "./types";

export interface VerticalConfig {
  vertical: Vertical;
  business: string;
  descriptor: string;
  tagline: string;
  staffWord: string;
  staffWordPlural: string;
  seatWord: string;
  heroImg: string;
  gallery: string[];
  services: Service[];
  staff: Staff[];
}

const shopHours = (thuLate = true): Hours => ({
  0: ["10:00", "16:00"],
  1: ["09:00", "18:00"],
  2: ["09:00", "18:00"],
  3: ["09:00", "18:00"],
  4: ["09:00", thuLate ? "20:00" : "18:00"],
  5: ["09:00", "18:00"],
  6: ["09:00", "17:00"],
});

const withOff = (base: Hours, off: number[], from?: Record<number, string>): Hours => {
  const h: Hours = { ...base };
  off.forEach((d) => (h[d] = null));
  Object.entries(from ?? {}).forEach(([d, start]) => {
    const cur = h[Number(d)];
    if (cur) h[Number(d)] = [start, cur[1]];
  });
  return h;
};

export const DEFAULT_HOURS = shopHours();

const barberServices: Service[] = [
  { id: "skin-fade", name: "Skin fade", mins: 45, price: 2800, deposit: 500, group: "Cuts", blurb: "Fade blended to the skin, finished with a razor line-up." },
  { id: "haircut", name: "Haircut", mins: 30, price: 2400, deposit: 500, group: "Cuts", blurb: "Scissor or clipper cut, wash and style." },
  { id: "kids", name: "Kids cut (under 12)", mins: 25, price: 1800, deposit: 0, group: "Cuts", blurb: "Patient, quick and tidy." },
  { id: "beard", name: "Beard trim", mins: 20, price: 1400, deposit: 0, group: "Beard", blurb: "Shaped, lined and softened with hot towel." },
  { id: "cut-beard", name: "Cut and beard", mins: 55, price: 3600, deposit: 700, group: "Combos", blurb: "Any cut plus a full beard shape." },
  { id: "shave", name: "Hot towel shave", mins: 35, price: 2600, deposit: 500, group: "Beard", blurb: "Straight razor shave with hot towels." },
  { id: "vip", name: "The works", mins: 75, price: 5200, deposit: 1000, group: "Combos", blurb: "Cut, beard, hot towel shave and scalp massage." },
];

const barberStaff: Staff[] = [
  { id: "jonah", name: "Jonah Reyes", title: "Owner, master barber", initials: "JR", hue: 38, hours: withOff(shopHours(), [], {}), bio: "Twelve years on the tools. Specialises in skin fades and classic scissor work." },
  { id: "ravi", name: "Ravi Patel", title: "Senior barber", initials: "RP", hue: 210, hours: withOff(shopHours(), [0, 3]), bio: "Beard design, line-ups and hot towel shaves." },
  { id: "callum", name: "Callum Doyle", title: "Barber", initials: "CD", hue: 150, hours: withOff(shopHours(false), [1], { 2: "11:00" }), bio: "Textured crops, tapers and kids' cuts." },
  { id: "mo", name: "Mo Haddad", title: "Barber", initials: "MH", hue: 320, hours: withOff(shopHours(), [2, 0]), bio: "Clean fades and relaxed, no-rush appointments." },
];

const salonServices: Service[] = [
  { id: "cut-finish", name: "Cut and finish", mins: 60, price: 4200, deposit: 1000, group: "Cut and style", blurb: "Consultation, wash, cut and blow-dry." },
  { id: "blow-dry", name: "Blow-dry", mins: 40, price: 2800, deposit: 500, group: "Cut and style", blurb: "Wash and a salon finish." },
  { id: "root", name: "Root colour", mins: 90, price: 5800, deposit: 2000, group: "Colour", blurb: "Regrowth colour with toner and blow-dry." },
  { id: "balayage", name: "Balayage", mins: 180, price: 12000, deposit: 3000, group: "Colour", blurb: "Hand-painted colour. Patch test required for new clients." },
  { id: "treatment", name: "Conditioning treatment", mins: 30, price: 2200, deposit: 0, group: "Care", blurb: "Deep conditioning with a scalp massage." },
  { id: "trim", name: "Dry trim", mins: 30, price: 2200, deposit: 0, group: "Cut and style", blurb: "Quick tidy between cuts." },
];

const salonStaff: Staff[] = [
  { id: "priya", name: "Priya Shah", title: "Owner, colour specialist", initials: "PS", hue: 330, hours: shopHours(), bio: "Colour correction, balayage and blondes." },
  { id: "tess", name: "Tess Morgan", title: "Senior stylist", initials: "TM", hue: 38, hours: withOff(shopHours(), [0, 1]), bio: "Cuts, bobs and everyday styling." },
  { id: "imogen", name: "Imogen Clarke", title: "Stylist", initials: "IC", hue: 190, hours: withOff(shopHours(false), [3]), bio: "Blow-dries, occasion hair and treatments." },
  { id: "nadia", name: "Nadia Brooks", title: "Junior stylist", initials: "NB", hue: 270, hours: withOff(shopHours(), [4, 0]), bio: "Trims, treatments and root tints." },
];

export const VERTICALS: Record<Vertical, VerticalConfig> = {
  barber: {
    vertical: "barber",
    business: "Halden & Co.",
    descriptor: "Barbers",
    tagline: "Sharp cuts. Proper shaves. Booked in seconds.",
    staffWord: "barber",
    staffWordPlural: "barbers",
    seatWord: "chair",
    heroImg: "/img/shop.webp",
    gallery: ["/img/cutting.webp", "/img/fade.webp", "/img/chair.webp", "/img/shave.webp", "/img/tools.webp", "/img/dryer.webp"],
    services: barberServices,
    staff: barberStaff,
  },
  salon: {
    vertical: "salon",
    business: "Halden & Co.",
    descriptor: "Hair studio",
    tagline: "Hair you'll love. Booked in seconds.",
    staffWord: "stylist",
    staffWordPlural: "stylists",
    seatWord: "chair",
    heroImg: "/img/salon.webp",
    gallery: ["/img/bob.webp", "/img/blowdry.webp", "/img/salon.webp"],
    services: salonServices,
    staff: salonStaff,
  },
};

export const BUSINESS = {
  address: "27 Kingsway, Anytown",
  postcode: "AB1 2CD",
  phone: "07700 900123",
  email: "hello@halden-demo.example",
};
