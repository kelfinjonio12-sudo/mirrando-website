'use client';

import { useState } from 'react';
import { MapPin, Phone, Send, CheckCircle, Loader2 } from 'lucide-react';
import type { ContactInfo } from '@/types/database';

interface KontakClientProps {
  contactInfo: ContactInfo | null;
}

export default function KontakClient({ contactInfo }: KontakClientProps) {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? 'Gagal mengirim pesan');
      }

      setIsSuccess(true);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setIsSubmitting(false);
    }
  };

  const whatsappUrl = contactInfo?.whatsapp
    ? `https://wa.me/${contactInfo.whatsapp}`
    : null;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
      {/* Contact Form */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
        <h2 className="text-2xl font-black text-gray-900 mb-2">Kirim Pesan</h2>
        <p className="text-gray-500 text-sm mb-8">
          Isi form di bawah dan kami akan membalas sesegera mungkin.
        </p>

        {isSuccess ? (
          <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Pesan Terkirim!</h3>
            <p className="text-gray-500 text-sm mb-6">
              Terima kasih! Kami akan menghubungi Anda segera.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="text-sm text-orange-600 hover:text-orange-700 font-medium"
            >
              Kirim pesan lain
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="contact-name" className="block text-sm font-medium text-gray-700 mb-1.5">
                Nama Lengkap
              </label>
              <input
                id="contact-name"
                type="text"
                required
                placeholder="Nama Anda"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-sm font-medium text-gray-700 mb-1.5">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                placeholder="email@contoh.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
              />
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-sm font-medium text-gray-700 mb-1.5">
                Pesan
              </label>
              <textarea
                id="contact-message"
                required
                rows={5}
                placeholder="Tulis pesan Anda di sini..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition resize-none"
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 rounded-xl px-4 py-3">{error}</p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 px-6 py-3.5 text-sm font-bold text-white shadow-md shadow-orange-200 hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed transition-all hover:-translate-y-0.5"
            >
              {isSubmitting ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> Mengirim...</>
              ) : (
                <><Send className="h-4 w-4" /> Kirim Pesan</>
              )}
            </button>
          </form>
        )}
      </div>

      {/* Contact Info */}
      <div className="flex flex-col gap-6">
        {/* Info Cards */}
        {contactInfo?.address && (
          <div className="bg-white rounded-2xl border border-gray-100 p-6 flex items-start gap-4">
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-orange-100">
              <MapPin className="h-5 w-5 text-orange-600" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Alamat</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{contactInfo.address}</p>
            </div>
          </div>
        )}

        {contactInfo?.whatsapp && (
          <a
            href={whatsappUrl ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl border border-gray-100 p-6 flex items-start gap-4 hover:border-green-300 hover:shadow-md transition-all group"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-green-100 group-hover:bg-green-500 transition-colors">
              <Phone className="h-5 w-5 text-green-600 group-hover:text-white transition-colors" />
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">WhatsApp</h3>
              <p className="text-sm text-green-600 font-medium">+{contactInfo.whatsapp}</p>
              <p className="text-xs text-gray-400 mt-0.5">Klik untuk chat langsung</p>
            </div>
          </a>
        )}

        {contactInfo?.instagram && (
          <a
            href={`https://instagram.com/${contactInfo.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl border border-gray-100 p-6 flex items-start gap-4 hover:border-pink-300 hover:shadow-md transition-all group"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-pink-100 group-hover:bg-pink-500 transition-colors">
              <svg className="h-5 w-5 text-pink-600 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">Instagram</h3>
              <p className="text-sm text-pink-600 font-medium">@{contactInfo.instagram}</p>
            </div>
          </a>
        )}

        {contactInfo?.tiktok && (
          <a
            href={`https://tiktok.com/@${contactInfo.tiktok}`}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white rounded-2xl border border-gray-100 p-6 flex items-start gap-4 hover:border-gray-400 hover:shadow-md transition-all group"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-gray-100 group-hover:bg-gray-900 transition-colors">
              <svg className="h-5 w-5 text-gray-700 group-hover:text-white transition-colors" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.78 1.52V6.76a4.85 4.85 0 01-1.01-.07z" />
              </svg>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 mb-1">TikTok</h3>
              <p className="text-sm text-gray-700 font-medium">@{contactInfo.tiktok}</p>
            </div>
          </a>
        )}

        {/* Maps Embed */}
        {contactInfo?.maps_embed_url && (
          <div className="rounded-2xl overflow-hidden border border-gray-200 aspect-[4/3]">
            <iframe
              src={contactInfo.maps_embed_url}
              className="w-full h-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Lokasi Mirrando"
            />
          </div>
        )}

        {/* Fallback if no contact info */}
        {!contactInfo && (
          <div className="rounded-2xl border-2 border-dashed border-gray-200 p-12 text-center">
            <p className="text-gray-400">Info kontak akan segera tersedia</p>
          </div>
        )}
      </div>
    </div>
  );
}
