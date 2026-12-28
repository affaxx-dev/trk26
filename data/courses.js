window.PORTAL_DATA = Object.assign(window.PORTAL_DATA || {}, {
  portal: {
    title: "TRK26",
    kelas: "Prodi D4 TRK • Polines",
    semester: "Semester 1 (Ganjil 2026/2027)",
    version: "3.4.2",
    driveFolderUrl: "https://drive.google.com/drive/folders/19bFx1cS8O_sy-Mh_s7KxZqev5LrDX1fM",
    creator: {
      name: "Akhmad Muwaffaq",
      role: "D4 TRK Polines",
      githubUrl: "",
      linkedinUrl: ""
    }
  },
  // Newest first. Keep these notes bundled so they work without a connection.
  releases: [
    {
      version: '3.4.2', date: '2026-12-28', title: 'Halaman Kisi-Kisi UAS dan fokus Algopro',
      added: [
        'Halaman khusus Kisi-Kisi UAS terintegrasi di bawah Peta Konsep lengkap dengan peta bernomor interaktif, lencana UAS, dan filter Fokus UAS untuk mata kuliah berkisi-kisi resmi.',
        'Bedah lengkap 10 butir Kisi-Kisi UAS Algopro (pseudocode bervalidasi, jebakan int("5.5"), Kode A vs Kode B, return vs print, arsitektur CAD, refaktoring modular, geometri koordinat/diagonal, serta presisi IEEE 754), 10 soal latihan esai berkode, 10 flashcard kilat H-1, dan preset ke-7 Lab AP.',
        'Paket Simulasi Ujian Fokus Kisi-Kisi UAS (10 Soal) untuk mata kuliah dengan minimal 10 soal PG bertanda fokus UAS.'
      ],
      changed: [
        'Modul AP 01, AP 02, dan AP 06 diperkaya dengan materi inti kisi-kisi UAS serta lencana Fokus UAS tanpa mengubah jumlah modul reguler maupun kontrak sinkronisasi server.'
      ]
    },
    {
      version: '3.4.1', date: '2026-12-27', title: 'Tautan materi langsung dan 100 persen pembahasan opsi',
      added: [
        'Seluruh 343 soal (1.029 pilihan keliru) kini memiliki alasan khusus mengapa tiap pengecoh salah, lengkap dengan tombol lompat langsung ke subbab materi terkait.',
        'Kesalahan pada Simulasi Ujian kini otomatis muncul di Ruang Belajar (Perlu dipelajari lagi) beserta tautan langsung ke subbab modul asalnya.',
        'Seluruh 9 lab interaktif kini dimuat malas (lazy-load) saat dibuka sambil tetap di-cache offline oleh Service Worker, meringankan muat awal sekitar 191 KB.'
      ],
      changed: [
        '13 rujukan internal tanpa tautan Drive kini berlabel Referensi internal secara jelas pada chip modul, indeks peta konsep, dan laci sumber.'
      ],
      fixed: [
        'Perbaikan kontras warna WCAG AA (>= 4,5:1) pada tombol lembut, navigasi aktif, dan status jawaban kuis di tema Siang, Paper, Mint, serta Nord.'
      ]
    },
    {
      version: '3.4.0', date: '2026-12-27', title: 'Belajar dari jawabanmu dan tampilan baru',
      added: [
        'Ruang belajar menampilkan pintasan Lanjutkan bacaan, daftar modul yang perlu dipelajari lagi, dan latihan ulang khusus soal keliru.',
        'Contoh bertahap tersedia di seluruh 80 modul dan setiap modul memuat pembahasan khusus untuk tiap pilihan keliru.',
        'Latar tematik unik untuk tiap 9 mata kuliah dengan efek paralaks, ilustrasi hero, dan mikro-animasi yang menghormati mode minim gerak.'
      ],
      changed: [
        'Tampilan beranda, kartu mata kuliah, dan navigasi diperbarui dengan akses langsung ke 9 mata kuliah serta pembahasan simulasi tampil setelah jawaban dikumpulkan.',
        'Redaksi opsi pada 96 dari 343 soal diperbarui tanpa mengubah posisi kunci untuk mengurangi bias panjang jawaban.'
      ],
      fixed: [
        'Pemisah tegas dan ruang napas untuk Papan Semangat agar tidak menempel ke kartu mata kuliah, serta penyeragaman seluruh ikon lama ke SVG.'
      ]
    },
    {
      version: '3.3.11', date: '2026-12-27', title: 'TRK26 • Latihan tersimpan',
      changed: ['Identitas TRK26, tema awal mengikuti perangkat, akses keyboard untuk pencarian dan flashcard.'],
      fixed: ['Semua hasil pencarian dapat dibuka. Jawaban latihan modul tersimpan per profil dan versi soal.']
    },
    {
      version: '3.3.10', date: '2026-12-26', title: 'Navigasi mulus tanpa kedip',
      changed: ['Pindah modul, tandai selesai, tandai ulang, lipat menu kiri, dan ganti filter Hub sekarang hanya memperbarui bagian yang berubah tanpa merender ulang seluruh halaman.'],
      fixed: ['Menghilangkan kedipan satu halaman dan lompatan scroll saat mengklik modul atau aksi belajar.']
    },
    {
      version: '3.3.9', date: '2026-12-25', title: 'Materi B. Indo lengkap dan rapikan K3',
      added: ['Bahasa Indonesia kini lengkap 9 bab (termasuk BI 00 Pengantar: Fungsi, Kedudukan & Klasifikasi Ragam), 48 flashcard, dan seluruh contoh dari catatan gabungan.'],
      changed: ['Materi K3 dirapikan menjadi 4 modul inti (OHSAS 18001, SOAC, HIRADC 5×5, dan Regulasi K3 RI/Kebisingan).'],
      fixed: ['Perbaikan kecil pembahasan soal judul karya ilmiah di Bahasa Indonesia (BI 06).']
    },
    {
      version: '3.3.8', date: '2026-12-25', title: 'Catatan rilis dan XP',
      added: ['Ketuk nomor versi di samping nama portal untuk melihat apa saja yang berubah. Riwayat versi sebelumnya juga bisa dibaca saat offline.'],
      changed: ['Saat sinkronisasi, server menghitung XP dari modul yang kamu selesaikan dan kenaikan skor terbaikmu. XP lama tetap tersimpan.'],
      fixed: [
        'Peserta tidak bisa lagi mengubah atau menghapus data orang lain lewat Papan Semangat.',
        'Sinkronisasi menolak skor simulasi yang tidak sesuai dengan jumlah jawaban benar.'
      ]
    },
    { version: '3.3.7', date: '2026-12-25', title: 'Kredit portal',
      changed: ['Kredit pengembang dan ucapan terima kasih sekarang hanya muncul di menu Tentang.'] },
    { version: '3.3.6', date: '2026-12-25', title: 'Ucapan terima kasih',
      added: ['Portal mencantumkan apresiasi untuk teman yang ikut menguji fitur belajar.'] },
    { version: '3.3.5', date: '2026-12-25', title: 'Pratinjau materi',
      added: ['Buka pratinjau langsung dari rujukan modul, lalu gunakan layar penuh untuk membaca slide.'],
      changed: ['Portal memberi tahu saat pembaruan siap dipasang.'],
      fixed: ['Saat dokumen lambat dimuat, kamu bisa mencoba penampil lain atau memuat ulang.'] },
    { version: '3.3.4', date: '2026-12-25', title: 'Panduan XP',
      added: ['Tekan tanda tanya di Papan Semangat untuk melihat aturan perolehan XP.'] },
    { version: '3.3.3', date: '2026-12-25', title: 'Peringkat langsung',
      changed: ['Peringkat diperbarui setiap 15 detik tanpa memuat ulang halaman.'] },
    { version: '3.3.2', date: '2026-12-25', title: 'Papan Semangat',
      changed: ['Gunakan sakelar “Tampilkan namaku” untuk ikut dalam peringkat kelas.'],
      fixed: ['Peringkat menampilkan peserta dari akun lain yang memilih ikut.'] },
    { version: '3.3.1', date: '2026-12-25', title: 'Kartu belajar',
      fixed: ['Flashcard tetap terlihat setelah kamu memberi penilaian.'] },
    { version: '3.3.0', date: '2026-12-25', title: 'Edisi UAS',
      added: ['Lanjutkan simulasi ujian di browser dan profil yang sama setelah halaman dimuat ulang.'] }
  ],
  courses: [
    {
      id: "pti",
      glyph: "M2 12h20M12 2a10 10 0 1 0 .01 0M12 2c-6 6-6 14 0 20 6-6 6-14 0-20",
      code: "PTI",
      searchHint: "CBIS, DSS, cloud computing",
      name: "Pengantar Teknologi Informasi",
      icon: "🌐",
      gradient: "linear-gradient(135deg, #1d4ed8 0%, #0284c7 100%)",
      accent: "#2563eb",
      status: "ready",
      desc: "Sistem Informasi (CBIS), Ekonomi & Infrastruktur Digital, Hardware/Software, E-Commerce/ERP, MIS/DSS, SDLC, BI, Cloud, hingga XR.",
      sourceInfo: "Lec 1–14 + Drive + Lab Sistem & Cloud"
    },
    {
      id: "k3",
      glyph: "M12 2l9 4v6q-1 6-9 10-8-4-9-10V6zM8 12l3 3 5-6",
      code: "K3 & Etika",
      searchHint: "OHSAS, ergonomi, APD",
      name: "Kode Etik Profesi & K3",
      icon: "🦺",
      gradient: "linear-gradient(135deg, #b45309 0%, #ea580c 100%)",
      accent: "#d97706",
      status: "ready",
      desc: "OHSAS 18001, Fenomena Gunung Es, Model SOAC, HIRADC 5×5, Hierarki Pengendalian Risiko, serta Regulasi K3 RI & Kebisingan.",
      sourceInfo: "OHSAS 18001 + HIRADC + Lab K3 & Etika"
    },
    {
      id: "sbd",
      glyph: "M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0",
      code: "SBD",
      searchHint: "ERD, normalisasi, JOIN",
      name: "Sistem Basis Data",
      icon: "🗄️",
      gradient: "linear-gradient(135deg, #0f766e 0%, #10b981 100%)",
      accent: "#0d9488",
      status: "ready",
      desc: "Database Design (ERD, Normalisasi, Mapping) & Database Programming (SQL SELECT, JOIN, Group Functions, Subquery, DML/DDL, Views, TCL) + Lab Praktik ERD.",
      sourceInfo: "Oracle Academy DD & DP + Drive + Lab ERD"
    },
    {
      id: "algopro",
      glyph: "M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18",
      code: "Algopro",
      searchHint: "Python, flowchart, perulangan",
      name: "Algoritma & Pemrograman",
      icon: "🐍",
      gradient: "linear-gradient(135deg, #4338ca 0%, #6366f1 100%)",
      accent: "#4f46e5",
      status: "ready",
      desc: "Flowchart, logika percabangan, perulangan, struktur data Python, fungsi modular, file & exception handling, searching, proyek StegoVault, serta Kisi-Kisi UAS.",
      sourceInfo: "Kisi-Kisi UAS + Buku Python + JS 1–9 + StegoVault + Tracer"
    },
    {
      id: "so",
      glyph: "M2 4h20v16H2zM6 9l3 3-3 3m6 0h5",
      code: "SO",
      searchHint: "Linux, chmod, proses",
      name: "Sistem Operasi",
      icon: "🐧",
      gradient: "linear-gradient(135deg, #1e293b 0%, #475569 100%)",
      accent: "#334155",
      status: "ready",
      desc: "Perintah dasar Linux/DOS, File Ownership & chmod, LAN & SSH, Redirection/Pipeline, Manajemen Proses, Shell Bash I–II, Web Server & File Sharing.",
      sourceInfo: "Praktikum 1–12 + SSH + Sandbox Linux"
    },
    {
      id: "arkom",
      glyph: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3",
      code: "Arkom",
      searchHint: "biner, CPU, cache",
      name: "Arsitektur Komputer",
      icon: "⚙️",
      gradient: "linear-gradient(135deg, #0369a1 0%, #06b6d4 100%)",
      accent: "#0284c7",
      status: "ready",
      desc: "Organisasi vs Arsitektur, evolusi komputer, CPU & UTS, Motherboard & Bus, Memori/Cache, Modul I/O, Sistem Bilangan/Pecahan, Rangkaian Digital & Perakitan PC.",
      sourceInfo: "Bab 1–7 + Bilangan + UTS + Lab Digital"
    },
    {
      id: "matdis",
      glyph: "M10 6L5 16m3 2h8M14 6l5 10M12 2a2.5 2.5 0 1 0 .01 0M5 16a2.5 2.5 0 1 0 .01 0M19 16a2.5 2.5 0 1 0 .01 0",
      code: "Matdis",
      searchHint: "logika, graf, Dijkstra",
      name: "Matematika Diskrit",
      icon: "📐",
      gradient: "linear-gradient(135deg, #7c3aed 0%, #a855f7 100%)",
      accent: "#7c3aed",
      status: "ready",
      desc: "Logika matematika, himpunan, relasi & fungsi, cybersecurity, 4 cipher klasik, teori graf Semarang (7 algoritma), serta pohon (Huffman & LCA).",
      sourceInfo: "Slide M2–M12 + Graf + Tree + Lab Studio"
    },
    {
      id: "desain",
      glyph: "M3 21l3-13 9-3 4 4-3 9zM3 21l8-8M15 5l3-3 4 4-3 3M12 10a2 2 0 1 0 .01 0",
      code: "DGM",
      searchHint: "tipografi, warna, desain",
      name: "Desain Grafis & Multimedia",
      icon: "🎨",
      gradient: "linear-gradient(135deg, #be123c 0%, #f43f5e 100%)",
      accent: "#e11d48",
      status: "ready",
      desc: "CorelDRAW & vektor, Double Diamond/Design Thinking, Tipografi/Poster, Client/Project Brief (Tahu Boss), Logo & GSM, serta Analisis Kemasan Ritel.",
      sourceInfo: "Materi + Brief + Kemasan + Lab Studio"
    },
    {
      id: "bindo",
      glyph: "M12 6Q7 3 2 4v15q5-1 10 2 5-3 10-2V4q-5-1-10 2v15",
      code: "B. Indo",
      searchHint: "EYD, paragraf, karya ilmiah",
      name: "Bahasa Indonesia",
      icon: "✍️",
      gradient: "linear-gradient(135deg, #047857 0%, #22c55e 100%)",
      accent: "#16a34a",
      status: "ready",
      desc: "Fungsi & kedudukan bahasa, ragam baku, sejarah ejaan/EYD V & EBI, kalimat efektif, 7 jenis teks, makalah, Abstrak/Ringkasan & Prakata/Kata Pengantar (KBBI), proposal & presentasi.",
      sourceInfo: "9 Bab Catatan (Ela & Alya) + TikTok + Lab Klinik"
    }
  ],
  modules: (window.PORTAL_DATA && window.PORTAL_DATA.modules) || {},
  sources: (window.PORTAL_DATA && window.PORTAL_DATA.sources) || {}
});
