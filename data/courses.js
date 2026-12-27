window.PORTAL_DATA = Object.assign(window.PORTAL_DATA || {}, {
  portal: {
    title: "TRK26",
    kelas: "Prodi D4 TRK • Polines",
    semester: "Semester 1 (Ganjil 2026/2027)",
    version: "3.4.0",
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
      version: '3.4.0', date: '2026-12-27', title: 'Pahami langkah dan alasan',
      added: ['Contoh bertahap tersedia di 80 modul. Setiap modul memiliki soal yang menjelaskan masing-masing pilihan keliru.'],
      changed: ['Redaksi opsi di 96 soal diperbarui. Pembahasan simulasi muncul setelah jawaban dikumpulkan.']
    },
    {
      version: '3.4.0-rc.1', date: '2026-12-27', title: 'Belajar dari jawabanmu',
      added: ['Latihan ulang khusus soal keliru, contoh bertahap di enam modul, serta pembahasan setiap opsi pada SBD 09.'],
      changed: ['Ruang belajar menampilkan rekomendasi dari latihan modul dan pintasan melanjutkan bacaan.']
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
      code: "Algopro",
      searchHint: "Python, flowchart, perulangan",
      name: "Algoritma & Pemrograman",
      icon: "🐍",
      gradient: "linear-gradient(135deg, #4338ca 0%, #6366f1 100%)",
      accent: "#4f46e5",
      status: "ready",
      desc: "Flowchart, logika percabangan, perulangan, struktur data Python, fungsi modular, file & exception handling, searching, serta proyek StegoVault.",
      sourceInfo: "Buku Python + JS 1–9 + StegoVault + Tracer"
    },
    {
      id: "so",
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
