/** Shared copy for the solutions pages. No outcomes, statistics or client claims beyond docs/fact-ledger.md. */
export const COMMERCE = { build: "£479", monthly: "£39" } as const;

export const GENERAL_FAQ = [
  { q: "What does OneSimpleSite actually build?", a: "Four things: a booking system and CRM for barbers and salons, online stores through OneSimpleCommerce, job software for garages and mobile mechanics (in development) and fixed-price websites. We do not build one-off CRMs for other industries." },
  { q: "Is the demo a real system?", a: "The demo is a working sandbox with invented sample data and a fictional business. Booking, the diary, deposits and reminders all behave as they would in a live build, but no card is charged and no text is sent. A live system for your business uses a real database, a payment provider and an SMS provider." },
  { q: "How much does the booking system cost?", a: "The barber and salon system is quoted, because scope varies: one location or several, deposits or not, how many staff, what you want to import. Websites have fixed prices from £189 and OneSimpleCommerce stores are £479 to build plus £39 a month. Talk to us and we will give you a written quote." },
  { q: "Can you move us from the booking app we use now?", a: "Usually, yes. We look at what you use today, work out what can be exported (customers, services, upcoming bookings), and plan a switch that avoids a gap in bookings. What can be exported depends on the provider, so we check that first and tell you plainly." },
  { q: "Who owns the system and the data?", a: "You own your customer data. We agree hosting, backups and support in writing before we start, so you know where everything lives and what it costs to keep running." },
  { q: "Do you work with businesses outside Hertfordshire?", a: "Yes. We are based in the UK and build for small businesses anywhere in the country. Most of the work happens by message, video call and shared previews." },
] as const;
