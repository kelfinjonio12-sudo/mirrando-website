import Skeleton from '@/components/ui/Skeleton';

export default function LoadingProductDetail() {
  return (
    <main className="pt-16 pb-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          
          {/* Left Column - Image */}
          <div className="relative aspect-square w-full max-w-xl mx-auto rounded-3xl overflow-hidden">
            <Skeleton className="absolute inset-0 w-full h-full rounded-3xl" />
          </div>

          {/* Right Column - Content */}
          <div className="flex flex-col pt-4 sm:pt-10">
            <Skeleton className="h-6 w-24 rounded-full mb-4" />
            <Skeleton className="h-10 sm:h-12 w-3/4 mb-4" />
            <Skeleton className="h-8 w-32 mb-8" />
            
            {/* Description */}
            <div className="space-y-3 mb-10">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-11/12" />
              <Skeleton className="h-4 w-10/12" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-4/5" />
            </div>

            {/* Certifications Box */}
            <Skeleton className="h-24 w-full rounded-2xl mb-10" />

            {/* CTA Buttons */}
            <div className="mt-auto flex flex-col sm:flex-row gap-4">
              <Skeleton className="h-14 flex-1 rounded-2xl" />
              <Skeleton className="h-14 flex-1 rounded-2xl" />
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
