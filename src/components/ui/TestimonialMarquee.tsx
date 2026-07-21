import TestimonialCard, { type Testimonial } from './TestimonialCard';

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Dewi Anggraini',
    avatar: 'https://i.pravatar.cc/150?img=5',
    rating: 5,
    review: 'Sirupnya enak banget, rasa jeruknya asli dan tidak terlalu manis. Langsung pesan lagi untuk stok lebaran!',
    location: 'Jakarta',
  },
  {
    id: 2,
    name: 'Budi Santoso',
    avatar: 'https://i.pravatar.cc/150?img=12',
    rating: 5,
    review: 'Keripik jeruknya unik dan nagih. Belum pernah ketemu produk seperti ini sebelumnya. Recommended!',
    location: 'Surabaya',
  },
  {
    id: 3,
    name: 'Siti Rahma',
    avatar: 'https://i.pravatar.cc/150?img=20',
    rating: 5,
    review: 'Produknya bersertifikat halal dan BPOM, jadi tenang buat dikonsumsi keluarga. Rasanya juga enak!',
    location: 'Bandung',
  },
  {
    id: 4,
    name: 'Rendi Pratama',
    avatar: 'https://i.pravatar.cc/150?img=33',
    rating: 4,
    review: 'Sari buah jeruknya segar sekali, cocok buat takjil. Packagingnya juga rapi dan aman sampai.',
    location: 'Medan',
  },
  {
    id: 5,
    name: 'Aulia Firdaus',
    avatar: 'https://i.pravatar.cc/150?img=41',
    rating: 5,
    review: 'Mirrando jadi favorit keluarga kami sejak pertama coba. Anak-anak suka banget sama sirupnya!',
    location: 'Palembang',
  },
  {
    id: 6,
    name: 'Hendra Wijaya',
    avatar: 'https://i.pravatar.cc/150?img=55',
    rating: 5,
    review: 'Baru pertama coba tapi langsung jatuh cinta. Jeruk Bangkanya beneran kerasa, beda sama sirup pasaran.',
    location: 'Semarang',
  },
  {
    id: 7,
    name: 'Nurul Hidayah',
    avatar: 'https://i.pravatar.cc/150?img=9',
    rating: 5,
    review: 'Senang ada UMKM lokal Bangka yang produknya sekualitas ini. Sudah langganan pesan tiap bulan!',
    location: 'Bangka Belitung',
  },
  {
    id: 8,
    name: 'Agus Firmansyah',
    avatar: 'https://i.pravatar.cc/150?img=65',
    rating: 4,
    review: 'Pengirimannya cepat dan produknya tiba dalam kondisi sempurna. Sirupnya mantap buat campuran minuman segar.',
    location: 'Yogyakarta',
  },
  {
    id: 9,
    name: 'Rina Kusuma',
    avatar: 'https://i.pravatar.cc/150?img=16',
    rating: 5,
    review: 'Cocok banget dijadikan oleh-oleh khas Bangka! Teman-teman kantor langsung pesan setelah nyicip.',
    location: 'Jakarta Selatan',
  },
  {
    id: 10,
    name: 'Fandi Ahmad',
    avatar: 'https://i.pravatar.cc/150?img=48',
    rating: 5,
    review: 'Produk premium tapi harga terjangkau. Sudah coba hampir semua varian, semuanya enak!',
    location: 'Makassar',
  },
  {
    id: 11,
    name: 'Maya Putri',
    avatar: 'https://i.pravatar.cc/150?img=25',
    rating: 5,
    review: 'Sirup jeruk kunjinya beda banget dari yang lain, ada rasa khasnya tersendiri. Ini favorit saya!',
    location: 'Denpasar',
  },
  {
    id: 12,
    name: 'Wahyu Setiawan',
    avatar: 'https://i.pravatar.cc/150?img=60',
    rating: 5,
    review: 'Sudah rekomendasikan ke seluruh keluarga besar. Produk lokal yang patut dibanggakan dan terus didukung!',
    location: 'Surakarta',
  },
];

// Pisah jadi 2 baris — baris 1 indeks genap, baris 2 indeks ganjil
const row1 = testimonials.filter((_, i) => i % 2 === 0);
const row2 = testimonials.filter((_, i) => i % 2 !== 0);

function MarqueeRow({
  items,
  direction,
}: {
  items: Testimonial[];
  direction: 'left' | 'right';
}) {
  // Duplikasi array untuk seamless looping
  const doubled = [...items, ...items];
  const animClass = direction === 'right' ? 'animate-scroll-right' : 'animate-scroll-left';

  return (
    <div className="marquee-track overflow-hidden w-full">
      <div className={`flex gap-4 w-max ${animClass}`}>
        {doubled.map((t, idx) => (
          <TestimonialCard key={`${t.id}-${idx}`} testimonial={t} />
        ))}
      </div>
    </div>
  );
}

export default function TestimonialMarquee() {
  return (
    <section className="py-20 bg-gray-50 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-widest text-orange-500 mb-2">
          Testimoni Pelanggan
        </p>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
          Apa Kata Pelanggan Kami
        </h2>
        <p className="mt-3 text-gray-500 text-base">
          Testimoni asli dari pelanggan setia Mirrando
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <MarqueeRow items={row1} direction="right" />
        <MarqueeRow items={row2} direction="left" />
      </div>
    </section>
  );
}
