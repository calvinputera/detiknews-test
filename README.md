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

## Fitur & Bagian yang Sudah Selesai

1. **Konfigurasi Tema & Dark Mode (Tailwind CSS v4)**
   - Seluruh warna semantik, skala tipografi (`text-display`, `text-headline-*`, `text-body*`, `text-caption`, `text-micro`), lebar kontainer (`max-w-site`), jarak (`gap-panel`, `p-card`, `gap-section`), radius, dan rasio thumbnail didaftarkan pada `@theme inline` di [app/globals.css](app/globals.css).
   - Mendukung **Light Mode** dan **Dark Mode** melalui `data-theme` serta skrip inisialisasi di `<head>` agar bebas kedipan (_zero-FOUC_).
2. **Halaman Utama / Index (`/`)**
   - Top bar dengan button **MENU** (membuka _Mega Menu Drawer_ kategori berita, kanal daerah, dan layanan), komponen **Cari Berita** (menampilkan daftar _Yang sedang ramai dicari_, _Promoted_, dan riwayat pencarian lokal), tombol `Daftar detikID` / `Masuk` (dialog demo), dan pengalih tema.
   - Navbar biru gradasi beserta sub-navbar, serta strip kanal & topik horizontal yang dapat responsive pada layar Mobile.
   - Grid 5 kartu sorotan atas (Desktop), **Hero Headline** lengkap dengan sub-berita sorotan (atau blok biru kontras di Mobile), strip **20Detik Video Stories**, **Pilihan Editor**, **Live Stream Banner**, **Tag Populer**, **Berita Terpopuler (#1–#5)**, widget **Video & Foto**, serta **Berita Terkini** dengan filter kategori cepat, _Muat Lebih Banyak_.
3. **Halaman Detail Berita (`/berita/[slug]`)**
   - Breadcrumb navigasi, kategori, judul utama, penulis & tanggal terbit.
   - Bilah **Share & Aksi** (Facebook, X, WhatsApp, Salin Tautan dengan umpan balik tersalin, Simpan/Bookmark artikel, dan lompat ke komentar).
   - Kotak **Ringkasan** poin penting yang _collapsible_.
   - Pembaca isi artikel dengan pengatur ukuran teks (`Standar / Besar`), sisipan **Baca Juga**, dan preview video terkait.
   - Bagian **Berita Terkait**, **Rekomendasi Untuk Anda**, **Berita Lainnya**, serta **Kolom Komentar** (tambah komentar baru, urutkan berdasarkan terbaru/terpopuler/balasan terbanyak, dan tombol like).
4. **Ikon & Arsitektur Next.js**
   - Seluruh ikon menggunakan `@phosphor-icons/react` (varian `/dist/ssr` di Server Components dan client exports di Client Components).
   - Komponen dibuat sebagai **Server Component** secara default; direktif `"use client"` hanya dipakai pada elemen yang membutuhkan interaksi pengguna.

---

## Kendala yang Dihadapi

1. **Lampiran Data JSON & Referensi Figma Langsung**: File JSON tidak tersedia pada saat pengiriman email assesment test, sehingga skema dan isi data disusun mandiri di `data/news-data.json` mengacu pada referensi desain UI yang dilampirkan.
2. **Eksekusi Build Turbopack pada Sandbox**: Proses child-process IPC default `@tailwindcss/turbopack` sempat terhalang koneksi loopback lokal di lingkungan sandbox, yang kemudian diselesaikan dengan mengaktifkan `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` pada `next.config.ts`.

---

## Rencana Peningkatan ke Depannya

- Integrasi API/CMS dinamis lengkap dengan revalidasi bertag (`revalidateTag`) memanfaatkan `cacheComponents` Next.js 16.
- Penambahan pengujian visual & E2E khusus untuk verifikasi regresi pada viewport `375px`, `768px`, dan `1440px` di mode terang & gelap.
- Penyediaan halaman khusus indeks arsip (`/indeks`) serta pemutar video interaktif penuh untuk kanal `20Detik`.
