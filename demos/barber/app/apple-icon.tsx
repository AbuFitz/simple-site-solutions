import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a', border: '8px solid #f4b81d', color: '#f4b81d', fontSize: 120, fontWeight: 800 }}>
        M
      </div>
    ),
    size,
  );
}
