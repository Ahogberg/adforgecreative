import type { Metadata } from 'next';
import { Figtree, Libre_Caslon_Text } from 'next/font/google';
import { brand } from '@/lib/brand';
import { SiteAnalytics } from './site-analytics';
import './globals.css';

const figtree = Figtree({ variable: '--font-sans', subsets: ['latin'] });
const caslon = Libre_Caslon_Text({ variable: '--font-display', subsets: ['latin'], weight: ['400', '700'], style: ['normal', 'italic'] });

export const metadata: Metadata = {
  metadataBase: new URL(brand.siteUrl),
  title: 'Afterword — Two recordings a month. One finished campaign each.',
  description:
    'A free preview from a recording you already have, then a $499 first campaign. Membership is $1,500 a month for two recordings, delivered within 72 hours.',
  openGraph: {
    title: 'Afterword — Two recordings a month. One finished campaign each.',
    description: 'A free preview first. The full first campaign is $499. Membership is $1,500 a month for two recordings, delivered within 72 hours.',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Afterword Monthly editorial service' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Afterword — Two recordings a month. One finished campaign each.',
    description: 'A free preview first. The full first campaign is $499. Membership is $1,500 a month for two recordings, delivered within 72 hours.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${figtree.variable} ${caslon.variable}`}>
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
