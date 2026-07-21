'use client';

import { useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Optionally log the error to an error reporting service
    console.error('Unhandled runtime error:', error);
  }, [error]);

  return (
    <main className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-20 text-center">
      <div className="rounded-3xl border border-red-100 bg-red-50 p-12 shadow-sm max-w-lg w-full">
        <AlertCircle className="mx-auto h-16 w-16 text-red-500 mb-6" />
        <h2 className="text-3xl font-black text-gray-900 mb-4">Terjadi Kesalahan</h2>
        <p className="text-gray-600 mb-8 text-lg">
          Maaf, terjadi kesalahan teknis saat memuat halaman ini. Silakan coba lagi.
        </p>
        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center rounded-2xl bg-red-600 px-8 py-4 text-sm font-bold text-white transition-all hover:bg-red-700 hover:-translate-y-0.5 hover:shadow-lg"
        >
          Coba Lagi
        </button>
      </div>
    </main>
  );
}
