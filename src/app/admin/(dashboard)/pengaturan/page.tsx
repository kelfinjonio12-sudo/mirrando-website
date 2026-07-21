import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import PengaturanClient from './PengaturanClient';

export const metadata: Metadata = {
  title: 'Pengaturan Akun — Mirrando Admin',
};

export default async function PengaturanPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // Lapis kedua proteksi server-side
  if (!user) {
    redirect('/admin/login');
  }

  const email = user.email ?? '';
  const lastSignIn = user.last_sign_in_at ?? null;

  return (
    <PengaturanClient email={email} lastSignIn={lastSignIn} />
  );
}
