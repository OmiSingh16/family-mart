import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';

import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Family Mart — Your Local Grocery Store',
    template: '%s | Family Mart',
  },
  description:
    'Order groceries online from Family Mart. Home delivery within 5 KM. Order directly on WhatsApp.',
  keywords: [
    'grocery store',
    'kirana store',
    'grocery delivery',
    'Family Mart',
    'local grocery',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    siteName: 'Family Mart',
    title: 'Family Mart — Your Local Grocery Store',
    description:
      'Order groceries online. Home delivery within 5 KM. Order on WhatsApp.',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: '#22c55e',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${poppins.variable}`}>
      <body className="min-h-screen bg-background font-sans antialiased">
        {children}
        <Toaster position="top-center" richColors />
      </body>
    </html>
  );
}