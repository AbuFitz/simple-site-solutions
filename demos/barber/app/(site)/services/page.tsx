import type { Metadata } from 'next';
import { PageHero } from '@/components/PageHero';
import { PriceList } from '@/components/PriceList';
import { getMenu, nextFreeByBarber } from '@/lib/menu';
import { appNow } from '@/lib/clock';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Find your cut · Prices and barbers, Sampleton',
  description: 'Choose Marcus, Theo or Jonah to see their full menu, prices and appointment lengths at Halden & Co. Barbers, Sampleton.',
};

export default async function Services() {
  const menu = await getMenu();
  const [next, now] = await Promise.all([nextFreeByBarber(menu), appNow()]);
  const pending = menu.flatMap((b) => b.offerings.filter((o) => o.status === 'pending').map((o) => ({ b, o })));
  return (
    <>
      <PageHero eyebrow="Services" title="Find your cut">
        <p className="lede">Choose your barber to see their full menu, prices and appointment lengths.</p>
        <nav className="chips chips-even" aria-label="Jump to a barber" style={{ marginTop: 24 }}>
          {menu.map((b) => <a key={b.id} className="chip" href={`#${b.slug}`}>{b.name}</a>)}
        </nav>
      </PageHero>
      <section className="section section-paper" aria-label="Full menu">
        <div className="container">
          <PriceList menu={menu} next={next} now={now} full />
          {pending.length > 0 && <p className="small muted" style={{ marginTop: 32, maxWidth: '62ch' }}>{pending.map(({ b, o }) => `${o.name} with ${b.name.split(' ')[0]} is listed but can’t be booked online yet: its appointment length hasn’t been confirmed.`).join(' ')}</p>}
          <p className="small muted" style={{ marginTop: 16 }}>Prices and lengths are demonstration values for a fictional shop.</p>
        </div>
      </section>
    </>
  );
}
