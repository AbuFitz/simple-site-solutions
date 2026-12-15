import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/PageHero';
import { ContactForm } from '@/components/ContactForm';
import { SocialIcons } from '@/components/SocialIcons';
import { business } from '@/lib/business';

export const metadata: Metadata = { title: 'Contact the studio · Halden & Co. Barbers, Sampleton' };

export default function Contact() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Contact the studio">
        <p className="lede">For an appointment you’ve already made, open <Link href="/account">My bookings</Link>. For studio enquiries, use an official contact channel below.</p>
      </PageHero>
      <section className="section section-paper" aria-label="Ways to get in touch">
        <div className="container contact-grid">
          <div>
            <h2 className="display h-lg" style={{ marginBottom: 14 }}>Official channels</h2>
            <ul style={{ display: 'grid', gap: 10, listStyle: 'none', padding: 0 }}>
              {business.social.map((s) => <li key={s.key}><a className="link-arrow" href={s.url} target="_blank" rel="noopener noreferrer">{s.name}: {s.handle}<span className="sr-only"> (opens in a new tab)</span></a></li>)}
            </ul>
            <p style={{ margin: '14px 0 18px' }}>Phone: <a className="link-arrow" href={`tel:${business.phone.tel}`}>{business.phone.display}</a></p>
            <SocialIcons />
            <p style={{ marginTop: 28 }}>Visiting? <Link href="/visit#rear-entrance">Find the shop</Link>.</p>
          </div>
          <div>
            <h2 className="display h-lg" style={{ marginBottom: 14 }}>Send a message</h2>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
