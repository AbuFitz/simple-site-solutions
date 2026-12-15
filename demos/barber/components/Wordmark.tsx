import Link from 'next/link';
import { business } from '@/lib/business';

// Halden & Co. is a fictional demonstration brand, so its mark is plain type: "Halden" with a gold ampersand.
export function Wordmark({ href = '/', sub = true }: { href?: string; sub?: boolean; onLight?: boolean }) {
  return (
    <Link href={href} className="wordmark" aria-label={`${business.name}, home`}>
      <span className="wordmark-text" aria-hidden="true">{business.brand}<span className="wordmark-amp">&amp;Co.</span></span>
      {sub && <span className="wordmark-sub" aria-hidden="true">Barbers</span>}
    </Link>
  );
}
