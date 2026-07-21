'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  ShoppingBag,
  Award,
  Phone,
  MessageSquare,
  LogOut,
  Menu,
  X,
  ChevronRight,
  Settings,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const navItems = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard, exact: true },
  { href: '/admin/produk', label: 'Produk', icon: ShoppingBag },
  { href: '/admin/sertifikasi', label: 'Sertifikasi', icon: Award },
  { href: '/admin/kontak', label: 'Info Kontak', icon: Phone },
  { href: '/admin/pesan', label: 'Pesan Masuk', icon: MessageSquare },
  { href: '/admin/pengaturan', label: 'Pengaturan', icon: Settings },
];

function Sidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);

  // Fetch unread count, re-run whenever pathname changes (admin navigation)
  useEffect(() => {
    const fetchUnreadCount = async () => {
      const supabase = createClient();
      const { count } = await supabase
        .from('contact_messages')
        .select('*', { count: 'exact', head: true })
        .eq('is_read', false);
      
      setUnreadCount(count ?? 0);
    };

    fetchUnreadCount();
  }, [pathname]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  return (
    <aside className="flex h-full flex-col bg-gray-900">
      {/* Brand */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-gray-700/50">
        <Image
          src="/logo.jpeg"
          alt="Mirrando Logo"
          width={36}
          height={36}
          className="rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-bold text-white leading-none">Mirrando</p>
          <p className="text-xs text-gray-400 mt-0.5">Admin Dashboard</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-auto text-gray-400 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = item.exact
            ? pathname === item.href
            : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/30'
                  : 'text-gray-400 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <item.icon className="h-4.5 w-4.5 flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              
              {/* Unread Badge for Pesan Masuk */}
              {item.href === '/admin/pesan' && unreadCount > 0 && (
                <span className="inline-flex h-5 items-center justify-center rounded-full bg-red-500 px-2 text-xs font-bold text-white">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}

              {isActive && item.href !== '/admin/pesan' && <ChevronRight className="h-4 w-4 opacity-70" />}
              {isActive && item.href === '/admin/pesan' && unreadCount === 0 && <ChevronRight className="h-4 w-4 opacity-70" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="px-3 py-4 border-t border-gray-700/50">
        <button
          onClick={handleLogout}
          disabled={isLoggingOut}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-gray-400 hover:bg-red-500/10 hover:text-red-400 transition-colors disabled:opacity-50"
        >
          <LogOut className="h-4 w-4 flex-shrink-0" />
          {isLoggingOut ? 'Keluar...' : 'Keluar'}
        </button>
      </div>
    </aside>
  );
}

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Get current page title
  const currentNav = navItems.find((item) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href)
  );

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Desktop Sidebar */}
      <div className="hidden lg:flex lg:w-64 lg:flex-shrink-0 h-full">
        <div className="w-full">
          <Sidebar />
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setIsMobileOpen(false)}
          />
          <div className="absolute left-0 top-0 bottom-0 w-64 shadow-2xl">
            <Sidebar onClose={() => setIsMobileOpen(false)} />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        {/* Top bar */}
        <header className="flex items-center gap-4 bg-white border-b border-gray-100 px-4 sm:px-6 h-16 flex-shrink-0">
          <button
            onClick={() => setIsMobileOpen(true)}
            className="lg:hidden rounded-lg p-2 text-gray-600 hover:bg-gray-100 transition-colors"
          >
            <Menu className="h-5 w-5" />
          </button>
          <h2 className="text-base font-bold text-gray-900">
            {currentNav?.label ?? 'Admin'}
          </h2>
          <div className="ml-auto flex items-center gap-2">
            <Link
              href="/"
              target="_blank"
              className="rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Lihat Website →
            </Link>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
