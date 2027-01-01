# Template Home Next.js (putih polos, tanpa desain)

Halaman **putih polos** berisi satu tautan ke `https://devdian.pages.dev`.
Saat membuka misalnya `domainanda/toolku`, halaman tetap putih polos di domain Anda sendiri
dan **tidak redirect** otomatis; tautan ke DevDian hanya aktif kalau diklik.

Khusus Cloudflare Pages memakai `output: "export"` (static export).

## Cara menjalankan

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` atau `http://localhost:3000/toolku`.

## Deploy di Cloudflare Pages

- **Build command:** `npm run build`
- **Build output directory:** `out`
- Tidak perlu `public/_redirects`, dan jangan tambahkan aturan redirect di Cloudflare Pages.

## Ganti tujuan tautan / tambah path

- `lib/tools.js` → `DEVDIAN_URL` untuk mengganti alamat tujuan, dan array `tools` untuk menambah
  slug halaman baru (misal `{ slug: "toolbaru" }` otomatis jadi `/toolbaru` saat build).
- Tidak ada CSS, header, footer, `middleware.js`, `redirect()`, atau `window.location`.

## Preview hasil build statis

```bash
npm run build
node scripts/preview.mjs
```
