import type { Metadata } from 'next';
import { Suspense } from 'react';
import ProdukClient from './ProdukClient';
import ProductCardSkeleton from '@/components/ui/ProductCardSkeleton';

export const metadata: Metadata = {
  title: 'Katalog Produk — Mirrando',
  description:
    'Jelajahi katalog lengkap produk Mirrando: sirup jeruk, selai jeruk, keripik jeruk, dan camilan berbahan alami dari Bangka Belitung. Bersertifikat BPOM, Halal, dan SNI.',
  openGraph: {
    title: 'Katalog Produk — Mirrando',
    description: 'Produk minuman & camilan jeruk Bangka bersertifikat resmi.',
  },
};

export default function ProdukPage() {
  return (
    <main className="pt-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-orange-50 to-amber-50/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-3">
            Katalog Kami
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900">Produk Mirrando</h1>
          <p className="mt-4 text-gray-600 max-w-xl text-lg">
            Temukan produk minuman dan camilan berbahan jeruk alami pilihan dari Bangka Belitung.
          </p>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <ProductCardSkeleton key={i} />
              ))}
            </div>
          }>
            <ProdukClient />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
