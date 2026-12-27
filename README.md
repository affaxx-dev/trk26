<div align="center">

<img src="assets/og-preview.png" alt="TRK26 — Portal Belajar Polines" width="760" />

# TRK26 — Portal Belajar

**Portal belajar interaktif *offline-first* untuk mahasiswa D4 Teknologi Rekayasa Komputer (TRK), Politeknik Negeri Semarang.**

Dibangun tanpa *framework* maupun *bundler* berat: cukup HTML, CSS, JavaScript murni, Service Worker, dan sinkronisasi cloud opsional berbasis Supabase + Google OAuth (PKCE).

<p>
  <a href="https://github.com/affaxx-dev/trk26/actions/workflows/ci.yml"><img src="https://github.com/affaxx-dev/trk26/actions/workflows/ci.yml/badge.svg" alt="CI Status" /></a>
  <img src="https://img.shields.io/badge/versi-3.4.1-2563eb?style=flat" alt="Versi 3.4.1" />
  <img src="https://img.shields.io/badge/matkul-9_aktif-0d9488?style=flat" alt="9 Mata Kuliah" />
  <img src="https://img.shields.io/badge/stack-Vanilla_JS_%2B_PWA-1e293b?style=flat" alt="Vanilla JS + PWA" />
  <img src="https://img.shields.io/badge/lisensi-MIT-16a34a?style=flat" alt="Lisensi MIT" />
</p>

<p>
  <a href="https://trk26.pages.dev"><strong>Web Live</strong></a> ·
  <a href="#fitur-utama">Fitur</a> ·
  <a href="#cakupan-mata-kuliah">Daftar Matkul</a> ·
  <a href="#arsitektur">Arsitektur</a> ·
  <a href="#menjalankan-dan-menguji-secara-lokal">Jalankan Lokal</a> ·
  <a href="CONTRIBUTING.md">Kontribusi</a>
</p>

</div>

---

## Tentang

**TRK26** dibuat agar mahasiswa bisa membaca ringkasan kuliah, latihan soal ujian, membalik *flashcard*, dan mencoba simulasi lab langsung dari HP atau laptop, termasuk saat jaringan kampus putus. Seluruh data belajar tersimpan lokal di browser terlebih dahulu (*offline-first*), sementara login Google dan sinkronisasi lintas perangkat bersifat opsional.

---

## v3.4.1 · Tautan materi langsung dan 100% pembahasan opsi

Seluruh **343 soal** (1.029 pengecoh) di **80 modul** kini dilengkapi alasan khusus mengapa setiap pilihan salah keliru, serta tombol lompat langsung ke subbab materi terkait dari kuis modul maupun hasil Simulasi Ujian. Kesalahan Simulasi Ujian otomatis masuk ke daftar *Perlu dipelajari lagi* di Ruang Belajar. Seluruh 9 lab interaktif dimuat malas (*lazy-load*) saat dibuka untuk meringankan muat awal ~191 KB sambil tetap tersedia offline, dan kontras seluruh 6 tema warna terverifikasi WCAG AA (`>= 4,5:1`). Lihat [evaluasi 343 soal](docs/EVALUASI_3_4.md).

## Fitur Utama

- **Materi Terstruktur & Mode Baca Nyaman:** ringkasan cepat dan detail sesuai topik, tabel, potongan kode, serta penanda *Selesai* dan *Perlu Diulang* per modul.
- **Navigasi Mulus Tanpa Kedip (`v3.3.10`):** berpindah modul, mengganti mode baca, melipat menu kiri, dan memfilter Hub memperbarui bagian DOM yang berubah saja sehingga posisi *scroll* dan pencarian modul tetap utuh.
- **Flashcard 3D & Simulasi Ujian (UAS):** *active recall* per mata kuliah dan simulasi ujian acak dengan pemulihan draf otomatis saat halaman dimuat ulang pada browser yang sama.
- **9 Lab Praktik Interaktif:** satu lab per mata kuliah (termasuk *ERD Lab*, *sandbox* Linux, *cipher & graf*, rangkaian digital, *tracer* Python, hingga klinik ejaan Bahasa Indonesia).
- **Offline-First PWA:** `manifest.json` dan `sw.js` menyimpan shell aplikasi serta materi ke *cache* per versi build agar bisa diinstal di layar utama dan dipakai tanpa internet.
- **Cloud Sync Opsional & Aman:** sinkronisasi catatan, progres, dan papan semangat kelas (*opt-in*) memakai Supabase Auth (PKCE S256), RLS di server, pemisahan *publishable key*, dan header CSP ketat di `_headers`.

