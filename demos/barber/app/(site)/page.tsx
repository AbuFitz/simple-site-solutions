import type { Metadata } from 'next';
import Link from 'next/link';
import { Facts, Hero } from '@/components/hero/Hero';
import { PriceList } from '@/components/PriceList';
import { Directions } from '@/components/Directions';
import { Faq } from '@/components/Faq';
import { addressFull, business } from '@/lib/business';
import { getMenu, nextFreeByBarber } from '@/lib/menu';
import { appNow } from '@/lib/clock';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: { absolute: 'Halden & Co. Barbers · Barber and grooming studio in Sampleton' },
  description: 'Haircuts, beard trims, head shaves and hot towel shaves at 12 Foundry Lane, Sampleton. Pick your barber, book a time and get a text reminder.',
};

export default async function Home() {
  const menu = await getMenu();

  const [next, now] = await Promise.all([nextFreeByBarber(menu), appNow()]);

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">Sampleton</p>
            <h1 id="hero-title" className="display hero-title">{business.name}</h1>
            <p className="lede">{business.tagline}</p>
            <div className="hero-actions">
              <Link href="/book" className="btn btn-primary">Book a cut</Link>
              <a href={`tel:${business.phone.tel}`} className="btn btn-ghost">Call {business.phone.display}</a>
            </div>
          </div>
          <Hero />
        </div>
        <div className="container"><Facts /></div>
      </section>

      <section className="section section-paper" aria-labelledby="menu-h">
        <div className="container">
          <div className="section-head">
            <h2 id="menu-h" className="display h-xl">Prices</h2>
            <p className="lede">Tap a service to book it, or pick your barber. You always see the price and length before you confirm.</p>
          </div>
          <PriceList menu={menu} next={next} now={now} />
          <p style={{ marginTop: 36 }}><Link href="/services" className="link-arrow">See every service and price <span aria-hidden="true">→</span></Link></p>
        </div>
      </section>

      <section className="section" aria-labelledby="chair-h">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">In the chair</p>
            <h2 id="chair-h" className="display h-xl">Cuts, shaves and a proper finish</h2>
          </div>
          <div className="gallery">
            {/* eslint-disable @next/next/no-img-element */}
            <figure><img src="/assets/stock/fade.jpg" alt="A skin fade being finished with a straight razor" width={700} height={1050} loading="lazy" decoding="async" /><figcaption>Skin fades</figcaption></figure>
            <figure><img src="/assets/stock/shave.jpg" alt="A beard being lathered with a shaving brush" width={1100} height={733} loading="lazy" decoding="async" /><figcaption>Hot towel shaves</figcaption></figure>
            <figure><img src="/assets/stock/barber-work.jpg" alt="A barber styling a client’s hair" width={700} height={930} loading="lazy" decoding="async" /><figcaption>Styling and finish</figcaption></figure>
            {/* eslint-enable @next/next/no-img-element */}
          </div>
          <p className="small muted" style={{ marginTop: 14 }}>Stock photography (Unsplash) for this demonstration.</p>
        </div>
      </section>

      <section className="section section-paper" id="rear-entrance" aria-labelledby="dir-h">
        <div className="container">
          <div className="section-head">
            <h2 id="dir-h" className="display h-xl">Find the shop</h2>
            <p className="lede">{addressFull}.</p>
          </div>
          <Directions />
        </div>
      </section>

      <section className="section" aria-labelledby="faq-h">
        <div className="container split">
          <h2 id="faq-h" className="display h-xl">Before you book</h2>
          <Faq />
        </div>
      </section>
    </>
  );
}
