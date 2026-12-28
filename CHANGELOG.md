# Changelog — TRK26

## `3.4.2` · 2026-12-28 · Halaman Kisi-Kisi UAS dan fokus Algopro

- **Arsitektur 2 lapis Kisi-Kisi UAS (*reusable*):** tipe halaman khusus `isBlueprint` di bawah Peta Konsep dengan komponen peta bernomor interaktif, dukungan blok kode dan catatan peringatan pada esai, lencana `UAS` di sidebar/Peta Konsep/Hub, filter **Fokus UAS**, serta paket **Simulasi Ujian Fokus Kisi-Kisi UAS (10 Soal)** tanpa mengubah kontrak `80` modul dan `343` soal Supabase.
- **Bedah tuntas 10 butir Kisi-Kisi UAS Algopro:** mencakup algoritma vs pseudocode vs *flowchart* vs kode, pelanggaran ciri Knuth, *pseudocode* validasi persegi panjang, jebakan `int("5.5")` -> `ValueError`, perbandingan Kode A vs Kode B, `return` vs `print()`, skrip sekali pakai vs pustaka CAD, refaktoring modular (`main()` + `__name__ == "__main__"`), desain ulang geometri koordinat/diagonal `(d-s)*(d+s)`, dan presisi/*overflow*/*underflow* IEEE 754 (`Decimal`, `Fraction`, logaritma, `math.isclose`).
- **Latihan & Lab UAS Algopro:** tambahan 10 soal esai resmi berkode dan kerangka jawaban, 10 *flashcard* kilat H-1 (total 333 *flashcard*), 13 soal PG bertag `uas: true`, pengayaan modul `AP 01`/`AP 02`/`AP 06`, preset ke-7 `Lab AP` (*Modular & Diagonal UAS*), serta pendaftaran rujukan internal dokumen kisi-kisi dosen.

## `3.4.1` · 2026-12-27 · Tautan materi langsung dan 100 persen pembahasan opsi

- **100% pembahasan khusus pilihan salah:** seluruh **343 soal** di 9 mata kuliah kini memiliki alasan spesifik untuk ketiga pengecohnya (total **1.029** pembahasan distraktor, naik dari 252).
- **Soal keliru -> subbab materi & Simulasi ke Ruang Belajar:** setiap soal kuis modul dan tinjauan hasil Simulasi Ujian menampilkan tombol lompat langsung ke subbab materi terkait (otomatis membuka laci detail + sorotan singkat), dan kesalahan dari Simulasi Ujian ikut masuk daftar *Perlu dipelajari lagi* di Ruang Belajar hingga diperbaiki.
- **Audit kontras 6 tema & rujukan internal:** perbaikan kontras WCAG AA (`>= 4,5:1`) pada tema Siang, Paper, Mint, dan Nord; terverifikasi bebas overflow di 375 px dan pembesaran teks 200%; 13 rujukan tanpa tautan Drive diberi label jelas **Referensi internal**.
- **Lazy-load 9 lab & uji CI paket rilis:** skrip 9 lab interaktif dipisah dan baru dimuat saat tab lab dibuka (menghemat ~191 KB pada muat awal sambil tetap di-cache offline oleh Service Worker), ditambah suite uji otomatis untuk 9 rute lab dan paket rilis Cloudflare Pages.

## `3.4.0` · 2026-12-27 · Belajar dari jawabanmu dan tampilan baru

