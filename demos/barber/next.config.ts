import type { NextConfig } from 'next';
import path from 'node:path';

const securityHeaders = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  // Embeddable only by the OneSimpleSite marketing site (its /demo page shows this app in a frame).
  { key: 'Content-Security-Policy', value: "frame-ancestors 'self' https://onesimplesite.co.uk https://www.onesimplesite.co.uk" },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  // The preview is a gated concept demo: keep it out of every index.
  { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive' },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  turbopack: { root: path.resolve(__dirname) },
  reactStrictMode: true,
  // Browsers ask for /favicon.ico by habit; serve the same SVG mark.
  async rewrites() { return [{ source: '/favicon.ico', destination: '/icon.svg' }]; },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
};

export default nextConfig;
