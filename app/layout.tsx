import type {Metadata} from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css'; // Global styles

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'Inferno Canto I - Guida allo Studio',
  description: 'Guida interattiva e analisi del Canto I dell\'Inferno di Dante.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="it" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans bg-[#F5F0E6] text-[#2C241B] min-h-screen antialiased selection:bg-[#6b1e16] selection:text-[#f5f0e6]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
