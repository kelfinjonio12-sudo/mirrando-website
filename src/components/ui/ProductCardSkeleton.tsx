import Skeleton from './Skeleton';

export default function ProductCardSkeleton() {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100">
      {/* Image Skeleton */}
      <Skeleton className="aspect-[4/3] rounded-none w-full" />

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Category Badge Skeleton */}
        <Skeleton className="h-6 w-20 rounded-full" />

        {/* Name Skeleton */}
        <Skeleton className="mt-3 h-6 w-3/4" />
        <Skeleton className="mt-1.5 h-6 w-1/2" />

        {/* Description Skeleton */}
        <Skeleton className="mt-3 h-4 w-full" />
        <Skeleton className="mt-1.5 h-4 w-5/6" />

        {/* Price & Button Skeleton */}
        <div className="mt-auto pt-4 flex items-center justify-between">
          <Skeleton className="h-7 w-24" />
          <Skeleton className="h-8 w-28 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
