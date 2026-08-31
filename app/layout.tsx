import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { BookingProvider } from '@/context/BookingContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/ChatWidget';
import BookingModal from '@/components/BookingModal';
import { SITE_CONFIG } from '@/lib/siteConfig';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: `${SITE_CONFIG.name} | Auto Repair & Diagnostics in Falls Church, VA`,
  description: `${SITE_CONFIG.tagline}. 25+ years of trusted master mechanic auto repair, VA State Inspections, brake service, oil changes, and engine diagnostics in Falls Church, Virginia.`,
  keywords: [
    "Auto Repair Falls Church VA",
    "Mechanic Falls Church Virginia",
    "Mosaic Motors VA",
    "VA State Inspection Station Falls Church",
    "Brake Repair Falls Church",
    "Oil Change 22046",
    "Engine Diagnostics Northern Virginia",
    "European Car Repair Falls Church"
  ],
  authors: [{ name: SITE_CONFIG.name }],
  metadataBase: new URL('https://mosaic-motors-va.vercel.app'),
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' }
    ],
    shortcut: '/icon.svg',
    apple: '/icon.svg',
  },
  openGraph: {
    title: `${SITE_CONFIG.name} | Falls Church Auto Repair`,
    description: SITE_CONFIG.tagline,
    url: 'https://mosaic-motors-va.vercel.app',
    siteName: SITE_CONFIG.name,
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen flex flex-col bg-[#fafcff] text-slate-900 antialiased overflow-x-hidden w-full">
        <BookingProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <ChatWidget />
          <BookingModal />
        </BookingProvider>
      </body>
    </html>
  );
}
