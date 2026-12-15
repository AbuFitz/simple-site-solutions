// ONE shared business/contact record. Home, /visit, /links, booking emails, footer and metadata all read from here.
// Every fact carries its provenance so nothing provisional is presented as verified.

export type Provenance = 'verified' | 'corroborated' | 'provisional';

const AUDIT_DATE = '14 Dec 2026';

export const business = {
  name: 'Halden & Co. Barbers',
  brand: 'Halden',
  tagline: 'Sharp cuts, proper shaves and a diary that runs itself. Book your chair in under a minute.',
  locality: 'Sampleton',

  // Fictional business and address: this is a OneSimpleSite demonstration, not a real shop.
  address: {
    line: '12 Foundry Lane',
    detail: 'Old Mill Quarter',
    locality: 'Sampleton',
    postcode: 'SM1 2AB',
    provenance: 'provisional' as Provenance,
  },
  coordinates: { lat: 51.5074, lng: -0.1278, precision: 'building' as const, provenance: 'provisional' as Provenance },

  entrance: {
    heading: 'Find the shop',
    steps: [
      'Find Foundry Lane in the Old Mill Quarter.',
      'Halden & Co. is at number 12, under the brass sign.',
      'Free parking behind the building.',
    ],
    access: 'This is a demonstration business, so there is nothing to visit. A real shop would state its step-free access here.',
  },

  hours: {
    source: 'Demo opening hours',
    asOf: AUDIT_DATE,
    days: [
      { weekday: 1, label: 'Monday', open: '09:00', close: '18:30' },
      { weekday: 2, label: 'Tuesday', open: null, close: null },
      { weekday: 3, label: 'Wednesday', open: '09:00', close: '18:30' },
      { weekday: 4, label: 'Thursday', open: '09:00', close: '18:30' },
      { weekday: 5, label: 'Friday', open: '09:00', close: '18:30' },
      { weekday: 6, label: 'Saturday', open: '08:30', close: '18:00' },
      { weekday: 7, label: 'Sunday', open: '09:30', close: '16:00' },
    ] as { weekday: number; label: string; open: string | null; close: string | null }[],
  },

  // 020 7946 0xxx is the range Ofcom reserves for fiction and drama.
  phone: { display: '020 7946 0321', tel: '+442079460321' },

  social: [] as { key: string; name: string; handle: string; url: string; provenance: Provenance }[],

  booking: { demoPath: '/book' },

  parking: { text: 'Free parking behind the building.', url: '', provenance: 'provisional' as Provenance },
  walkIns: 'Walk-ins are welcome when there is a free chair. Booking a time here means you know your slot.',

  contactChannels: [] as readonly string[],
} as const;

export const directions = {
  googleMaps: `https://www.google.com/maps/dir/?api=1&destination=${business.coordinates.lat},${business.coordinates.lng}`,
  appleMaps: `https://maps.apple.com/?daddr=${business.coordinates.lat},${business.coordinates.lng}&dirflg=d&q=Halden%20%26%20Co.%20Barbers`,
  openStreetMap: `https://www.openstreetmap.org/?mlat=${business.coordinates.lat}&mlon=${business.coordinates.lng}#map=19/${business.coordinates.lat}/${business.coordinates.lng}`,
};

export const addressOneLine = `${business.address.line} · ${business.address.detail} · ${business.address.postcode}`;
export const addressFull = `${business.address.line}, ${business.address.locality} ${business.address.postcode}`;

// Opening hours rendered as grouped ranges ("Mon–Tue 10:00–19:00").
export function groupedHours() {
  const abbr = (l: string) => l.slice(0, 3);
  const out: { days: string; hours: string }[] = [];
  let i = 0;
  const d = business.hours.days;
  while (i < d.length) {
    let j = i;
    const same = (a: (typeof d)[number], b: (typeof d)[number]) => a.open === b.open && a.close === b.close;
    while (j + 1 < d.length && same(d[i], d[j + 1])) j++;
    out.push({
      days: i === j ? abbr(d[i].label) : `${abbr(d[i].label)}–${abbr(d[j].label)}`,
      hours: d[i].open ? `${d[i].open}–${d[i].close}` : 'Closed',
    });
    i = j + 1;
  }
  return out;
}
