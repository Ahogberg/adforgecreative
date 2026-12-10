import type { NextConfig } from 'next';

const engineUrl = (process.env.NEXT_PUBLIC_ADFORGE_API_URL || 'https://adforge-render-production.up.railway.app').replace(/\/$/, '');

const nextConfig: NextConfig = {
  // Hosted client guide pages (afterwordmonthly.com/g/{firm}) are served by the production engine.
  async rewrites() {
    return [
      { source: '/g/:slug', destination: `${engineUrl}/g/:slug` },
      { source: '/g/:slug/:path*', destination: `${engineUrl}/g/:slug/:path*` },
    ];
  },
};

export default nextConfig;
