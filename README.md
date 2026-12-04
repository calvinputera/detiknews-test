# detiknews UI Engineer Assessment (Next.js App Router + TypeScript + Tailwind CSS v4)

Implementasi antarmuka portal berita **detiknews** yang mencakup halaman **Index (`/`)** dan halaman **Detail Berita (`/berita/[slug]`)** secara responsif beserta dukungan **Dark Mode**.

---

## Cara Menjalankan Proyek Secara Lokal

Pastikan sudah terpasang **Node.js >= 20** dan **npm**.

```bash
# 1. Instal seluruh dependensi
npm install

# 2. Jalankan development server (berjalan di port 3001 sesuai package.json)
npm run dev

# 3. Buka di browser
# http://localhost:3001
```

Perintah pemeriksaan kualitas kode & build produksi:

```bash
# Cek linting & aturan React Hooks / Next.js
npm run lint

# Build produksi (memverifikasi static prerendering & TypeScript)
npm run build

# Menjalankan hasil build produksi
npm run start
```

---

## Struktur Proyek

```text
├── app/
│   ├── globals.css              # Konfigurasi tema Tailwind CSS v4 (warna, tipografi, spacing, dark mode)
│   ├── layout.tsx               # Root layout, font Google, script anti-FOUC tema, Header & Footer
│   ├── page.tsx                 # Halaman Utama (Index) dengan Suspense boundary
│   ├── not-found.tsx            # Halaman fallback 404
│   └── berita/[slug]/page.tsx   # Halaman Detail Berita (static params + metadata dinamis)
├── components/
│   ├── ui/                      # Micro-components reusable (Button, Badge, Thumbnail, BrandLogo, ThemeToggle, dll.)
│   ├── layout/                  # SiteHeader, MenuDrawer, SearchBox, AuthButtons, Footer
│   ├── news/                    # Komponen domain halaman Index (Hero, Stories, Campaign, Feed, Populer, Tag)
│   └── article/                 # Komponen domain halaman Detail (ShareBar, SummaryBox, BodyReader, Comments, Related)
├── data/
│   └── news-data.json           # Sampel data JSON terstruktur (navigasi, berita, komentar, tag, video)
├── lib/
│   └── news.ts                  # Helper query data bersih & bertipe kuat (tanpa over-engineering)
└── types/
    └── news.ts                  # Definisi kontrak TypeScript untuk seluruh entitas berita
```

---
