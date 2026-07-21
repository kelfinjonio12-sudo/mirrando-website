import type { Metadata } from 'next';
import Image from 'next/image';
import { Users, MapPin, Calendar, Heart } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = {
  title: 'Tentang Kami — Mirrando',
  description:
    'Mengenal lebih dekat Mirrando, UMKM produsen minuman dan camilan berbahan jeruk pilihan dari Bangka Belitung. Cerita di balik produk berkualitas bersertifikat BPOM, Halal, dan SNI.',
  openGraph: {
    title: 'Tentang Kami — Mirrando',
    description: 'Cerita UMKM Mirrando, produsen minuman & camilan jeruk Bangka Belitung.',
  },
};

const milestones = [
  { year: '2018', event: 'Mirrando berdiri sebagai usaha rumahan pengolah jeruk Bangka' },
  { year: '2020', event: 'Mendapatkan sertifikasi BPOM untuk produk sirup jeruk perdana' },
  { year: '2021', event: 'Sertifikasi Halal MUI diperoleh, membuka pasar lebih luas' },
  { year: '2022', event: 'Produk memenuhi Standar Nasional Indonesia (SNI)' },
  { year: '2023', event: 'Bergabung dalam program CSR PT Timah (Persero) Tbk' },
  { year: '2024', event: 'Ekspansi ke platform digital: Shopee & TikTok Shop' },
];

export default async function TentangPage() {
  // Ambil about_photo_url dari database
  const supabase = await createClient();
  const { data: contactInfo } = await supabase
    .from('contact_info')
    .select('about_photo_url')
    .eq('id', 1)
    .single();

  const aboutPhotoUrl = (contactInfo as { about_photo_url: string | null } | null)?.about_photo_url ?? null;

  return (
    <main className="pt-16">
      {/* ─── Header ──────────────────────────────────────────── */}
      <section className="bg-gradient-to-br from-orange-50 to-amber-50/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-3">
              Tentang Kami
            </p>
            <h1 className="text-4xl sm:text-5xl font-black text-gray-900 leading-tight">
              Cita Rasa Jeruk Bangka,{' '}
              <span className="text-orange-500">Sejak 2018</span>
            </h1>
            <p className="mt-6 text-lg text-gray-600 leading-relaxed">
              Mirrando lahir dari kecintaan pada jeruk Bangka Belitung yang kaya rasa dan aroma.
              Kami percaya bahwa produk lokal berkualitas layak bersaing di pasar nasional.
            </p>
          </div>
        </div>
      </section>

      {/* ─── Profil Singkat ──────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Text */}
            <div>
              <h2 className="text-3xl font-black text-gray-900 mb-6">Siapa Mirrando?</h2>
              <div className="prose prose-gray max-w-none space-y-4 text-gray-600 leading-relaxed">
                <p>
                  <strong>Mirrando</strong> adalah UMKM yang bergerak di bidang pengolahan produk
                  berbahan dasar jeruk khas Bangka Belitung. Berlokasi di Pangkalpinang, kami
                  mengolah jeruk pilihan menjadi berbagai produk minuman dan camilan berkualitas tinggi.
                </p>
                <p>
                  Nama &quot;Mirrando&quot; terinspirasi dari tekad kami untuk mencerminkan
                  (<em>mirror</em>) keindahan dan kelimpahan alam Bangka Belitung melalui produk
                  yang lezat dan menyehatkan.
                </p>
                <p>
                  Seluruh proses produksi kami dilakukan secara higienis dengan pengawasan ketat,
                  memastikan setiap produk yang sampai ke tangan Anda memenuhi standar keamanan
                  dan kualitas tertinggi.
                </p>
              </div>

              {/* Info chips */}
              <div className="mt-8 flex flex-wrap gap-4">
                {[
                  { icon: MapPin, text: 'Pangkalpinang, Bangka Belitung' },
                  { icon: Calendar, text: 'Berdiri 2018' },
                  { icon: Users, text: 'UMKM Lokal' },
                  { icon: Heart, text: 'Produk Alami' },
                ].map((item) => (
                  <div
                    key={item.text}
                    className="flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm text-orange-700"
                  >
                    <item.icon className="h-4 w-4" />
                    {item.text}
                  </div>
                ))}
              </div>
            </div>

            {/* ─── Foto / Placeholder ──────────────────────────── */}
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-orange-100 to-amber-100 aspect-[4/3]">
              {aboutPhotoUrl ? (
                <Image
                  src={aboutPhotoUrl}
                  alt="Foto proses produksi Mirrando"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="flex h-full items-center justify-center">
                  <div className="text-center p-8">
                    <div className="text-8xl mb-4">🍊</div>
                    <p className="text-gray-500 text-sm font-medium">
                      Foto proses produksi<br />akan segera hadir
                    </p>
                  </div>
                  <div className="absolute top-4 right-4 rounded-full bg-white/80 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-gray-600">
                    Foto Asli Segera Tersedia
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Timeline ────────────────────────────────────────── */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-2">
              Perjalanan Kami
            </p>
            <h2 className="text-3xl font-black text-gray-900">Milestone Mirrando</h2>
          </div>

          <div className="relative max-w-3xl mx-auto">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-orange-200 hidden sm:block" />

            <div className="space-y-6">
              {milestones.map((m, i) => (
                <div key={i} className="flex items-start gap-6">
                  <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-white text-sm font-bold shadow-md shadow-orange-200 relative z-10">
                    {m.year.slice(2)}
                  </div>
                  <div className="flex-1 rounded-2xl bg-white border border-gray-100 p-5 shadow-sm">
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-wider">
                      {m.year}
                    </span>
                    <p className="mt-1 text-gray-700 font-medium">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── CSR Note ────────────────────────────────────────── */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-10">
            <div className="text-4xl mb-4">🤝</div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              Mitra CSR PT Timah (Persero) Tbk
            </h3>
            <p className="text-gray-600 leading-relaxed max-w-xl mx-auto">
              Website ini dibangun sebagai bagian dari program Corporate Social Responsibility (CSR)
              PT Timah (Persero) Tbk untuk mendukung digitalisasi dan pemberdayaan UMKM lokal
              di Bangka Belitung.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
