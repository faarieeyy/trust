import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ScrollProgress from '@/components/ScrollProgress';
import ScrollObserver from '@/components/ScrollObserver';
import WhatsAppFloat from '@/components/WhatsAppFloat';
import PageTransition from '@/components/PageTransition';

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
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=DM+Serif+Display:ital@0;1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <ScrollProgress />
        <Header />
        <PageTransition>{children}</PageTransition>
        <Footer />
        <WhatsAppFloat />
        <ScrollObserver />
      </body>
    </html>
  );
}
