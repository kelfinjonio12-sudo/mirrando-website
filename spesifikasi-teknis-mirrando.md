# Spesifikasi Teknis — Website Mirrando

## 1. Ringkasan Proyek
Website profil & katalog produk untuk UMKM **Mirrando**, produsen minuman dan camilan berbahan jeruk, dengan sertifikasi BPOM, Halal, dan SNI. Website ini dibangun sebagai bagian dari program CSR PT Timah (Persero) Tbk untuk mitra UMKM.

Tujuan utama:
- Membangun kredibilitas & kepercayaan konsumen (showcase sertifikasi)
- Menjadi katalog produk digital
- Mengarahkan pengunjung ke toko online (Shopee/TikTok Shop)
- Memberi Mirrando kontrol penuh untuk update produk & konten via admin dashboard

## 2. Tech Stack
| Layer | Teknologi |
|---|---|
| Framework | Next.js 15 (App Router) |
| Bahasa | TypeScript |
| Styling | Tailwind CSS |
| Database | Supabase (PostgreSQL) |
| Auth | Supabase Auth (admin only) |
| Storage | Supabase Storage (gambar produk & sertifikat) |
| Hosting | Vercel (custom domain — domain sudah dimiliki, tinggal diarahkan via DNS) |
| Analytics | Vercel Analytics |
| Version Control | GitHub + Vercel GitHub Integration (auto-deploy) |

## 3. Struktur Halaman Publik

### 3.1 Beranda (`/`)
- Hero section: nama brand, tagline, CTA "Lihat Produk"
- Highlight produk unggulan (featured products)
- Section sertifikasi (badge BPOM/Halal/SNI)
- Section "Kenapa Mirrando" (value proposition singkat)
- CTA ke toko online

### 3.2 Tentang Kami (`/tentang`)
- Cerita/profil UMKM
- Foto proses produksi (jika tersedia)

### 3.3 Produk (`/produk`)
- Grid/list semua produk
- Filter berdasarkan kategori (minuman / camilan)
- Setiap card produk: gambar, nama, harga, kategori, tombol "Lihat Detail"

### 3.4 Detail Produk (`/produk/[slug]`)
- Galeri gambar produk
- Deskripsi lengkap
- Harga
- Badge sertifikasi yang relevan
- Tombol CTA: "Beli di Shopee" / "Beli di TikTok Shop" (link keluar, `target="_blank"`)

### 3.5 Sertifikasi (`/sertifikasi`)
- Display sertifikat BPOM, Halal, SNI (gambar/dokumen + deskripsi singkat masing-masing)

### 3.6 Kontak (`/kontak`)
- Form kontak sederhana (nama, email, pesan) — bisa kirim ke email atau simpan ke Supabase
- Info lokasi, nomor WhatsApp, link Instagram/TikTok
- Peta lokasi (opsional, embed Google Maps)

## 4. Admin Dashboard (Protected — `/admin`)

### 4.1 Autentikasi
- Login page (`/admin/login`) — Supabase Auth (email/password)
- Middleware Next.js untuk proteksi seluruh rute `/admin/*`
- Redirect ke login jika belum autentikasi

### 4.2 Dashboard Utama (`/admin`)
- Ringkasan jumlah produk, sertifikasi terdaftar

### 4.3 Kelola Produk (`/admin/produk`)
- List produk (tabel dengan search/filter)
- Create/Edit produk (form): nama, kategori, harga, deskripsi, upload gambar, link Shopee, link TikTok Shop, status featured (toggle)
- Delete produk (dengan ConfirmDialog)

### 4.4 Kelola Sertifikasi (`/admin/sertifikasi`)
- CRUD sertifikat: nama, upload gambar/dokumen, deskripsi

### 4.5 Kelola Info Kontak (`/admin/kontak`)
- Edit single-row data: alamat, WhatsApp, Instagram, TikTok, embed maps

## 5. Database Schema (Supabase / PostgreSQL)

```sql
-- Produk
create table products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text unique not null,
  category text not null check (category in ('minuman', 'camilan')),
  price numeric not null,
  description text,
  image_url text,
  shopee_link text,
  tiktok_link text,
  is_featured boolean default false,
  created_at timestamptz default now()
);

-- Sertifikasi
create table certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null, -- BPOM, Halal, SNI, dll
  image_url text,
  description text,
  created_at timestamptz default now()
);

-- Info Kontak (single row)
create table contact_info (
  id int primary key default 1,
  address text,
  whatsapp text,
  instagram text,
  tiktok text,
  maps_embed_url text,
  constraint single_row check (id = 1)
);

-- Pesan dari form kontak (opsional)
create table contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);
```

Row Level Security (RLS): aktifkan di semua tabel. Public bisa `SELECT` pada `products`, `certifications`, `contact_info`. Hanya authenticated admin yang bisa `INSERT/UPDATE/DELETE`.

## 6. Komponen UI yang Perlu Dibuat (reuse pola dari Desa Mapur)
- `ConfirmDialog` — konfirmasi sebelum delete
- `Toast` — notifikasi sukses/error
- `ImageUploadField` — upload gambar ke Supabase Storage dengan preview
- `ProductCard` — card produk untuk grid
- `CertificationBadge` — badge sertifikasi

## 7. SEO & Metadata
- Metadata per halaman via Next.js server component `layout.tsx` / `page.tsx`
- Open Graph tags untuk share di sosmed
- Custom favicon (SVG)
- Sitemap & robots.txt

## 8. Data yang Masih Perlu Dikonfirmasi ke Mirrando
- [ ] Daftar lengkap produk (nama, kategori, harga) + foto produk resolusi tinggi
- [ ] Link aktif toko online (Shopee & TikTok Shop)
- [ ] Salinan/scan sertifikat BPOM, Halal, SNI
- [ ] Foto profil usaha / proses produksi (untuk halaman Tentang Kami)
- [ ] Info kontak resmi (WhatsApp, alamat, sosmed)

## 9. Deployment
1. Push project ke GitHub repo baru
2. Connect repo ke Vercel
3. Setup environment variables (`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`)
4. Setelah domain sudah dimiliki: tambahkan custom domain di Vercel project settings → ikuti instruksi DNS (biasanya tambah CNAME atau A record di provider domain)
5. Aktifkan Vercel Analytics

## 10. Rekomendasi Model AI di Antigravity
- **Default:** Claude Sonnet — untuk generate komponen, CRUD, dan struktur project sehari-hari
- **Eskalasi:** Claude Opus — untuk keputusan arsitektur/schema database yang kompleks atau debugging error yang sulit
- **Alternatif native:** Gemini Pro — jika ingin integrasi paling smooth dengan Agent Manager Antigravity
- **Task ringan:** Gemini Flash — untuk perubahan kecil (typo, styling minor)
