import Link from 'next/link';
import { CalendarCheck, Car, Clock, Coffee, MessageSquare, Phone } from 'lucide-react';
import { business } from '@/lib/business';
import './hero.css';
import './art.css';

/** Photo collage (stock photography) with a floating next-free card and a reminder chip. No autoplay, no controls. */
export function Hero() {
  return (
    <div className="collage art" role="group" aria-label="At Halden & Co. Barbers">
      {/* eslint-disable @next/next/no-img-element */}
      <figure className="cl cl-a"><img src="/assets/stock/barber-client.jpg" alt="A barber finishing a client’s haircut in a busy shop" width={700} height={900} loading="eager" fetchPriority="high" decoding="async" /></figure>
      <figure className="cl cl-b"><img src="/assets/stock/shop-interior.jpg" alt="A barbershop with brick walls, mirrors and leather chairs" width={700} height={700} loading="eager" decoding="async" /></figure>
      <figure className="cl cl-c"><img src="/assets/stock/tools.jpg" alt="Clippers, scissors, comb and pomade laid out on a bench" width={700} height={700} loading="eager" decoding="async" /></figure>
      {/* eslint-enable @next/next/no-img-element */}
      <p className="art-chip art-chip--sms" aria-hidden="true"><MessageSquare /> Text reminder sent · see you tomorrow</p>

      <div className="cl-google art-next">
        <p className="art-next__k"><Clock /> Next free</p>
        <p className="art-next__t">Today, 11:30</p>
        <p className="art-next__s">with Marcus · men’s haircut</p>
      </div>
      <p className="cl-cap"><span>Haircuts, beard trims, shaves</span><Link href="#menu-h">See prices</Link></p>
    </div>
  );
}

export function Facts() {
  return (
    <ul className="facts" aria-label="At a glance">
      <li><Clock aria-hidden="true" /><span><strong>Open 6 days</strong>Tuesday closed</span></li>
      <li><CalendarCheck aria-hidden="true" /><span><strong>Book online</strong>Pick a barber and a time</span></li>
      <li><MessageSquare aria-hidden="true" /><span><strong>Text reminders</strong>So nobody forgets</span></li>
      <li><Coffee aria-hidden="true" /><span><strong>Walk-ins welcome</strong>When there is a gap</span></li>
      <li><Phone aria-hidden="true" /><span><strong><a href={`tel:${business.phone.tel}`}>{business.phone.display}</a></strong>Call the shop</span></li>
    </ul>
  );
}

export { Car };
