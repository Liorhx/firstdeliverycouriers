import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/data/siteConfig';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.bookoncallindia.com'),
  alternates: {
    canonical: '/',
  },
  title: `${siteConfig.brand.name} | Lodge, Bus, Airport, Ticket Bookings & Courier`,
  description: siteConfig.brand.description,
  icons: {
    icon: '/icon.svg',
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  keywords: [
    'bookoncallindia',
    'book on call india',
    'lodge booking call',
    'bus booking call',
    'airport booking call',
    'tickets booking call',
    'courier service',
  ],
  openGraph: {
    title: `${siteConfig.brand.name} | Lodge, Bus, Airport & Ticket Bookings on Call`,
    description: siteConfig.brand.description,
    url: 'https://www.bookoncallindia.com/',
    siteName: siteConfig.brand.name,
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body className="font-sans antialiased bg-white text-slate-900 selection:bg-orange-100 selection:text-orange-900">
        {children}
      </body>
    </html>
  );
}
