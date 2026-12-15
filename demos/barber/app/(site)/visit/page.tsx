import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { MapCard } from '@/components/MapCard';
import { studioStatus } from '@/components/ChairsBoard';
import { appNow } from '@/lib/clock';
import { Directions } from '@/components/Directions';
import { SocialIcons } from '@/components/SocialIcons';
import { addressFull, business, directions } from '@/lib/business';

export const metadata: Metadata = {
  title: 'Find Halden & Co. Barbers · 12 Foundry Lane, Sampleton SM1 2AB',
  description: 'Halden & Co. Barbers is at 12 Foundry Lane, Sampleton, SM1 2AB. Opening hours, map and directions.',
  alternates: { canonical: '/visit' },
};

export const dynamic = 'force-dynamic';
export default async function Visit() {
  const st = studioStatus(await appNow());
  return (
    <>
      <PageHero eyebrow="Visit" title="Find the shop">
        <p className="lede">Halden & Co. Barbers is at 12 Foundry Lane in Sampleton.</p>
      </PageHero>
      <section className="section section-paper" id="rear-entrance" aria-labelledby="where-h">
        <div className="container">
          <h2 id="where-h" className="display h-lg" style={{ marginBottom: 28 }}>{addressFull}</h2>
          <MapCard lat={business.coordinates.lat} lng={business.coordinates.lng} name={business.name} address={addressFull} status={st.line} open={st.open}
            links={{ google: directions.googleMaps, apple: directions.appleMaps, osm: directions.openStreetMap }} />
          <h3 className="display h-md" style={{ margin: '40px 0 20px' }}>Getting here</h3>
          <Directions full />
          <p className="small muted" style={{ marginTop: 18, maxWidth: '60ch' }}>The map pin comes from public listings and is accurate to the building, so check the number on the door when you arrive. Prefer another map? <a href={directions.openStreetMap} target="_blank" rel="noopener noreferrer">Open in OpenStreetMap<span className="sr-only"> (opens in a new tab)</span></a>.</p>
        </div>
      </section>
      <section className="section" aria-label="Opening hours, parking and contact">
        <div className="container visit-cols">
          <div>
            <h2 className="display h-lg" style={{ marginBottom: 16 }}>Opening hours</h2>
            <dl className="hours-list" style={{ ['--line-dark' as string]: 'var(--line)' }}>
              {business.hours.days.map((d) => (
                <div key={d.weekday}><dt>{d.label}</dt><dd>{d.open ? `${d.open}–${d.close}` : 'Closed'}</dd></div>
              ))}
            </dl>
            <p className="small muted" style={{ marginTop: 12 }}>As listed on {business.hours.source}, checked {business.hours.asOf}. Individual barbers’ availability is shown when you book.</p>
          </div>
          <div>
            <h2 className="display h-lg" style={{ marginBottom: 16 }}>Parking</h2>
            <p>{business.parking.text}</p>
            <p className="small muted" style={{ marginTop: 12 }}>{business.walkIns}</p>
            <h2 className="display h-lg" style={{ margin: '40px 0 16px' }}>Get in touch</h2>
            <p>For an appointment you’ve already made, open <Link href="/account">My bookings</Link>. Studio enquiries: <Link href="/contact">contact the studio</Link>.</p>
            <div style={{ marginTop: 16 }}><SocialIcons /></div>
          </div>
        </div>
      </section>
    </>
  );
}
