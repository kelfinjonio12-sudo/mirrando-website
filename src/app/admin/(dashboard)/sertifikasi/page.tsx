'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Plus, Edit2, Trash2, RefreshCw } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import ToastContainer from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';
import type { Certification } from '@/types/database';

export default function AdminSertifikasiPage() {
  const [certs, setCerts] = useState<Certification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toasts, toast, removeToast } = useToast();

  const fetchCerts = useCallback(async () => {
    setIsLoading(true);
    const supabase = createClient();
    const { data } = await supabase
      .from('certifications')
      .select('*')
      .order('sort_order', { ascending: true });
    setCerts(data ?? []);
    setIsLoading(false);
  }, []);

  useEffect(() => { fetchCerts(); }, [fetchCerts]);

  const handleDelete = async () => {
    if (!deleteId) return;
    const supabase = createClient();
    const { error } = await supabase.from('certifications').delete().eq('id', deleteId);
    if (error) {
      toast.error('Gagal menghapus sertifikasi');
    } else {
      toast.success('Sertifikasi berhasil dihapus');
      setCerts((prev) => prev.filter((c) => c.id !== deleteId));
    }
    setDeleteId(null);
  };

  const certToDelete = certs.find((c) => c.id === deleteId);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Kelola Sertifikasi</h1>
          <p className="text-sm text-gray-500 mt-0.5">{certs.length} sertifikasi terdaftar</p>
        </div>
        <div className="flex gap-3">
          <button onClick={fetchCerts} className="rounded-xl border border-gray-200 bg-white p-2.5 text-gray-600 hover:bg-gray-50 transition-colors">
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
          <Link href="/admin/sertifikasi/new" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 transition-colors shadow-sm">
            <Plus className="h-4 w-4" /> Tambah Sertifikasi
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {isLoading ? (
          Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-2xl bg-gray-100 animate-pulse h-48" />
          ))
        ) : certs.length === 0 ? (
          <div className="col-span-full rounded-2xl border-2 border-dashed border-gray-200 p-16 text-center">
            <p className="text-gray-500">Belum ada sertifikasi</p>
            <Link href="/admin/sertifikasi/new" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700 transition-colors">
              <Plus className="h-4 w-4" /> Tambah Sertifikasi
            </Link>
          </div>
        ) : (
          certs.map((cert) => (
            <div key={cert.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              {cert.image_url && (
                <div className="relative h-32 bg-gray-50">
                  <Image src={cert.image_url} alt={cert.name} fill className="object-contain p-4" sizes="300px" />
                </div>
              )}
              <div className="p-5">
                <h3 className="font-bold text-gray-900">{cert.name}</h3>
                {cert.description && (
                  <p className="text-sm text-gray-500 mt-1.5 line-clamp-2">{cert.description}</p>
                )}
                <div className="flex items-center gap-2 mt-4">
                  <Link href={`/admin/sertifikasi/${cert.id}`} className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 py-2 text-xs font-medium text-gray-600 hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-colors">
                    <Edit2 className="h-3.5 w-3.5" /> Edit
                  </Link>
                  <button onClick={() => setDeleteId(cert.id)} className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-gray-200 py-2 text-xs font-medium text-gray-600 hover:bg-red-50 hover:text-red-600 hover:border-red-200 transition-colors">
                    <Trash2 className="h-3.5 w-3.5" /> Hapus
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <ConfirmDialog
        isOpen={!!deleteId}
        title="Hapus Sertifikasi"
        message={`Hapus sertifikasi "${certToDelete?.name}"?`}
        confirmLabel="Ya, Hapus"
        onConfirm={handleDelete}
        onCancel={() => setDeleteId(null)}
      />
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
