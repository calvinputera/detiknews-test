# AI-NOTES.md — Catatan Penggunaan AI

Dokumen ini merangkum bagaimana tools AI digunakan selama pengerjaan proyek assessment **detiknews** beserta langkah peninjauan dan perbaikan yang dilakukan.

---

## 1. Tools AI yang Digunakan

- **Antigravity IDE Agent (berbasis model Gemini)**: Digunakan sebagai asisten _pair-programming_ untuk menyusun skema tema, membantu penulisan micro-component, dan menyusun sampel data JSON.

---

## 2. Menangani AI Slop (Temuan & Perbaikan Nyata)

Selama proses pengerjaan, terdapat beberapa bagian kode atau hasil awal yang kurang rapi atau melanggar standar kualitas sehingga perlu ditinjau dan diperbaiki secara sadar:

1. **Penggunaan `setState` di dalam `useEffect` (`SearchBox.tsx`)**
   - _Masalah_: Pada implementasi awal `SearchBox`, riwayat pencarian dari `localStorage` dimuat lewat `useEffect` lalu memanggil `setRecentSearches(...)`. Aturan ESLint React 19 (`react-hooks/set-state-in-effect`) langsung menandai hal ini sebagai anti-pattern karena memicu render berulang (_cascading render_).
   - _Perbaikan_: Pemanggilan `localStorage` dipindahkan ke fungsi helper murni `readRecentSearches()` yang hanya dipanggil ketika pengguna membuka panel pencarian (`onFocus` / tombol klik), sehingga lebih sederhana, bebas warning lint, dan aman dari _hydration mismatch_.
2. **Inline Arbitrary Value di Kelas Tailwind (`page.tsx`, `Thumbnail.tsx`)**
   - _Masalah_: AI sempat menuliskan utility arbitrary bracket secara langsung di JSX seperti `lg:grid-cols-[minmax(0,1fr)_20rem]` dan `aspect-[16/10]`, yang kurang selaras dengan ketentuan brief agar seluruh ukuran/tema terdaftar terpusat.
   - _Perbaikan_: Nilai rasio aspek (`--aspect-card`, `--aspect-photo`, `--aspect-portrait`) didaftarkan ke blok `@theme inline`, dan tata letak 2 kolom portal dirapikan menjadi class utility terpusat `.grid-portal-layout` di `app/globals.css`.
3. **Kualitas Crop Thumbnail Gambar (`public/images/news/`)**
   - _Masalah_: Ekstraksi awal beberapa gambar thumbnail dari screenshot menyisakan tepi putih sudut kartu atau sedikit tergeser ke elemen di atasnya (pada banner studio _Live TV_).
   - _Perbaikan_: Gambar hasil crop dicek satu per satu secara visual lalu koordinat crop disesuaikan ulang beberapa piksel ke dalam agar gambar bersih tanpa sisa teks atau bingkai.
4. **Konfigurasi Build Next.js 16 & Turbopack (`next.config.ts`)**
   - _Masalah_: Saat build pertama dengan `@tailwindcss/turbopack`, proses gagal karena worker child-process tidak dapat terhubung lewat loopback TCP di lingkungan sandbox.
   - _Perbaikan_: Membaca dokumentasi lokal Next.js (`node_modules/next/dist/docs/`) untuk memverifikasi opsi resmi `experimental.turbopackPluginRuntimeStrategy: "workerThreads"` agar build sukses tanpa mengorbankan struktur Tailwind v4.

---

## 3. Pembagian Peran (Mandiri vs Dibantu AI)

- **Dikerjakan & Diputuskan Secara Mandiri**:
  - Menetapkan arsitektur proyek agar tetap maintainable (menghindari custom hook berbelit, memilih Server Components secara default, serta memisahkan `components/ui`, `components/layout`, `components/news`, dan `components/article`).
  - Memilih paket ikon `@phosphor-icons/react` (dengan pemisahan import `/dist/ssr` vs client) dan memastikan desain UI yang responsive.
  - Mengaudit kepatuhan terhadap brief (theming tanpa hardcode warna/ukuran, dukungan Dark Mode tanpa FOUC, serta pemeriksaan hasil `npm run lint` dan `npm run build`).
- **Dibantu oleh AI**:
  - Pembuatan struktur awal dataset realistis pada `data/news-data.json` dan definisi tipe di `types/news.ts`.
  - Penulisan kode awal komponen UI, layout responsif, dan logika interaktif sederhana (`MenuDrawer`, `SearchBox`, `ArticleComments`, `ArticleShareBar`)
