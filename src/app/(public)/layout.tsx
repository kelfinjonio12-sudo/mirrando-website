import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import WhatsAppFloatingButton from '@/components/ui/WhatsAppFloatingButton';
import { createClient } from '@/lib/supabase/server';

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: contactInfo } = await supabase
    .from('contact_info')
    .select('whatsapp')
    .eq('id', 1)
    .single();

  const whatsapp = (contactInfo as { whatsapp: string | null } | null)?.whatsapp ?? null;

  return (
    <>
      <Navbar />
      {children}
      <Footer />
      <WhatsAppFloatingButton whatsappNumber={whatsapp} />
    </>
  );
}
