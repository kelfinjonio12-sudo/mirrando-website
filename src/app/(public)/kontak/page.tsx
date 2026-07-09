import type { Metadata } from 'next';
import { createClient } from '@/lib/supabase/server';
import KontakClient from './KontakClient';
import type { ContactInfo } from '@/types/database';

export const metadata: Metadata = {
  title: 'Kontak — Mirrando',
  description:
    'Hubungi Mirrando melalui form kontak, WhatsApp, atau temukan kami di media sosial. Kami siap membantu pertanyaan tentang produk dan pemesanan.',
  openGraph: {
    title: 'Kontak — Mirrando',
    description: 'Hubungi tim Mirrando untuk pertanyaan produk dan pemesanan.',
  },
};

export default async function KontakPage() {
  const supabase = await createClient();
  const { data: contactInfoRaw } = await supabase
    .from('contact_info')
    .select('*')
    .eq('id', 1)
    .single();

  const contactInfo = contactInfoRaw as ContactInfo | null;

  return (
    <main className="pt-16">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-600 mb-2">
            Hubungi Kami
          </p>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900">Kontak</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-xl">
            Punya pertanyaan tentang produk atau ingin memesan dalam jumlah besar?
            Hubungi kami, kami siap membantu!
          </p>
        </div>
      </section>

      {/* Main content */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <KontakClient contactInfo={contactInfo} />
        </div>
      </section>
    </main>
  );
}
