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
  title: `${siteConfig.brand.name} | Fast Doorstep Courier, Same-Day & Pan-India Parcel Delivery`,
  description: siteConfig.brand.description,
  keywords: [
    'courier service',
    'same day courier',
    'doorstep parcel pickup',
    'domestic courier india',
    'document delivery',
    'first delivery couriers',
  ],
  openGraph: {
    title: `${siteConfig.brand.name} | Fast & Reliable Doorstep Delivery`,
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
