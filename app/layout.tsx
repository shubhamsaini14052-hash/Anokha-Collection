import type { Metadata } from 'next';
import { Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'ANOKHA COLLECTION | Curated Elegance & Timeless Style',
  description:
    'Interactive luxury e-commerce demo homepage for Anokha Collection — curated apparel, artisanal jewellery, home living, and gift editions.',
  openGraph: {
    title: 'ANOKHA COLLECTION | Curated Elegance & Timeless Style',
    description:
      'Interactive luxury e-commerce demo homepage for Anokha Collection — curated apparel, artisanal jewellery, home living, and gift editions.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'ANOKHA COLLECTION | Curated Elegance & Timeless Style',
    description:
      'Interactive luxury e-commerce demo homepage for Anokha Collection — curated apparel, artisanal jewellery, home living, and gift editions.',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans bg-[#F8F6F1] text-[#252525] antialiased selection:bg-[#B59A70] selection:text-white"
      >
        {children}
      </body>
    </html>
  );
}
