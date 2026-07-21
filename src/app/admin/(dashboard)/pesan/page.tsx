'use client';

import { useState, useEffect, useCallback } from 'react';
import { Mail, CheckCircle, RefreshCw, Trash2, Download } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import ConfirmDialog from '@/components/ui/ConfirmDialog';
import ToastContainer from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';
import type { ContactMessage } from '@/types/database';

function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  });
}

export default function AdminPesanPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toasts, toast, removeToast } = useToast();

  const fetchMessages = useCallback(async () => {
    setIsLoading(true);
    const supabase = createClient();
    const { data } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false });
    setMessages(data ?? []);
    setIsLoading(false);
  }, []);

  useEffect(() => { fetchMessages(); }, [fetchMessages]);

  const handleMarkRead = async (id: string) => {
    const supabase = createClient();
    await supabase.from('contact_messages').update({ is_read: true }).eq('id', id);
    setMessages((prev) => prev.map((m) => m.id === id ? { ...m, is_read: true } : m));
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    const supabase = createClient();
    const { error } = await supabase.from('contact_messages').delete().eq('id', deleteId);
    if (error) { toast.error('Gagal menghapus pesan'); }
    else { toast.success('Pesan dihapus'); setMessages((prev) => prev.filter((m) => m.id !== deleteId)); }
    setDeleteId(null);
  };

  const handleExportCSV = () => {
    if (messages.length === 0) {
      toast.error('Tidak ada data untuk diexport');
      return;
    }

    const headers = ['Nama', 'Email', 'Pesan', 'Tanggal', 'Status'];
    const rows = messages.map(msg => {
      const name = `"${msg.name.replace(/"/g, '""')}"`;
      const email = `"${msg.email.replace(/"/g, '""')}"`;
      const message = `"${msg.message.replace(/"/g, '""')}"`;
      const date = `"${formatDate(msg.created_at)}"`;
      const status = msg.is_read ? '"Dibaca"' : '"Belum dibaca"';
      return [name, email, message, date, status].join(',');
    });

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    const today = new Date().toISOString().split('T')[0];
    link.setAttribute('download', `pesan-mirrando-${today}.csv`);
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    toast.success('Data pesan berhasil diexport');
  };

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-gray-900">Pesan Masuk</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {messages.length} pesan total{unreadCount > 0 && `, ${unreadCount} belum dibaca`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button onClick={handleExportCSV} className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors">
            <Download className="h-4 w-4 text-gray-500" /> Export CSV
          </button>
          <button onClick={fetchMessages} className="rounded-xl border border-gray-200 bg-white p-2.5 text-gray-600 hover:bg-gray-50 transition-colors">
            <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="rounded-2xl bg-gray-100 animate-pulse h-24" />
          ))}
        </div>
      ) : messages.length === 0 ? (
        <div className="rounded-2xl border-2 border-dashed border-gray-200 p-20 text-center">
          <Mail className="mx-auto h-12 w-12 text-gray-300 mb-3" />
          <p className="text-gray-500">Belum ada pesan masuk</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map((msg) => (
            <div key={msg.id} className={`rounded-2xl border p-5 transition-colors ${msg.is_read ? 'bg-white border-gray-100' : 'bg-blue-50 border-blue-200'}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-gray-900">{msg.name}</span>
                    {!msg.is_read && (
                      <span className="rounded-full bg-blue-500 px-2 py-0.5 text-xs font-bold text-white">Baru</span>
                    )}
                    <span className="text-xs text-gray-400">{formatDate(msg.created_at)}</span>
                  </div>
                  <a href={`mailto:${msg.email}`} className="text-sm text-blue-600 hover:underline">{msg.email}</a>
                  <p className="mt-2 text-sm text-gray-700 leading-relaxed">{msg.message}</p>
                </div>
                <div className="flex flex-col gap-2 flex-shrink-0">
                  {!msg.is_read && (
                    <button onClick={() => handleMarkRead(msg.id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-green-100 hover:text-green-600 transition-colors" title="Tandai sudah dibaca">
                      <CheckCircle className="h-4 w-4" />
                    </button>
                  )}
                  <button onClick={() => setDeleteId(msg.id)} className="rounded-lg p-1.5 text-gray-400 hover:bg-red-100 hover:text-red-600 transition-colors" title="Hapus">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog isOpen={!!deleteId} title="Hapus Pesan" message="Hapus pesan ini? Tindakan ini tidak bisa dibatalkan." confirmLabel="Ya, Hapus" onConfirm={handleDelete} onCancel={() => setDeleteId(null)} />
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
