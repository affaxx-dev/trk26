# Panduan Deploy & Aktivasi Cloud Sync (Portal Belajar TI `v3.0.0`)

Portal Belajar TI dirancang **Offline-First & Zero-CDN**: tetap berjalan penuh tanpa server database maupun login (**Guest Mode**), dan siap dinaikkan ke mode **Cloud Sync (Google Sign-In + Supabase PostgreSQL)** kapan saja.

## 1. Pilihan Deploy Statis

Hasil build rilis dibuat lewat perintah:

```powershell
node scripts/build-release.mjs
```

Skrip menghasilkan dua folder siap tayang di `portal-release/`:

| Platform | Folder Sumber | Catatan Penting |
| :--- | :--- | :--- |
| **openbot.site** | `portal-release/openbot-site/` | Paket bundled `<= 20` berkas, `< 2 MB`, setiap berkas `< 1 MB`, lengkap dengan `og-preview.png` (`1200×630`). |
| **Cloudflare Pages / Netlify** | `portal-release/cloudflare-pages/` | Isi sama + berkas `_headers` (CSP ketat, `X-Frame-Options: DENY`, `nosniff`, cache control `sw.js`). |
| **Vercel / GitHub Pages** | `portal-release/cloudflare-pages/` atau folder utama | Pada GitHub Pages, header keamanan hanya mengikuti `<meta http-equiv="Content-Security-Policy">` di `index.html`. |

## 2. Aktivasi Login Google & Cloud DB (Supabase PKCE)

1. Buat proyek baru di [Supabase](https://supabase.com/).
2. Khusus database kosong, siapkan [skema dasar](CLOUD_SYNC_SCHEMA.sql) dan pastikan fungsi event trigger Supabase `public.rls_auto_enable()` tersedia. Terapkan [migrasi](../supabase/migrations/) sesuai urutan versi dalam transaksi per berkas sebelum membuka akses. Untuk produksi yang sudah berjalan, cocokkan riwayat dan terapkan hanya migrasi yang belum tercatat. Perubahan SQL ini tidak memerlukan build frontend.
3. Di menu **Authentication → Providers → Google**, aktifkan Google Sign-In lalu masukkan Client ID & Client Secret dari Google Cloud Console.
4. Di **Authentication → URL Configuration**, tambahkan URL produksi portal (contoh: `https://trk26.pages.dev/`) ke **Redirect URLs**.
5. Isi [assets/cloud-config.js](../assets/cloud-config.js):
   ```js
   window.PORTAL_CLOUD_CONFIG = Object.freeze({
     provider: 'supabase',
     supabaseUrl: 'https://<project-ref>.supabase.co',
     supabaseAnonKey: '<publishable-anon-key>',
     allowedEmailDomain: 'mhs.polines.ac.id', // kosongkan jika terbuka untuk umum
     autoSyncOnLogin: true
   });
   ```
6. Perbarui direktif `connect-src` pada `index.html` dan `_headers` dari `connect-src 'self'` menjadi:
   ```
   connect-src 'self' https://<project-ref>.supabase.co
   ```
7. Jalankan ulang `node scripts/build-release.mjs`, lalu deploy ulang.

> **Keamanan** Gunakan hanya publishable key di frontend. Periksa izin tabel, kolom, view, fungsi, dan RLS sesuai [catatan hotfix](audit/PORTAL_SECURITY_20261225.md). Jangan masukkan secret atau kunci `service_role` ke kode frontend. Perbarui daftar modul dan ukuran bank soal pada server sebelum merilis perubahan materi.

## 3. Status Tautan Google Drive & Profil Portofolio

- **Tautan Google Drive aktif (29 tautan terverifikasi):**
  - **PTI (10 entri):** Folder Materi Kuliah PTI (Prof. Anton).
  - **SBD (19 entri):** Slide Oracle Academy DD & DP (`drive.google.com/file/d/.../view`).
- **7 mata kuliah lainnya (siap diisi bertahap):** `k3`, `so`, `algopro`, `arkom`, `matdis`, `desain`, `bindo` pada kolom `url` di `data/sources.js`.
- **Tautan portofolio footer:** isi `githubUrl` dan `linkedinUrl` pada `data/courses.js` (saat ini dikosongkan agar tidak ada tautan buntu).
- **Privasi rilis publik:** skrip `build-release.mjs` otomatis mengosongkan `relPath` lokal dan menyensor NIM pada nama berkas di paket publik (`openbot-site/` dan `cloudflare-pages/`), sementara berkas lokal di `Documents/Kuliah/Portal_Belajar_TI1A/` tetap bisa membuka file disk secara offline.
