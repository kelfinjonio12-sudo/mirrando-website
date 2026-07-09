'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import ImageUploadField from '@/components/ui/ImageUploadField';
import ToastContainer from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';

interface Props {
  params: Promise<{ id: string }>;
}

export default function SertifikasiFormPage({ params }: Props) {
  const router = useRouter();
  const { toasts, toast, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [certId, setCertId] = useState<string | null>(null);
  const [form, setForm] = useState({ name: '', description: '', image_url: '', sort_order: '0' });

  const fetchCert = useCallback(async (id: string) => {
    setIsFetching(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.from('certifications').select('*').eq('id', id).single();
      if (error || !data) { toast.error('Sertifikasi tidak ditemukan'); router.push('/admin/sertifikasi'); return; }
      setForm({ name: data.name, description: data.description ?? '', image_url: data.image_url ?? '', sort_order: String(data.sort_order) });
    } catch (error) {
      console.error('Fetch certification error:', error);
      toast.error('Terjadi kesalahan jaringan');
      router.push('/admin/sertifikasi');
    } finally {
      setIsFetching(false);
    }
  }, [router, toast]);

  useEffect(() => {
    params.then(({ id }) => {
      setCertId(id);
      if (id !== 'new') fetchCert(id);
    });
  }, [params, fetchCert]);

  const isNew = certId === 'new';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    const supabase = createClient();
    const payload = { name: form.name, description: form.description || null, image_url: form.image_url || null, sort_order: parseInt(form.sort_order) || 0 };
    let error;
    if (isNew) { ({ error } = await supabase.from('certifications').insert(payload)); }
    else { ({ error } = await supabase.from('certifications').update(payload).eq('id', certId!)); }
    if (error) { toast.error('Gagal menyimpan sertifikasi'); setIsLoading(false); }
    else { toast.success(isNew ? 'Sertifikasi ditambahkan!' : 'Sertifikasi diperbarui!'); setTimeout(() => router.push('/admin/sertifikasi'), 1000); }
  };

  if (isFetching) return <div className="flex justify-center py-20"><Loader2 className="h-8 w-8 animate-spin text-blue-500" /></div>;

  return (
    <div className="max-w-xl space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/sertifikasi" className="rounded-xl border border-gray-200 bg-white p-2 text-gray-600 hover:bg-gray-50 transition-colors"><ArrowLeft className="h-4 w-4" /></Link>
        <div>
          <h1 className="text-xl font-black text-gray-900">{isNew ? 'Tambah Sertifikasi' : 'Edit Sertifikasi'}</h1>
          <p className="text-sm text-gray-500">cth. BPOM, Halal MUI, SNI</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-5">
        <div>
          <label htmlFor="cert-name" className="block text-sm font-medium text-gray-700 mb-1.5">Nama Sertifikasi <span className="text-red-500">*</span></label>
          <input id="cert-name" type="text" required placeholder="cth. BPOM" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition" />
        </div>

        <div>
          <label htmlFor="cert-desc" className="block text-sm font-medium text-gray-700 mb-1.5">Deskripsi</label>
          <textarea id="cert-desc" rows={4} placeholder="Jelaskan sertifikasi ini..." value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition resize-none" />
        </div>

        <div>
          <label htmlFor="cert-order" className="block text-sm font-medium text-gray-700 mb-1.5">Urutan Tampil</label>
          <input id="cert-order" type="number" min="0" placeholder="0" value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition" />
        </div>

        <ImageUploadField bucket="certification-images" folder="certifications" currentImageUrl={form.image_url || null}
          onUploadComplete={(url) => setForm({ ...form, image_url: url })} onRemove={() => setForm({ ...form, image_url: '' })} label="Gambar/Logo Sertifikasi" />

        <div className="flex gap-3 pt-2">
          <button type="submit" disabled={isLoading}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors">
            {isLoading ? <><Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...</> : <><Save className="h-4 w-4" /> Simpan</>}
          </button>
          <Link href="/admin/sertifikasi" className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors">Batal</Link>
        </div>
      </form>
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
