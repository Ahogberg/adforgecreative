import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Hosted client guides are served from content/guides by a route handler,
  // so the PDFs must be bundled with that function on Vercel.
  outputFileTracingIncludes: {
    '/api/g/[slug]/download': ['./content/guides/**'],
  },
};

export default nextConfig;
