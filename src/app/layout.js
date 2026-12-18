import { Playfair_Display, Arimo } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header/Header';
import Footer from '@/components/Footer/Footer';
import { GoogleTagManager } from '@next/third-parties/google';

const playfairDisplay = Playfair_Display({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  variable: '--font-playfair-display',
});

const arimo = Arimo({
  subsets: ['latin'],
  weight: ['400', '700'],
  variable: '--font-arimo',
});

export const metadata = {
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: '/favicon.ico',
    apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${playfairDisplay.variable} ${arimo.variable}`}>
      <GoogleTagManager gtmId="GTM-K9JH8SR4" />
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
