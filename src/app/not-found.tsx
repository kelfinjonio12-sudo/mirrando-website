import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 py-20 text-center">
      <div className="rounded-3xl border border-gray-100 bg-white p-12 shadow-sm max-w-lg w-full">
        <div className="text-8xl mb-6">🍊</div>
        <h1 className="text-3xl font-black text-gray-900 mb-4">404 - Halaman Tidak Ditemukan</h1>
        <p className="text-gray-500 mb-8 text-lg">
          Maaf, halaman atau produk yang Anda cari sepertinya tidak ada atau telah dipindahkan.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center rounded-2xl bg-orange-500 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-orange-600 hover:-translate-y-0.5 hover:shadow-lg"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </main>
  );
}
