import Link from 'next/link';
import Image from 'next/image';
import { ShoppingBag, Tag } from 'lucide-react';
import type { Product } from '@/types/database';

interface ProductCardProps {
  product: Product;
}

function formatPrice(price: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

const categoryLabel: Record<string, string> = {
  minuman: 'Minuman',
  camilan: 'Camilan',
};

const categoryColor: Record<string, string> = {
  minuman: 'bg-sky-100 text-sky-700',
  camilan: 'bg-amber-100 text-amber-700',
};

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/produk/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-orange-50 to-amber-50">
        {product.image_url ? (
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center">
            <ShoppingBag className="h-16 w-16 text-orange-200" />
          </div>
        )}
        {/* Featured badge */}
        {product.is_featured && (
          <div className="absolute top-3 left-3 rounded-full bg-orange-500 px-2.5 py-1 text-xs font-semibold text-white shadow-md">
            ⭐ Unggulan
          </div>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        {/* Category */}
        <span
          className={`inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${
            categoryColor[product.category] ?? 'bg-gray-100 text-gray-600'
          }`}
        >
          <Tag className="h-3 w-3" />
          {categoryLabel[product.category] ?? product.category}
        </span>

        {/* Name */}
        <h3 className="mt-2 text-base font-semibold text-gray-900 leading-snug group-hover:text-orange-600 transition-colors line-clamp-2">
          {product.name}
        </h3>

        {/* Description */}
        {product.description && (
          <p className="mt-1.5 text-sm text-gray-500 line-clamp-2 flex-1">
            {product.description}
          </p>
        )}

        {/* Price */}
        <div className="mt-4 flex items-center justify-between">
          <span className="text-lg font-bold text-orange-600">
            {formatPrice(product.price)}
          </span>
          <span className="rounded-lg bg-orange-50 px-3 py-1.5 text-xs font-medium text-orange-700 group-hover:bg-orange-600 group-hover:text-white transition-colors">
            Lihat Detail →
          </span>
        </div>
      </div>
    </Link>
  );
}
