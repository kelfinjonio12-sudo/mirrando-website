'use client';

import { useState, useEffect } from 'react';
import { Save, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import ToastContainer from '@/components/ui/Toast';
import ImageUploadField from '@/components/ui/ImageUploadField';
import { useToast } from '@/hooks/useToast';

type ContactInfoRow = {
  address: string | null;
  whatsapp: string | null;
  instagram: string | null;
  tiktok: string | null;
  maps_embed_url: string | null;
  about_photo_url: string | null;
};

export default function AdminKontakPage() {
  const { toasts, toast, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(true);
  const [form, setForm] = useState<ContactInfoRow>({
    address: '',
    whatsapp: '',
    instagram: '',
    tiktok: '',
    maps_embed_url: '',
    about_photo_url: '',
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const supabase = createClient();
        const { data, error } = await supabase.from('contact_info').select('*').eq('id', 1).single();
        if (error) {
          console.error('Fetch contact error:', error);
          toast.error('Terjadi kesalahan jaringan');
        } else if (data) {
          const info = data as ContactInfoRow;
          setForm({
            address: info.address ?? '',
            whatsapp: info.whatsapp ?? '',
            instagram: info.instagram ?? '',
            tiktok: info.tiktok ?? '',
            maps_embed_url: info.maps_embed_url ?? '',
            about_photo_url: info.about_photo_url ?? '',
          });
        }
      } catch (error) {
        console.error('Fetch contact error:', error);
        toast.error('Terjadi kesalahan jaringan');
      } finally {
        setIsFetching(false);
      }
    };
    fetchData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Sengaja hanya run sekali saat mount

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const supabase = createClient();
    const payload = {
      address: form.address || null,
      whatsapp: form.whatsapp || null,
      instagram: form.instagram || null,
      tiktok: form.tiktok || null,
      maps_embed_url: form.maps_embed_url || null,
      about_photo_url: form.about_photo_url || null,
    };
    const { error } = await supabase.from('contact_info').upsert({ id: 1, ...payload });
    if (error) { toast.error('Gagal menyimpan info kontak'); }
    else { toast.success('Info kontak berhasil diperbarui!'); }
    setIsLoading(false);
  };

  if (isFetching) return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-gray-300" /></div>;

  const textFields = [
    { id: 'contact-address', key: 'address' as const, label: 'Alamat', placeholder: 'Jl. Contoh No. 123, Pangkalpinang...', type: 'textarea' },
    { id: 'contact-wa', key: 'whatsapp' as const, label: 'Nomor WhatsApp (tanpa +)', placeholder: '6281234567890', type: 'text' },
    { id: 'contact-ig', key: 'instagram' as const, label: 'Username Instagram (tanpa @)', placeholder: 'mirrando.id', type: 'text' },
    { id: 'contact-tt', key: 'tiktok' as const, label: 'Username TikTok (tanpa @)', placeholder: 'mirrando.id', type: 'text' },
    { id: 'contact-maps', key: 'maps_embed_url' as const, label: 'Google Maps Embed URL', placeholder: 'https://maps.google.com/maps?...', type: 'text' },
  ];

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Kelola Info Kontak</h1>
        <p className="text-sm text-gray-500 mt-0.5">Info ini ditampilkan di halaman Kontak &amp; Tentang Kami publik</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">

        {/* ── Field teks ─────────────────────────────────────── */}
        {textFields.map((field) => (
          <div key={field.key}>
            <label htmlFor={field.id} className="block text-sm font-medium text-gray-700 mb-1.5">
              {field.label}
            </label>
            {field.type === 'textarea' ? (
              <textarea
                id={field.id}
                rows={3}
                placeholder={field.placeholder}
                value={form[field.key] ?? ''}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition resize-none"
              />
            ) : (
              <input
                id={field.id}
                type="text"
                placeholder={field.placeholder}
                value={form[field.key] ?? ''}
                onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
              />
            )}
          </div>
        ))}

        {/* ── Preview Maps ───────────────────────────────────── */}
        {form.maps_embed_url && (
          <div className="rounded-xl overflow-hidden border border-gray-200 aspect-video">
            <iframe
              src={form.maps_embed_url}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Preview Peta"
            />
          </div>
        )}

        {/* ── Foto Tentang Kami ──────────────────────────────── */}
        <div className="border-t border-gray-100 pt-5">
          <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-3">
            Halaman Tentang Kami
          </p>
          <ImageUploadField
            bucket="product-images"
            folder="about"
            currentImageUrl={form.about_photo_url || null}
            onUploadComplete={(url) => setForm({ ...form, about_photo_url: url })}
            onRemove={() => setForm({ ...form, about_photo_url: '' })}
            label="Foto Proses Produksi / Tentang Kami"
          />
          <p className="text-xs text-gray-400 mt-1.5">
            Foto ini ditampilkan di halaman{' '}
            <span className="font-medium text-gray-500">/tentang</span> publik.
            Rasio 4:3 direkomendasikan.
          </p>
        </div>

        <button
          type="submit"
          disabled={isLoading}
          className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading
            ? <><Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...</>
            : <><Save className="h-4 w-4" /> Simpan Info Kontak</>
          }
        </button>
      </form>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
