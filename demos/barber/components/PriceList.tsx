import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { duration, money } from '@/lib/format';
import { whenLabel } from '@/lib/clock';
import type { MenuBarber } from '@/lib/menu';

// One shared price list, then a barber picker. All three chairs charge the same placeholder prices, so repeating the menu
// three times only added noise. Per-service price is the lowest across barbers.
const NOTES: Record<string, string> = {
  'vip-service': 'Haircut, hot towel wet shave, steaming, face mask, wash and blow-dry.',
};

export function PriceList({ menu, next, now, full = false }: { menu: MenuBarber[]; next: Record<string, string | null>; now: Date; full?: boolean }) {
  const slugs: string[] = [];
  for (const b of menu) for (const o of b.offerings) if (o.status === 'active' && o.duration_min != null && !slugs.includes(o.slug)) slugs.push(o.slug);
  const rows = slugs.map((slug) => {
    const all = menu.flatMap((b) => b.offerings.filter((o) => o.slug === slug && o.status === 'active'));
    const first = all[0];
    return { slug, name: first.name, min: Math.min(...all.map((o) => o.price_minor)), mins: first.duration_min!, varies: new Set(all.map((o) => o.price_minor)).size > 1, note: NOTES[slug] };
  });
  const lead = menu[0];
  return (
    <div className="pl">
      <ul className="pl-list">
        {rows.map((r) => (
          <li key={r.slug}>
            <Link className="pl-row" href={`/book?barber=${lead.slug}&service=${r.slug}`} aria-label={`Book ${r.name}, ${r.varies ? 'from ' : ''}${money(r.min)}, ${r.mins} minutes`}>
              <span className="pl-main">
                <strong>{r.name}</strong>
                <small>{duration(r.mins)}{r.note && full ? ` · ${r.note}` : ''}</small>
              </span>
              <span className="pl-price">{r.varies ? <em>from</em> : null}{money(r.min)}</span>
              <ChevronRight className="pl-go" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
      <aside className="pl-side" aria-label="Choose a barber">
        <h3 className="display">Choose your barber</h3>
        <ul>
          {menu.map((b) => (
            <li key={b.id}>
              <Link href={`/book?barber=${b.slug}`} className="pl-barber">
                <span className="pl-avatar" aria-hidden="true">{b.name[0]}</span>
                <span className="pl-bname"><strong>{b.name}</strong><small>{next[b.slug] ? `Next free ${whenLabel(next[b.slug]!, now)}` : 'See times'}</small></span>
                <span className="pl-bbook">Book</span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="pl-fine">Demonstration prices and lengths.</p>
      </aside>
    </div>
  );
}
