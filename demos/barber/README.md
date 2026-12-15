# Halden & Co. — OneSimpleSite barber and salon live demo

A self-contained, clickable demo of the OneSimpleSite booking system and back office. Halden & Co. is a **fictional** business; photos are Unsplash stock (see `public/img/CREDITS.md`).

- Customer site: services, pick-a-time booking with deposits, booking management, SMS preview.
- Back office (`/studio`): today, diary grid by barber, customers, message queue, payments, reports, settings.
- Switch between a barbershop and a hair studio from **Controls**. Skip the demo clock to watch reminders send.

## It is a sandbox

All data is seeded in the browser and kept in `localStorage` per visitor. Deposits and texts are **simulated**: no card is charged and no SMS is sent. Production builds for clients use Postgres, a payment provider and an SMS provider; the demo shows the behaviour, not that infrastructure.

## Run

```bash
cd demos/barber
npm install
npm run dev      # http://localhost:5180
npm test
npm run build
```

## Deploy (not done automatically)

1. Vercel → Add New Project → import `AbuFitz/simple-site-solutions`.
2. Set **Root Directory** to `demos/barber`. Framework: Vite. No environment variables.
3. Add the domain `barber.onesimplesite.co.uk` (or `demo-barber.onesimplesite.co.uk`) and create the DNS record Vercel shows.

The demo is `noindex` on purpose. The marketing pages on onesimplesite.co.uk carry the SEO.
