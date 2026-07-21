import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShoppingCart, Shield, Star, Leaf, Award } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import ProductCard from '@/components/ui/ProductCard';
import CertificationBadge from '@/components/ui/CertificationBadge';
import TestimonialMarquee from '@/components/ui/TestimonialMarquee';
import type { Product, Certification } from '@/types/database';

export const metadata: Metadata = {
  title: 'Mirrando — Produk Jeruk Bangka Berkualitas',
  description:
    'Mirrando menghadirkan minuman dan camilan berbahan jeruk pilihan dari Bangka Belitung. Bersertifikat BPOM, Halal MUI, dan SNI. Belanja sekarang di Shopee & TikTok Shop.',
  openGraph: {
    title: 'Mirrando — Produk Jeruk Bangka Berkualitas',
    description:
      'Minuman & camilan jeruk Bangka bersertifikat BPOM, Halal, dan SNI. Cita rasa alami, kualitas terjamin.',
    type: 'website',
  },
};

const valueProps = [
  {
    icon: Shield,
    title: 'Bersertifikat Resmi',
    desc: 'Terdaftar di BPOM, bersertifikat Halal MUI, dan memenuhi standar SNI.',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: Leaf,
    title: 'Bahan Alami',
    desc: 'Menggunakan jeruk pilihan dari Bangka Belitung tanpa bahan pengawet berbahaya.',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: Star,
    title: 'Produk Unggulan UMKM',
    desc: 'Mitra resmi program CSR PT Timah (Persero) Tbk untuk pemberdayaan UMKM lokal.',
    color: 'bg-amber-50 text-amber-600',
  },
  {
    icon: Award,
    title: 'Kualitas Terjamin',
    desc: 'Proses produksi higienis dengan standar kualitas tinggi sejak bahan baku hingga kemasan.',
    color: 'bg-orange-50 text-orange-600',
  },
];

export default async function BerandaPage() {
  const supabase = await createClient();

  const [{ data: featuredProductsRaw }, { data: certificationsRaw }] = await Promise.all([
    supabase
      .from('products')
      .select('*')
      .eq('is_featured', true)
      .order('created_at', { ascending: false })
      .limit(3),
    supabase
      .from('certifications')
      .select('*')
      .order('sort_order', { ascending: true })
      .limit(3),
  ]);

  const featuredProducts = (featuredProductsRaw ?? []) as Product[];
  const certifications = (certificationsRaw ?? []) as Certification[];

  return (
    <main>
      {/* ─── Hero Section ──────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br from-amber-50 via-orange-50 to-white">
        {/* Decorative circles */}
        <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-orange-200/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-amber-200/40 blur-3xl" />
        <div className="absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-100/60 blur-2xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-32">
          <div className="max-w-3xl">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full bg-orange-100 px-4 py-1.5 text-sm font-medium text-orange-700 mb-6">
              <span className="h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
              Produk UMKM Bangka Belitung
            </div>

            {/* Heading */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black text-gray-900 leading-tight tracking-tight">
              Segar Alami,{' '}
              <span className="bg-gradient-to-r from-orange-500 to-amber-500 bg-clip-text text-transparent">
                Jeruk Bangka
              </span>{' '}
              di Setiap Tegukan
            </h1>

            <p className="mt-6 text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl">
              Mirrando menghadirkan minuman dan camilan berbahan jeruk pilihan dari Bangka Belitung.
              Bersertifikat <strong>BPOM</strong>, <strong>Halal MUI</strong>, dan <strong>SNI</strong> —
              kualitas yang bisa Anda percaya.
            </p>

            {/* CTAs */}
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/produk"
                className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 px-8 py-4 text-base font-semibold text-white shadow-lg shadow-orange-200 hover:shadow-xl hover:shadow-orange-300 hover:-translate-y-0.5 transition-all"
              >
                Lihat Produk <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                href="/sertifikasi"
                className="inline-flex items-center gap-2 rounded-2xl border-2 border-gray-200 bg-white px-8 py-4 text-base font-semibold text-gray-700 hover:border-orange-300 hover:text-orange-600 transition-colors"
              >
                <Shield className="h-5 w-5" /> Lihat Sertifikasi
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { value: '3+', label: 'Sertifikasi Resmi' },
                { value: '6+', label: 'Varian Produk' },
                { value: '100%', label: 'Bahan Alami' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-black text-orange-600">{stat.value}</div>
                  <div className="text-sm text-gray-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Produk Unggulan ───────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-2">
                Pilihan Terbaik
              </p>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Produk Unggulan</h2>
            </div>
            <Link
              href="/produk"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700 transition-colors"
            >
              Lihat Semua Produk <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {featuredProducts && featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center">
              <ShoppingCart className="mx-auto h-12 w-12 text-gray-300 mb-4" />
              <p className="text-gray-500">Produk segera tersedia</p>
            </div>
          )}
        </div>
      </section>

      {/* ─── Sertifikasi ───────────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-orange-50/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-2">
              Terpercaya & Tersertifikasi
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Jaminan Kualitas</h2>
            <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
              Produk Mirrando telah mendapatkan sertifikasi resmi dari lembaga terpercaya di Indonesia,
              memastikan keamanan dan kualitas di setiap produk.
            </p>
          </div>

          {certifications && certifications.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
              {certifications.map((cert) => (
                <CertificationBadge key={cert.id} certification={cert} />
              ))}
            </div>
          ) : (
            <div className="flex flex-wrap justify-center gap-4">
              {['BPOM', 'Halal MUI', 'SNI'].map((name) => (
                <div
                  key={name}
                  className="rounded-2xl border-2 border-dashed border-gray-200 p-8 text-center w-48"
                >
                  <div className="text-3xl mb-2">📜</div>
                  <p className="font-bold text-gray-400">{name}</p>
                </div>
              ))}
            </div>
          )}

          <div className="mt-8 text-center">
            <Link
              href="/sertifikasi"
              className="inline-flex items-center gap-2 text-sm font-semibold text-orange-600 hover:text-orange-700 transition-colors"
            >
              Lihat Detail Sertifikasi <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Value Proposition ─────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-2">
              Keunggulan Kami
            </p>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-900">Kenapa Pilih Mirrando?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {valueProps.map((vp) => (
              <div
                key={vp.title}
                className="rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-shadow"
              >
                <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${vp.color} mb-4`}>
                  <vp.icon className="h-6 w-6" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{vp.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{vp.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA Toko Online ───────────────────────────────────── */}
      <section className="py-20 bg-gradient-to-r from-orange-500 via-amber-500 to-orange-400">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
            Siap Memesan Produk Mirrando?
          </h2>
          <p className="text-orange-100 text-lg mb-10 max-w-xl mx-auto">
            Temukan produk kami di toko online favorit Anda. Pengiriman ke seluruh Indonesia!
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="https://shopee.co.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-base font-bold text-orange-600 shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <span className="text-xl">🛒</span> Beli di Shopee
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 rounded-2xl bg-gray-900 px-8 py-4 text-base font-bold text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all"
            >
              <span className="text-xl">🎵</span> Beli di TikTok Shop
            </a>
          </div>
        </div>
      </section>

      {/* ─── Testimoni Pelanggan ────────────────────────────────── */}
      <TestimonialMarquee />
    </main>
  );
}
