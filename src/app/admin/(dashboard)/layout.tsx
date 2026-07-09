import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import ClientLayout from './ClientLayout';

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Proteksi server-side lapis kedua (menjaga jika middleware ter-bypass)
  if (!user) {
    redirect('/admin/login');
  }

  return <ClientLayout>{children}</ClientLayout>;
}
