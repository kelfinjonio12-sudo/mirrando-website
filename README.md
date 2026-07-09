# Mirrando Website

[![Ask DeepWiki](https://devin.ai/assets/askdeepwiki.png)](https://deepwiki.com/kelfinjonio12-sudo/mirrando-website)

This repository contains the source code for the official company profile and product catalog website for **Mirrando**, a local business from Bangka Belitung, Indonesia, specializing in high-quality orange-based beverages and snacks.

The website serves as a digital showcase for Mirrando's products, highlights its official certifications to build consumer trust, and provides a secure admin dashboard for content management. This project was developed as part of PT Timah (Persero) Tbk's Corporate Social Responsibility (CSR) program to support the digitalization of local SMEs.

## Key Features

### Public Website
*   **Dynamic Product Catalog:** Browse products with search and category filtering (`minuman`, `camilan`).
*   **Detailed Product Pages:** View product descriptions, pricing, and direct links to purchase on Shopee and TikTok Shop.
*   **Certification Showcase:** Displays official BPOM, Halal MUI, and SNI certifications to build credibility.
*   **Company Information:** An "About Us" page detailing Mirrando's story, mission, and milestones.
*   **Contact Form & Info:** A functional contact form that saves messages to the database, alongside business contact details.
*   **SEO Optimized:** Fully server-rendered with dynamic metadata, `sitemap.ts`, and `robots.ts` for enhanced search engine visibility.

### Admin Dashboard
*   **Secure Authentication:** The `/admin` route is protected by Supabase Auth, with a dedicated login page.
*   **Product Management (CRUD):** A comprehensive interface to add, edit, and delete products, including details, images, external store links, and a "featured" flag.
*   **Certification Management (CRUD):** Manage certification details, descriptions, and logos.
*   **Contact Info Management:** A single page to easily update the business address, WhatsApp number, social media handles, and Google Maps embed URL.
*   **Message Inbox:** View and manage incoming messages from the public contact form.

## Tech Stack

| Category         | Technology                               |
| ---------------- | ---------------------------------------- |
| Framework        | [Next.js](https://nextjs.org/) 15 (App Router) |
| Language         | [TypeScript](https://www.typescriptlang.org/) |
| Database         | [Supabase](https://supabase.com/) (PostgreSQL) |
| Authentication   | Supabase Auth                            |
| File Storage     | Supabase Storage                         |
| Styling          | [Tailwind CSS](https://tailwindcss.com/) |
| Deployment       | [Vercel](https://vercel.com/)            |

## Getting Started

Follow these steps to set up and run the project locally.

### 1. Prerequisites
*   Node.js (v20.x or later)
*   npm, yarn, or pnpm
*   A Supabase account

### 2. Set up Supabase
1.  **Create a Project:** Go to the [Supabase website](https://supabase.com/) and create a new project.
2.  **Database Schema:** In your Supabase project dashboard, navigate to the **SQL Editor**. Copy the entire content of `supabase/schema.sql` from this repository and run it to create the necessary tables and row-level security policies.
3.  **Seed Data (Optional):** To populate the database with dummy content, run the content of `supabase/seed.sql` in the SQL Editor.
4.  **Storage Buckets:**
    *   Navigate to the **Storage** section in your dashboard.
    *   Create a new public bucket named `product-images`.
    *   Create another new public bucket named `certification-images`.

### 3. Configure Environment Variables
1.  Clone the repository:
    ```bash
    git clone https://github.com/kelfinjonio12-sudo/mirrando-website.git
    cd mirrando-website
    ```
2.  Create a `.env.local` file in the root of the project. Copy the contents below and replace the placeholder values with your Supabase project's API URL and Anon Key (found in `Project Settings > API`).
    ```env
    NEXT_PUBLIC_SUPABASE_URL="YOUR_SUPABASE_PROJECT_URL"
    NEXT_PUBLIC_SUPABASE_ANON_KEY="YOUR_SUPABASE_ANON_KEY"
    SUPABASE_SERVICE_ROLE_KEY="YOUR_SERVICE_ROLE_KEY"
    ```

### 4. Install Dependencies and Run
1.  Install the project dependencies:
    ```bash
    npm install
    ```
2.  Run the development server:
    ```bash
    npm run dev
    ```
3.  Open [http://localhost:3000](http://localhost:3000) in your browser to see the result.

### 5. Admin Access
To access the admin dashboard, you need to create an administrator user.
1.  In your Supabase project, go to the **Authentication** section.
2.  Add a new user with a valid email and a secure password.
3.  Navigate to `http://localhost:3000/admin/login` and use these credentials to log in.
