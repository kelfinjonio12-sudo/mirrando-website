'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Save, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import ImageUploadField from '@/components/ui/ImageUploadField';
import ToastContainer from '@/components/ui/Toast';
import { useToast } from '@/hooks/useToast';
import type { ProductCategory } from '@/types/database';

interface Props {
  params: Promise<{ id: string }>;
}

function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim();
}

export default function ProdukFormPage({ params }: Props) {
  const router = useRouter();
  const { toasts, toast, removeToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetching, setIsFetching] = useState(false);
  const [productId, setProductId] = useState<string | null>(null);

  const [form, setForm] = useState({
    name: '',
    slug: '',
    category: 'minuman' as ProductCategory,
    price: '',
    description: '',
    image_url: '',
    shopee_link: '',
    tiktok_link: '',
    is_featured: false,
  });

  const fetchProduct = useCallback(async (id: string) => {
    setIsFetching(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single();

      if (error || !data) {
        toast.error('Produk tidak ditemukan');
        router.push('/admin/produk');
        return;
      }

      setForm({
        name: data.name,
        slug: data.slug,
        category: data.category,
        price: String(data.price),
        description: data.description ?? '',
        image_url: data.image_url ?? '',
        shopee_link: data.shopee_link ?? '',
        tiktok_link: data.tiktok_link ?? '',
        is_featured: data.is_featured,
      });
    } catch (error) {
      console.error('Fetch product error:', error);
      toast.error('Terjadi kesalahan jaringan');
      router.push('/admin/produk');
    } finally {
      setIsFetching(false);
    }
  }, [router, toast]);

  useEffect(() => {
    params.then(({ id }) => {
      setProductId(id);
      if (id !== 'new') {
        fetchProduct(id);
      }
    });
  }, [params, fetchProduct]);

  const isNew = productId === 'new';

  const handleNameChange = (name: string) => {
    setForm((prev) => ({
      ...prev,
      name,
      // Auto-generate slug only on create
      ...(isNew ? { slug: generateSlug(name) } : {}),
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const supabase = createClient();
    const payload = {
      name: form.name,
      slug: form.slug,
      category: form.category,
      price: parseFloat(form.price),
      description: form.description || null,
      image_url: form.image_url || null,
      shopee_link: form.shopee_link || null,
      tiktok_link: form.tiktok_link || null,
      is_featured: form.is_featured,
    };

    let error;
    if (isNew) {
      ({ error } = await supabase.from('products').insert(payload));
    } else {
      ({ error } = await supabase.from('products').update(payload).eq('id', productId!));
    }

    if (error) {
      toast.error(error.message.includes('unique') ? 'Slug sudah digunakan, coba yang lain' : 'Gagal menyimpan produk');
      setIsLoading(false);
    } else {
      toast.success(isNew ? 'Produk berhasil ditambahkan!' : 'Produk berhasil diperbarui!');
      setTimeout(() => router.push('/admin/produk'), 1000);
    }
  };

  if (isFetching) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="h-8 w-8 animate-spin text-orange-500" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/admin/produk"
          className="rounded-xl border border-gray-200 bg-white p-2 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>
        <div>
          <h1 className="text-xl font-black text-gray-900">
            {isNew ? 'Tambah Produk' : 'Edit Produk'}
          </h1>
          <p className="text-sm text-gray-500">
            {isNew ? 'Isi detail produk baru' : 'Perbarui informasi produk'}
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 space-y-6">
        {/* Nama */}
        <div>
          <label htmlFor="prod-name" className="block text-sm font-medium text-gray-700 mb-1.5">
            Nama Produk <span className="text-red-500">*</span>
          </label>
          <input
            id="prod-name"
            type="text"
            required
            placeholder="cth. Sirup Jeruk Mirrando 600ml"
            value={form.name}
            onChange={(e) => handleNameChange(e.target.value)}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        {/* Slug */}
        <div>
          <label htmlFor="prod-slug" className="block text-sm font-medium text-gray-700 mb-1.5">
            Slug (URL) <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center rounded-xl border border-gray-200 overflow-hidden focus-within:border-orange-400 focus-within:ring-2 focus-within:ring-orange-100 transition">
            <span className="px-3 py-3 bg-gray-50 text-xs text-gray-400 border-r border-gray-200 whitespace-nowrap">
              /produk/
            </span>
            <input
              id="prod-slug"
              type="text"
              required
              placeholder="sirup-jeruk-600ml"
              value={form.slug}
              onChange={(e) => setForm({ ...form, slug: e.target.value })}
              className="flex-1 px-3 py-3 text-sm outline-none bg-transparent"
            />
          </div>
        </div>

        {/* Kategori + Harga */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="prod-category" className="block text-sm font-medium text-gray-700 mb-1.5">
              Kategori <span className="text-red-500">*</span>
            </label>
            <select
              id="prod-category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value as ProductCategory })}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition bg-white"
            >
              <option value="minuman">Minuman</option>
              <option value="camilan">Camilan</option>
            </select>
          </div>
          <div>
            <label htmlFor="prod-price" className="block text-sm font-medium text-gray-700 mb-1.5">
              Harga (Rp) <span className="text-red-500">*</span>
            </label>
            <input
              id="prod-price"
              type="number"
              required
              min="0"
              placeholder="35000"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
        </div>

        {/* Deskripsi */}
        <div>
          <label htmlFor="prod-desc" className="block text-sm font-medium text-gray-700 mb-1.5">
            Deskripsi
          </label>
          <textarea
            id="prod-desc"
            rows={4}
            placeholder="Deskripsi produk..."
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition resize-none"
          />
        </div>

        {/* Image Upload */}
        <ImageUploadField
          bucket="product-images"
          folder="products"
          currentImageUrl={form.image_url || null}
          onUploadComplete={(url) => setForm({ ...form, image_url: url })}
          onRemove={() => setForm({ ...form, image_url: '' })}
          label="Foto Produk"
        />

        {/* Shopee Link */}
        <div>
          <label htmlFor="prod-shopee" className="block text-sm font-medium text-gray-700 mb-1.5">
            Link Shopee
          </label>
          <input
            id="prod-shopee"
            type="url"
            placeholder="https://shopee.co.id/product/..."
            value={form.shopee_link}
            onChange={(e) => setForm({ ...form, shopee_link: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        {/* TikTok Link */}
        <div>
          <label htmlFor="prod-tiktok" className="block text-sm font-medium text-gray-700 mb-1.5">
            Link TikTok Shop
          </label>
          <input
            id="prod-tiktok"
            type="url"
            placeholder="https://tiktok.com/..."
            value={form.tiktok_link}
            onChange={(e) => setForm({ ...form, tiktok_link: e.target.value })}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm placeholder-gray-400 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100 transition"
          />
        </div>

        {/* Is Featured */}
        <div className="flex items-center gap-3 rounded-xl bg-amber-50 border border-amber-100 px-4 py-3.5">
          <input
            id="prod-featured"
            type="checkbox"
            checked={form.is_featured}
            onChange={(e) => setForm({ ...form, is_featured: e.target.checked })}
            className="h-4 w-4 rounded accent-orange-500"
          />
          <label htmlFor="prod-featured" className="text-sm font-medium text-amber-900 cursor-pointer select-none">
            ⭐ Tampilkan sebagai produk unggulan di beranda
          </label>
        </div>

        {/* Submit */}
        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
          >
            {isLoading ? (
              <><Loader2 className="h-4 w-4 animate-spin" /> Menyimpan...</>
            ) : (
              <><Save className="h-4 w-4" /> Simpan Produk</>
            )}
          </button>
          <Link
            href="/admin/produk"
            className="rounded-xl border border-gray-200 px-6 py-3 text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors"
          >
            Batal
          </Link>
        </div>
      </form>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
