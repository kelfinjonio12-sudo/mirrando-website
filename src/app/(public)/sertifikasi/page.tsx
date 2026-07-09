import type { Metadata } from 'next';
import { Shield } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import CertificationBadge from '@/components/ui/CertificationBadge';
import type { Certification } from '@/types/database';

export const metadata: Metadata = {
  title: 'Sertifikasi Resmi — Mirrando',
  description:
    'Mirrando memiliki sertifikasi BPOM, Halal MUI, dan SNI yang menjamin keamanan dan kualitas setiap produk. Lihat bukti sertifikasi resmi kami.',
  openGraph: {
    title: 'Sertifikasi Resmi — Mirrando',
    description: 'Bukti sertifikasi BPOM, Halal MUI, dan SNI produk Mirrando.',
  },
};

export default async function SertifikasiPage() {
  const supabase = await createClient();
  const { data: certsRaw } = await supabase
    .from('certifications')
    .select('*')
    .order('sort_order', { ascending: true });

  const certifications = (certsRaw ?? []) as Certification[];

  return (
    <main className="pt-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-blue-100">
              <Shield className="h-7 w-7 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-500 mb-2">
                Kualitas Terjamin
              </p>
              <h1 className="text-4xl sm:text-5xl font-black text-gray-900">
                Sertifikasi Resmi
              </h1>
              <p className="mt-4 text-lg text-gray-600 max-w-xl">
                Mirrando berkomitmen menghadirkan produk yang aman, halal, dan memenuhi standar
                nasional Indonesia. Berikut sertifikasi resmi yang kami miliki.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {certifications && certifications.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {certifications.map((cert) => (
                <CertificationBadge key={cert.id} certification={cert} variant="full" />
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border-2 border-dashed border-gray-200 p-20 text-center">
              <Shield className="mx-auto h-16 w-16 text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">Data sertifikasi sedang disiapkan</p>
            </div>
          )}
        </div>
      </section>

      {/* Why it matters */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-gray-900 mb-8 text-center">
            Mengapa Sertifikasi Penting?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: '🛡️',
                title: 'Keamanan Konsumen',
                desc: 'Sertifikasi memastikan produk aman dikonsumsi dan bebas dari bahan berbahaya.',
              },
              {
                icon: '✅',
                title: 'Standar Kualitas',
                desc: 'Produk melewati serangkaian uji kualitas yang ketat sesuai regulasi nasional.',
              },
              {
                icon: '🤝',
                title: 'Kepercayaan Konsumen',
                desc: 'Label sertifikasi adalah jaminan nyata komitmen kami terhadap kualitas.',
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl bg-white border border-gray-100 p-6 text-center shadow-sm">
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
