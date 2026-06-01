import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/Providers';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const playfair = Playfair_Display({ subsets: ['latin'], variable: '--font-playfair' });

export const metadata: Metadata = {
  title: { default: 'MyBahay Expat — Move, Rent & Live in the Philippines', template: '%s | MyBahay Expat' },
  description: 'Verified rentals, city guides, relocation checklists, and concierge services for expats moving to the Philippines.',
  keywords: ['Philippines expat', 'retire Philippines', 'rent Philippines', 'move Philippines', 'expat housing Philippines'],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://expat.mybahay.ph',
    siteName: 'MyBahay Expat',
    title: 'MyBahay Expat — Move, Rent & Live in the Philippines',
    description: 'Verified rentals, city guides, relocation checklists, and concierge services for expats moving to the Philippines.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MyBahay Expat',
    description: 'Move to the Philippines with confidence.',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <Providers>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
