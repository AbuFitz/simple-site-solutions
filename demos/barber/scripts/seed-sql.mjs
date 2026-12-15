// Seeds the demo studio relative to the demo clock. Idempotent: wipes demo data and rebuilds it.
// Real business facts: service names and opening hours (Fresha and Instagram, 14 Dec 2026). Barber names, prices and durations
// are DEMO PLACEHOLDERS (not public). Everything else - shifts, breaks, customers, appointments - is explicitly SYNTHETIC.
//
// Usage: node scripts/seed-sql.mjs > supabase/seed.sql   (no database access needed; apply the output with any SQL runner)
import { TZDate } from '@date-fns/tz';
import { readFileSync } from 'node:fs';

const TZ = 'Europe/London';
const personas = JSON.parse(readFileSync(new URL('../lib/demo/personas.json', import.meta.url), 'utf8'));


// ------------------------------------------------------------------ the demo clock
const CLOCK = process.env.DEMO_NOW ? new Date(process.env.DEMO_NOW) : new Date(new TZDate(2026, 11, 3, 9, 30, 0, TZ).getTime()); // Thu 3 Dec 2026 09:30
const clockLocal = new TZDate(CLOCK.getTime(), TZ);
const baseY = clockLocal.getFullYear(), baseM = clockLocal.getMonth(), baseD = clockLocal.getDate();
// local wall-clock -> instant, DST-safe
const at = (dayOffset, minutes) => // plain Date: pg must not serialise a zoned object
  new Date(new TZDate(baseY, baseM, baseD + dayOffset, Math.floor(minutes / 60), minutes % 60, 0, TZ).getTime());
const isoWeekday = (dayOffset) => {
  const d = new TZDate(baseY, baseM, baseD + dayOffset, 12, 0, 0, TZ).getDay();
  return d === 0 ? 7 : d;
};
const hm = (h, m = 0) => h * 60 + m;
const TIME_OFF = { barber: 'chair1', from: 6, to: 8 }; // synthetic leave Wed 9 - Thu 10 Dec: filler must not book inside it

// ------------------------------------------------------------------ real facts
// Hours from the shop's Instagram bio and Fresha listing (14 Dec 2026). weekday 1=Mon..7=Sun
const HOURS = { 1: [hm(9), hm(18, 30)], 2: null, 3: [hm(9), hm(18, 30)], 4: [hm(9), hm(18, 30)], 5: [hm(9), hm(18, 30)], 6: [hm(8, 30), hm(18)], 7: [hm(9, 30), hm(16)] };

// [slug, name, category, any_family, £, minutes, extras]
const SERVICES = [
  // Service names are the four on the shop's Fresha listing. Prices and lengths are DEMO PLACEHOLDERS: no public listing shows them.
  ['mens-haircut', "Men's haircut", 'haircuts', 'haircut', 18, 30],
  ['beard-trim', 'Beard trim', 'shape_ups', 'shape_up', 8, 15],
  ['head-shave', 'Head shave', 'sides_fades', null, 15, 20],
  ['hot-towel-shave', 'Hot towel shave', 'shape_ups', null, 20, 30],
  // The signature service. Price and length are demonstration values.
  ['vip-service', 'The Halden', 'haircuts', null, 35, 60],
];
const MENU = { chair1: SERVICES, chair2: SERVICES, chair3: SERVICES };

// One-line focus per barber: the content pack's own copy.
const BIO = { chair1: 'Haircuts, beard trims and shaves.', chair2: 'Haircuts, beard trims and shaves.', chair3: 'Haircuts, beard trims and shaves.' };
const BARBERS = [
  { slug: 'chair1', name: 'Marcus', sort: 1, off: [], lunch: [hm(14), hm(14, 30)] },
  { slug: 'chair2', name: 'Theo', sort: 2, off: [3], lunch: [hm(13), hm(13, 30)] },
  { slug: 'chair3', name: 'Jonah', sort: 3, off: [], lunch: [hm(13, 30), hm(14)] },
]; // `off` = synthetic weekly day off (ISO weekday). Shifts and lunch breaks are synthetic.

