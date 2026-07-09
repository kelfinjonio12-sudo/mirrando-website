import { ShoppingBag, Award, MessageSquare, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function AdminDashboardPage() {
  const supabase = await createClient();

  const [
    { count: productCount },
    { count: certCount },
    { count: messageCount },
    { count: unreadCount },
  ] = await Promise.all([
    supabase.from('products').select('*', { count: 'exact', head: true }),
    supabase.from('certifications').select('*', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }),
    supabase.from('contact_messages').select('*', { count: 'exact', head: true }).eq('is_read', false),
  ]);

  const stats = [
    {
      label: 'Total Produk',
      value: productCount ?? 0,
      icon: ShoppingBag,
      href: '/admin/produk',
      color: 'from-orange-500 to-amber-500',
      bg: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      label: 'Sertifikasi',
      value: certCount ?? 0,
      icon: Award,
      href: '/admin/sertifikasi',
      color: 'from-blue-500 to-indigo-500',
      bg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      label: 'Pesan Masuk',
      value: messageCount ?? 0,
      icon: MessageSquare,
      href: '/admin/pesan',
      color: 'from-emerald-500 to-teal-500',
      bg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
      badge: (unreadCount ?? 0) > 0 ? unreadCount ?? 0 : undefined,
    },
  ];

  const quickActions = [
    { label: 'Tambah Produk', href: '/admin/produk/new', icon: ShoppingBag },
    { label: 'Tambah Sertifikasi', href: '/admin/sertifikasi/new', icon: Award },
    { label: 'Edit Info Kontak', href: '/admin/kontak', icon: MessageSquare },
    { label: 'Lihat Pesan', href: '/admin/pesan', icon: TrendingUp },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-black text-gray-900">Selamat Datang 👋</h1>
        <p className="text-gray-500 mt-1">Kelola konten website Mirrando dari sini.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {stats.map((stat) => (
          <Link
            key={stat.label}
            href={stat.href}
            className="relative bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg transition-all hover:-translate-y-0.5 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${stat.bg}`}>
                <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
              </div>
              {stat.badge !== undefined && (
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
                  {stat.badge}
                </span>
              )}
            </div>
            <p className="text-3xl font-black text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500 mt-0.5">{stat.label}</p>
            <div className={`absolute bottom-0 left-0 right-0 h-1 rounded-b-2xl bg-gradient-to-r ${stat.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-base font-bold text-gray-700 mb-4">Aksi Cepat</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex flex-col items-center gap-2 rounded-2xl border border-gray-200 bg-white p-5 text-center hover:border-orange-300 hover:shadow-md transition-all"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50">
                <action.icon className="h-5 w-5 text-orange-600" />
              </div>
              <span className="text-xs font-semibold text-gray-700">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="rounded-2xl bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-100 p-6">
        <h3 className="font-bold text-orange-900 mb-2">💡 Tips</h3>
        <ul className="space-y-1 text-sm text-orange-800">
          <li>• Tambahkan produk dengan foto resolusi tinggi untuk tampilan terbaik</li>
          <li>• Pastikan link Shopee & TikTok Shop sudah aktif sebelum dipublikasikan</li>
          <li>• Update info kontak agar pelanggan mudah menghubungi Anda</li>
        </ul>
      </div>
    </div>
  );
}
