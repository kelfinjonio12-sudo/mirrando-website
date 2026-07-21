// ============================================================
// TypeScript Types untuk Database Supabase — Mirrando
// ============================================================

export type ProductCategory = 'minuman' | 'camilan';

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  description: string | null;
  image_url: string | null;
  shopee_link: string | null;
  tiktok_link: string | null;
  is_featured: boolean;
  created_at: string;
}

export interface Certification {
  id: string;
  name: string;
  image_url: string | null;
  description: string | null;
  sort_order: number;
  created_at: string;
}

export interface ContactInfo {
  id: number;
  address: string | null;
  whatsapp: string | null;
  instagram: string | null;
  tiktok: string | null;
  maps_embed_url: string | null;
  about_photo_url: string | null;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

// ─── Supabase Database type (matches GenericSchema format) ───
export type Database = {
  public: {
    Tables: {
      products: {
        Row: Product;
        Insert: Omit<Product, 'id' | 'created_at'> & { id?: string; created_at?: string };
        Update: Partial<Omit<Product, 'id' | 'created_at'>>;
        Relationships: [];
      };
      certifications: {
        Row: Certification;
        Insert: Omit<Certification, 'id' | 'created_at'> & { id?: string; created_at?: string };
        Update: Partial<Omit<Certification, 'id' | 'created_at'>>;
        Relationships: [];
      };
      contact_info: {
        Row: ContactInfo;
        Insert: ContactInfo;
        Update: Partial<Omit<ContactInfo, 'id'>>;
        Relationships: [];
      };
      contact_messages: {
        Row: ContactMessage;
        Insert: Omit<ContactMessage, 'id' | 'created_at' | 'is_read'> & {
          id?: string;
          created_at?: string;
          is_read?: boolean;
        };
        Update: Partial<Omit<ContactMessage, 'id' | 'created_at'>>;
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

// ─── Form types ───────────────────────────────────────────────
export type ProductFormData = {
  name: string;
  slug: string;
  category: ProductCategory;
  price: number;
  description: string;
  image_url: string;
  shopee_link: string;
  tiktok_link: string;
  is_featured: boolean;
};

export type CertificationFormData = {
  name: string;
  description: string;
  image_url: string;
  sort_order: number;
};

export type ContactMessageFormData = {
  name: string;
  email: string;
  message: string;
};

