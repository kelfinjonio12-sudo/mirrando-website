-- ============================================================
-- Seed Data Dummy — Website Mirrando
-- Jalankan setelah schema.sql berhasil dieksekusi
-- ============================================================

-- ─── Dummy Products ─────────────────────────────────────────
insert into products (name, slug, category, price, description, image_url, shopee_link, tiktok_link, is_featured) values
  (
    'Sirup Jeruk Mirrando 600ml',
    'sirup-jeruk-mirrando-600ml',
    'minuman',
    35000,
    'Sirup jeruk segar dari buah jeruk pilihan Bangka Belitung. Dibuat tanpa bahan pengawet berbahaya, cocok untuk keluarga. Tersedia dalam kemasan 600ml yang praktis.',
    null,
    'https://shopee.co.id',
    'https://tiktok.com',
    true
  ),
  (
    'Sirup Jeruk Mirrando 330ml',
    'sirup-jeruk-mirrando-330ml',
    'minuman',
    20000,
    'Versi mini dari Sirup Jeruk Mirrando, cocok untuk kebutuhan personal atau hadiah. Kemasan 330ml yang ringkas dan mudah dibawa.',
    null,
    'https://shopee.co.id',
    'https://tiktok.com',
    true
  ),
  (
    'Selai Jeruk Mirrando 200g',
    'selai-jeruk-mirrando-200g',
    'camilan',
    25000,
    'Selai jeruk premium dengan cita rasa manis-asam alami. Sempurna untuk olesan roti, topping kue, atau campuran minuman. Dibuat dari jeruk Bangka berkualitas tinggi.',
    null,
    'https://shopee.co.id',
    'https://tiktok.com',
    true
  ),
  (
    'Keripik Jeruk Mirrando 100g',
    'keripik-jeruk-mirrando-100g',
    'camilan',
    18000,
    'Camilan unik berbahan kulit jeruk yang diproses secara higienis. Renyah, gurih, dan kaya serat. Oleh-oleh khas Bangka yang wajib dicoba!',
    null,
    'https://shopee.co.id',
    'https://tiktok.com',
    false
  ),
  (
    'Minuman Sari Jeruk 250ml',
    'minuman-sari-jeruk-250ml',
    'minuman',
    8000,
    'Minuman sari jeruk siap minum tanpa pengawet. Segar dan menyehatkan, cocok sebagai minuman harian keluarga Anda.',
    null,
    'https://shopee.co.id',
    'https://tiktok.com',
    false
  ),
  (
    'Permen Jeruk Mirrando',
    'permen-jeruk-mirrando',
    'camilan',
    12000,
    'Permen jeruk dengan rasa autentik jeruk Bangka. Tanpa pewarna buatan, aman untuk anak-anak. Kemasan cantik cocok untuk oleh-oleh.',
    null,
    'https://shopee.co.id',
    'https://tiktok.com',
    false
  );

-- ─── Dummy Certifications ────────────────────────────────────
insert into certifications (name, description, sort_order) values
  (
    'BPOM',
    'Produk Mirrando telah mendapatkan izin edar dari Badan Pengawas Obat dan Makanan (BPOM) Republik Indonesia, menjamin keamanan dan kualitas produk sesuai standar nasional.',
    1
  ),
  (
    'Halal MUI',
    'Bersertifikat Halal dari Majelis Ulama Indonesia (MUI). Seluruh proses produksi, bahan baku, dan kemasan telah memenuhi standar kehalalan yang ketat.',
    2
  ),
  (
    'SNI',
    'Memenuhi Standar Nasional Indonesia (SNI) untuk produk makanan dan minuman, memastikan kualitas produk sesuai dengan regulasi yang berlaku di Indonesia.',
    3
  );

-- ─── Dummy Contact Info ──────────────────────────────────────
insert into contact_info (id, address, whatsapp, instagram, tiktok, maps_embed_url) values
  (
    1,
    'Jl. Contoh No. 123, Pangkalpinang, Kepulauan Bangka Belitung 33111',
    '6281234567890',
    'mirrando.id',
    'mirrando.id',
    null
  )
on conflict (id) do update set
  address = excluded.address,
  whatsapp = excluded.whatsapp,
  instagram = excluded.instagram,
  tiktok = excluded.tiktok,
  maps_embed_url = excluded.maps_embed_url;
