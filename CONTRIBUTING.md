# Panduan Kontribusi — TRK 26

Terima kasih sudah ikut membantu merapikan materi, memperbaiki soal, atau meningkatkan tampilan **TRK 26**.

## Alur Singkat

1. *Fork* atau buat branch baru dari `main` dengan nama deskriptif, misalnya:
   - `fix/soal-sbd-q12`
   - `feat/lab-matdis-graf`
   - `docs/perjelas-panduan-lokal`
2. Lakukan perubahan sekecil dan serapi mungkin (satu topik per Pull Request).
3. Pastikan seluruh pemeriksaan lulus secara lokal sebelum *push*:

```bash
node --check assets/app.js
node --test tests/data-integrity.test.mjs tests/integration.test.mjs
```

4. Uji secara visual melalui pratinjau offline lokal:

```bash
node scripts/preview-uas.mjs 4178
# Buka http://127.0.0.1:4178/belajar/
```

5. Buka Pull Request yang menjelaskan apa yang berubah, alasan, dan bukti uji (tangkapan layar bila menyentuh UI).

## Aturan Data & Privasi

- **Jangan pernah melakukan commit** berkas mentah dosen (`.pdf`, `.pptx`, `.docx`, `.xlsx`), cadangan pengguna (`portal-ti-backup-*.json`), kunci privat, `.env`, atau kredensial Supabase `service_role`.
- Hindari menaruh NIM, alamat, atau data pribadi mahasiswa lain di kode, data soal, maupun deskripsi Pull Request.
- **Jangan mengubah kunci `localStorage` (`portal_ti1a_*`) atau prefiks `CACHE_NAME` di `sw.js`** tanpa jalur migrasi, karena akan memutus progres belajar offline pengguna yang sudah ada.
- Jika mengubah daftar modul atau jumlah bank soal, perbarui juga tabel di `README.md` serta migrasi penghitungan server bila relevan.

## Standar Koreksi Soal

- Cantumkan kode mata kuliah, ID modul, dan kutipan singkat soal yang dikoreksi.
- Sertakan alasan atau rujukan resmi (slide kuliah, dokumentasi teknis, KBBI, atau regulasi) saat mengusulkan perubahan kunci jawaban.
