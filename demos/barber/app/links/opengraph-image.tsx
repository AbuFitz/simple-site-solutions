import { ImageResponse } from 'next/og';
import { business } from '@/lib/business';

export const alt = `${business.name} · ${business.locality}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

// Branded share preview built from type only: no photography, and the supplied wordmark is not imitated.
export default function Image() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', background: '#0a0a0a', color: '#F8F0E8', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72 }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 168, fontWeight: 900, letterSpacing: 4, lineHeight: 1 }}>Halden & Co.</div>
          <div style={{ fontSize: 30, letterSpacing: 14, marginTop: 14, opacity: 0.85 }}>BARBERS</div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ display: 'flex', flexDirection: 'column', fontSize: 38, lineHeight: 1.3 }}>
            <span>Book a cut · Prices &amp; barbers · Directions</span>
            <span style={{ color: '#F4B81D' }}>12 Foundry Lane · SM1 2AB</span>
          </div>
          <div style={{ display: 'flex', background: '#F8F0E8', color: '#0a0a0a', padding: '18px 32px', fontSize: 34, fontWeight: 800 }}>HEMEL HEMPSTEAD</div>
        </div>
      </div>
    ),
    size,
  );
}
