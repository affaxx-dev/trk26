# Changelog — TRK26

## v3.4.0 · 27 Desember 2026

Tambahan 31 contoh bertahap melengkapi 80 modul. Pembahasan khusus mencakup tiga pilihan keliru pada masing-masing dari 84 soal. Soal lainnya menampilkan perbandingan jawaban dengan kunci dan pembahasan umum. Simulasi menampilkan umpan balik setelah dikumpulkan.

Redaksi pilihan diperbarui pada 96 dari 343 soal tanpa mengubah posisi kunci. Karena identitas latihan menyertakan pilihan, sesi lama yang memuat soal yang berubah bisa perlu dimulai ulang. Lihat [evaluasi per soal](docs/EVALUASI_3_4.md).

## v3.4.0-rc.1 · Kandidat lokal

Cakupan v3.4 hingga v3.6 digabung dalam v3.4. Ruang belajar menampilkan bacaan terakhir dan modul yang memerlukan latihan ulang. Semua 80 modul memiliki materi tambahan. Enam modul memperoleh contoh baru dengan tiga langkah. SBD 09 memuat umpan balik khusus untuk 15 pilihan salah. Evaluasi redaksi seluruh bank soal tetap bertahap.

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
