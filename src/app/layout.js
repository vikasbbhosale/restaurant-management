import { Playfair_Display, Inter } from 'next/font/google';
import Navbar from '@/components/Navbar/Navbar';
import Footer from '@/components/Footer/Footer';
import './globals.css';

const inter = Inter({
  variable: '--font-sans',
  subsets: ['latin'],
  display: 'swap',
});

const playfair = Playfair_Display({
  variable: '--font-display',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'Royal Restaurant – Fine Dining & More',
    template: '%s | Royal Restaurant',
  },
  description:
    'Experience the finest flavours at Royal Restaurant. Order online, book a table, or track your order in real time.',
  keywords: ['restaurant', 'fine dining', 'pizza', 'burgers', 'pasta', 'online order'],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <div className="page-wrapper">
          <Navbar />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
