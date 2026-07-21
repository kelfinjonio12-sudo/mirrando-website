import ProductCardSkeleton from '@/components/ui/ProductCardSkeleton';

export default function LoadingProduk() {
  return (
    <main className="pt-16">
      {/* Header Skeleton */}
      <section className="bg-gradient-to-br from-orange-50 to-amber-50/50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="h-4 w-32 bg-orange-200 rounded animate-pulse mb-3" />
          <div className="h-12 w-64 bg-gray-300 rounded animate-pulse" />
          <div className="mt-4 h-6 w-96 max-w-full bg-gray-200 rounded animate-pulse" />
        </div>
      </section>

      {/* Grid Skeleton */}
      <section className="py-12 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            {/* Search Skeleton */}
            <div className="h-12 w-full flex-1 bg-gray-200 rounded-xl animate-pulse" />
            {/* Filter Skeleton */}
            <div className="h-12 w-full sm:w-64 bg-gray-200 rounded-xl animate-pulse" />
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
