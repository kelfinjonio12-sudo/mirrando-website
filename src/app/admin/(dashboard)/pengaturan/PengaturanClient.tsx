'use client';

import { useState } from 'react';
import { Loader2, Save, Mail, Lock, UserCircle } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import ToastContainer from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';

interface Props {
  email: string;
  lastSignIn: string | null;
}

export default function PengaturanClient({ email, lastSignIn }: Props) {
  const { toasts, toast, removeToast } = useToast();

  // ── State: Ubah Password ──────────────────────────────────
  const [pwForm, setPwForm] = useState({ newPassword: '', confirmPassword: '' });
  const [isPwLoading, setIsPwLoading] = useState(false);
  const [pwError, setPwError] = useState('');

  // ── State: Ubah Email ─────────────────────────────────────
  const [newEmail, setNewEmail] = useState('');
  const [isEmailLoading, setIsEmailLoading] = useState(false);

  // ── Handlers ──────────────────────────────────────────────
  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setPwError('');

    if (pwForm.newPassword.length < 8) {
      setPwError('Password minimal 8 karakter.');
      return;
    }
    if (pwForm.newPassword !== pwForm.confirmPassword) {
      setPwError('Konfirmasi password tidak cocok.');
      return;
    }

    setIsPwLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ password: pwForm.newPassword });
      if (error) {
        toast.error(error.message ?? 'Gagal mengubah password');
      } else {
        toast.success('Password berhasil diperbarui!');
        setPwForm({ newPassword: '', confirmPassword: '' });
      }
    } catch (err) {
      console.error('Update password error:', err);
      toast.error('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsPwLoading(false);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail || !newEmail.includes('@')) {
      toast.error('Masukkan alamat email yang valid.');
      return;
    }

    setIsEmailLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.updateUser({ email: newEmail });
      if (error) {
        toast.error(error.message ?? 'Gagal mengubah email');
      } else {
        toast.info('Cek email baru Anda untuk konfirmasi perubahan.');
        setNewEmail('');
      }
    } catch (err) {
      console.error('Update email error:', err);
      toast.error('Terjadi kesalahan. Silakan coba lagi.');
    } finally {
      setIsEmailLoading(false);
    }
  };

  // ── Format Tanggal ────────────────────────────────────────
  const formattedLastSignIn = lastSignIn
    ? new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Jakarta',
      }).format(new Date(lastSignIn))
    : null;

  return (
    <div className="max-w-xl space-y-6">
      <div>
        <h1 className="text-2xl font-black text-gray-900">Pengaturan Akun</h1>
        <p className="text-sm text-gray-500 mt-0.5">Kelola keamanan dan informasi akun admin</p>
      </div>

      {/* ── Info Akun ──────────────────────────────────────── */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-4">
          <UserCircle className="h-5 w-5 text-orange-500" />
          <h2 className="text-base font-bold text-gray-900">Info Akun</h2>
        </div>
        <div className="space-y-3">
          <div>
            <p className="text-xs text-gray-500 uppercase tracking-wider">Email Aktif</p>
            <p className="text-sm font-medium text-gray-800 mt-0.5">{email}</p>
          </div>
          {formattedLastSignIn && (
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Login Terakhir</p>
              <p className="text-sm font-medium text-gray-800 mt-0.5">{formattedLastSignIn} WIB</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Ubah Password ──────────────────────────────────── */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <Lock className="h-5 w-5 text-orange-500" />
          <h2 className="text-base font-bold text-gray-900">Ubah Password</h2>
        </div>
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label htmlFor="new-password" className="block text-sm font-medium text-gray-700 mb-1.5">
              Password Baru <span className="text-red-500">*</span>
            </label>
            <input
              id="new-password"
              type="password"
              required
              placeholder="Minimal 8 karakter"
              value={pwForm.newPassword}
              onChange={(e) => {
                setPwForm((p) => ({ ...p, newPassword: e.target.value }));
                setPwError('');
              }}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          <div>
            <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700 mb-1.5">
              Konfirmasi Password Baru <span className="text-red-500">*</span>
            </label>
            <input
              id="confirm-password"
              type="password"
              required
              placeholder="Ulangi password baru"
              value={pwForm.confirmPassword}
              onChange={(e) => {
                setPwForm((p) => ({ ...p, confirmPassword: e.target.value }));
                setPwError('');
              }}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>

          {/* Inline validation error */}
          {pwError && (
            <p className="text-sm text-red-500 flex items-center gap-1.5">
              <span>⚠</span> {pwError}
            </p>
          )}

          <button
            type="submit"
            disabled={isPwLoading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {isPwLoading ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...</>
            ) : (
              <><Save className="h-4 w-4" /> Simpan Password</>
            )}
          </button>
        </form>
      </section>

      {/* ── Ubah Email ─────────────────────────────────────── */}
      <section className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center gap-2 mb-5">
          <Mail className="h-5 w-5 text-orange-500" />
          <h2 className="text-base font-bold text-gray-900">Ubah Email</h2>
        </div>
        <p className="text-xs text-gray-500 mb-4 leading-relaxed">
          Setelah submit, Supabase akan mengirim email konfirmasi ke alamat baru.
          Email tidak berubah sampai Anda mengklik tautan di email tersebut.
        </p>
        <form onSubmit={handleEmailSubmit} className="space-y-4">
          <div>
            <label htmlFor="new-email" className="block text-sm font-medium text-gray-700 mb-1.5">
              Email Baru <span className="text-red-500">*</span>
            </label>
            <input
              id="new-email"
              type="email"
              required
              placeholder="admin@contoh.com"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          <button
            type="submit"
            disabled={isEmailLoading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gray-800 px-6 py-3 text-sm font-bold text-white hover:bg-gray-900 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {isEmailLoading ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Mengirim...</>
            ) : (
              <><Mail className="h-4 w-4" /> Kirim Konfirmasi</>
            )}
          </button>
        </form>
      </section>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
