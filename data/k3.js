window.PORTAL_DATA.modules.k3 = [
  {
    id: "home",
    isOverview: true,
    code: "Peta K3",
    lec: "K3 & Etika",
    title: "Peta Konsep Kode Etik Profesi & K3 (OHSAS 18001)",
    color: "linear-gradient(135deg, #78350f 0%, #d97706 100%)",
    summary: "Ringkasan menyeluruh Keselamatan & Kesehatan Kerja (K3), standar OHSAS 18001 (Klausul 4.1–4.6), HIRADC 5×5, rantai penyebab kecelakaan SOAC, serta regulasi K3 RI dan kebisingan.",
    keywords: "k3 ohsas 18001 soac hiradc hierarki pengendalian regulasi uu 1 1970 kebisingan lab k3",
    sections: [
      {
        heading: "Peta Materi K3, Etika Profesi & Lab Interaktif",
        type: "table",
        headers: ["Modul", "Fokus Bahasan", "Konsep Wajib Kuasai"],
        rows: [
          ["Lab K3", "Praktik HIRADC, SOAC, Kebisingan & AI", "Matriks 5×5 + 6 kontrol, Domino SOAC, Gunung Es, Kep-48/1996, Audit Pasal 4–5"],
          ["Modul 01", "Dasar K3, Gunung Es & SOAC", "Biaya langsung vs tak langsung ($10 vs $50+), 5 tahap domino SOAC"],
          ["Modul 02", "HIRADC 5×5 & Hierarki Pengendalian", "Skor Risiko L×S, 6 tingkat hierarki (Elimination s.d. PPE)"],
          ["Modul 03", "Regulasi K3 RI & Kebijakan OHSAS", "UU 1/1970, UU 13/2003, Kep-48/MenLH/1996 (dBA), Klausul 4.1–4.2"],
          ["Modul 04", "Klausul OHSAS 18001 (4.3–4.6)", "Perencanaan, Operasi, Tanggap Darurat, Audit Internal, Tinjauan Manajemen & Sertifikasi"]
        ],
        detail: "Materi K3 menggabungkan teori sistem manajemen internasional (OHSAS 18001 / PDCA) dengan penerapan praktis di lapangan (audit HIRADC 5×5 & investigasi SOAC)."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "lab-k3",
    isLab: true,
    code: "Lab K3",
    lec: "Praktik Interaktif",
    title: "Lab HIRADC 5×5, Domino SOAC, Kebisingan & Etika AI",
    color: "linear-gradient(135deg, #b45309 0%, #ea580c 100%)",
    summary: "Kalkulator interaktif Matriks Risiko HIRADC 5×5 lengkap dengan 6 tingkat hierarki pengendalian, simulator domino SOAC & Fenomena Gunung Es, uji baku kebisingan Kep-48/MENLH/11/1996, dan audit kasus Kode Etik AI/ML.",
    keywords: "lab k3 hiradc matriks 5x5 hierarki pengendalian soac domino gunung es kebisingan db etika ai ml",
    sections: [
      {
        heading: "Studio Interaktif K3 & Etika Profesi",
        type: "lab",
        labId: "k3-studio",
        detail: "Gunakan tab HIRADC 5×5 untuk melihat penurunan skor risiko saat memilih Elimination sampai PPE, tab SOAC untuk memutus rantai kecelakaan, dan tab Kebisingan & Etika AI untuk berlatih studi kasus pasal."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "k01",
    code: "Modul 01",
    lec: "OHSAS Bab 1",
    title: "Dasar K3, Fenomena Gunung Es & Model SOAC",
    color: "linear-gradient(135deg, #b45309 0%, #f59e0b 100%)",
    summary: "Mengapa K3 krusial bagi perusahaan, mitos keselamatan yang keliru, Fenomena Gunung Es biaya kecelakaan, dan 5 tahap Sequence of Accident Cause (SOAC).",
    keywords: "k3 ohsas ice rock phenomenon gunung es biaya langsung tidak langsung soac lack of control basic causes immediate causes incident loss",
    sources: [
      { id: "k3-ohsas", location: "Bab 1 (Pengantar)", snippet: "Fenomena Gunung Es ($10 biaya medis vs $50+ biaya tersembunyi) dan 5 tahap rantai penyebab kecelakaan SOAC/ILCI." },
      { id: "k3-soac-kos", location: "Studi Kasus Kos", snippet: "Contoh identifikasi bahaya dan analisis SOAC pada lingkungan hunian kos." }
    ],
    sections: [
      {
        heading: "Mitos Keliru vs Alasan K3 Menjadi Isu Kritis",
        type: "cards",
        items: [
          { title: "❌ Mitos Umum", body: "Menganggap kecelakaan hanya 'nasib sial', cedera kecil tidak penting, atau keselamatan cukup mengandalkan akal sehat." },
          { title: "⚖️ Tekanan Regulasi", body: "Permenaker No. 05/1996, ILO, LSM, dan Serikat Pekerja menuntut penerapan SMK3." },
          { title: "🌍 Isu Internasional & HAM", body: "Tragedi global (Chernobyl, kebocoran kimia Bhopal) serta hak asasi pekerja atas lingkungan kerja aman." },
          { title: "🚢 Hambatan Perdagangan", body: "Ketidakpatuhan terhadap standar OH&S dapat menghambat ekspor dan perdagangan internasional." }
        ],
        detail: "Aset terpenting perusahaan adalah manusianya. Ketika pekerja mengalami kecelakaan berat atau penyakit akibat kerja (misal infeksi merkuri pada paru), dampak terbesar bukan hanya pada pekerja tetapi juga keluarga yang bergantung padanya."
      },
      {
        heading: "Fenomena Gunung Es (Ice Rock Phenomenon)",
        type: "table",
        headers: ["Kategori Biaya", "Estimasi Proporsi", "Contoh Komponen Biaya"],
        rows: [
          ["Biaya Terlihat / Diasuransikan", "$10 (puncak gunung es)", "Biaya medis (medical) dan biaya kompensasi cedera/penyakit"],
          ["Biaya Tersembunyi / Tak Diasuransikan", "$50 atau lebih (5× lipat+)", "Kerusakan gedung/alat/produk, penundaan kerja, biaya hukum, sewa alat sementara, waktu investigasi, upah hilang, lembur pengawasan, biaya rekrut pengganti, dan hilangnya reputasi (loss of goodwill)"]
        ],
        detail: "Banyak manajemen hanya melihat biaya medis yang ditanggung asuransi, padahal biaya tidak langsung di bawah permukaan air jauh lebih besar dan langsung menggerus profit serta kepercayaan publik.",
        analogy: {
          title: "Gunung Es di Lautan",
          body: "Biaya medis di kuitansi rumah sakit hanyalah ujung kecil es di permukaan air; bagian terbesar yang menenggelamkan keuangan perusahaan berada di bawah permukaan (gangguan produksi, hukum, dan hilangnya kepercayaan pelanggan)."
        },
        pitfalls: [
          { wrong: "Memasukkan waktu investigasi atau hilangnya reputasi ke biaya terlihat/diasuransikan.", why: "Asuransi umumnya hanya menutup biaya medis dan kompensasi cedera langsung.", fix: "Pisahkan tegas: medis & kompensasi = terlihat ($10); operasional, hukum, penggantian & reputasi = tersembunyi ($50+)." }
        ]
      },
      {
        heading: "5 Tahap Rantai Penyebab Kecelakaan (SOAC / ILCI)",
        type: "flow",
        steps: [
          { title: "1. Lack of Control", body: "Sistem, standar, atau kepatuhan tidak memadai.", pill: "Akar Manajemen" },
          { title: "2. Basic Causes", body: "Personal Factors & Job/System Factors.", pill: "Penyebab Dasar" },
          { title: "3. Immediate Causes", body: "Sub-standard Acts & Sub-standard Conditions.", pill: "Gejala Langsung" },
          { title: "4. Incident", body: "Kontak dengan energi atau zat berbahaya.", pill: "Ambang Batas" },
          { title: "5. Loss", body: "Kerugian pada People, Property, & Process.", pill: "Dampak Akhir" }
        ],
        note: "Memutus rantai paling efektif dilakukan sejak tahap 1 (Lack of Control) dan tahap 2 (Basic Causes), bukan sekadar menyalahkan pekerja di tahap 3.",
        detailPoints: [
          "Lack of Control terjadi bila salah satu dari 3 hal lemah: Inadequate System, Inadequate Standards, atau Inadequate Compliance.",
          "Basic Causes terbagi dua: Personal Factors (kurang skill, stres, kelelahan) dan Job Factors (desain kerja buruk, perawatan alat kurang).",
          "Immediate Causes: tindakan tidak aman (misal tidak pakai APD) dan kondisi tidak aman (misal kabel terkelupas, lantai licin).",
          "Incident terjadi ketika kontak energi/zat melampaui batas ambang (threshold limit) tubuh atau struktur."
        ],
        workedExample: {
          title: "Bedah Kasus Teknisi Bengkel Terpeleset Oli",
          problem: "Teknisi terpeleset genangan oli hingga tangannya terbentur mesin dan dirawat 5 hari.",
          steps: [
            { label: "Tahap 1 — Lack of Control", body: "Belum ada SOP housekeeping rutin dan pengawasan kepatuhan pembersihan oli lemah." },
            { label: "Tahap 2 — Basic Causes", body: "Job factor (mesin bocor belum diservis, lampu redup) dan Personal factor (teknisi terburu-buru)." },
            { label: "Tahap 3 — Immediate Causes", body: "Sub-standard condition (oli di lantai) & Sub-standard act (tidak memakai sepatu anti-slip)." },
            { label: "Tahap 4–5 — Incident & Loss", body: "Kontak fisik ke lantai/mesin menyebabkan cedera pekerja (People) dan tertundanya servis pelanggan (Process)." }
          ],
          answer: "Jika manajemen memperbaiki SOP dan servis kebocoran mesin (Tahap 1–2), kecelakaan tidak pernah sampai ke Tahap 4–5."
        }
      }
    ],
    flashcards: [
      { front: "Ice Rock Phenomenon", back: "Biaya tak diasuransikan ($50+) akibat kecelakaan kerja jauh lebih besar dibanding biaya medis/asuransi yang terlihat ($10)." },
      { front: "SOAC", back: "Sequence of Accident Cause: Lack of Control → Basic Causes → Immediate Causes → Incident → Loss." },
      { front: "3 Penyebab Lack of Control", back: "Inadequate System, Inadequate Standards, dan Inadequate Compliance." },
      { front: "3 Objek Loss (Kerugian)", back: "People (manusia), Property (aset/alat), dan Process (terhentinya produksi/layanan)." }
    ],
    quiz: [
      { q: "Dalam Fenomena Gunung Es (Ice Rock Phenomenon), komponen mana yang termasuk biaya terlihat/diasuransikan?", opts: ["A. Hilangnya reputasi (loss of goodwill)","B. Biaya rekrutmen pekerja pengganti","C. Penundaan jadwal produksi","D. Biaya medis dan kompensasi cedera"], ans: "D", exp: "Biaya terlihat/diasuransikan adalah medical dan compensation costs, sedangkan lainnya adalah biaya tersembunyi.", sec: 1, why: ["Hilangnya reputasi termasuk biaya tersembunyi tidak diasuransikan di bawah permukaan gunung es.","Biaya rekrutmen dan pelatihan pekerja pengganti adalah biaya tersembunyi yang jauh lebih besar.","Penundaan jadwal produksi adalah kerugian tak langsung yang tidak ditanggung asuransi medis.",""] },
      { q: "Urutan yang tepat pada rantai penyebab kecelakaan (SOAC) adalah...", opts: ["A. Immediate Causes → Lack of Control → Basic Causes → Incident → Loss","B. Lack of Control → Basic Causes → Immediate Causes → Incident → Loss","C. Incident → Immediate Causes → Basic Causes → Lack of Control → Loss","D. Loss → Incident → Basic Causes → Immediate Causes → Lack of Control"], ans: "B", exp: "SOAC bergerak dari kelemahan pengendalian manajemen hingga menimbulkan kerugian (People, Property, Process).", sec: 2, why: ["Immediate Causes muncul setelah kelemahan manajemen dan Basic Causes, bukan di awal rantai.","","Incident terjadi akibat penyebab langsung dan dasar, bukan pemicu awal Lack of Control.","Urutan ini terbalik; Loss adalah akibat akhir setelah insiden terjadi."] },
      { q: "Tindakan tidak aman (sub-standard act) dan kondisi tidak aman (sub-standard condition) termasuk ke dalam tahap...", opts: ["A. Loss","B. Lack of Control","C. Basic Causes","D. Immediate Causes"], ans: "D", exp: "Sub-standard acts & conditions merupakan Immediate Causes (penyebab langsung).", sec: 2, why: ["Loss adalah dampak kerugian akhir pada manusia, properti, atau proses setelah kecelakaan.","Lack of Control adalah kelemahan sistem, standar, atau kepatuhan manajemen di hulu.","Basic Causes adalah akar penyebab berupa faktor personal dan faktor pekerjaan di balik tindakan tidak aman.",""] },
      { q: "Personal Factors dan Job Factors pada model SOAC termasuk dalam kategori...", opts: ["A. Incident","B. Basic Causes","C. Loss","D. Immediate Causes"], ans: "B", why: ["Incident merupakan kejadian, sedangkan faktor individu dan pekerjaan mendahuluinya.","","Loss adalah kerugian yang timbul sesudah kejadian.","Immediate causes merujuk pada tindakan atau kondisi langsung. Soal menanyakan faktor yang melatarbelakanginya."], exp: "Basic Causes (penyebab dasar) terdiri dari Personal Factors dan Job/System Factors.", sec: 2 },
      { q: "Tiga kelemahan yang membentuk tahap Lack of Control dalam SOAC adalah...", opts: ["A. Elimination, Substitution, PPE","B. Severity, Probability, Exposure","C. Inadequate System, Standards, dan Compliance","D. People, Property, Process"], ans: "C", exp: "Lack of Control disebabkan oleh sistem, standar, atau kepatuhan yang tidak memadai.", sec: 2, why: ["Elimination, Substitution, dan PPE adalah bagian dari Hierarki Pengendalian Risiko, bukan Lack of Control.","Severity, Probability, dan Exposure adalah parameter perhitungan nilai risiko, bukan kelemahan kontrol.","","People, Property, dan Process adalah tiga kategori kerugian pada tahap akhir Loss."] }
    ],
    essays: [
      {
        case: "Seorang teknisi bengkel terpeleset oli di lantai lalu tangannya terbentur mesin hingga harus dirawat 5 hari. Analisis kasus ini menggunakan 5 tahap SOAC dan jelaskan minimal 4 biaya tersembunyinya!",
        points: [
          "Lack of Control: belum ada SOP pembersihan tumpahan oli berkala atau pengawasan kepatuhan housekeeping lemah.",
          "Basic Causes: Job factor (mesin bocor belum diservis, pencahayaan kurang) & Personal factor (pekerja terburu-buru).",
          "Immediate Causes: Sub-standard condition (genangan oli di lantai) & Sub-standard act (berjalan tanpa sepatu safety anti-slip).",
          "Incident & Loss: kontak tubuh dengan lantai/mesin (Incident) → cedera pekerja & terhentinya layanan bengkel (Loss).",
          "Biaya tersembunyi: waktu investigasi, penundaan order pelanggan, biaya sewa/rekrut teknisi pengganti, upah waktu kerja hilang."
        ]
      }
    ]
  },
  {
    id: "k02",
    code: "Modul 02",
    lec: "OHSAS & HIRADC",
    title: "Manajemen Risiko (HIRADC 5×5 & Hierarki Pengendalian)",
    color: "linear-gradient(135deg, #c2410c 0%, #f97316 100%)",
    summary: "Tiga pilar manajemen risiko (Hazard Identification, Risk Assessment, Risk Control), rumus matriks penilaian risiko 5×5, serta 6 tingkat Hierarki Pengendalian Risiko.",
    keywords: "hiradc hazard identification risk assessment risk control severity probability exposure elimination substitution engineering administrative training ppe",
    sources: [
      { id: "k3-form-risiko", location: "Matriks 5×5", snippet: "Formulir standar penilaian risiko HIRADC 5×5 (Likelihood × Severity) dan penetapan hierarki pengendalian." },
      { id: "k3-ohsas", location: "Klausul 4.3.1", snippet: "Empat metode identifikasi bahaya serta 6 tingkat hierarki pengendalian dari Elimination hingga PPE." }
    ],
    sections: [
      {
        heading: "3 Pilar Manajemen Risiko Komprehensif (HIRADC)",
        type: "flow",
        steps: [
          { title: "1. Hazard Identification", body: "Temukan semua potensi bahaya di tiap aktivitas.", pill: "Riwayat, Konsultasi, JSC, Audit" },
          { title: "2. Risk Assessment", body: "Ukur tingkat risiko & tolerabilitasnya.", pill: "Severity × Probability" },
          { title: "3. Risk Control", body: "Tetapkan prioritas & terapkan kontrol.", pill: "Hierarki Pengendalian" }
        ],
        detail: "Empat metode utama Hazard Identification menurut materi OHSAS 18001:",
        detailPoints: [
          "History of injury & illness: cek catatan P3K, klaim kompensasi, dan wawancara karyawan tentang cedera yang pernah terjadi.",
          "Employee consultation: libatkan pekerja dan komite K3 yang paling tahu kondisi lapangan.",
          "Job Safety Checks (JSC): amati pekerjaan dari awal sampai selesai per langkah untuk menemukan bahaya tersembunyi.",
          "Safety audits: audit tertulis dari konsultan K3 eksternal atau perusahaan asuransi."
        ]
      },
      {
        heading: "Formula Penilaian Risiko (Risk Assessment)",
        type: "formula",
        equation: "Risk Score (G) = Likelihood / Probability (L) × Severity / Consequence (S)",
        explain: "Risiko adalah peluang terjadinya cedera atau penyakit akibat paparan bahaya. Faktor yang diperhitungkan: Severity (keparahan), Frequency/Probability (peluang), Exposure Intensity, dan Exposure Time.",
        example: "Pada audit HIRADC 5×5 hunian kos: LPG & kompor gas (L=3 × S=4 = 12, Risiko Tinggi); lantai kamar mandi licin (L=4 × S=3 = 12, Risiko Tinggi); kabel stop kontak menumpuk (L=3 × S=4 = 12).",
        detail: "Pada matriks OHSAS sederhana (skala 1–4): Severity 1 (ganggu progres), 2 (luka ringan), 3 (cacat/penyakit serius), 4 (kematian). Probability 1 (hampir tak mungkin), 2 (bisa terjadi tapi belum pernah tahu), 3 (pernah terjadi/lihat), 4 (bisa terjadi setiap saat).",
        workedExample: {
          title: "Menilai & Mengendalikan Bahaya Kabel Stop Kontak di Lab",
          problem: "Terminal kabel non-SNI bertumpuk di lantai jalur jalan mahasiswa menuju meja praktikum.",
          steps: [
            { label: "Identifikasi Bahaya", body: "Potensi tersandung jatuh serta panas berlebih/korsleting listrik." },
            { label: "Hitung Skor Awal (5×5)", body: "Peluang terjadi cukup sering (L=3) dan keparahan kebakaran/cedera tinggi (S=4) → G = 3 × 4 = 12 (Tinggi)." },
            { label: "Terapkan Hierarki Pengendalian", body: "Ganti ke terminal SNI ber-MCB (Substitution), pasang cable tray tertutup (Engineering), buat aturan larangan sambung bertingkat & inspeksi (Administration)." }
          ],
          answer: "Kombinasi 3 lapis kontrol menurunkan risiko dari Tinggi menjadi Rendah tanpa hanya mengandalkan APD."
        }
      },
      {
        heading: "Hierarki Pengendalian Risiko (Paling Efektif → Paling Rendah)",
        type: "table",
        headers: ["Urutan", "Tingkat Kontrol", "Penjelasan & Contoh Penerapan"],
        rows: [
          ["1 (Tertinggi)", "Elimination", "Menghapus sumber bahaya sepenuhnya dengan memodifikasi desain tempat kerja"],
          ["2", "Design / Substitution", "Mengganti bahan/alat berbahaya dengan yang lebih aman (misal bahan kimia kurang toksik, kabel SNI)"],
          ["3", "Engineering Controls", "Isolasi fisik, pelindung mesin (machine guards), alat bantu mekanis, ventilasi/peredam"],
          ["4", "Administration", "Prosedur kerja (SOP), jadwal inspeksi rutin, rambu peringatan, rotasi kerja"],
          ["5", "Training", "Pelatihan kompetensi, sosialisasi K3, dan pembiasaan perilaku aman"],
          ["6 (Terendah)", "Personal Protective Equipment (PPE / APD)", "Paling murah tetapi PALING TIDAK EFEKTIF; harus selalu dikombinasikan dengan kontrol lain"]
        ],
        detail: "Catatan penting ujian: PPE/APD adalah pertahanan terakhir (last resort) karena tidak menghilangkan sumber bahaya, hanya mengurangi dampak jika terjadi kontak.",
        analogy: {
          title: "Harimau di Dalam Ruangan",
          body: "Elimination berarti memindahkan harimau keluar gedung; Engineering berarti memasang kandang baja; Administration berarti menempel jadwal larangan masuk; PPE berarti tetap masuk ke dalam ruangan hanya berbekal jaket tebal."
        },
        pitfalls: [
          { wrong: "Mengandalkan APD/PPE sebagai satu-satunya solusi untuk risiko tinggi.", why: "Jika APD rusak atau lupa dipakai, bahaya langsung melukai pekerja karena sumbernya masih ada.", fix: "Prioritaskan Elimination, Substitution, dan Engineering terlebih dahulu; jadikan PPE lapisan tambahan terakhir." }
        ]
      }
    ],
    flashcards: [
      { front: "HIRADC", back: "Hazard Identification, Risk Assessment, and Determining Control." },
      { front: "Job Safety Checks", back: "Mengamati pekerjaan dari awal hingga akhir per langkah untuk menemukan potensi bahaya yang terlewat." },
      { front: "Kontrol Paling Efektif", back: "Elimination (menghilangkan sumber bahaya sepenuhnya)." },
      { front: "Posisi PPE / APD", back: "Opsi paling murah namun paling tidak efektif; wajib dipakai bersama metode pengendalian lainnya." }
    ],
    quiz: [
      { q: "Metode identifikasi bahaya dengan mengamati pekerjaan langkah demi langkah dari awal hingga selesai disebut...", opts: ["A. Risk Transfer","B. Job Safety Checks","C. Safety Audit","D. Management Review"], ans: "B", exp: "Job Safety Checks mencatat tiap tahap pekerjaan untuk menemukan potensi bahaya yang sebelumnya terlewat.", sec: 0, why: ["Risk Transfer adalah pengalihan dampak risiko (misalnya lewat asuransi), bukan observasi langkah kerja.","","Safety Audit mengevaluasi kepatuhan sistem K3 secara makro, bukan pemecahan satu tugas langkah demi langkah.","Management Review adalah tinjauan berkala manajemen puncak terhadap kinerja sistem K3."] },
      { q: "Manakah urutan Hierarki Pengendalian Risiko dari yang PALING efektif ke paling kurang efektif?", opts: ["A. Elimination → Substitution → Engineering → Administration → PPE","B. PPE → Administration → Engineering → Substitution → Elimination","C. Administration → Elimination → PPE → Engineering → Substitution","D. Substitution → PPE → Elimination → Engineering → Administration"], ans: "A", exp: "Elimination paling efektif karena menghapus bahaya; PPE paling akhir/kurang efektif.", sec: 2, why: ["","Urutan ini terbalik; PPE justru paling akhir dan paling rendah efektivitasnya.","Administration tidak lebih efektif daripada Elimination dan Engineering Controls.","PPE tidak boleh diletakkan di atas Elimination dan Engineering Controls."] },
      { q: "Memasang pelindung mesin (machine guards) dan penutup isolasi pada sumber bising termasuk pengendalian...", opts: ["A. Substitution","B. Personal Protective Equipment","C. Elimination","D. Engineering Controls"], ans: "D", exp: "Isolasi fisik, pelindung mekanis, dan alat bantu mekanik adalah Engineering Controls.", sec: 2, why: ["Substitution mengganti bahan atau proses berbahaya dengan yang lebih aman, bukan memasang penghalang fisik.","PPE dipakai langsung pada tubuh pekerja (seperti earplug), bukan pelindung yang terpasang pada mesin.","Elimination menghapus sumber bahaya seluruhnya, sedangkan mesin bising di sini masih beroperasi.",""] },
      { q: "Mengganti pelarut kimia beracun dengan bahan kimia yang tingkat bahayanya lebih rendah adalah contoh...", opts: ["A. Training","B. Administration","C. Substitution","D. PPE"], ans: "C", why: ["Pelatihan mengubah pengetahuan pekerja, bukan jenis pelarut.","Pengendalian administratif mengubah aturan kerja. Pada kasus ini bahan yang berubah.","","APD dikenakan pekerja. Penggantian bahan berlangsung pada sumber bahaya."], exp: "Design or Substitution mengganti material/proses berbahaya dengan alternatif lebih aman.", sec: 2 },
      { q: "Mengapa Personal Protective Equipment (PPE) ditempatkan di urutan terbawah hierarki pengendalian?", opts: ["A. Karena biaya pengadaan dan perawatannya paling tinggi dibanding kontrol lain","B. Karena penggunaannya tidak diizinkan oleh peraturan keselamatan kerja nasional","C. Karena hanya diwajibkan untuk pekerja tetap di area administrasi kantor","D. Karena tidak menghilangkan sumber bahaya dan efektivitasnya paling rendah"], ans: "D", exp: "PPE adalah opsi termurah sekaligus paling kurang efektif sehingga harus digabung dengan kontrol lain.", sec: 2, why: ["Sebaliknya, PPE justru relatif paling murah dibanding rekayasa teknik atau eliminasi proses.","Regulasi K3 tetap mewajibkan penyediaan PPE saat bahaya residual tidak bisa dihilangkan penuh.","PPE dipakai di area berisiko seperti bengkel, laboratorium, dan lapangan, bukan hanya administrasi kantor.",""] }
    ],
    essays: [
      {
        case: "Di laboratorium komputer terdapat kabel stop kontak yang menumpuk di lantai dekat jalur jalan mahasiswa. Terapkan HIRADC dan beri contoh minimal 3 tingkat hierarki pengendaliannya!",
        points: [
          "Identifikasi Bahaya: kabel bertumpuk berpotensi memicu korsleting/kebakaran dan bahaya tersandung.",
          "Penilaian Risiko: kemungkinan tersandung tinggi (L=4), keparahan cedera/kebakaran sedang-tinggi (S=3–4) → Risiko Tinggi.",
          "Pengendalian: (1) Substitution: ganti terminal kabel murah ke stop kontak berstandar SNI ber-MCB; (2) Engineering Control: pasang cable tray / jalur kabel tertanam di meja; (3) Administration: buat aturan larangan menyambung terminal bertingkat dan inspeksi lab berkala."
        ]
      }
    ]
  },
  {
    id: "k03",
    code: "Modul 03",
    lec: "OHSAS Bab 2 & 4.1–4.2",
    title: "Regulasi K3 Indonesia, Kebisingan & Kebijakan OHSAS 18001",
    color: "linear-gradient(135deg, #0f766e 0%, #0d9488 100%)",
    summary: "Manfaat penerapan OHSAS 18001, hierarki peraturan K3 di Indonesia (UU, PP, Permenaker), baku tingkat kebisingan Kep-48/MenLH/1996, serta syarat Kebijakan OH&S (Klausul 4.1–4.2).",
    keywords: "ohsas 18001 manfaat uu 1 1970 uu 13 2003 uu 23 1992 permenaker kebisingan db kep-48 menlh 1996 kebijakan 4.1 4.2",
    sources: [
      { id: "k3-ohsas", location: "Bab 2 & Klausul 4.1–4.2", snippet: "Hierarki peraturan K3 Indonesia (UU 1/1970), baku kebisingan Kep-48/MENLH/11/1996, dan syarat Kebijakan OH&S." }
    ],
    sections: [
      {
        heading: "5 Kunci Sukses & Manfaat OHSAS 18001",
        type: "cards",
        items: [
          { title: "🎯 5 Pilar Implementasi Sukses", body: "Complete Risk Management, Defined Responsibility, Systematic Operation Control, Proactive Performance Measurement, dan Periodic Management Review." },
          { title: "🔗 Kompatibel & Terintegrasi", body: "Mudah diintegrasikan dengan sistem manajemen mutu (ISO 9001) dan lingkungan (ISO 14001) serta dapat disertifikasi lembaga independen." },
          { title: "🛡️ Perlindungan & Kepatuhan", body: "Mengendalikan risiko K3, mengevaluasi kepatuhan hukum, meningkatkan kesadaran semua level, dan menjadi alat promosi/kepercayaan pemangku kepentingan." }
        ],
        detail: "OHSAS 18001 memberi pendekatan berbasis manajemen risiko proaktif sehingga organisasi tidak menunggu kecelakaan terjadi baru bertindak."
      },
      {
        heading: "Hierarki & Daftar Peraturan K3 Indonesia",
        type: "table",
        headers: ["Tingkatan", "Nomor Peraturan", "Isi Pokok"],
        rows: [
          ["Undang-Undang", "UU No. 1 Tahun 1970", "Keselamatan Kerja (payung hukum utama K3 di Indonesia)"],
          ["Undang-Undang", "UU No. 23 Tahun 1992", "Kesehatan"],
          ["Undang-Undang", "UU No. 13 Tahun 2003", "Ketenagakerjaan"],
          ["Peraturan Pemerintah", "PP No. 19 Tahun 1973 & PP No. 64 Tahun 2005", "Pengawasan keselamatan pertambangan & Penyelenggaraan Jamsostek"],
          ["Peraturan Menteri", "Per-01/Men/1980, Per-02/Men/1980, Per-01/Men/1981, Per-03/Men/1982, Per-03/Men/1985", "K3 Konstruksi, Pemeriksaan kesehatan tenaga kerja, Lapor penyakit akibat kerja, Pelayanan kesehatan kerja, K3 pemakaian asbes"]
        ],
        detail: "Urutan hierarki peraturan di Indonesia pada materi: UU RI → PP RI / Keppres → Keputusan/Peraturan Menteri → SK Gubernur → SK Walikota/Bupati.",
        analogy: {
          title: "Piramida Aturan Lalu Lintas",
          body: "UU No. 1/1970 adalah payung besar seperti UU Lalu Lintas; PP dan Permenaker adalah aturan teknis turunan untuk tiap sektor (konstruksi, kesehatan, asbes) agar mudah ditegakkan di lapangan."
        }
      },
      {
        heading: "Baku Tingkat Kebisingan (Kep-48/MENLH/11/1996)",
        type: "table",
        headers: ["Peruntukan Kawasan / Lingkungan", "Batas Maksimal dB(A)"],
        rows: [
          ["Ruang Terbuka Hijau (RTH)", "50 dB(A)"],
          ["Perumahan & Pemukiman, Rumah Sakit, Sekolah, Tempat Ibadah", "55 dB(A)"],
          ["Pemerintahan & Fasilitas Umum, Cagar Budaya", "60 dB(A)"],
          ["Perkantoran & Perdagangan", "65 dB(A)"],
          ["Industri, Perdagangan & Jasa, Rekreasi, Bandara/Stasiun/Pelabuhan", "70 dB(A)"]
        ],
        detail: "Nilai ambang ini sering muncul di soal pilihan ganda: ingat pola 50 (RTH), 55 (hunian/RS/sekolah/ibadah), 60 (pemerintahan/cagar budaya), 65 (perkantoran), dan 70 (industri/transportasi).",
        pitfalls: [
          { wrong: "Menukar batas kebisingan Perkantoran (65 dBA) dengan Sekolah/Rumah Sakit (55 dBA).", why: "Sekolah dan rumah sakit menuntut tingkat ketenangan lebih tinggi dibanding gedung kantor komersial.", fix: "Hafalkan tangga naik 5 dB: RTH 50 → Hunian/RS/Sekolah 55 → Pemerintah 60 → Kantor 65 → Industri 70 dB(A)." }
        ]
      },
      {
        heading: "Klausul 4.1 (Umum) & 4.2 (Kebijakan OH&S)",
        type: "chips",
        chips: [
          ["Ditetapkan Top Management", "komitmen nyata pimpinan puncak"],
          ["Sesuai Skala Risiko", "relevan dengan jenis & skala bahaya organisasi"],
          ["Continual Improvement", "komitmen peningkatan terus-menerus"],
          ["Taat Hukum", "komitmen patuh perundang-undangan & syarat lain"],
          ["Dikomunikasikan & Terbuka", "dipahami seluruh personil & terbuka untuk umum"],
          ["Ditinjau Berkala", "memastikan kebijakan tetap relevan"]
        ],
        detail: "5 Syarat Kebijakan Efektif: (1) Memenuhi persyaratan standar, (2) Dapat diterjemahkan ke tujuan & sasaran, (3) Mudah dimengerti karyawan, (4) Menampung aspirasi pihak terkait, (5) Fleksibel untuk waktu yang lama.",
        workedExample: {
          title: "Menyusun Draf Kebijakan OH&S Pabrik Baru (Klausul 4.2)",
          problem: "Direksi meminta draf ringkas kebijakan K3 yang lolos audit awal OHSAS 18001.",
          steps: [
            { label: "Pengesahan Top Management", body: "Kebijakan wajib ditandatangani langsung pimpinan puncak, bukan hanya staf HR atau supervisor." },
            { label: "Cantumkan 3 Komitmen Wajib", body: "Pengendalian risiko K3, kepatuhan pada regulasi RI (UU 1/1970, Kep-48/1996), dan perbaikan berkelanjutan." },
            { label: "Komunikasi & Tinjauan", body: "Pasang di area kerja agar dipahami semua personil & tamu, buka akses untuk publik, dan jadwalkan tinjauan tahunan." }
          ],
          answer: "Kebijakan yang sah harus singkat, ditandatangani pimpinan puncak, terhubung ke sasaran terukur, dan dipahami pekerja."
        }
      }
    ],
    flashcards: [
      { front: "UU No. 1 Tahun 1970", back: "Undang-Undang tentang Keselamatan Kerja (regulasi induk K3 Indonesia)." },
      { front: "Batas Kebisingan Sekolah & RS", back: "55 dB(A) berdasarkan Kep-48/MENLH/11/1996." },
      { front: "Batas Kebisingan Kawasan Industri", back: "70 dB(A) berdasarkan Kep-48/MENLH/11/1996." },
      { front: "Siapa Menetapkan Kebijakan OH&S?", back: "Top Management (Manajemen Puncak), sesuai Klausul 4.2 OHSAS 18001." }
    ],
    quiz: [
      { q: "Undang-Undang di Indonesia yang menjadi payung hukum utama tentang Keselamatan Kerja adalah...", opts: ["A. UU No. 1 Tahun 1970","B. PP No. 64 Tahun 2005","C. Kep-48/MenLH/1996","D. UU No. 23 Tahun 1992"], ans: "A", exp: "UU No. 1 Tahun 1970 mengatur tentang Keselamatan Kerja.", sec: 1, why: ["","PP No. 64 Tahun 2005 bukan payung undang-undang pokok Keselamatan Kerja di Indonesia.","Kep-48/MenLH/1996 khusus mengatur baku tingkat kebisingan lingkungan, bukan UU pokok K3.","UU No. 23 Tahun 1992 mengatur kesehatan secara umum, bukan payung utama Keselamatan Kerja."] },
      { q: "Menurut Kep-48/MENLH/11/1996, baku tingkat kebisingan maksimal untuk lingkungan sekolah dan rumah sakit adalah...", opts: ["A. 70 dB(A)","B. 50 dB(A)","C. 55 dB(A)","D. 65 dB(A)"], ans: "C", why: ["70 lebih tinggi 15 dB dari nilai rujukan untuk dua lingkungan pada soal.","50 lebih rendah 5 dB. Pertanyaan meminta nilai untuk kategori tertentu, bukan angka terkecil.","","65 lebih tinggi 10 dB dari nilai untuk kategori yang ditanyakan."], exp: "Perumahan, Rumah Sakit, Sekolah, dan Tempat Ibadah memiliki batas 55 dB(A).", sec: 2 },
      { q: "Baku tingkat kebisingan paling ketat (50 dB(A)) berlaku pada kawasan...", opts: ["A. Industri","B. Perkantoran","C. Bandar Udara","D. Ruang Terbuka Hijau"], ans: "D", exp: "Ruang Terbuka Hijau memiliki batas terendah yaitu 50 dB(A).", sec: 2, why: ["Kawasan industri memiliki ambang kebisingan lebih longgar (70 dB(A)), bukan 50 dB(A).","Kawasan perkantoran dan perdagangan memiliki batas 65 dB(A), lebih tinggi dari 50 dB(A).","Bandar udara berada di kisaran kebisingan jauh lebih tinggi dibanding batas 50 dB(A).",""] },
      { q: "Siapakah yang wajib menetapkan Kebijakan OH&S menurut Klausul 4.2 OHSAS 18001?", opts: ["A. Manajemen Puncak (Top Management) perusahaan","B. Pemasok bahan baku dan kontraktor luar lokasi","C. Pelanggan utama serta perwakilan regulator daerah","D. Petugas keamanan dan tim tanggap darurat gedung"], ans: "A", exp: "Klausul 4.2 mewajibkan Top Management menetapkan kebijakan OH&S yang jelas.", sec: 3, why: ["","Pemasok dan kontraktor mengikuti kebijakan K3 perusahaan, bukan pihak yang menetapkannya.","Pelanggan dan regulator tidak berwenang menetapkan kebijakan internal OH&S organisasi.","Tim keamanan dan tanggap darurat adalah pelaksana operasional, bukan penentu kebijakan puncak."] },
      { q: "OHSAS 18001 dirancang agar mudah diintegrasikan dengan standar sistem manajemen internasional lain, yaitu...", opts: ["A. ISO 9001 dan ISO 22000","B. ISO 9001 dan ISO 14001","C. ISO 27001 dan ISO 22000","D. ISO 50001 dan ISO 27001"], ans: "B", exp: "OHSAS 18001 kompatibel dan mudah diintegrasikan dengan ISO 9001 dan ISO 14001. Catatan: secara internasional OHSAS 18001 kini telah digantikan oleh ISO 45001.", sec: 0, why: ["ISO 22000 khusus keamanan pangan, bukan pasangan standar umum integrasi OHSAS 18001.","","ISO 27001 fokus pada keamanan informasi dan ISO 22000 pada pangan, bukan pasangan inti mutu-lingkungan.","ISO 50001 fokus pada manajemen energi dan ISO 27001 pada keamanan informasi."] }
    ],
    essays: [
      {
        case: "Sebuah pabrik manufaktur baru ingin menyusun Kebijakan OH&S sesuai Klausul 4.2 OHSAS 18001. Sebutkan 3 komitmen inti yang wajib tertulis dan 5 syarat agar kebijakan tersebut efektif!",
        points: [
          "3 Komitmen inti: (1) pengendalian setiap bahaya K3, (2) kepatuhan pada peraturan perundang-undangan & persyaratan lain, (3) perbaikan berkesinambungan (continual improvement).",
          "Kebijakan harus didokumentasikan, dikomunikasikan ke seluruh personil, terbuka untuk umum, dan ditinjau berkala.",
          "5 syarat efektif: memenuhi standar, bisa diterjemahkan ke sasaran, mudah dimengerti karyawan, menampung aspirasi pihak terkait, fleksibel jangka panjang."
        ]
      }
    ]
  },
  {
    id: "k04",
    code: "Modul 04",
    lec: "OHSAS 4.3 – 4.6",
    title: "Klausul OHSAS 18001: Perencanaan, Operasi, Evaluasi & Sertifikasi",
    color: "linear-gradient(135deg, #1d4ed8 0%, #4338ca 100%)",
    summary: "Siklus lengkap Klausul 4.3 (Perencanaan), 4.4 (Penerapan & Operasi termasuk Dokumentasi & Tanggap Darurat), 4.5 (Pemeriksaan, Rekaman, Audit Internal), 4.6 (Tinjauan Manajemen), hingga alur Sertifikasi.",
    keywords: "klausul 4.3 4.4 4.5 4.6 perencanaan penerapan operasi dokumentasi tanggap darurat pemantauan audit internal tinjauan manajemen sertifikasi surveillance",
    sources: [
      { id: "k3-ohsas", location: "Klausul 4.3 – 4.6", snippet: "Siklus PDCA OHSAS 18001 mulai perencanaan, piramida dokumentasi 4 lapis, tanggap darurat, audit internal, tinjauan manajemen, dan surveillance audit." }
    ],
    sections: [
      {
        heading: "Klausul 4.3 Perencanaan (Planning)",
        type: "cards",
        items: [
          { title: "4.3.1 Identifikasi Bahaya & Risiko", body: "Mencakup aktivitas rutin & non-rutin, seluruh personil (termasuk subkontraktor & tamu), serta fasilitas tempat kerja." },
          { title: "4.3.2 Undang-Undang & Syarat Lain", body: "Prosedur mengidentifikasi, memperbarui, dan mengomunikasikan regulasi nasional/daerah maupun kesepakatan pelanggan/masyarakat." },
          { title: "4.3.3–4.3.4 Sasaran & Program OH&S", body: "Sasaran terukur (misal Zero Accident) dilengkapi penanggung jawab, sumber daya/dana, rencana tindakan, dan batas waktu." }
        ],
        detail: "Program manajemen OH&S harus ditinjau berkala dan disesuaikan bila ada perubahan aktivitas, produk, atau kondisi operasional perusahaan.",
        pitfalls: [
          { wrong: "Menyusun identifikasi bahaya hanya untuk karyawan tetap bagian produksi.", why: "Tamu, subkontraktor, dan aktivitas non-rutin (perbaikan mesin, kunjungan) juga menghadapi bahaya di lokasi kerja.", fix: "Klausul 4.3.1 mewajibkan cakupan seluruh aktivitas rutin/non-rutin dan semua personil termasuk tamu & subkontraktor." }
        ]
      },
      {
        heading: "Klausul 4.4 Penerapan & Operasi (7 Sub-Klausul)",
        type: "table",
        headers: ["Klausul", "Judul", "Inti Persyaratan"],
        rows: [
          ["4.4.1", "Struktur & Tanggung Jawab", "Tugas & wewenang terdokumentasi; manajemen puncak menunjuk wakil manajemen & menyediakan sumber daya"],
          ["4.4.2", "Kompetensi, Training & Awareness", "Personil kompeten (pendidikan/pelatihan/pengalaman); sadar konsekuensi K3 & tanggap darurat"],
          ["4.4.3", "Konsultasi & Komunikasi", "Karyawan dilibatkan dalam kebijakan, konsultasi perubahan, dan terwakili dalam K3"],
          ["4.4.4", "Dokumentasi", "Hierarki 4 lapis: Pedoman (Kebijakan) → Prosedur (Antar-Dept) → Instruksi Kerja (Stasiun Kerja) → Rekaman"],
          ["4.4.5", "Pengendalian Dokumen", "Disetujui sebelum dipakai, revisi teridentifikasi, tersedia di lokasi kerja, dokumen kadaluarsa ditandai"],
          ["4.4.6", "Pengendalian Operasional", "Prosedur terdokumentasi untuk operasi berisiko, pemeliharaan, komunikasi ke pemasok/kontraktor"],
          ["4.4.7", "Kesiagaan & Tanggap Darurat", "Identifikasi potensi darurat (kebakaran, crane jatuh, longsor, tangki pecah), uji berkala, tinjau pasca-insiden"]
        ],
        detail: "Piramida Dokumentasi (4.4.4): Paling atas Pedoman/Kebijakan (level perusahaan), tengah Prosedur (antar departemen), bawah Instruksi Kerja & spesifikasi (stasiun kerja individual).",
        analogy: {
          title: "Piramida Buku Aturan Sekolah",
          body: "Pedoman = Visi & tata tertib sekolah; Prosedur = alur izin antar-bagian (TU & guru); Instruksi Kerja = langkah rinci di satu ruang lab; Rekaman = lembar absen/bukti pemeriksaan yang sudah diisi."
        }
      },
      {
        heading: "Klausul 4.5 (Pemeriksaan) & 4.6 (Tinjauan Manajemen)",
        type: "cards",
        items: [
          { title: "4.5.1 Pemantauan & Pengukuran", body: "Ukur kinerja kualitatif & kuantitatif, pantau kecelakaan, penyakit, hingga kejadian hampir celaka (near-miss)." },
          { title: "4.5.2 Investigasi & Perbaikan", body: "Investigasi kecelakaan/ketidaksesuaian, tindakan perbaikan & pencegahan ditinjau dulu lewat risk assessment." },
          { title: "4.5.3–4.5.4 Pengendalian Rekaman", body: "Catatan (pelatihan, audit, kalibrasi, insiden) harus terbaca, mampu telusur, terlindungi, dengan masa retensi jelas." },
          { title: "4.5.5 Audit Internal", body: "Audit terjadwal berbasis risiko oleh personil independen untuk menilai kesesuaian sistem & melapor ke manajemen." },
          { title: "4.6 Tinjauan Manajemen", body: "Top Management mengevaluasi kesesuaian, kecukupan, dan efektivitas sistem secara berkala (hasil audit, kebijakan, perubahan).", highlight: true }
        ],
        detail: "5 Tahap Implementasi hingga Sertifikasi: (1) Pengenalan (bentuk tim) → (2) Persiapan (HIRADC, kebijakan, SOP) → (3) Penerapan → (4) Evaluasi (Audit Internal & Tinjauan Manajemen) → (5) Sertifikasi (Pre-audit, Certification Audit, Sertifikat, Surveillance).",
        workedExample: {
          title: "Peta Jalan Sertifikasi OHSAS 18001 untuk Perusahaan Baru",
          problem: "Perusahaan logistik ingin memperoleh sertifikat K3 resmi dalam 12 bulan.",
          steps: [
            { label: "Tahap 1–2: Pengenalan & Persiapan", body: "Bentuk tim K3, susun HIRADC, kebijakan 4.2, sasaran, dan piramida dokumentasi 4.4.4." },
            { label: "Tahap 3–4: Penerapan & Evaluasi", body: "Sosialisasikan SOP & uji darurat 4.4.7, kumpulkan rekaman 4.5.4, lakukan Audit Internal independen 4.5.5, dan tutup dengan Tinjauan Manajemen 4.6." },
            { label: "Tahap 5: Sertifikasi & Surveillance", body: "Jalani pre-audit dan certification audit dari lembaga independen, perbaiki temuan, raih sertifikat, lalu jaga kepatuhan lewat Surveillance Audit berkala." }
          ],
          answer: "Sertifikasi bukan garis finis akhir—Surveillance Audit memastikan sistem tetap hidup setelah sertifikat terbit."
        }
      }
    ],
    flashcards: [
      { front: "4 Lapis Dokumentasi (4.4.4)", back: "Pedoman (Kebijakan) → Prosedur → Instruksi Kerja/Referensi → Form Rekaman." },
      { front: "Klausul 4.4.7", back: "Kesiagaan dan Tanggap Darurat (prosedur darurat, simulasi berkala, evaluasi pasca-insiden)." },
      { front: "Klausul 4.5.5", back: "Audit Internal: dilakukan oleh personil independen berdasarkan hasil risk assessment dan audit sebelumnya." },
      { front: "Surveillance Audit", back: "Kunjungan pengawasan berkala oleh lembaga sertifikasi setelah perusahaan menerima sertifikat." }
    ],
    quiz: [
      { q: "Siapa saja yang aktivitasnya wajib dicakup dalam identifikasi bahaya pada Klausul 4.3.1 OHSAS 18001?", opts: ["A. Hanya manajer tetap","B. Hanya pekerja lapangan","C. Seluruh personil di tempat kerja termasuk subkontraktor dan tamu","D. Hanya bagian keuangan"], ans: "C", exp: "Klausul 4.3.1 mencakup aktivitas rutin/non-rutin serta seluruh personil termasuk subkontraktor dan tamu.", sec: 0, why: ["Manajer tetap hanya sebagian kecil pihak di lokasi kerja sehingga cakupannya terlalu sempit.","Pekerja lapangan saja mengabaikan risiko pada staf kantor, subkontraktor, dan tamu.","","Bagian keuangan tidak mewakili seluruh personel yang terpapar bahaya di tempat kerja."] },
      { q: "Kewajiban menyusun rencana tanggap darurat (seperti kebakaran atau tangki pecah) dan mengujinya berkala diatur pada Klausul...", opts: ["A. 4.4.7","B. 4.3.2","C. 4.6","D. 4.2"], ans: "A", exp: "Klausul 4.4.7 mengatur Kesiagaan dan Tanggap Darurat.", sec: 1, why: ["","Klausul 4.3.2 membahas persyaratan peraturan perundangan dan persyaratan lainnya.","Klausul 4.6 mengatur Tinjauan Manajemen oleh manajemen puncak.","Klausul 4.2 mengatur penetapan Kebijakan OH&S, bukan prosedur tanggap darurat."] },
      { q: "Dalam pengendalian dokumen (4.4.5), apa yang harus dilakukan terhadap dokumen kadaluarsa yang masih disimpan untuk arsip?", opts: ["A. Dihapus seluruh riwayat revisinya","B. Dibiarkan tercampur dengan dokumen aktif","C. Ditandai sebagai dokumen kedaluwarsa","D. Langsung dibagikan ke pekerja baru"], ans: "C", why: ["Menghapus riwayat membuat asal revisi sulit ditelusuri.","Pencampuran tanpa tanda membuat versi lama mudah disangka masih berlaku.","","Membagikan salinan lama kepada pekerja baru berisiko membuatnya dipakai sebagai acuan aktif."], exp: "Dokumen kadaluarsa yang masih disimpan wajib diberi tanda identifikasi agar tidak dipakai keliru.", sec: 1 },
      { q: "Sebelum tindakan perbaikan dan pencegahan diterapkan (4.5.2), prosedur mensyaratkan tindakan tersebut harus ditinjau melalui...", opts: ["A. Promosi pemasaran","B. Pengurangan gaji","C. Penghapusan rekaman","D. Risk assessment"], ans: "D", exp: "Tindakan perbaikan/pencegahan harus melewati risk assessment agar tidak memicu bahaya baru.", sec: 2, why: ["Promosi pemasaran tidak berkaitan dengan pengendalian risiko tindakan perbaikan K3.","Pengurangan gaji bukan prosedur evaluasi keselamatan dalam OHSAS 18001.","Rekaman K3 justru harus dipelihara sebagai bukti audit, bukan dihapus.",""] },
      { q: "Tahap terakhir pada langkah audit oleh lembaga sertifikasi setelah sertifikat diserahkan adalah...", opts: ["A. Audit pengawasan","B. Penyusunan instruksi kerja","C. Identifikasi tamu","D. Pembentukan tim"], ans: "A", exp: "Langkah audit lembaga sertifikasi diakhiri dengan kunjungan pengawasan berkala (Surveillance).", sec: 2, why: ["","Penyusunan instruksi kerja dilakukan jauh sebelum sertifikasi pada tahap persiapan internal.","Identifikasi tamu termasuk tahap operasional identifikasi bahaya, bukan tahap akhir sertifikasi.","Pembentukan tim K3 terjadi di tahap awal implementasi sebelum audit sertifikasi."] }
    ],
    essays: [
      {
        case: "Jelaskan 5 tahap penerapan OHSAS 18001 dari awal hingga perusahaan meraih sertifikat resmi!",
        points: [
          "1. Pengenalan: bentuk tim OHSAS, pemahaman pimpinan & karyawan.",
          "2. Persiapan: identifikasi bahaya & kontrol risiko, susun kebijakan, sasaran/program, identifikasi regulasi, pedoman/SOP/IK.",
          "3. Penerapan: sosialisasi dokumen, implementasi lapangan, pemantauan & pembuatan rekaman.",
          "4. Evaluasi: pelatihan internal auditor, audit internal, tinjauan manajemen, tindakan perbaikan/pencegahan.",
          "5. Sertifikasi: tunjuk lembaga sertifikasi, pre-assessment, certification audit, perbaikan, terbit sertifikat & surveillance."
        ]
      }
    ]
  }
];
