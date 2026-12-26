# Kebijakan Keamanan — TRK 26

Keamanan dan privasi mahasiswa menjadi prioritas utama portal ini.

## Prinsip Keamanan

- Kode frontend hanya menggunakan *publishable key* Supabase (`anon`/publik), bukan `service_role` maupun kredensial backend.
- Autentikasi Google memakai alur OAuth **PKCE S256** dengan pembersihan parameter URL otomatis.
- Akses data lintas akun dibatasi oleh *Row Level Security* (RLS) di sisi database, dan penghitungan kredit belajar/XP dilakukan di server.
- Header keamanan HTTP (termasuk *Content Security Policy*) didefinisikan pada `_headers` dan meta tag `index.html`.
- Service Worker tidak menyimpan respons API terautentikasi maupun URL callback OAuth (`?code=`, `?error=`).

## Melaporkan Celah Keamanan atau Kebocoran Data

**Jangan membuka *issue* publik** untuk kerentanan keamanan, celah RLS, atau dugaan kebocoran data pribadi.

1. Gunakan fitur **Report a vulnerability** di tab **Security** repositori ini (jika repositori berstatus publik dan fitur aktif), atau hubungi pengelola portal melalui kontak pada halaman `privacy.html`.
2. Sertakan deskripsi singkat dampak, langkah reproduksi minimal, dan tangkapan layar yang sudah disensor dari token atau data pribadi.
3. Jangan menguji celah dengan mengakses, mengubah, atau menghapus data milik akun lain.

Pengelola akan meninjau laporan dan menindaklanjutinya sesegera mungkin sebelum mengumumkan perbaikan.
