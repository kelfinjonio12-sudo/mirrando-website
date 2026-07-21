import Skeleton from '@/components/ui/Skeleton';

export default function LoadingSertifikasi() {
  return (
    <main className="pt-16">
      {/* Header Skeleton */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50/50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <Skeleton className="h-14 w-14 rounded-2xl" />
            <div className="flex-1">
              <Skeleton className="h-4 w-32 rounded-full mb-4" />
              <Skeleton className="h-12 w-64 max-w-full rounded mb-4" />
              <Skeleton className="h-6 w-96 max-w-full rounded" />
            </div>
          </div>
        </div>
      </section>

      {/* Certifications Grid Skeleton */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex flex-col rounded-3xl border border-gray-100 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <Skeleton className="h-16 w-16 rounded-2xl" />
                  <div className="flex-1">
                    <Skeleton className="h-5 w-3/4 mb-2 rounded" />
                    <Skeleton className="h-4 w-1/2 rounded" />
                  </div>
                </div>
                <Skeleton className="h-4 w-full rounded mb-2" />
                <Skeleton className="h-4 w-5/6 rounded" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
