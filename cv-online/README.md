# CV Builder by DevDian

Aplikasi Next.js (App Router). Untuk menjalankan secara lokal:

```bash
npm install
npm run dev
```

Buka http://localhost:3000. Untuk produksi jalankan `npm run build`, lalu `npm start`.

Halaman ada di `app/page.tsx`, markup CV yang dipertahankan di `app/cv-markup.ts`, styling di `app/globals.css`, dan logika editor di `app/cv-editor.ts`. `app/editor-init.tsx` memuat editor hanya di browser. Konfigurasi Next.js berada di `next.config.ts` dan konfigurasi TypeScript di `tsconfig.json`. Aset dan pustaka PDF pihak ketiga ada di `public/assets/`. Tampilan editor masih menggunakan markup yang dipertahankan dan manipulasi DOM, bukan ditulis ulang sepenuhnya sebagai komponen React.

Data CV disimpan di localStorage dan foto di IndexedDB pada browser, terikat pada origin (protokol, domain, dan port). Memindahkan aplikasi ke domain atau port baru tidak otomatis memindahkan data pengguna.
