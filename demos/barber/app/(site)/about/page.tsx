import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { TeamRows } from '@/components/TeamRows';
import { Directions } from '@/components/Directions';
import { business } from '@/lib/business';
import { getMenu, nextFreeByBarber } from '@/lib/menu';
import { appNow } from '@/lib/clock';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'About · Barbers at 12 Foundry Lane, Sampleton',
  description: 'Halden & Co. Barbers is a demonstration barber shop with online booking and a studio back office.',
};

export default async function About() {
  const [menu, now] = await Promise.all([getMenu(), appNow()]);
  const next = await nextFreeByBarber(menu);
  return (
    <>
      <PageHero eyebrow={business.name} title="About the shop">
        <p className="lede">Halden & Co. Barbers is a demonstration barber shop at 12 Foundry Lane in Sampleton. Everyone is welcome and all ages are looked after. Pick a chair, see the price and length, and book before you come.</p>
        <p style={{ marginTop: 24 }}><Link href="/book" className="btn btn-primary">Book a cut</Link></p>
      </PageHero>
      <section className="section" aria-labelledby="team-h">
        <div className="container">
          <div className="section-head"><h2 id="team-h" className="display h-xl">The barbers</h2></div>
          <TeamRows menu={menu} next={next} now={now} />
        </div>
      </section>
      <section className="section section-paper" aria-labelledby="story-h">
        <div className="container">
          <div>
            <h2 id="story-h" className="display h-xl">The shop</h2>
            <div className="prose" style={{ marginTop: 22 }}>
              <p>Halden & Co. Barbers is a fictional barber and grooming studio used to demonstrate OneSimpleSite’s booking and back-office system: three chairs, free parking behind the building and free drinks while you wait. Open six days a week, with Tuesday closed.</p>
              <p>{business.walkIns}</p>
              <p className="small muted">Halden & Co. and its barbers (Marcus, Theo and Jonah) are invented for this demonstration. A real shop would tell its own story here.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section" id="rear-entrance" aria-labelledby="dir-h">
        <div className="container">
          <div className="section-head"><h2 id="dir-h" className="display h-xl">Find the shop</h2></div>
          <Directions />
        </div>
      </section>
    </>
  );
}
