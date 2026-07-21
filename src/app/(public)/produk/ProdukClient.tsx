'use client';

import { useState, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, Filter, ShoppingBag } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import ProductCard from '@/components/ui/ProductCard';
import ProductCardSkeleton from '@/components/ui/ProductCardSkeleton';
import type { Product, ProductCategory } from '@/types/database';

const categories: { value: 'semua' | ProductCategory; label: string }[] = [
  { value: 'semua', label: 'Semua Produk' },
  { value: 'minuman', label: '🥤 Minuman' },
  { value: 'camilan', label: '🍊 Camilan' },
];

export default function ProdukClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialCategory = (searchParams.get('kategori') as ProductCategory) ?? 'semua';

  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<'semua' | ProductCategory>(initialCategory);

  useEffect(() => {
    const fetchProducts = async () => {
      setIsLoading(true);
      const supabase = createClient();
      let query = supabase.from('products').select('*').order('created_at', { ascending: false });
      if (activeCategory !== 'semua') {
        query = query.eq('category', activeCategory);
      }
      const { data } = await query;
      setProducts(data ?? []);
      setIsLoading(false);
    };
    fetchProducts();
  }, [activeCategory]);

  const handleCategoryChange = (cat: 'semua' | ProductCategory) => {
    setActiveCategory(cat);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === 'semua') {
      params.delete('kategori');
    } else {
      params.set('kategori', cat);
    }
    router.replace(`/produk?${params.toString()}`, { scroll: false });
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      {/* Search & Filter */}
      <div className="flex flex-col sm:flex-row gap-4 mb-10">
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="search"
            placeholder="Cari produk..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-white py-3 pl-11 pr-4 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>
        {/* Filter */}
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-gray-400 flex-shrink-0" />
          <div className="flex rounded-xl border border-gray-200 bg-white overflow-hidden">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => handleCategoryChange(cat.value)}
                className={`px-4 py-3 text-sm font-medium transition-colors ${
                  activeCategory === cat.value
                    ? 'bg-orange-500 text-white'
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Count */}
      {!isLoading && (
        <p className="text-sm text-gray-500 mb-6">
          Menampilkan <strong className="text-gray-900">{filtered.length}</strong> produk
          {search && ` untuk "${search}"`}
        </p>
      )}

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : filtered.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border-2 border-dashed border-gray-200 p-20 text-center">
          <ShoppingBag className="h-16 w-16 text-gray-300 mb-4" />
          <h3 className="text-lg font-semibold text-gray-500 mb-2">
            {search ? 'Produk tidak ditemukan' : 'Belum ada produk'}
          </h3>
          <p className="text-sm text-gray-400">
            {search
              ? `Tidak ada produk yang cocok dengan "${search}"`
              : 'Produk akan segera tersedia'}
          </p>
          {search && (
            <button
              onClick={() => setSearch('')}
              className="mt-4 text-sm text-orange-600 hover:text-orange-700 font-medium"
            >
              Hapus pencarian
            </button>
          )}
        </div>
      )}
    </>
  );
}
