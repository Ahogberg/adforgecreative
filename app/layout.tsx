import type { Metadata } from 'next';
import { Figtree, Libre_Caslon_Text } from 'next/font/google';
import { brand } from '@/lib/brand';
import './globals.css';

const figtree = Figtree({ variable: '--font-sans', subsets: ['latin'] });
const caslon = Libre_Caslon_Text({ variable: '--font-display', subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'] });

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: 'Afterword — Every episode becomes a finished campaign.',
  description:
    'Every podcast episode you release becomes a finished campaign: guide, posts, emails and clips in your own words. One request at a time, delivered within 72 hours, unlimited revisions. $1,500/month, cancel anytime.',
  openGraph: {
    title: 'Afterword — Every episode becomes a finished campaign.',
    description: 'Every episode you release becomes a finished campaign. One request at a time, delivered within 72 hours, unlimited revisions.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Afterword Monthly editorial service' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Afterword — Every episode becomes a finished campaign.',
    description: 'Every episode you release becomes a finished campaign. One request at a time, delivered within 72 hours, unlimited revisions.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${figtree.variable} ${caslon.variable}`}>{children}</body>
    </html>
  );
}
