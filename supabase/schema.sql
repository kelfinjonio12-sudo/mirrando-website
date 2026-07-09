-- ============================================================
-- Schema Supabase — Website Mirrando
-- Jalankan file ini di SQL Editor Supabase Anda
-- ============================================================

-- ─── Tabel Products ────────────────────────────────────────
create table if not exists products (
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

-- ─── Tabel Certifications ──────────────────────────────────
create table if not exists certifications (
  id uuid primary key default gen_random_uuid(),
  name text not null,        -- BPOM, Halal, SNI, dll
  image_url text,
  description text,
  sort_order int default 0,
  created_at timestamptz default now()
);

-- ─── Tabel Contact Info (single row) ───────────────────────
create table if not exists contact_info (
  id int primary key default 1,
  address text,
  whatsapp text,
  instagram text,
  tiktok text,
  maps_embed_url text,
  constraint single_row check (id = 1)
);

-- ─── Tabel Contact Messages ────────────────────────────────
create table if not exists contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean default false,
  created_at timestamptz default now()
);

-- ============================================================
-- Row Level Security (RLS)
-- ============================================================

alter table products enable row level security;
alter table certifications enable row level security;
alter table contact_info enable row level security;
alter table contact_messages enable row level security;

-- ─── Products: public SELECT, authenticated manage ──────────
create policy "Public can view products"
  on products for select
  to anon, authenticated
  using (true);

create policy "Authenticated can insert products"
  on products for insert
  to authenticated
  with check (true);

create policy "Authenticated can update products"
  on products for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated can delete products"
  on products for delete
  to authenticated
  using (true);

-- ─── Certifications: public SELECT, authenticated manage ────
create policy "Public can view certifications"
  on certifications for select
  to anon, authenticated
  using (true);

create policy "Authenticated can insert certifications"
  on certifications for insert
  to authenticated
  with check (true);

create policy "Authenticated can update certifications"
  on certifications for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated can delete certifications"
  on certifications for delete
  to authenticated
  using (true);

-- ─── Contact Info: public SELECT, authenticated manage ──────
create policy "Public can view contact_info"
  on contact_info for select
  to anon, authenticated
  using (true);

create policy "Authenticated can insert contact_info"
  on contact_info for insert
  to authenticated
  with check (true);

create policy "Authenticated can update contact_info"
  on contact_info for update
  to authenticated
  using (true)
  with check (true);

-- ─── Contact Messages: public INSERT, authenticated SELECT ──
create policy "Public can submit contact messages"
  on contact_messages for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated can view contact messages"
  on contact_messages for select
  to authenticated
  using (true);

create policy "Authenticated can update contact messages"
  on contact_messages for update
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated can delete contact messages"
  on contact_messages for delete
  to authenticated
  using (true);

-- ─── Supabase Storage Buckets ───────────────────────────────
-- Jalankan perintah ini di SQL Editor atau via dashboard Storage:
-- insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
-- insert into storage.buckets (id, name, public) values ('certification-images', 'certification-images', true);

-- Storage policies untuk product-images
-- create policy "Public read product images"
--   on storage.objects for select
--   using (bucket_id = 'product-images');
-- create policy "Authenticated upload product images"
--   on storage.objects for insert
--   to authenticated
--   with check (bucket_id = 'product-images');
-- create policy "Authenticated delete product images"
--   on storage.objects for delete
--   to authenticated
--   using (bucket_id = 'product-images');