---

## Cakupan Mata Kuliah

Seluruh 9 mata kuliah Semester 1 (Ganjil 2026/2027) aktif dengan total **80 modul belajar**, **9 peta konsep**, **343 soal kuis**, **323 flashcard**, dan **9 lab interaktif** (dihitung langsung dari `data/*.js`):

| Kode | Mata Kuliah | Modul | Soal Kuis | Flashcard | Fokus & Lab Interaktif |
| --- | --- | ---: | ---: | ---: | --- |
| `PTI` | Pengantar Teknologi Informasi | 10 | 41 | 31 | CBIS, E-Commerce, ERP, DSS, SDLC, Cloud & XR (`lab-pti.js`) |
| `K3 & Etika` | Kode Etik Profesi & K3 | 4 | 20 | 16 | OHSAS 18001, SOAC, HIRADC 5×5, Regulasi K3 RI (`lab-k3.js`) |
| `SBD` | Sistem Basis Data | 14 | 74 | 56 | ERD, Normalisasi, SQL JOIN/DML/DDL/Views (`erd-lab.js`) |
| `Algopro` | Algoritma & Pemrograman | 9 | 36 | 36 | Flowchart, Python, modularitas, StegoVault (`lab-algopro.js`) |
| `SO` | Sistem Operasi | 10 | 40 | 40 | Linux, `chmod`, SSH, pipeline, Bash (`lab-so.js`) |
| `Arkom` | Arsitektur Komputer | 10 | 40 | 40 | CPU, cache, I/O, biner & rangkaian digital (`lab-arkom.js`) |
| `Matdis` | Matematika Diskrit | 8 | 32 | 32 | Logika, himpunan, cipher klasik, graf & tree (`lab-matdis.js`) |
| `DGM` | Desain Grafis & Multimedia | 6 | 24 | 24 | Vektor, *Design Thinking*, tipografi, kemasan (`lab-dgm.js`) |
| `B. Indo` | Bahasa Indonesia | 9 | 36 | 48 | Ragam baku, EYD V, kalimat efektif, karya ilmiah (`lab-bindo.js`) |
| **Total** | **9 Mata Kuliah** | **80** | **343** | **323** | **9 / 9 lab aktif** |

---

## Arsitektur

```mermaid
flowchart LR
  User["Pengguna (Browser / PWA)"] --> SW["Service Worker (sw.js)"]
  SW --> App["App Engine (assets/app.js)"]
  App --> Data["Bank Materi & Soal (data/*.js)"]
  App --> Labs["9 Lab Lazy-Loaded (assets/labs/*.js)"]
  App --> Local["localStorage + Backup JSON"]
  App -. "Opsional (Login Google PKCE)" .-> Cloud["Supabase (Auth, RLS & Ranking)"]
```

### Struktur Repositori

```text
trk26/
├── index.html              # Shell utama aplikasi + meta OG & CSP
├── manifest.json           # Konfigurasi PWA (ikon, nama, tema)
├── privacy.html            # Kebijakan privasi portal
├── sw.js                   # Service Worker (cache versi, bypass callback OAuth)
├── _headers                # Header keamanan HTTP untuk Cloudflare Pages
├── assets/
│   ├── app.css             # Desain sistem, tema Terang/Paper/Gelap, animasi ringan
│   ├── app.js              # Router hash, reader, flashcard, ujian, modal, patch DOM
│   ├── security.js         # Helper sanitasi HTML/URL & proteksi objek
│   ├── storage.js          # Penyimpanan lokal, validasi backup JSON, isolasi sesi
│   ├── sync.js             # Penggabungan data & antrean sinkronisasi offline
│   ├── cloud-config.js     # Konfigurasi publik Supabase (hanya publishable key)
│   ├── supabase-sync.js    # Integrasi Auth PKCE S256 & RPC/REST Supabase
│   ├── erd-lab.js          # Lab interaktif ERD untuk Sistem Basis Data
│   └── labs/               # Registry lazy-loader + 8 skrip lab mata kuliah
├── data/
│   ├── courses.js          # Metadata 9 matkul, versi aktif, & catatan rilis
│   ├── sources.js          # Katalog rujukan dokumen & tautan materi
│   └── *.js                # 9 berkas materi, kuis, dan flashcard per mata kuliah
├── scripts/
│   ├── preview-uas.mjs     # Server lokal terisolasi (tanpa cloud) untuk QA
│   └── build-release.mjs   # Skrip pengemasan rilis Cloudflare Pages
├── supabase/migrations/    # Migrasi skema, RLS, & integritas leaderboard
├── tests/
│   ├── data-integrity.test.mjs  # Uji integritas data, backup, & sinkronisasi
│   └── integration.test.mjs     # Uji alur ujian, offline SW, & regresi UI
└── docs/                   # Panduan deploy dan skema cloud sync
```

