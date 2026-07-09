import type { Metadata } from 'next';
import { Outfit } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import './globals.css';

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://mirrando.id'),
  title: {
    default: 'Mirrando — Produk Jeruk Bangka Berkualitas',
    template: '%s | Mirrando',
  },
  description:
    'Mirrando menghadirkan minuman dan camilan berbahan jeruk pilihan dari Bangka Belitung. Bersertifikat BPOM, Halal MUI, dan SNI.',
  keywords: ['mirrando', 'jeruk bangka', 'sirup jeruk', 'produk UMKM', 'BPOM', 'halal', 'bangka belitung'],
  authors: [{ name: 'Mirrando' }],
  creator: 'Mirrando',
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: 'https://mirrando.id',
    siteName: 'Mirrando',
    title: 'Mirrando — Produk Jeruk Bangka Berkualitas',
    description: 'Minuman & camilan jeruk Bangka bersertifikat BPOM, Halal MUI, dan SNI.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Mirrando — Produk Jeruk Bangka',
    description: 'Minuman & camilan jeruk Bangka bersertifikat resmi.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id" className={outfit.variable}>
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
