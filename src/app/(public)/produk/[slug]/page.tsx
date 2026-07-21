import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Tag, ShoppingBag } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import CertificationBadge from '@/components/ui/CertificationBadge';
import ShareButton from '@/components/ui/ShareButton';
import type { Product, Certification } from '@/types/database';

interface Props {
  params: Promise<{ slug: string }>;
}

import { createClient as createSupabaseClient } from '@supabase/supabase-js';

export async function generateStaticParams() {
  const supabase = createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
  const { data } = await supabase.from('products').select('slug');
  return ((data ?? []) as Array<{ slug: string }>).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const supabase = await createClient();
  const { data: productRaw } = await supabase
    .from('products')
    .select('name, description, image_url')
    .eq('slug', slug)
    .single();

  const product = productRaw as { name: string; description: string | null; image_url: string | null } | null;

  if (!product) return { title: 'Produk tidak ditemukan — Mirrando' };

  return {
    title: `${product.name} — Mirrando`,
    description: product.description ?? `Beli ${product.name} dari Mirrando, produk jeruk Bangka bersertifikat BPOM dan Halal.`,
    openGraph: {
      title: `${product.name} — Mirrando`,
      description: product.description ?? undefined,
      images: product.image_url ? [product.image_url] : [],
    },
  };
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(price);
}

export default async function DetailProdukPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createClient();

  const [{ data: productRaw }, { data: certsRaw }] = await Promise.all([
    supabase.from('products').select('*').eq('slug', slug).single(),
    supabase.from('certifications').select('*').order('sort_order'),
  ]);

  const product = productRaw as Product | null;
  const certifications = (certsRaw ?? []) as Certification[];

  if (!product) notFound();

  const categoryLabel: Record<string, string> = {
    minuman: 'Minuman',
    camilan: 'Camilan',
  };

  return (
    <main className="pt-20 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-8">
          <Link href="/" className="hover:text-orange-600 transition-colors">Beranda</Link>
          <span>/</span>
          <Link href="/produk" className="hover:text-orange-600 transition-colors">Produk</Link>
          <span>/</span>
          <span className="text-gray-900 font-medium truncate">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Image */}
          <div className="relative aspect-square rounded-3xl overflow-hidden bg-gradient-to-br from-orange-50 to-amber-100">
            {product.image_url ? (
              <Image
                src={product.image_url}
                alt={product.name}
                fill
                className="object-contain p-4"
                sizes="(max-width: 1024px) 100vw, 50vw"
                priority
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <ShoppingBag className="h-32 w-32 text-orange-200" />
              </div>
            )}
            {product.is_featured && (
              <div className="absolute top-4 left-4 rounded-full bg-orange-500 px-3 py-1.5 text-sm font-semibold text-white shadow-md">
                ⭐ Produk Unggulan
              </div>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            {/* Category */}
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-orange-100 px-3 py-1.5 text-sm font-medium text-orange-700 mb-4">
              <Tag className="h-3.5 w-3.5" />
              {categoryLabel[product.category] ?? product.category}
            </span>

            {/* Name */}
            <h1 className="text-3xl sm:text-4xl font-black text-gray-900 leading-tight">
              {product.name}
            </h1>

            {/* Price */}
            <div className="mt-6">
              <p className="text-sm text-gray-500 mb-1">Harga</p>
              <p className="text-4xl font-black text-orange-600">
                {formatPrice(product.price)}
              </p>
            </div>

            {/* Divider */}
            <hr className="my-6 border-gray-100" />

            {/* Description */}
            {product.description && (
              <div>
                <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                  Deskripsi Produk
                </h2>
                <p className="text-gray-600 leading-relaxed">{product.description}</p>
              </div>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <div className="mt-6">
                <h2 className="text-sm font-semibold text-gray-700 uppercase tracking-wider mb-3">
                  Sertifikasi
                </h2>
                <div className="flex flex-wrap gap-2">
                  {certifications.map((cert) => (
                    <CertificationBadge key={cert.id} certification={cert} variant="compact" />
                  ))}
                </div>
              </div>
            )}

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              {product.shopee_link && (
                <a
                  href={product.shopee_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-orange-500 px-6 py-4 text-base font-bold text-white shadow-lg shadow-orange-200 hover:bg-orange-600 hover:-translate-y-0.5 transition-all"
                >
                  <span>🛒</span> Beli di Shopee
                </a>
              )}
              {product.tiktok_link && (
                <a
                  href={product.tiktok_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gray-900 px-6 py-4 text-base font-bold text-white hover:bg-gray-800 hover:-translate-y-0.5 transition-all"
                >
                  <span>🎵</span> Beli di TikTok Shop
                </a>
              )}
              {!product.shopee_link && !product.tiktok_link && (
                <div className="flex-1 rounded-2xl border-2 border-dashed border-gray-200 px-6 py-4 text-center text-sm text-gray-400">
                  Link pembelian segera tersedia
                </div>
              )}
              
              <ShareButton 
                title={`${product.name} — Mirrando`}
                text={`Cek produk menarik ini dari Mirrando: ${product.name}.`}
                url={`${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/produk/${product.slug}`}
              />
            </div>

            {/* Back link */}
            <Link
              href="/produk"
              className="mt-6 inline-flex items-center gap-2 text-sm text-gray-500 hover:text-orange-600 transition-colors w-fit"
            >
              <ArrowLeft className="h-4 w-4" /> Kembali ke Katalog
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