const workingPeriods = (b, wd) => {
  const h = HOURS[wd];
  if (!h || b.off.includes(wd)) return [];
  const [o, c] = h;
  const [ls, le] = b.lunch;
  return wd === 6 ? [[o, ls], [le, c]] : [[o, ls], [le, c]];
};


const TEMPLATES = [
  ['confirmed', 'Your Halden & Co. booking is confirmed', 'You’re booked in.', 'You’re booked for {{service}} with {{barber}} on {{date}} at {{time}}. Find us at 12 Foundry Lane, Sampleton, SM1 2AB.'],
  ['reminder', 'Your Halden & Co. appointment is tomorrow', 'See you tomorrow.', 'See you tomorrow at {{time}} for {{service}} with {{barber}}. We’re at 12 Foundry Lane, Sampleton.'],
  ['rescheduled', 'Your Halden & Co. appointment has moved', 'Your appointment has moved.', 'Your appointment with {{barber}} is now {{date}} at {{time}}.'],
  ['cancelled', 'Your Halden & Co. appointment was cancelled', 'Appointment cancelled.', '{{service}} with {{barber}} on {{date}} at {{time}} has been cancelled.'],
  ['sign_in', 'Your Halden & Co. sign-in link', 'Sign in to My bookings.', 'Use the button below to see your bookings. The link works once and expires soon.'],
];
// ------------------------------------------------------------------ helpers
let seedState = 20261203;
const rand = () => { // mulberry32: deterministic so screenshots and tests are repeatable
  seedState |= 0; seedState = (seedState + 0x6d2b79f5) | 0;
  let t = Math.imul(seedState ^ (seedState >>> 15), 1 | seedState);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
const pick = (arr) => arr[Math.floor(rand() * arr.length)];
const usedRefs = new Set();
const ref = () => {
  const a = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  let r;
  do { r = 'HC-' + Array.from({ length: 6 }, () => a[Math.floor(rand() * a.length)]).join(''); } while (usedRefs.has(r));
  usedRefs.add(r);
  return r;
};


// ------------------------------------------------------------------ main (collects everything, prints one SQL script)
const lit = (v) => v === null || v === undefined ? 'null' : typeof v === 'number' ? String(v) : `'${String(v).replace(/'/g, "''")}'`;
const tm = (m) => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
const out = [];
const emit = (s) => out.push(s);

// customers: two account holders + synthetic phone/walk-in records (referenced by key)
const PHONE_NAMES = ['Marcus Hale', 'Dan Whitlock', 'Leon Ashby', 'Tom Verrall', 'Ollie Brandt', 'Ravi Menon', 'Jamie Cole',
  'Kofi Mensah', 'Ben Hartley', 'Callum Reid', 'Ali Rahman', 'Stefan Novak', 'Josh Tait', 'Niall Burke'];
const phoneCust = PHONE_NAMES.map((_, i) => `p${i}`);

// offerings (JS mirror, used for clash checks only)
const offerings = {};
for (const b of BARBERS) {
  offerings[b.slug] = {};
  for (const [slug, name, , , pounds, mins, extra = {}] of MENU[b.slug])
    offerings[b.slug][slug] = { name, price: pounds * 100, mins, buffer: extra.buffer ?? 0, active: !extra.status };
}

const POLICY = { cutoff_minutes: 120, late_cancel_fee_pct: 50, no_show_fee_pct: 100 };
const busy = {};
const clash = (b, s, e) => (busy[b] ?? []).some(([a, z]) => s < z && e > a);
const claim = (b, s, e) => { (busy[b] ??= []).push([s, e]); };
const jobs = [];

async function addAppt({ barber, service, customer, day, startMin, status = 'booked', source = 'web', cancelledAtMs, note, forWho }) {
  const o = offerings[barber][service];
  const start = at(day, startMin);
  const end = new Date(start.getTime() + o.mins * 60000);
  const occ = new Date(end.getTime() + o.buffer * 60000);
  if (status !== 'cancelled') {
    if (clash(barber, start.getTime(), occ.getTime())) return null;
    claim(barber, start.getTime(), occ.getTime());
  }
  jobs.push([barber.replace('chair', 'c'), service, customer, Math.floor(start.getTime() / 1000), { booked: 'b', completed: 'c', cancelled: 'x', no_show: 'n' }[status], { web: 'w', phone: 'p', walk_in: 'k' }[source], cancelledAtMs ? Math.floor(cancelledAtMs / 1000) : ''].join(','));
  return jobs.length;
}

const hist = [-42, -21];
await addAppt({ barber: 'chair3', service: 'mens-haircut', customer: 'casey', day: hist[0], startMin: hm(11), status: 'completed' });
await addAppt({ barber: 'chair1', service: 'hot-towel-shave', customer: 'casey', day: hist[1], startMin: hm(15), status: 'completed' });
await addAppt({ barber: 'chair2', service: 'mens-haircut', customer: 'riley', day: hist[1], startMin: hm(12), status: 'completed' });
await addAppt({ barber: 'chair3', service: 'head-shave', customer: 'riley', day: -14, startMin: hm(16), status: 'completed' });
await addAppt({ barber: 'chair1', service: 'hot-towel-shave', customer: 'casey', day: 1, startMin: hm(11) });
await addAppt({ barber: 'chair2', service: 'mens-haircut', customer: 'riley', day: 2, startMin: hm(10) });
await addAppt({ barber: 'chair3', service: 'beard-trim', customer: 'riley', day: 1, startMin: hm(15), status: 'cancelled',
  cancelledAtMs: at(-1, hm(18)).getTime() });
await addAppt({ barber: 'chair1', service: 'mens-haircut', customer: phoneCust[1], day: -1, startMin: hm(12), status: 'cancelled',
  cancelledAtMs: at(-1, hm(11)).getTime(), source: 'phone' });
await addAppt({ barber: 'chair3', service: 'mens-haircut', customer: phoneCust[2], day: -2, startMin: hm(17), status: 'no_show', source: 'phone' });
await addAppt({ barber: 'chair2', service: 'mens-haircut', customer: phoneCust[3], day: -1, startMin: hm(16), source: 'phone' });
claim('chair3', at(1, hm(14)).getTime(), at(1, hm(15)).getTime());

function fillFull(barber, day, from, to, labelCust) {
  const list = Object.entries(offerings[barber]).filter(([, o]) => o.active).sort((a, b) => b[1].mins - a[1].mins);
  const minDur = Math.min(...list.map(([, o]) => o.mins));
  let cursor = from, n = 0;
  const js = [];
  while (to - cursor >= minDur) {
    const fits = list.filter(([, o]) => cursor + o.mins + o.buffer <= to);
    if (!fits.length) break;
    const choice = fits[(n * 7 + Math.floor(rand() * 3)) % Math.min(fits.length, 5)];
    js.push({ barber, service: choice[0], customer: labelCust[(n + day) % labelCust.length], day, startMin: cursor, source: 'phone' });
    cursor += choice[1].mins + choice[1].buffer;
    n++;
  }
  return js;
}
const allPhone = phoneCust.slice(4);
const satDay = 2;
for (const b of BARBERS) {
  for (const [s, e] of workingPeriods(b, isoWeekday(satDay))) {
    // Theo's 10:00-10:30 Saturday slot is Riley's own booking, so his greedy fill works around it
    const spans = b.slug === 'chair2' && s < hm(10) && e > hm(10, 30) ? [[s, hm(10)], [hm(10, 30), e]] : [[s, e]];
    for (const [from, to] of spans) for (const job of fillFull(b.slug, satDay, from, to, allPhone)) await addAppt(job);
  }
}
for (const job of [...fillFull('chair2', 1, hm(11, 30), hm(13), allPhone), ...fillFull('chair2', 1, hm(13, 30), hm(15), allPhone)]) await addAppt(job);

const services = (b) => Object.entries(offerings[b]).filter(([, o]) => o.active).map(([k]) => k);
const density = { '-3': 0.6, '-2': 0.55, '-1': 0.55, 0: 0.5, 1: 0.35, 3: 0.3, 4: 0.3, 5: 0.35, 6: 0.3, 7: 0.3, 8: 0.45, 9: 0.2, 10: 0.2, 11: 0.2, 12: 0.2 };
for (const [dayStr, p] of Object.entries(density)) {
  const day = Number(dayStr);
  const wd = isoWeekday(day);
  if (day === 2) continue;
  for (const b of BARBERS) {
    if (b.slug === TIME_OFF.barber && day >= TIME_OFF.from && day < TIME_OFF.to) continue;
    for (const [s, e] of workingPeriods(b, wd)) {
      let cursor = s;
      while (cursor < e) {
        if (day === 0 && at(0, cursor).getTime() < CLOCK.getTime() + 60 * 60000) { cursor += 15; continue; }
        if (rand() < p) {
          const svc = pick(services(b.slug));
          const o = offerings[b.slug][svc];
          if (cursor + o.mins + o.buffer <= e) {
            const status = day < 0 ? (rand() < 0.93 ? 'completed' : 'no_show') : 'booked';
            const id = await addAppt({ barber: b.slug, service: svc, customer: pick(phoneCust), day, startMin: cursor, status, source: rand() < 0.25 ? 'walk_in' : 'phone' });
            if (id) { cursor = Math.ceil((cursor + o.mins + o.buffer) / 15) * 15; continue; }
          }
        }
        cursor += 15;
      }
    }
  }
}

// ------------------------------------------------------------------ SQL output
emit(`-- Halden & Co. demo seed. GENERATED by scripts/seed-sql.mjs: do not edit by hand.
-- Idempotent: wipes demo data and rebuilds it relative to the demo clock (${CLOCK.toISOString()}).
-- Pure SQL, so it runs from any SQL editor with no service-role key. Accounts get the public demo password.
set search_path = public, extensions;
delete from auth.users where email like '%halden-demo.test';
truncate public.email_outbox, public.appointment_events, public.appointment_staff_notes, public.appointments,
  public.diary_entries, public.schedule_exceptions, public.working_periods, public.service_offerings,
  public.memberships, public.customers, public.barbers, public.idempotency_keys, public.audit_events,
  public.policy_versions, public.studio_hours, public.studio, public.email_templates restart identity cascade;

insert into public.studio (id, name, timezone, slot_step_minutes, lead_time_minutes, booking_horizon_days)
  values (true, 'Halden & Co. Barbers', ${lit(TZ)}, 15, 120, 28);
insert into public.studio_hours (weekday, opens, closes) values
${[1, 2, 3, 4, 5, 6, 7].map((wd) => { const h = HOURS[wd]; return `  (${wd}, ${h ? lit(tm(h[0])) : 'null'}, ${h ? lit(tm(h[1])) : 'null'})`; }).join(',\n')};
insert into public.policy_versions (effective_from, cutoff_minutes, late_cancel_fee_pct, no_show_fee_pct, source_note)
  values ('2000-01-01', 120, 50, 100, 'Demo defaults: 50% within two hours, 100% no-show. Fees are simulated; nothing is charged.');
insert into public.email_templates (key, subject, heading, intro) values
${TEMPLATES.map((t) => `  (${t.map(lit).join(', ')})`).join(',\n')};
`);

emit(`do $seed$
#variable_conflict use_column
declare
  v_uid uuid; p jsonb; v_bid uuid; v_cid uuid; j record; m jsonb; w jsonb; o record; v_start timestamptz; v_end timestamptz; v_occ timestamptz;
  v_did uuid; v_aid uuid; v_fee int; v_cancelled timestamptz; v_status public.appointment_status;
  users jsonb := ${lit(JSON.stringify(personas.personas.map((x) => ({ key: x.key, email: x.email, name: x.name }))))}::jsonb;
begin
  create temp table tmp_user (key text primary key, id uuid) on commit drop;
  create temp table tmp_cust (key text primary key, id uuid) on commit drop;
  create temp table tmp_barber (slug text primary key, id uuid) on commit drop;

  for p in select * from jsonb_array_elements(users) loop
    v_uid := gen_random_uuid();
    insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at, raw_app_meta_data, raw_user_meta_data,
      created_at, updated_at, confirmation_token, recovery_token, email_change, email_change_token_new)
    values ('00000000-0000-0000-0000-000000000000', v_uid, 'authenticated', 'authenticated', p->>'email',
      extensions.crypt('halden-demo-login', extensions.gen_salt('bf')), now(),
      '{"provider":"email","providers":["email"]}', jsonb_build_object('full_name', p->>'name'), now(), now(), '', '', '', '');
    insert into auth.identities (id, user_id, provider_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
    values (gen_random_uuid(), v_uid, v_uid::text, jsonb_build_object('sub', v_uid::text, 'email', p->>'email', 'email_verified', true), 'email', now(), now(), now());
    insert into tmp_user values (p->>'key', v_uid);
  end loop;
`);

const periods = {};
for (const b of BARBERS) {
  periods[b.slug] = [];
  for (let wd = 1; wd <= 7; wd++) for (const [s, e] of workingPeriods(b, wd)) periods[b.slug].push([wd, tm(s), tm(e)]);
}
const menu = MENU.chair1.map(([slug, name, category, family, pounds, mins, extra = {}], i) => ({ slug, name, category, family, price: pounds * 100, mins, buffer: extra.buffer ?? 0, status: extra.status ?? 'active', sort: i }));
emit(`  for p in select * from jsonb_array_elements(${lit(JSON.stringify(BARBERS.map((b) => ({ slug: b.slug, name: b.name, sort: b.sort, bio: BIO[b.slug], periods: periods[b.slug] }))))}::jsonb) loop
    insert into public.barbers (slug, name, sort_order, user_id, bio_line)
      select p->>'slug', p->>'name', (p->>'sort')::int, id, p->>'bio' from tmp_user where key = p->>'slug' returning id into v_bid;
    insert into tmp_barber values (p->>'slug', v_bid);
    insert into public.memberships (user_id, role, barber_id) select id, 'barber', v_bid from tmp_user where key = p->>'slug';
    insert into public.service_offerings (barber_id, slug, name, category, any_family, price_minor, duration_min, buffer_after_min, status, sort_order)
      select v_bid, m->>'slug', m->>'name', m->>'category', m->>'family', (m->>'price')::int, (m->>'mins')::int, (m->>'buffer')::int, m->>'status', (m->>'sort')::int
      from jsonb_array_elements(${lit(JSON.stringify(menu))}::jsonb) m;
    insert into public.working_periods (barber_id, weekday, starts_at, ends_at)
      select v_bid, (w->>0)::int, (w->>1)::time, (w->>2)::time from jsonb_array_elements(p->'periods') w;
  end loop;`);
emit(`  insert into public.memberships (user_id, role) select id, 'owner' from tmp_user where key = 'owner';`);
for (const key of ['casey', 'riley']) {
  const pp = personas.personas.find((x) => x.key === key);
  emit(`  insert into public.customers (user_id, full_name, email, kind) select id, ${lit(pp.name)}, ${lit(pp.email)}, 'account' from tmp_user where key = ${lit(key)};
  insert into tmp_cust select ${lit(key)}, id from public.customers where email = ${lit(pp.email)};`);
}
PHONE_NAMES.forEach((name, i) => {
  emit(`  insert into public.customers (full_name, phone, kind) values (${lit(name)}, ${lit(`07700 900${String(100 + i).padStart(3, '0')}`)}, ${lit(i % 3 === 0 ? 'walk_in' : 'phone')}) returning id into v_cid;
  insert into tmp_cust values ('p${i}', v_cid);`);
});

emit(`
  for j in select f[1] as barber, f[2] as service, f[3] as cust, f[4]::bigint as start_epoch,
      (case f[5] when 'b' then 'booked' when 'c' then 'completed' when 'x' then 'cancelled' else 'no_show' end) as status,
      (case f[6] when 'w' then 'web' when 'p' then 'phone' else 'walk_in' end) as source,
      nullif(f[7], '')::bigint as cancelled_epoch, public.gen_reference() as ref
    from (select string_to_array(x, ',') as f from unnest(array[
${jobs.map((r) => lit(r)).join(',\n')}
    ]) as x) q loop
    select so.* into o from public.service_offerings so join tmp_barber tb on tb.id = so.barber_id where tb.slug = replace(j.barber, 'c', 'chair') and so.slug = j.service;
    v_bid := o.barber_id;
    v_bid := o.barber_id;
    v_start := to_timestamp(j.start_epoch);
    v_end := v_start + make_interval(mins => o.duration_min);
    v_occ := v_end + make_interval(mins => o.buffer_after_min);
    v_status := j.status::public.appointment_status;
    v_cancelled := case when j.cancelled_epoch is null then null else to_timestamp(j.cancelled_epoch) end;
    v_fee := 0;
    if v_status = 'cancelled' and v_start - v_cancelled < interval '${POLICY.cutoff_minutes} minutes' then v_fee := round(o.price_minor * ${POLICY.late_cancel_fee_pct} / 100.0)::int; end if;
    if v_status = 'no_show' then v_fee := round(o.price_minor * ${POLICY.no_show_fee_pct} / 100.0)::int; end if;
    insert into public.diary_entries (barber_id, kind, starts_at, ends_at, occupied_until, active)
      values (v_bid, 'appointment', v_start, v_end, v_occ, v_status <> 'cancelled') returning id into v_did;
    select id into v_cid from tmp_cust where key = j.cust;
    insert into public.appointments (reference, diary_entry_id, customer_id, barber_id, offering_id, service_name, price_minor, duration_min, buffer_min,
        policy, starts_at, ends_at, original_starts_at, status, source, customer_note, booked_for, dependant_label,
        cancelled_at, cancelled_by_role, completed_at, no_show_at, fee_simulated_minor)
      values (j.ref, v_did, v_cid, v_bid, o.id, o.name, o.price_minor, o.duration_min, o.buffer_after_min,
        ${lit(JSON.stringify(POLICY))}::jsonb, v_start, v_end, v_start, v_status, j.source, null,
        'self', null,
        v_cancelled, case when v_status = 'cancelled' then 'customer' end,
        case when v_status = 'completed' then v_end end, case when v_status = 'no_show' then v_end end, v_fee)
      returning id into v_aid;
    insert into public.appointment_events (appointment_id, actor_role, event, detail)
      values (v_aid, case when j.source <> 'web' then 'barber' else 'customer' end, 'booked', '{}');
    if v_status = 'completed' then insert into public.appointment_events (appointment_id, actor_role, event) values (v_aid, 'system', 'completed'); end if;
    if v_status = 'no_show' then insert into public.appointment_events (appointment_id, actor_role, event, detail) values (v_aid, 'system', 'no_show', jsonb_build_object('fee_simulated_minor', v_fee)); end if;
    if v_status = 'cancelled' then insert into public.appointment_events (appointment_id, actor_role, event, detail) values (v_aid, 'system', 'cancelled', jsonb_build_object('late', v_fee > 0, 'fee_simulated_minor', v_fee)); end if;
  end loop;

  insert into public.schedule_exceptions (barber_id, kind, during, reason)
    select id, 'time_off', tstzrange(${lit(at(TIME_OFF.from, 0).toISOString())}, ${lit(at(TIME_OFF.to, 0).toISOString())}, '[)'), 'Synthetic demo leave' from tmp_barber where slug = ${lit(TIME_OFF.barber)};

  perform public.enqueue_email(a.id, 'confirmed', '2026-12-02 08:00+00', 'confirmed:' || a.id)
    from public.appointments a where a.customer_id in (select id from tmp_cust where key in ('casey','riley')) and a.status = 'booked' and a.starts_at > ${lit(CLOCK.toISOString())};
  perform public.enqueue_email(a.id, 'reminder', a.starts_at - interval '24 hours', 'reminder:' || a.id || ':0')
    from public.appointments a where a.customer_id in (select id from tmp_cust where key in ('casey','riley')) and a.status = 'booked' and a.starts_at > ${lit(CLOCK.toISOString())};
  perform public.enqueue_email(a.id, 'cancelled', '2026-12-02 18:00+00', 'cancelled:' || a.id)
    from public.appointments a where a.customer_id = (select id from tmp_cust where key = 'riley') and a.status = 'cancelled';

  update public.demo_clock set fixed_now = ${lit(CLOCK.toISOString())} where id;
end $seed$;
`);
console.log(out.join('\n'));
