import type { Metadata } from 'next';
import { DM_Sans, DM_Serif_Display } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import ScrollObserver from '@/components/ScrollObserver';

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-dm-sans',
  display: 'swap',
});

const dmSerif = DM_Serif_Display({
  subsets: ['latin'],
  weight: ['400'],
  style: ['normal', 'italic'],
  variable: '--font-dm-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Aashritha Charitable Trust | Care that reaches',
  description:
    'Aashritha Charitable Trust serves communities across Kerala through food distribution, medical equipment support, child healthcare aid and community welfare.',
  icons: {
    icon: '/assets/aashritha-logo.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${dmSerif.variable}`}>
      <body>
        <ScrollProgress />
        <Header />
        {children}
        <Footer />
        <ScrollObserver />
      </body>
    </html>
  );
}