- **Ruang Belajar & latihan terarah:** pintasan *Lanjutkan bacaan*, daftar *Perlu dipelajari lagi* otomatis dari kesalahan kuis modul, dan aksi *Latih lagi yang keliru* tanpa menghapus jawaban benar.
- **Kualitas materi & bank soal:** contoh bertahap melengkapi seluruh 80 modul, pembahasan khusus tersedia untuk 3 pilihan keliru pada 84 soal di 9 mata kuliah (252 pembahasan distraktor), soal lainnya menampilkan perbandingan jawaban dengan kunci + pembahasan umum, dan simulasi menampilkan umpan balik setelah dikumpulkan.
- **Redaksi soal lebih adil:** 96 dari 343 soal diperbarui redaksinya tanpa mengubah posisi kunci (lihat [evaluasi per soal](docs/EVALUASI_3_4.md)). Karena identitas latihan menyertakan opsi, sesi lama pada soal yang berubah bisa perlu dimulai ulang.
- **Tampilan baru & latar tematik:** beranda akses langsung 9 mata kuliah, ikon SVG seragam di seluruh portal (termasuk Peta Konsep, sidebar, simulasi, dan Akses Materi), pemisah tegas Papan Semangat, latar paralaks + ilustrasi hero unik untuk tiap 9 mata kuliah, serta mikro-animasi yang menghormati `prefers-reduced-motion`.

## v3.3.11 · 27 Desember 2026

TRK26, tema konsisten, kontras, akses keyboard, pencarian lengkap dan pemulihan latihan per modul.

Ringkasan perubahan publik portal belajar **TRK26** (selaras dengan `releases` di `data/courses.js`).

## `3.3.10` · 2026-12-26 · Navigasi mulus tanpa kedip
- Pindah modul, tandai selesai, tandai ulang, lipat menu kiri, dan ganti filter Hub hanya memperbarui bagian DOM yang berubah.
- Menghilangkan kedipan satu halaman dan lompatan *scroll* saat mengklik modul atau aksi belajar.

## `3.3.9` · 2026-12-25 · Materi Bahasa Indonesia lengkap & perapihan K3
- Bahasa Indonesia lengkap 9 bab (termasuk `BI 00`: Fungsi, Kedudukan & Klasifikasi Ragam) dengan 48 *flashcard*.
- Materi K3 dirapikan menjadi 4 modul inti (OHSAS 18001, SOAC, HIRADC 5×5, serta Regulasi K3 RI dan kebisingan).
- Perbaikan pembahasan soal judul karya ilmiah di Bahasa Indonesia (`BI 06`).

## `3.3.8` · 2026-12-25 · Catatan rilis & XP server-side
- Catatan rilis dapat dibaca offline langsung dari nomor versi portal.
- Penghitungan XP saat sinkronisasi dipindahkan ke sisi server berdasarkan modul selesai dan kenaikan skor terbaik.
- Pengetatan izin Papan Semangat serta validasi skor simulasi terhadap jumlah jawaban benar.

## `3.3.7` · 2026-12-25 · Kredit portal
- Kredit pengembang dan ucapan terima kasih dipusatkan pada menu **Tentang**.

## `3.3.6` · 2026-12-25 · Ucapan terima kasih
- Apresiasi penguji fitur belajar ditambahkan ke menu **Tentang**.

## `3.3.5` · 2026-12-25 · Pratinjau materi
- Pratinjau dokumen langsung dari rujukan modul beserta mode layar penuh dan opsi ganti penampil.
- Notifikasi pembaruan Service Worker saat versi baru siap dipasang.

## `3.3.4` · 2026-12-25 · Panduan XP
- Penambahan panduan aturan perolehan XP di Papan Semangat.

## `3.3.3` · 2026-12-25 · Peringkat langsung
- Pembaruan peringkat otomatis setiap 15 detik tanpa memuat ulang halaman.

## `3.3.2` · 2026-12-25 · Papan Semangat
- Sakelar *opt-in* **Tampilkan namaku** untuk ikut dalam peringkat kelas lintas akun.

## `3.3.1` · 2026-12-25 · Kartu belajar
- *Flashcard* tetap terlihat setelah pengguna memberi penilaian.

## `3.3.0` · 2026-12-25 · Edisi UAS
- Pemulihan draf simulasi ujian lintas *reload* pada browser dan profil yang sama.
- Audit akurasi soal lintas 9 mata kuliah dan pemerataan distribusi kunci jawaban.
- Animasi mikro ringan GPU, peningkatan target sentuh mobile, dan rebrand tampilan ke cakupan prodi D4 TRK.
