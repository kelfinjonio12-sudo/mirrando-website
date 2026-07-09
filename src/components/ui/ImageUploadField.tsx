'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { Upload, X, ImageIcon, Loader2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface ImageUploadFieldProps {
  bucket: string;
  folder?: string;
  currentImageUrl?: string | null;
  onUploadComplete: (url: string) => void;
  onRemove?: () => void;
  label?: string;
  accept?: string;
}

export default function ImageUploadField({
  bucket,
  folder = '',
  currentImageUrl,
  onUploadComplete,
  onRemove,
  label = 'Upload Gambar',
  accept = 'image/*',
}: ImageUploadFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(currentImageUrl ?? null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validasi ukuran (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran file maksimal 5MB');
      return;
    }

    setError(null);
    setIsUploading(true);

    // Preview lokal
    const objectUrl = URL.createObjectURL(file);
    setPreview(objectUrl);

    try {
      const supabase = createClient();
      const ext = file.name.split('.').pop();
      const fileName = `${folder ? folder + '/' : ''}${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from(bucket)
        .upload(fileName, file, { upsert: true });

      if (uploadError) throw uploadError;

      const { data } = supabase.storage.from(bucket).getPublicUrl(fileName);
      onUploadComplete(data.publicUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload gagal');
      setPreview(currentImageUrl ?? null);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleRemove = () => {
    setPreview(null);
    onRemove?.();
  };

  return (
    <div className="space-y-2">
      {label && (
        <label className="block text-sm font-medium text-gray-700">{label}</label>
      )}

      {preview ? (
        <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-gray-200 bg-gray-50 group">
          <Image
            src={preview}
            alt="Preview"
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
          {/* Overlay actions */}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="rounded-lg bg-white/90 px-3 py-2 text-sm font-medium text-gray-700 hover:bg-white transition-colors flex items-center gap-1.5"
            >
              {isUploading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Upload className="h-4 w-4" />
              )}
              Ganti
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="rounded-lg bg-red-600/90 px-3 py-2 text-sm font-medium text-white hover:bg-red-600 transition-colors flex items-center gap-1.5"
            >
              <X className="h-4 w-4" />
              Hapus
            </button>
          </div>
          {isUploading && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
              <div className="flex flex-col items-center gap-2 text-white">
                <Loader2 className="h-8 w-8 animate-spin" />
                <span className="text-sm">Mengunggah...</span>
              </div>
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={isUploading}
          className="w-full flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center hover:border-orange-400 hover:bg-orange-50/30 transition-colors disabled:opacity-50"
        >
          {isUploading ? (
            <Loader2 className="h-10 w-10 animate-spin text-orange-500" />
          ) : (
            <ImageIcon className="h-10 w-10 text-gray-400" />
          )}
          <div>
            <p className="text-sm font-medium text-gray-700">
              {isUploading ? 'Mengunggah...' : 'Klik untuk upload gambar'}
            </p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG, WEBP — Maks 5MB</p>
          </div>
        </button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        onChange={handleFileChange}
        className="hidden"
      />

      {error && (
        <p className="text-sm text-red-600 flex items-center gap-1">
          <X className="h-3.5 w-3.5" /> {error}
        </p>
      )}
    </div>
  );
}
