# Spesifikasi Tambahan — Batch Fitur (5 Item)

## 1. Loading Skeleton

### Tujuan
Saat data produk/sertifikasi sedang di-fetch, tampilkan skeleton (kotak abu-abu berkedip) alih-alih layar kosong/blank.

### Lokasi
- `src/app/(public)/produk/page.tsx` dan `ProdukClient.tsx` — skeleton untuk grid produk
- `src/app/(public)/produk/[slug]/page.tsx` — skeleton untuk detail produk
- `src/app/(public)/sertifikasi/page.tsx` — skeleton untuk grid sertifikasi

### Implementasi
- Buat komponen reusable: `src/components/ui/Skeleton.tsx` (kotak dengan animasi `animate-pulse` bawaan Tailwind, bentuk dasar yang bisa dipakai ulang dengan props `className` untuk atur ukuran)
- Buat juga `ProductCardSkeleton.tsx` yang meniru bentuk `ProductCard.tsx` asli (biar transisi loading→loaded tidak "lompat" drastis)
- Gunakan React `Suspense` boundary di server component yang fetch data, dengan `loading.tsx` khusus Next.js App Router untuk masing-masing route (`src/app/(public)/produk/loading.tsx`, `src/app/(public)/produk/[slug]/loading.tsx`, `src/app/(public)/sertifikasi/loading.tsx`) — ini pola native Next.js App Router, otomatis muncul saat data sedang di-fetch di server component.

---

## 2. Error Boundary & Halaman 404 Custom

### Tujuan
Kalau user buka URL produk yang tidak ada (`/produk/slug-ngasal`) atau terjadi error tak terduga, tampilkan halaman yang rapi sesuai branding Mirrando, bukan error default Next.js.

### Implementasi
1. **404 custom**: buat `src/app/not-found.tsx` — halaman dengan ilustrasi/emoji jeruk, teks "Halaman tidak ditemukan", tombol "Kembali ke Beranda"
2. **Produk tidak ditemukan spesifik**: di `src/app/(public)/produk/[slug]/page.tsx`, kalau query produk berdasarkan slug hasilnya kosong, panggil `notFound()` dari `next/navigation` (bukan cuma render pesan biasa) — ini akan otomatis pakai `not-found.tsx` di atas
3. **Error boundary umum**: buat `src/app/(public)/error.tsx` (client component, wajib ada `'use client'`) untuk menangkap error runtime tak terduga di halaman publik — tampilkan pesan "Terjadi kesalahan" + tombol "Coba lagi" (pakai fungsi `reset()` yang disediakan Next.js)
4. Style kedua halaman ini konsisten dengan branding (warna oranye/hijau, font Outfit yang sudah dipakai)

---

## 3. Tombol Share (Halaman Detail Produk)

### Tujuan
Mempermudah share produk ke WhatsApp/sosmed langsung dari halaman detail produk.

### Lokasi
`src/app/(public)/produk/[slug]/page.tsx` (atau client component terkait di dalamnya)

### Implementasi
- Buat komponen `src/components/ui/ShareButton.tsx`
- Cek dulu apakah browser support `navigator.share` (Web Share API — biasanya tersedia di mobile/browser modern): jika ya, panggil `navigator.share({ title, text, url })` saat tombol diklik (native share sheet akan muncul)
- Jika tidak didukung (fallback, biasanya desktop lama): tampilkan dropdown/menu kecil dengan link share manual ke WhatsApp (`https://wa.me/?text=...`) dan tombol "Copy Link"
- Style tombol: icon Share (dari lucide-react) + label singkat "Bagikan", ditempatkan dekat tombol "Beli di Shopee/TikTok" di halaman detail produk

---

## 4. Notifikasi Pesan Masuk (Admin Sidebar)

### Tujuan
Badge angka di menu "Pesan Masuk" pada sidebar admin, menunjukkan jumlah pesan yang belum dibaca (`is_read = false` di tabel `contact_messages` yang sudah ada).

### Lokasi
Sidebar admin (file layout/sidebar di dalam `src/app/admin/(dashboard)/layout.tsx` atau lokasi sidebar yang sudah ada)

### Implementasi
- Query count pesan dengan `is_read = false` dari tabel `contact_messages` (sudah ada, tidak perlu migration baru)
- Tampilkan sebagai badge merah kecil dengan angka di sebelah teks menu "Pesan Masuk" di sidebar, hanya muncul kalau count > 0
- Update otomatis: minimal saat sidebar re-render (navigasi antar halaman admin), tidak perlu realtime websocket untuk versi awal ini (supaya tetap simpel)

---

## 5. Export Data Pesan ke CSV/Excel

### Tujuan
Admin (Ibu Mirrando) bisa export semua pesan masuk ke file CSV untuk dibuka di Excel, untuk rekap manual.

### Lokasi
`src/app/admin/pesan/page.tsx` (halaman "Pesan Masuk" yang sudah ada)

### Implementasi
- Tambahkan tombol "Export ke CSV" di bagian atas halaman list pesan
- Saat diklik, ambil semua data dari tabel `contact_messages` (nama, email, pesan, tanggal, status dibaca/belum), convert ke format CSV di client-side (tidak perlu library besar, bisa manual generate string CSV dari array data yang sudah ada di halaman)
- Trigger download file otomatis dengan nama `pesan-mirrando-{tanggal}.csv`
- Pastikan karakter koma/newline di dalam teks pesan di-escape dengan benar (wrap value dalam tanda kutip ganda) supaya CSV tidak rusak
