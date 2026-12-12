import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { siteConfig } from '@/data/siteConfig';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} | Lodge, Bus, Airport, Ticket Bookings & Courier`,
  description: siteConfig.brand.description,
  keywords: [
    'lodge booking call',
    'bus booking call',
    'airport booking call',
    'tickets booking call',
    'courier service',
    'first delivery couriers',
  ],
  openGraph: {
    title: `${siteConfig.brand.name} | Lodge, Bus, Airport & Ticket Bookings on Call`,
    description: siteConfig.brand.description,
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
