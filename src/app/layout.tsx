import type { Metadata } from 'next';
import { Playfair_Display, Montserrat, Cinzel } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import MobileFooter from '@/components/MobileFooter';

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
});

const montserrat = Montserrat({
  subsets: ['latin'],
  variable: '--font-montserrat',
  display: 'swap',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  variable: '--font-cinzel',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Surrey Jaguar Centre | The Custodians of British Engineering Excellence',
  description: 'Premium Jaguar Specialist in Surrey. Expert services including E-Type Restoration in Redhill, XJ Service Specialist, and modern Jaguar performance tuning and diagnostics.',
  keywords: ['Jaguar Specialist Surrey', 'E-Type Restoration Redhill', 'XJ Service Specialist', 'Jaguar Service', 'Jaguar Restoration'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${montserrat.variable} ${cinzel.variable}`}>
      <body>
        <Navbar />
        <main>{children}</main>
        <MobileFooter />
      </body>
    </html>
  );
}