---

## Menjalankan dan Menguji Secara Lokal

Prasyarat: **Node.js 24+** (tidak perlu `npm install` karena repositori ini nol dependensi eksternal).

```bash
# 1. Jalankan pratinjau lokal terisolasi (tanpa memanggil Supabase)
node scripts/preview-uas.mjs 4178
# Buka http://127.0.0.1:4178/belajar/

# 2. Jalankan seluruh suite uji data, integrasi & rilis
node --test tests/data-integrity.test.mjs tests/integration.test.mjs
node scripts/build-release.mjs && node --test tests/release.test.mjs

# 3. Pemeriksaan sintaks cepat
node --check assets/app.js
```

> Catatan: `scripts/preview-uas.mjs` secara otomatis mengosongkan `assets/cloud-config.js` saat disajikan secara lokal agar pengujian tetap terisolasi dan aman.

---

## Status & Rilis Terakhir

- **`v3.4.1`:** 100% pembahasan khusus pilihan salah (343/343 soal, 1.029 distraktor), tautan soal keliru ke subbab materi, integrasi kesalahan Simulasi Ujian ke Ruang Belajar, perbaikan kontras 6 tema, label 13 referensi internal, dan lazy-load 9 lab interaktif.
- **`v3.4.0`:** Ruang Belajar berbasis kesalahan kuis, contoh bertahap 80/80 modul, 252 pembahasan pilihan keliru, perapihan redaksi 96 soal, beranda baru, ikon SVG seragam, dan latar tematik paralaks 9 mata kuliah.
- **`v3.3.11`:** identitas TRK26, pencarian lengkap, akses keyboard, dan pemulihan latihan per modul.
- **v3.3.10** pembaruan DOM parsial untuk menghilangkan kedipan dan lompatan *scroll* saat berpindah modul, mengganti mode baca, atau memfilter Hub.
- **`v3.3.9`:** Bahasa Indonesia lengkap 9 bab (termasuk `BI 00`) dengan 48 *flashcard*, serta perapihan K3 ke 4 modul inti.
- **`v3.3.8`:** catatan rilis terintegrasi offline dan penghitungan XP terverifikasi di server Supabase.

Riwayat teknis lengkap tersedia di [CHANGELOG.md](CHANGELOG.md).

---

## Deployment & Cloud Sync

Panduan merilis ke Cloudflare Pages serta menyiapkan Supabase (Auth Google PKCE, RLS, dan header keamanan) ada di [docs/DEPLOY_DAN_CLOUD_SYNC.md](docs/DEPLOY_DAN_CLOUD_SYNC.md). Informasi pengelolaan data pengguna tersedia di [privacy.html](privacy.html).

---

## Kontribusi, Keamanan, & Lisensi

- Menemukan typo soal, kunci jawaban kurang tepat, atau bug tampilan? Buka *issue* memakai template di tab **Issues** atau baca [CONTRIBUTING.md](CONTRIBUTING.md).
- Menemukan masalah keamanan atau privasi? Ikuti prosedur di [SECURITY.md](SECURITY.md) (jangan tempel kredensial atau data pribadi di *issue* publik).
- Kode portal ini dilisensikan di bawah [Lisensi MIT](LICENSE). Materi rujukan kuliah tetap menjadi hak cipta dosen/penulis masing-masing.
