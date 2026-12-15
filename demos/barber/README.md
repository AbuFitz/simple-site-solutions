# Halden & Co. Barbers: OneSimpleSite barber booking demo

A demonstration website with first-party booking and a studio back office for a fictional barbershop, built by OneSimpleSite. Next.js 16, React 19, TypeScript, Supabase (Postgres + Auth + RLS).

**Everything here is invented.** Halden & Co., its address, phone number (Ofcom drama range), barbers, customers and appointments are fictional, there are no payments or real texts, and the demo clock is fixed to Thu 3 Dec 2026 09:30 UTC. It was rebranded from an earlier prospect demo: no third-party name, photography or wordmark remains.

## Run locally

```bash
npm install
cp .env.example .env.local   # point at a local or hosted Supabase project
node --env-file=.env.local scripts/seed.mjs
npm run build && npm run start -- -p 3100
```

Tests: `npm run test:db` (rules engine) and `npx playwright test --trace off` (needs the server running). See `docs/ENGINEERING.md` and `docs/DEPLOY.md`.

Demo sign-in personas live in `lib/demo/personas.json`; the shared demo password is published in the code (`lib/actions/demo.ts`).

Intended home: `barber.onesimplesite.co.uk` (Vercel project root directory: repository root; env vars in `docs/DEPLOY.md`).
