window.PORTAL_DATA.modules.arkom = [
  {
    id: "home",
    isOverview: true,
    code: "Peta Arkom",
    lec: "Bab 1–7 + Bilangan",
    title: "Peta Konsep Arsitektur & Organisasi Komputer",
    color: "linear-gradient(135deg, #0c4a6e 0%, #0284c7 100%)",
    summary: "Panduan lengkap Arsitektur Komputer D4 TRK Polines sesuai Kisi & Soal UTS 2026: Bab 1–7, Eksekusi Instruksi CPU, Sistem Bilangan Bulat & Pecahan, Rangkaian Digital Elektronik, hingga Perakitan & Troubleshooting PC.",
    keywords: "arsitektur komputer organisasi tanenbaum stallings multi level ias cpu register bus motherboard memori cache io bios post biner oktal heksa pecahan gerbang logika perakitan",
    sections: [
      {
        heading: "Peta 10 Modul Fokus & Lab Konverter / Gerbang Logika",
        type: "table",
        headers: ["Modul", "Cakupan Materi", "Inti Kompetensi"],
        rows: [
          ["Lab AK", "Bilangan & Gerbang Logika", "Konversi bulat+pecahan dengan langkah bagi/kali + diagram gerbang SVG live"],
          ["AK 01", "Bab 1 • Pendahuluan", "Organisasi (Tanenbaum) vs Arsitektur (Stallings), mesin multi-level"],
          ["AK 02", "Bab 2 • Evolusi Komputer", "Manual/Mekanikal/Gen 1–5, Arsitektur IAS, peningkat kinerja CPU/memori"],
          ["AK 03", "Bab 3 • Sistem Komputer", "Hardware/Software/Brainware, output hardcopy/softcopy, ROM BIOS & POST"],
          ["AK 04", "Bab 4 & UTS • CPU", "Register PC/IR/AC/MAR/MBR, siklus Fetch-Execute, interupsi & soal UTS 450"],
          ["AK 05", "Bab 5 • Motherboard & Bus", "Komponen internal mobo, karakteristik bus, Data/Address/Control Bus"],
          ["AK 06", "Bab 6 • Memori", "Hirarki memori, satuan pengalamatan, RAM vs ROM, peran Cache SRAM"],
          ["AK 07", "Bab 7 • Modul I/O", "Alasan modul I/O (20ns vs >100ns), fungsi, antarmuka, DMA/Interrupt"],
          ["AK 08", "Perkuliahan 10 & Tugas", "Sistem bilangan bulat/pecahan & aritmetika biner/oktal/heksa"],
          ["AK 09", "Rangkaian Digital", "Gerbang AND/OR/NOT/NAND/NOR/XOR/XNOR & fungsi f(x,y)=xy+x'y"],
          ["AK 10", "Praktikum 1–4 & IT Support", "Perakitan PC, instalasi OS/driver & troubleshooting komputer/printer"]
        ]
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "lab-arkom",
    isLab: true,
    code: "Lab AK",
    lec: "Praktik Interaktif",
    title: "Konverter Bilangan (Bulat & Pecahan) & Lab Gerbang Logika",
    color: "linear-gradient(135deg, #0369a1 0%, #06b6d4 100%)",
    summary: "Konversi simultan Desimal, Biner, Oktal, dan Heksadesimal termasuk angka pecahan lengkap dengan tabel langkah pembagian/perkalian berulang, ditambah simulator interaktif gerbang logika AND/OR/NOT/NAND/NOR/XOR/XNOR dan rangkaian f(x,y)=xy+x'y.",
    keywords: "lab konverter bilangan pecahan biner oktal heksa gerbang logika and or not nand nor xor xnor tabel kebenaran",
    sections: [
      {
        heading: "Simulasi Konversi Bilangan & Gerbang Logika",
        type: "lab",
        labId: "arkom-digital",
        detail: "Gunakan preset langsung dari soal Tugas Pecahan dan UTS TI 2026 (0,84375₁₀, 5,625₁₀, AF3,79₁₆, 13,293₁₀) untuk memverifikasi langkah kerja manualmu."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "ak01",
    code: "AK 01",
    lec: "Bab 1",
    title: "Organisasi vs Arsitektur Komputer & Mesin Multi-Level",
    color: "linear-gradient(135deg, #0369a1 0%, #2563eb 100%)",
    summary: "Perbedaan mendasar Organisasi Komputer (Tanenbaum) dan Arsitektur Komputer (Stallings), konsep komputer sebagai mesin bertingkat (multi-level), serta fungsi dan struktur dasar komputer.",
    keywords: "organisasi arsitektur tanenbaum stallings mesin multi level fungsi struktur komputer",
    sources: [
      { id: "ak-bab1", location: "Sub 1.2–1.3", snippet: "Organisasi terkait unit operasional & interkoneksi (sinyal kontrol, memori); Arsitektur terkait atribut yang berdampak langsung bagi programmer (set instruksi, jumlah bit, pengalamatan)." }
    ],
    sections: [
      {
        workedExample: {"title":"Dua CPU dengan instruksi sama","problem":"CPU A dan B menjalankan instruksi ADD yang sama tetapi waktu eksekusinya berbeda.","steps":["Tentukan hal yang dilihat pemrogram, yaitu operasi, operand dan hasil ADD.","Bandingkan cara mewujudkannya, misalnya susunan unit eksekusi dan pipeline.","Instruksi yang sama menunjukkan kesamaan pada aspek arsitektur ini. Susunan unit merupakan aspek organisasi.","Apakah perbedaan waktu saja membuktikan set instruksinya berbeda?"]},
        heading: "Organisasi vs Arsitektur Komputer",
        type: "table",
        headers: ["Aspek", "Arsitektur Komputer (Stallings)", "Organisasi Komputer (Tanenbaum)"],
        rows: [
          ["Fokus Utama", "Atribut yang terlihat programmer & berdampak pada eksekusi logis", "Unit operasional fisik & hubungan antarkomponen"],
          ["Contoh", "Set instruksi, jumlah bit data, aritmetika, pengalamatan, mekanisme I/O", "Sinyal kontrol, antarmuka peripheral, teknologi memori"],
          ["Umur Konsep", "Dapat bertahan bertahun-tahun (mis. x86)", "Cepat berubah mengikuti teknologi manufaktur"]
        ],
        analogy: { title: "Pedal Mobil vs Teknologi Mesin", body: "Tata letak gas-rem-setir adalah arsitektur (sama di banyak generasi mobil); sedangkan mesin bensin, turbo, atau listrik di balik kap adalah organisasi." }
      },
      {
        heading: "Konsep Komputer sebagai Mesin Multi-Level",
        type: "flow",
        steps: [
          { title: "Level Atas", body: "Bahasa tingkat tinggi (Python/C) mudah ditulis manusia.", pill: "Problem Oriented" },
          { title: "Assembly / OS", body: "Instruksi simbolik & layanan sistem operasi.", pill: "Penerjemah" },
          { title: "ISA (Mesin)", body: "Instruksi biner yang dipahami arsitektur CPU.", pill: "Opcode" },
          { title: "Microarch & Digital", body: "Sirkuit gerbang logika & transistor fisik.", pill: "Hardware" }
        ],
        detail: "Setiap level dibangun di atas level sebelumnya (abstraksi) sehingga kompleksitas hardware dapat disembunyikan. Programmer aplikasi tidak perlu mengatur tegangan transistor satu per satu."
      }
    ],
    flashcards: [
      { front: "Arsitektur Komputer (Stallings)", back: "Atribut sistem yang terlihat programmer: set instruksi, lebar bit data, teknik pengalamatan, mekanisme I/O." },
      { front: "Organisasi Komputer", back: "Struktur operasional & interkoneksi komponen: sinyal kontrol, antarmuka peripheral, teknologi memori." },
      { front: "Mesin Multi-Level", back: "Hierarki abstraksi berlapis dari bahasa tinggi hingga logika digital sehingga kompleksitas mudah dikelola." },
      { front: "4 Fungsi Dasar Komputer", back: "Pengolahan data, penyimpanan data, pemindahan data, dan kendali (control)." }
    ],
    quiz: [
      { q: "Contoh atribut yang termasuk dalam kajian ARSITEKTUR komputer (bukan sekadar organisasi) adalah...", opts: ["A. Set instruksi CPU","B. Jenis kabel sinyal kontrol","C. Teknologi kapasitor RAM","D. Warna PCB motherboard"], ans: "A", exp: "Arsitektur mencakup atribut yang berdampak langsung bagi programmer.", sec: 0, why: ["","Sinyal kontrol internal termasuk detail implementasi perangkat keras (organisasi).","Teknologi fisik memori/kapasitor RAM masuk ranah organisasi, bukan arsitektur.","Warna papan sirkuit adalah aspek estetika fisik, bukan atribut arsitektur."] },
      { q: "Pabrik CPU membuat dua seri prosesor dengan set instruksi sama tetapi teknologi cache berbeda. Hal ini menunjukkan...", opts: ["A. Keduanya berbeda total","B. Bukan komputer multi-level","C. Arsitektur berbeda, organisasi sama","D. Arsitektur sama, organisasi berbeda"], ans: "D", exp: "Arsitektur x86 bertahan sama sementara organisasi internal berkembang.", sec: 0, why: ["Karena set instruksinya sama, kode biner program tetap kompatibel sehingga tidak berbeda total.","Struktur abstraksi multi-level tetap berlaku pada kedua seri prosesor tersebut.","Terbalik: set instruksi adalah arsitektur (sama), sedangkan desain cache adalah organisasi (berbeda).",""] },
      { q: "Tujuan utama memandang komputer sebagai mesin multi-level adalah...", opts: ["A. Memecah kerumitan per lapis","B. Menghindari penggunaan biner","C. Menambah konsumsi listrik","D. Menghapus kebutuhan memori"], ans: "A", exp: "Abstraksi membuat tiap lapisan fokus pada tugasnya sendiri.", sec: 1, why: ["","Lapisan perangkat keras terbawah tetap beroperasi menggunakan representasi biner.","Abstraksi multi-level bertujuan memudahkan perancangan, bukan menaikkan konsumsi daya.","Komputer tetap membutuhkan memori utama dan register di dalam hierarki arsitekturnya."] },
      { q: "Manakah yang BUKAN termasuk 4 fungsi pokok komputer?", opts: ["A. Pengolahan data","B. Penyimpanan data","C. Pencetakan warna","D. Pemindahan data"], ans: "C", why: ["Pengolahan mengubah masukan menjadi hasil, jadi termasuk fungsi pokok.","Penyimpanan mempertahankan data untuk digunakan kembali, termasuk fungsi pokok.","","Pemindahan data menghubungkan komputer dengan lingkungannya, termasuk fungsi pokok."], exp: "Empat fungsi dasar adalah data processing, storage, movement, dan control.", sec: 0 }
    ],
    essays: [
      {
        case: "Jelaskan mengapa produsen prosesor tetap mempertahankan arsitektur yang sama selama bertahun-tahun meski organisasinya berubah setiap generasi!",
        points: [
          "Agar kompatibilitas perangkat lunak (backward compatibility) terjaga sehingga program lama tetap berjalan.",
          "Perubahan organisasi (fabrikasi nanometer, cache lebih besar, pipeline) meningkatkan performa dan efisiensi tanpa memaksa programmer menulis ulang software."
        ]
      }
    ]
  },
  {
    id: "ak02",
    code: "AK 02",
    lec: "Bab 2",
    title: "Evolusi Komputer, Arsitektur IAS & Peningkatan Kinerja",
    color: "linear-gradient(135deg, #0284c7 0%, #0f766e 100%)",
    summary: "Perkembangan tahap manual, mekanikal, hingga elektronik (Tabung Vakum, Transistor, IC, VLSI/Mikroprosesor), arsitektur IAS (Von Neumann), dan teknik peningkatan kinerja prosesor & memori.",
    keywords: "evolusi generasi tabung vakum transistor ic mikroprosesor ias von neumann pipelining cache branch prediction",
    sources: [
      { id: "ak-bab2", location: "Sub 2.2", snippet: "Evolusi melalui tahap manual (sempoa, Napier's bones), mekanikal, hingga elektronik (ENIAC, IAS Von Neumann, generasi transistor/IC)." }
    ],
    sections: [
      {
        workedExample: {"title":"Bandingkan waktu CPU","problem":"Dua mesin menjalankan satu juta instruksi. A memakai 2 siklus per instruksi pada 1 GHz, B memakai 3 pada 2 GHz.","steps":["Kalikan jumlah instruksi dengan siklus rata-rata. A memerlukan 2 juta siklus dan B 3 juta.","Bagi dengan frekuensi masing-masing. A membutuhkan 2 ms dan B 1,5 ms.","B menyelesaikan tugas dalam waktu 25% lebih singkat, meskipun memakai lebih banyak siklus.","Mengapa frekuensi dua kali lipat tidak langsung membagi dua waktu?"]},
        heading: "Ringkasan Generasi Teknologi Komputer Elektronik",
        type: "table",
        headers: ["Generasi", "Komponen Utama", "Ciri Khas"],
        rows: [
          ["Gen 1 (1940–1956)", "Tabung Vakum (Vacuum Tube)", "Sangat besar, panas, boros daya (contoh: ENIAC)"],
          ["Gen 2 (1956–1963)", "Transistor", "Lebih kecil, cepat, dingin, dan andal"],
          ["Gen 3 (1964–1971)", "Integrated Circuit (IC)", "Banyak transistor terintegrasi dalam 1 chip silikon"],
          ["Gen 4 (1971–kini)", "LSI / VLSI (Mikroprosesor)", "Jutaan hingga miliaran transistor, lahir PC & laptop"]
        ]
      },
      {
        heading: "Teknologi Peningkat Kinerja Prosesor & Memori",
        type: "chips",
        chips: [
          ["Pipelining", "eksekusi beberapa instruksi secara tumpang tindih"],
          ["Branch Prediction", "menebak cabang instruksi berikutnya agar pipeline tak terhenti"],
          ["Superscalar / Multicore", "banyak eksekusi paralel dalam 1 chip"],
          ["Cache SRAM Bertingkat", "L1/L2/L3 memangkas tunggu akses DRAM"],
          ["Lebar Bus & DDR", "mengirim lebih banyak bit per siklus clock"]
        ],
        detail: "Konsep mesin IAS (Von Neumann) menyimpan program (instruksi) dan data di memori utama yang sama (stored-program concept), lalu mengoordinasikan CU, ALU, Memori, dan I/O."
      }
    ],
    flashcards: [
      { front: "Urutan komponen Gen 1–4", back: "Tabung Vakum → Transistor → Integrated Circuit (IC) → Mikroprosesor (VLSI)." },
      { front: "Konsep Stored-Program (IAS)", back: "Instruksi program dan data disimpan bersama dalam satu memori utama yang bisa diubah tanpa merakit ulang kabel." },
      { front: "Fungsi Pipelining CPU", back: "Tumpang tindih tahap fetch-decode-execute beberapa instruksi sehingga throughput naik." },
      { front: "Asal istilah 'computer' awal", back: "Profesi manusia yang pekerjaannya menghitung tabel navigasi, kalender, dan astronomi secara manual." }
    ],
    quiz: [
      { q: "Komponen elektronik utama yang menggantikan tabung vakum pada komputer generasi kedua adalah...", opts: ["A. Vacuum diode","B. Disk optik","C. Sempoa","D. Transistor"], ans: "D", why: ["Dioda vakum masih menggunakan teknologi tabung yang digantikan.","Disk optik adalah media penyimpanan, bukan komponen sakelar elektronik.","Sempoa merupakan alat hitung mekanis yang mendahului komputer elektronik.",""], exp: "Transistor memangkas ukuran, panas, dan daya secara drastis dibanding tabung vakum.", sec: 0 },
      { q: "Prinsip utama arsitektur IAS (Von Neumann) adalah...", opts: ["A. Unit kendali beroperasi tanpa memerlukan unit aritmetika dan register","B. Memori instruksi dan memori data selalu terpisah secara fisik","C. Data dan program disimpan di memori utama bersama (stored-program)","D. Instruksi dibaca langsung dari kartu berlubang tanpa memori utama"], ans: "C", exp: "Stored-program memungkinkan komputer diprogram ulang lewat memori.", sec: 0, why: ["Arsitektur IAS justru bergantung pada Control Unit, ALU, dan register utama.","Pemisahan fisik memori instruksi dan data adalah ciri arsitektur Harvard, bukan Von Neumann.","","Program dimuat ke memori utama terlebih dahulu, tidak dieksekusi langsung dari kartu berlubang."] },
      { q: "Teknik CPU yang mengeksekusi tahap instruksi berbeda secara tumpang tindih layaknya jalur perakitan disebut...", opts: ["A. Defragmenting","B. Polling","C. Spooling","D. Pipelining"], ans: "D", exp: "Pipelining meningkatkan jumlah instruksi selesai per satuan waktu.", sec: 1, why: ["Defragmenting adalah penataan ulang blok berkas di hard disk, bukan teknik eksekusi CPU.","Polling adalah metode CPU memeriksa status periferal I/O secara berulang.","Spooling adalah antrean buffer untuk perangkat lambat seperti printer.",""] },
      { q: "Teknologi memori cepat yang menjembatani kesenjangan kecepatan antara CPU dan RAM utama adalah...", opts: ["A. DVD-ROM","B. Flashdisk USB","C. Cache","D. Pita magnetik"], ans: "C", exp: "Cache L1/L2/L3 menyimpan data yang sering diakses tepat di dekat core CPU.", sec: 1, why: ["DVD-ROM adalah penyimpanan optik eksternal yang jauh lebih lambat dari RAM.","Flashdisk USB jauh lebih lambat dibanding RAM dan berada di luar jalur memori cepat CPU.","","Pita magnetik berkecepatan akses sekuensial sangat lambat untuk arsip, bukan pendamping CPU."] }
    ],
    essays: [
      {
        case: "Jelaskan mengapa hanya menaikkan frekuensi clock CPU tidak lagi cukup meningkatkan kinerja tanpa memperbaiki memori (memory wall)!",
        points: [
          "Kecepatan CPU tumbuh jauh lebih cepat daripada latensi akses DRAM.",
          "Tanpa cache SRAM, prefetch, dan bus lebih lebar, CPU modern hanya diam menunggu data tiba dari RAM (bottleneck memori)."
        ]
      }
    ]
  },
  {
    id: "ak03",
    code: "AK 03",
    lec: "Bab 3",
    title: "Sistem Komputer, Output Device, ROM BIOS & POST",
    color: "linear-gradient(135deg, #0f766e 0%, #0284c7 100%)",
    summary: "Subsistem komputer (Hardware, Software, Brainware, Prosedur), dua golongan perangkat output (Hardcopy vs Softcopy), serta tahapan pemeriksaan ROM BIOS POST saat booting.",
    keywords: "sistem komputer brainware hardware software hardcopy softcopy bios post booting",
    sources: [
      { id: "ak-bab3", location: "Sub 3.2", snippet: "Subsistem sistem komputer terdiri dari brainware (operator, teknisi, programmer/analis), hardware, software, sumber daya, dan prosedur." }
    ],
    sections: [
      {
        workedExample: {"title":"Telusuri keluaran komputer","problem":"Dokumen tampil pada monitor lalu dicetak di kertas.","steps":["Kenali masukan berupa isi dokumen dan perintah cetak.","Monitor mengubah sinyal menjadi tampilan visual sementara. Printer menghasilkan salinan fisik.","Keduanya perangkat keluaran, tetapi media hasilnya berbeda. POST berlangsung saat awal mesin dinyalakan.","Mengapa berhasil melewati POST tidak menjamin dokumen bisa dicetak?"]},
        heading: "Golongan Perangkat Output & Subsistem",
        type: "cards",
        items: [
          { title: "🖨️ Hardcopy Output", body: "Hasil cetak fisik permanen (kertas/plastik): printer inkjet/laser, plotter, mesin cetak 3D." },
          { title: "🖥️ Softcopy Output", body: "Hasil tampilan sementara elektronik: monitor LCD/OLED, proyektor, speaker/headset." },
          { title: "🧠 Brainware", body: "Operator, teknisi hardware, programmer, analis sistem, dan pengguna akhir." },
          { title: "📋 BIOS & POST", body: "Power-On Self-Test mengecek kesiapan hardware kritis sebelum OS dimuat." }
        ],
        detailPoints: [
          "Pemeriksaan utama ROM BIOS saat POST: CPU, kapasitas & integritas RAM, GPU/adapter tampilan, keyboard/mouse, serta deteksi media penyimpanan (SSD/HDD/USB bootable).",
          "Jika terjadi kegagalan perangkat kritis (misal RAM lepas atau tidak terdeteksi), BIOS mengeluarkan pola bunyi beep atau kode LED error."
        ]
      }
    ],
    flashcards: [
      { front: "Hardcopy vs Softcopy", back: "Hardcopy = output fisik tercetak (printer, plotter); Softcopy = output elektronik sementara (monitor, speaker)." },
      { front: "Kepanjangan POST", back: "Power-On Self-Test — uji otomatis BIOS ketika komputer pertama kali dinyalakan." },
      { front: "Perangkat yang dicek POST", back: "CPU, RAM, kartu grafis (VGA/GPU), keyboard, dan media boot (SSD/HDD)." },
      { front: "Peran Teknisi vs Programmer", back: "Teknisi merawat/memperbaiki hardware; programmer/analis merancang dan menulis perangkat lunak." }
    ],
    quiz: [
      { q: "Manakah yang termasuk contoh perangkat output golongan HARDCOPY?", opts: ["A. Proyektor","B. Monitor IPS","C. Speaker Bluetooth","D. Printer Laser & Plotter"], ans: "D", why: ["Proyektor menampilkan cahaya pada layar tanpa meninggalkan cetakan.","Monitor IPS memperlihatkan gambar digital yang berubah mengikuti sinyal.","Speaker menghasilkan suara tanpa menghasilkan media cetak.",""], exp: "Hardcopy menghasilkan keluaran fisik permanen di atas media cetak.", sec: 0 },
      { q: "Pengecekan awal yang dijalankan ROM BIOS tepat saat tombol power ditekan disebut...", opts: ["A. Power-On Self-Test (POST)","B. Direct Memory Access (DMA)","C. Basic Input/Output Sync (BIOS)","D. Interrupt Request Check (IRQ)"], ans: "A", exp: "POST memastikan komponen inti berfungsi normal sebelum menyerahkan boot ke OS.", sec: 0, why: ["","DMA adalah mekanisme transfer data langsung antara periferal dan RAM saat OS berjalan.","BIOS adalah nama firmware-nya, bukan singkatan 'Basic Input/Output Sync'.","IRQ adalah sinyal permintaan interupsi dari perangkat keras ke prosesor."] },
      { q: "Berikut ini yang merupakan subsistem Brainware dalam sistem komputer adalah...", opts: ["A. Kernel sistem operasi dan driver periferal","B. Kabel data SATA, konektor ATX, dan kipas casing","C. Operator, teknisi, programmer, dan analis sistem","D. Motherboard, prosesor, dan catu daya (PSU)"], ans: "C", exp: "Brainware adalah manusia pengoperasi, pengelola, dan pengembang sistem.", sec: 0, why: ["Kernel dan driver termasuk subsistem Software (perangkat lunak).","Kabel SATA, konektor, dan kipas termasuk subsistem Hardware (perangkat keras).","","Motherboard, prosesor, dan PSU adalah komponen fisik Hardware."] },
      { q: "Jika PC menyala (kipas berputar) tetapi layar gelap dan BIOS berbunyi beep berulang, langkah cek paling awal adalah...", opts: ["A. Bersihkan mouse","B. Periksa RAM dan video","C. Ganti wallpaper","D. Install ulang browser"], ans: "B", exp: "Kode beep POST biasanya mengindikasikan kegagalan deteksi RAM atau display adapter.", sec: 0, why: ["Mouse bukan komponen kritis POST yang menyebabkan layar gelap dan bunyi beep berulang.","","Sistem bahkan belum masuk ke OS sehingga pengaturan wallpaper sama sekali tidak terlibat.","Browser adalah aplikasi di atas OS, tidak berpengaruh pada kegagalan POST BIOS."] }
    ],
    essays: [
      {
        case: "Jelaskan urutan singkat proses booting PC dari tombol power ditekan hingga sistem operasi mulai tampil!",
        points: [
          "PSU menyuplai tegangan stabil -> CPU membaca alamat awal ROM BIOS/UEFI.",
          "BIOS menjalankan POST (cek CPU, RAM, GPU, storage, keyboard).",
          "BIOS membaca boot order -> memanggil bootloader di SSD/HDD -> bootloader memuat kernel sistem operasi ke RAM."
        ]
      }
    ]
  },
  {
    id: "ak04",
    code: "AK 04",
    lec: "Bab 4 & UTS",
    title: "Arsitektur CPU, Register, Interupsi & Bedah Soal UTS",
    color: "linear-gradient(135deg, #1d4ed8 0%, #0369a1 100%)",
    summary: "Bagian-bagian CPU (ALU, CU, Register, I/O Interconnection), peran PC/IR/AC/MAR/MBR, siklus Fetch-Execute, interupsi, dan pembahasan langkah demi langkah soal UTS TI 2026 alamat 450.",
    keywords: "cpu alu cu register pc ir ac mar mbr fetch execute opcode interrupt uts 450 1560 6561 2561 1562 5563",
    sources: [
      { id: "ak-bab4", location: "Sub 4.2", snippet: "Bagian CPU: ALU, Control Unit, Register (MAR, MBR, I/O AR, I/O BR, PC, IR, AC), dan interkoneksi I/O." },
      { id: "ak-uts", location: "Soal No. 4", snippet: "Eksekusi instruksi mulai PC=450: 1560 (450), 6561 (451), 2561 (452), 1562 (453), 5563 (454) dengan data 560=0003, 561=0005, 562=0002, 563=0002." }
    ],
    sections: [
      {
        heading: "Register Penting dalam CPU",
        type: "table",
        headers: ["Register", "Nama Lengkap", "Fungsi Utama"],
        rows: [
          ["PC", "Program Counter", "Menyimpan alamat instruksi BERIKUTNYA yang akan diambil"],
          ["IR", "Instruction Register", "Menampung instruksi yang sedang aktif diterjemahkan"],
          ["AC", "Accumulator", "Penyimpanan sementara hasil/operand operasi ALU"],
          ["MAR", "Memory Address Register", "Mencatat alamat memori yang akan dibaca/ditulis"],
          ["MBR", "Memory Buffer Register", "Menampung data yang dibaca dari / akan ditulis ke memori"],
          ["I/O AR & BR", "I/O Address & Buffer Register", "Alamat port & buffer data komunikasi perangkat I/O"]
        ],
        workedExample: {
          title: "Bedah Lengkap Soal UTS TI 2026 (PC = 450)",
          problem: "Memori instruksi: 450=1560, 451=6561, 452=2561, 453=1562, 454=5563. Memori data: 560=0003, 561=0005, 562=0002, 563=0002. Opcode: 1=Load Mem->AC, 2=Store AC->Mem, 5=Add Mem+AC->AC, 6=Sub (kurangkan dari memori dengan AC)->AC.",
          steps: [
            { label: "Siklus 1 (PC = 450 → IR = 1560)", body: "Opcode 1: salin isi alamat 560 (0003) ke AC. AC = 0003, PC naik menjadi 451." },
            { label: "Siklus 2 (PC = 451 → IR = 6561)", body: "Opcode 6: 'kurangkan dari memori dengan AC' → Mem[561] − AC = 0005 − 0003 = 0002 disimpan di AC (catatan: bila dibalik AC − Mem[561] maka menjadi −0002). PC naik ke 452." },
            { label: "Siklus 3 (PC = 452 → IR = 2561)", body: "Opcode 2: simpan nilai AC saat ini (0002) ke alamat memori 561. Mem[561] berubah dari 0005 menjadi 0002. PC naik ke 453." },
            { label: "Siklus 4 (PC = 453 → IR = 1562)", body: "Opcode 1: muat isi alamat 562 (0002) ke AC. AC = 0002, PC naik ke 454." },
            { label: "Siklus 5 (PC = 454 → IR = 5563)", body: "Opcode 5: jumlahkan isi alamat 563 (0002) dengan AC (0002) → AC = 0004. PC naik ke 455." }
          ],
          answer: "Hasil akhir di Accumulator (AC) = 0004 (empat). Perhatikan selalu ketelitian kalimat soal pada opcode pengurangan karena memengaruhi nilai yang disimpan ke Mem[561]!"
        },
        pitfalls: [
          { wrong: "Lupa menaikkan nilai Program Counter (PC) di akhir tahap Fetch.", why: "CPU akan mengulang instruksi yang sama selamanya.", fix: "Selalu perbarui PC ← PC + 1 pada tiap siklus fetch instruksi." }
        ]
      }
    ],
    flashcards: [
      { front: "PC vs IR", back: "PC menunjuk ALAMAT instruksi berikutnya; IR menyimpan ISI instruksi yang sedang dieksekusi." },
      { front: "MAR vs MBR", back: "MAR menampung alamat memori; MBR menampung data yang keluar/masuk dari alamat tersebut." },
      { front: "Peran ALU & CU", back: "ALU melakukan operasi aritmetika & logika; Control Unit mengatur urutan sinyal kendali eksekusi." },
      { front: "Fungsi Interupsi (Interrupt)", back: "Memungkinkan perangkat I/O atau kondisi khusus menghentikan sementara CPU agar efisien tanpa menunggu terus-menerus." }
    ],
    quiz: [
      { q: "Register CPU yang bertugas menyimpan ALAMAT instruksi berikutnya yang akan diambil dari memori adalah...", opts: ["A. AC","B. IR","C. PC","D. MBR"], ans: "C", why: ["Akumulator menyimpan hasil pengolahan sementara, bukan alamat instruksi selanjutnya.","IR menyimpan instruksi yang sedang diproses, bukan alamat instruksi berikutnya.","","MBR menampung isi transfer dari atau menuju memori, bukan penunjuk urutan eksekusi."], exp: "PC (Program Counter) melacak alamat instruksi selanjutnya.", sec: 0 },
      { q: "Register yang menampung data sementara yang sedang dibaca dari atau ditulis ke memori utama adalah...", opts: ["A. PC (Program Counter Register)","B. MBR (Memory Buffer Register)","C. IR (Instruction Register)","D. MAR (Memory Address Register)"], ans: "B", exp: "MAR berisi alamat, sedangkan MBR berisi datanya.", sec: 0, why: ["PC menyimpan alamat instruksi berikutnya, bukan menampung data baca/tulis memori.","","IR menyimpan kode instruksi yang sedang didekodekan CPU, bukan buffer umum baca/tulis memori.","MAR hanya menyimpan alamat lokasi memori yang dituju, bukan isi datanya."] },
      { q: "Jika instruksi 1560 berarti opcode 1 (Load Mem -> AC) pada alamat 560 yang berisi 0003, maka isi AC menjadi...", opts: ["A. 0001","B. 0560","C. 0003","D. 1560"], ans: "C", exp: "Instruksi menyalin DATA di alamat 560, bukan angka alamatnya.", sec: 0, why: ["0001 hanyalah angka opcode Load, bukan data yang tersimpan di alamat 560.","0560 adalah alamat memori tujuan, bukan isi data di dalamnya.","","1560 adalah keseluruhan kata instruksi yang masuk ke IR, bukan nilai akhir AC."] },
      { q: "Pada contoh soal UTS TI (453: 1562 lalu 454: 5563 dengan Mem[562]=2, Mem[563]=2), nilai akhir AC adalah...", opts: ["A. 0002","B. 0004","C. 0003","D. 0005"], ans: "B", exp: "Load 2 ke AC lalu Add 2 ke AC menghasilkan 0004.", sec: 0, why: ["0002 adalah nilai AC sesudah instruksi pertama saja, sebelum ditambah Mem[563]=2.","","2 + 2 menghasilkan 4, bukan 3.","2 + 2 menghasilkan 4, bukan 5 (angka 5 pada 5563 adalah opcode Add, bukan nilai yang ditambah)."] }
    ],
    essays: [
      {
        case: "Jelaskan secara ringkas dua fase utama siklus instruksi dasar (Fetch Cycle & Execute Cycle) di dalam CPU!",
        points: [
          "Fetch Cycle: CPU membaca alamat dari PC ke MAR, mengambil isi instruksi ke MBR lalu ke IR, serta menaikkan PC.",
          "Execute Cycle: Control Unit menerjemahkan opcode di IR, mengirim sinyal kendali ke ALU/memori/I/O, lalu menyimpan hasil (mis. di AC)."
        ]
      }
    ]
  },
  {
    id: "ak05",
    code: "AK 05",
    lec: "Bab 5",
    title: "Motherboard & Sistem Bus (Data, Address, Control)",
    color: "linear-gradient(135deg, #0c4a6e 0%, #334155 100%)",
    summary: "Komponen internal motherboard (soket CPU, soket RAM, chipset, BIOS, slot ekspansi) serta karakteristik dan 3 kelompok saluran sistem bus.",
    keywords: "motherboard soket chipset bus data address control width clock dma",
    sources: [
      { id: "ak-bab5", location: "Sub 5.2", snippet: "Motherboard mengatur lalu lintas data & distribusi daya. Komponen: soket prosesor, soket memori, chipset, dll. Sistem bus terbagi 3: Data, Address, Control." }
    ],
    sections: [
      {
        workedExample: {"title":"Bedakan tiga jalur bus","problem":"CPU membaca nilai 42 dari alamat 12 dalam model bus sederhana.","steps":["Alamat 12 menunjukkan lokasi tujuan dan dikirim melalui jalur alamat.","Sinyal baca pada jalur kontrol memberi tahu memori arah operasi.","Nilai 42 dikirim ke CPU melalui jalur data.","Jika CPU menulis 42 ke alamat yang sama, bagian mana yang berubah?"]},
        heading: "3 Kelompok Saluran Sistem Bus",
        type: "cards",
        items: [
          { title: "📦 Data Bus (Dua Arah)", body: "Membawa data/instruksi antar CPU, memori, dan I/O. Lebarnya (32/64-bit) memengaruhi bandwidth per transfer." },
          { title: "📍 Address Bus (Satu Arah)", body: "CPU menunjuk alamat memori/port I/O tujuan. Lebar n-bit menentukan kapasitas alamat maksimum (2ⁿ)." },
          { title: "🎛️ Control Bus", body: "Mengirim sinyal perintah & pewaktuan (Memory Read/Write, I/O Read/Write, Clock, Interrupt)." }
        ],
        pitfalls: [
          { wrong: "Menyebut kapasitas RAM maksimum ditentukan oleh lebar Data Bus.", why: "Kapasitas ruang pengalamatan ditentukan oleh lebar Address Bus (2ⁿ lokasi).", fix: "Data Bus menentukan lebar bit sekali angkut; Address Bus menentukan berapa banyak alamat yang dapat dijangkau." }
        ]
      },
      {
        heading: "Komponen Internal Utama Motherboard",
        type: "chips",
        chips: [
          ["Soket CPU", "dudukan fisik prosesor sesuai pin/LGA"],
          ["Slot RAM (DIMM)", "DDR/SDRAM sesuai jumlah pin & notch"],
          ["Chipset", "hub lalu lintas CPU, memori, I/O & PCIe"],
          ["Chip BIOS/UEFI + CMOS", "firmware boot & penyimpan pengaturan jam"],
          ["Slot Ekspansi", "PCIe untuk GPU/NIC/NVMe"],
          ["Konektor Daya & I/O", "ATX 24-pin, SATA, USB header"]
        ]
      }
    ],
    flashcards: [
      { front: "3 Saluran Sistem Bus", back: "Data Bus (membawa isi data), Address Bus (menunjuk alamat), dan Control Bus (sinyal perintah & pewaktuan)." },
      { front: "Peran Chipset Motherboard", back: "Mengatur komunikasi antara prosesor, RAM, penyimpanan, dan periferal I/O." },
      { front: "Rumus kapasitas Address Bus n-bit", back: "Maksimum 2ⁿ alamat memori (mis. 32-bit byte-addressable = 4 GB)." },
      { front: "Data Bus vs Address Bus", back: "Data Bus dua arah (read/write); Address Bus satu arah dari CPU/master menuju memori/I/O." }
    ],
    quiz: [
      { q: "Saluran bus yang berfungsi menentukan lokasi alamat memori yang akan dibaca atau ditulis CPU adalah...", opts: ["A. Address Bus","B. Power Bus","C. USB","D. Data Bus"], ans: "A", why: ["","Jalur daya memasok energi, bukan lokasi tujuan.","USB adalah antarmuka periferal, bukan nama jalur alamat dalam model bus sistem.","Data bus membawa isi yang dipindahkan. Alamat menjawab ke mana isi itu dikirim."], exp: "Address Bus membawa kode alamat tujuan.", sec: 0 },
      { q: "Lebar Data Bus sebesar 64-bit dibandingkan 32-bit berpengaruh langsung pada...", opts: ["A. Jumlah register kendali sinyal interupsi di modul I/O utama","B. Jumlah maksimal bit yang dikirim dalam satu siklus transfer","C. Kapasitas maksimal alamat memori fisik yang dapat ditunjuk CPU","D. Frekuensi clock dasar osilator internal pada chip prosesor"], ans: "B", exp: "Semakin lebar Data Bus, semakin banyak bit per siklus transfer. Total throughput transfer data juga dipengaruhi oleh frekuensi clock serta jumlah transfer per siklus.", sec: 0, why: ["Sinyal interupsi diatur oleh Control Bus dan pengontrol interupsi, bukan lebar Data Bus.","","Kapasitas maksimal alamat memori fisik ditentukan oleh lebar Address Bus, bukan Data Bus.","Frekuensi clock berasal dari generator osilator/PLL, bukan dari jumlah jalur Data Bus."] },
      { q: "Sinyal Memory Write, Interrupt Request, dan Clock dikirim melalui saluran...", opts: ["A. Address Bus","B. DisplayPort","C. Control Bus","D. Data Bus"], ans: "C", exp: "Control Bus mengatur sinyal kendali dan sinkronisasi waktu.", sec: 0, why: ["Address Bus hanya membawa alamat lokasi memori atau port I/O.","DisplayPort adalah kabel keluaran video ke monitor, bukan bus internal CPU-memori.","","Data Bus membawa isi data atau instruksi, bukan sinyal kontrol dan clock."] },
      { q: "Komponen internal motherboard yang menjadi hub penghubung antara CPU, memori, dan antarmuka I/O adalah...", opts: ["A. Fan belakang","B. Printer","C. Casing","D. Chipset"], ans: "D", exp: "Chipset mencakup memory/bus/I/O controller.", sec: 1, why: ["Kipas belakang hanya mengatur sirkulasi pembuangan panas casing.","Printer adalah perangkat output eksternal, bukan komponen penghubung motherboard.","Casing hanya rangka pelindung fisik komponen komputer.",""] }
    ],
    essays: [
      {
        case: "Mengapa motherboard PC desktop tidak dapat dipasang sembarang jenis RAM (misal DDR4 dimasukkan ke slot DDR5)?",
        points: [
          "Perbedaan jumlah pin, posisi takik pengaman (key notch), serta tegangan listrik kerja.",
          "Memory controller di CPU/chipset hanya mendukung generasi dan protokol RAM tertentu."
        ]
      }
    ]
  },
  {
    id: "ak06",
    code: "AK 06",
    lec: "Bab 6",
    title: "Hirarki Memori, RAM vs ROM & Peran Cache",
    color: "linear-gradient(135deg, #0f766e 0%, #0369a1 100%)",
    summary: "Memahami piramida hirarki memori (Register -> Cache SRAM -> RAM DRAM -> Sekunder), trade-off kecepatan/kapasitas/harga, perbedaan RAM vs ROM, serta mengapa cache sangat vital.",
    keywords: "hirarki memori register cache sram dram ram rom volatile nonvolatile ssd hdd",
    sources: [
      { id: "ak-bab6", location: "Sub 6.2", snippet: "Urutan tertinggi ke terendah: Register, Cache (SRAM), Memori Utama (DRAM volatile), Memori Sekunder (disk magnetik, optik, pita magnetik)." }
    ],
    sections: [
      {
        workedExample: {"title":"Hitung waktu akses rata-rata","problem":"Pemeriksaan cache memerlukan 2 ns. Saat gagal, akses memori menambah 50 ns. Tingkat hit 90%.","steps":["Dari 100 akses, 90 hit dan 10 miss.","Semua akses menghabiskan 100 × 2 ns. Sepuluh miss menambah 500 ns.","Total 700 ns dibagi 100 menghasilkan rata-rata 7 ns per akses.","Apa yang berubah jika angka 50 ns sudah termasuk pemeriksaan cache?"]},
        heading: "Hirarki Memori (Cepat & Mahal → Besar & Murah)",
        type: "flow",
        steps: [
          { title: "1. Register", body: "Di dalam CPU, tercepat, kapasitas byte.", pill: "Tercepat" },
          { title: "2. Cache (SRAM)", body: "Internal/eksternal, tanpa refresh, mahal.", pill: "L1 / L2 / L3" },
          { title: "3. RAM (DRAM)", body: "Memori utama, volatile, harga ekonomis.", pill: "GB" },
          { title: "4. Sekunder", body: "SSD/HDD/Optik, non-volatile, kapasitas TB.", pill: "Permanen" }
        ],
        detail: "Semakin naik ke puncak piramida: kecepatan akses meningkat, harga per bit semakin mahal, namun kapasitas semakin kecil."
      },
      {
        heading: "RAM (DRAM) vs ROM & Mengapa Cache Dibutuhkan?",
        type: "table",
        headers: ["Aspek", "RAM (DRAM)", "ROM", "Cache (SRAM)"],
        rows: [
          ["Sifat Daya", "Volatile (hilang saat listrik mati)", "Non-volatile (tetap tersimpan)", "Volatile"],
          ["Kegunaan Utama", "Data & aplikasi yang sedang aktif", "Firmware awal (BIOS/UEFI)", "Salinan data sering dipakai CPU"],
          ["Kecepatan", "Sedang (butuh refresh berkala)", "Relatif lambat", "Sangat cepat (tanpa refresh)"]
        ],
        analogy: { title: "Meja Kerja vs Lemari Arsip", body: "Gudang arsip = SSD/HDD (besar tapi jauh), Meja kerja = RAM, dan buku catatan yang tepat di depan tangan = Cache SRAM." }
      }
    ],
    flashcards: [
      { front: "Urutan Hirarki Memori dari tertinggi", back: "Register → Cache Memory (SRAM) → Memori Utama (DRAM) → Memori Sekunder (SSD/HDD/Optik/Pita)." },
      { front: "Volatile vs Non-volatile", back: "Volatile kehilangan isi saat daya padam (RAM/Cache/Register); Non-volatile mempertahankan data (ROM/SSD/HDD)." },
      { front: "SRAM vs DRAM", back: "SRAM lebih cepat, mahal, tak butuh refresh (dipakai Cache); DRAM lebih murah & padat, butuh refresh (dipakai RAM utama)." },
      { front: "Mengapa Cache dibutuhkan?", back: "Memangkas waktu tunggu CPU saat mengambil instruksi/data yang berulang kali dipakai (prinsip lokalitas)." }
    ],
    quiz: [
      { q: "Tingkat memori yang memiliki kecepatan akses PALING tinggi namun kapasitas paling kecil adalah...", opts: ["A. Optical Disk","B. Register CPU","C. SSD NVMe","D. RAM DDR5"], ans: "B", exp: "Register berada langsung di inti prosesor.", sec: 0, why: ["Optical Disk berada di lapisan terbawah yang lambat dan bersifat penyimpanan sekunder.","","SSD NVMe jauh lebih cepat dari HDD, tetapi masih jauh di bawah RAM, Cache, dan Register.","RAM DDR5 memiliki kapasitas besar namun latensinya jauh lebih tinggi daripada Register CPU."] },
      { q: "Alasan utama Cache Memory memakai teknologi SRAM dibanding DRAM adalah...", opts: ["A. SRAM jauh lebih cepat dan tidak memerlukan siklus refresh terus-menerus","B. SRAM jauh lebih murah","C. SRAM bersifat permanen tanpa listrik","D. SRAM kapasitasnya terabyte"], ans: "A", exp: "Kecepatan akses SRAM sangat ideal mendampingi core CPU.", sec: 1, why: ["","Harga per byte SRAM justru jauh lebih mahal dibandingkan DRAM.","SRAM tetap bersifat volatile; isinya hilang begitu listrik padam.","Kapasitas Cache SRAM hanya berkisar kilobyte hingga puluhan megabyte, bukan terabyte."] },
      { q: "Memori yang bersifat volatile adalah...", opts: ["A. Hard Disk","B. DVD-ROM","C. ROM BIOS","D. RAM utama"], ans: "D", why: ["Pola magnetik pada hard disk tetap ada setelah daya dimatikan.","DVD menyimpan pola yang dapat dibaca kembali tanpa mempertahankan daya.","Firmware di ROM tetap tersedia ketika komputer dinyalakan kembali.",""], exp: "Data RAM terhapus ketika listrik dimatikan.", sec: 1 },
      { q: "Mengapa kita tidak langsung mengganti seluruh RAM dengan Cache SRAM?", opts: ["A. SRAM lebih lambat dari HDD","B. SRAM tidak bisa menyimpan angka","C. Mahal dan kurang padat","D. CPU melarang SRAM > 1 KB"], ans: "C", exp: "Hirarki menyeimbangkan biaya, kapasitas, dan kecepatan.", sec: 0, why: ["SRAM justru ribuan kali lebih cepat dari HDD dan jauh lebih cepat dari DRAM.","SRAM menyimpan bit biner untuk angka, instruksi, maupun data lainnya tanpa kendala.","","CPU modern memiliki Cache SRAM hingga puluhan megabyte, tidak dibatasi 1 KB."] }
    ],
    essays: [
      {
        case: "Jelaskan efek 'cache hit' dan 'cache miss' pada kinerja komputer!",
        points: [
          "Cache hit terjadi saat data yang diminta CPU sudah tersedia di cache sehingga langsung dieksekusi sangat cepat.",
          "Cache miss memaksa CPU mengambil data dari DRAM yang jauh lebih lambat lalu menyalinnya ke cache untuk akses berikutnya."
        ]
      }
    ]
  },
  {
    id: "ak07",
    code: "AK 07",
    lec: "Bab 7",
    title: "Modul Input / Output & Antarmuka Periferal",
    color: "linear-gradient(135deg, #0369a1 0%, #475569 100%)",
    summary: "Mengapa modul I/O wajib ada (kecepatan bus ~20 ns vs periferal >100 ns, perbedaan format/tegangan), 5 fungsi modul I/O, tugas antarmuka I/O, dan teknik transfer Programmed/Interrupt/DMA.",
    keywords: "modul io peripheral antarmuka buffer 20 ns 100 ns programmed io interrupt dma",
    sources: [
      { id: "ak-bab7", location: "Sub 7.2", snippet: "Bus ~20 ns vs I/O >100 ns; beragam periferal, format data, panjang word, dan level tegangan membuat modul I/O esensial sebagai jembatan CPU." }
    ],
    sections: [
      {
        heading: "4 Alasan Modul I/O Wajib Ada",
        type: "cards",
        items: [
          { title: "🔌 Ragam Periferal", body: "Setiap perangkat (printer, SSD, keyboard) punya metode operasi berbeda." },
          { title: "⏱️ Beda Kecepatan", body: "Bus sistem ~20 ns sedangkan perangkat I/O >100 ns -> butuh penyangga/buffering." },
          { title: "🧩 Format Data Berbeda", body: "Panjang word & format pengalamatan I/O berbeda dengan CPU/memori." },
          { title: "⚡ Beda Level Tegangan", body: "Menyesuaikan level sinyal elektrik agar aman ke jalur CPU." }
        ]
      },
      {
        detail: "Ketiga teknik dibedakan oleh siapa yang menunggu perangkat dan siapa yang memindahkan data. Interupsi mengubah cara perangkat memberi kabar. DMA mengubah siapa yang menangani transfer.",
        workedExample: {"title":"CPU dan perpindahan data","problem":"Bayangkan menerima 1.000 blok data. Haruskah CPU menyalin tiap blok?","steps":["Pada polling, CPU berulang kali membaca status perangkat lalu memindahkan data yang siap.","Dengan interupsi tanpa DMA, CPU menjalankan pekerjaan lain sampai perangkat memberi sinyal. CPU masih menangani penyalinan.","Dengan DMA, CPU menyiapkan alamat dan ukuran transfer. Pengendali memindahkan blok langsung ke memori dan dapat memberi interupsi saat selesai."]},
        pitfalls: ["DMA tetap memerlukan penyiapan. Menerima interupsi tidak otomatis berarti transfer dilakukan oleh CPU."],
        heading: "3 Teknik Transfer I/O",
        type: "table",
        headers: ["Teknik", "Keterlibatan CPU", "Kelebihan / Kekurangan"],
        rows: [
          ["Programmed I/O (Polling)", "CPU terus memeriksa status I/O", "Sederhana, namun membuang siklus CPU"],
          ["Interrupt-Driven I/O", "CPU bebas bekerja hingga I/O mengirim sinyal interupsi", "Jauh lebih efisien untuk I/O lambat"],
          ["DMA (Direct Memory Access)", "Transfer blok besar langsung I/O ↔ RAM tanpa lewat CPU", "Tercepat untuk disk/jaringan kecepatan tinggi"]
        ]
      }
    ],
    flashcards: [
      { front: "Selisih kecepatan Bus vs I/O (Bab 7)", back: "Sistem bus sekitar 20 nanodetik sedangkan perangkat I/O lebih dari 100 nanodetik." },
      { front: "Fungsi Buffering Modul I/O", back: "Menampung data sementara untuk menjembatani beda kecepatan antara CPU/bus dan periferal." },
      { front: "Kapan DMA digunakan?", back: "Saat mentransfer blok data besar antara periferal cepat (SSD/GPU/NIC) dan RAM agar CPU tidak terbebani." },
      { front: "Polling vs Interrupt", back: "Polling = CPU aktif bertanya berulang-ulang; Interrupt = periferal memberi tahu CPU hanya saat siap." }
    ],
    quiz: [
      { q: "Manakah alasan UTAMA periferal tidak dihubungkan langsung ke system bus CPU?", opts: ["A. Jumlah pin konektor periferal terlalu sedikit untuk dipasang paralel","B. Beda metode operasi, kecepatan (~20 ns vs >100 ns), format, dan tegangan","C. Semua perangkat keluaran wajib melewati kartu grafis sebelum ke CPU","D. System bus CPU hanya dirancang membawa sinyal arus listrik bolak-balik"], ans: "B", exp: "Modul I/O menstandarkan komunikasi CPU dengan aneka ragam periferal.", sec: 0, why: ["Masalah utamanya adalah ketidaksamaan kecepatan, format, dan protokol, bukan sekadar jumlah pin.","","Perangkat keluaran seperti audio atau printer tidak melewati kartu grafis.","System bus komputer bekerja dengan sinyal digital arus searah (DC), bukan arus bolak-balik (AC)."] },
      { q: "Teknik transfer I/O yang memungkinkan pemindahan blok data langsung antara periferal dan RAM tanpa melibatkan CPU di tiap byte adalah...", opts: ["A. Interrupt-Driven I/O","B. Power-On Self-Test (POST)","C. Programmed I/O (Polling)","D. DMA"], ans: "D", exp: "DMA membebaskan CPU saat menyalin blok data besar.", sec: 1, why: ["Interrupt-Driven I/O tetap melibatkan CPU untuk memindahkan setiap kata data saat interupsi muncul.","POST adalah uji mandiri saat komputer menyala, bukan metode transfer data I/O.","Programmed I/O membuat CPU terus-menerus sibuk memeriksa status dan menyalin tiap byte.",""] },
      { q: "Proses ketika CPU berhenti sejenak dari tugas utama untuk melayani periferal hanya setelah periferal mengirim sinyal siap disebut...", opts: ["A. Formatting","B. Interupsi","C. Busy waiting","D. Pipelining"], ans: "B", why: ["Formatting menyiapkan media penyimpanan dan tidak menjelaskan respons CPU terhadap sinyal.","","Pada busy waiting, CPU terus memeriksa status alih-alih mengerjakan tugas lain.","Pipelining menumpangtindihkan tahap instruksi, bukan menangani permintaan perangkat."], exp: "Interupsi menghilangkan waktu tunggu sia-sia CPU (polling/busy waiting) karena periferal memberi sinyal saat siap dilayani.", sec: 1 },
      { q: "Fungsi data buffering pada modul I/O bertujuan mengatasi masalah...", opts: ["A. Selisih laju I/O","B. Kapasitas casing","C. Resolusi layar","D. Virus komputer"], ans: "A", exp: "Buffer menyeimbangkan laju kirim data yang tidak sama.", sec: 0, why: ["","Buffer adalah memori penampung sementara, bukan terkait ukuran fisik casing.","Resolusi layar diatur oleh GPU dan monitor, bukan tujuan buffering modul I/O.","Perlindungan virus ditangani sistem keamanan/antivirus, bukan mekanisme data buffering."] }
    ],
    essays: [
      {
        case: "Mengapa mekanisme Polling (Programmed I/O) sangat tidak efisien ketika pengguna sedang mengetik di keyboard sambil merender video?",
        points: [
          "Kecepatan ketikan manusia sangat lambat dibanding miliaran siklus/detik CPU.",
          "Dengan polling, CPU sibuk memeriksa status keyboard berulang kali; dengan interrupt, CPU fokus merender video dan hanya merespons sesaat ketika ada tombol ditekan."
        ]
      }
    ]
  },
  {
    id: "ak08",
    code: "AK 08",
    lec: "Perkuliahan 10 & UTS",
    title: "Sistem Bilangan (Bulat & Pecahan) & Aritmetika Basis",
    color: "linear-gradient(135deg, #0284c7 0%, #7c3aed 100%)",
    summary: "Konversi antarbasis Desimal (10), Biner (2), Oktal (8), dan Heksadesimal (16) termasuk bagian pecahan menggunakan pembagian/perkalian berulang dan pengelompokan 3-bit / 4-bit.",
    keywords: "sistem bilangan biner oktal desimal heksadesimal pecahan konversi pembagian perkalian berulang uts",
    sources: [
      { id: "ak-bilangan", location: "Slide Perkuliahan 10", snippet: "Dasar representasi dan konversi bilangan Desimal, Biner, Oktal, dan Heksadesimal." },
      { id: "ak-pecahan", location: "Soal Latihan", snippet: "10 soal konversi pecahan nyata: 0,84375₁₀, 5,625₁₀, 0,625₁₀, 0,35₁₀, AF3,79₁₆ ke biner dan oktal." },
      { id: "ak-uts", location: "Soal No. 5", snippet: "Operasi & konversi UTS: 110001111₂->16, EF₁₆->8, 7546₈−2777₈, 99₁₆×B9₁₆, 13,293₁₀->8, 306,03₁₀->8." }
    ],
    sections: [
      {
        heading: "Ringkasan Metode Konversi Cepat",
        type: "table",
        headers: ["Arah Konversi", "Bagian Bulat", "Bagian Pecahan"],
        rows: [
          ["10 → Basis B (2/8/16)", "Bagi berulang dengan B, baca sisa BAWAH → ATAS", "Kali berulang dengan B, baca digit bulat ATAS → BAWAH"],
          ["Basis B → 10", "Jumlahkan digit × B^(pos) (pos = 0,1,2...)", "Jumlahkan digit × B^(-pos) (pos = -1,-2...)"],
          ["Biner ↔ Oktal", "Kelompokkan 3 bit dari KANAN ke kiri", "Kelompokkan 3 bit dari KIRI ke kanan (tambah 0 di akhir)"],
          ["Biner ↔ Heksa", "Kelompokkan 4 bit dari KANAN ke kiri", "Kelompokkan 4 bit dari KIRI ke kanan (tambah 0 di akhir)"]
        ],
        workedExample: {
          title: "Konversi Tugas: 0,84375₁₀ ke Biner & AF3,79₁₆ ke Oktal",
          problem: "Hitung 0,84375₁₀ = ...₂ dan AF3,79₁₆ = ...₈ lengkap dengan caranya!",
          steps: [
            { label: "0,84375 × 2", body: "1,6875 → digit 1, sisa 0,6875." },
            { label: "0,6875 × 2 & 0,375 × 2", body: "0,6875×2=1,375 (1) → 0,375×2=0,75 (0)." },
            { label: "0,75 × 2 & 0,5 × 2", body: "0,75×2=1,5 (1) → 0,5×2=1,0 (1, habis!). Baca atas→bawah: 0,11011₂." },
            { label: "AF3,79₁₆ → Biner 4-bit", body: "A=1010, F=1111, 3=0011 , 7=0111, 9=1001 → 101011110011,01111001₂." },
            { label: "Kelompokkan 3-bit → Oktal", body: "Bulat (kiri): 101 011 110 011 = 5363. Pecahan (kanan): 011 110 010 = 362 → 5363,362₈." }
          ],
          answer: "0,84375₁₀ = 0,11011₂ dan AF3,79₁₆ = 5363,362₈. Coba cek ulang di Lab AK!"
        },
        pitfalls: [
          { wrong: "Menambahkan nol penggenap 3-bit/4-bit pecahan di depan koma (sebelah kiri pecahan).", why: "Menambah 0 di kiri pecahan mengubah nilainya (0,10 ≠ 0,010)!", fix: "Untuk bagian pecahan, selalu tambah 0 di UJUNG KANAN." }
        ]
      }
    ],
    flashcards: [
      { front: "Urutan baca sisa pembagian bulat", back: "Dari BAWAH ke ATAS (MSB di paling bawah, LSB di paling atas)." },
      { front: "Urutan baca digit perkalian pecahan", back: "Dari ATAS ke BAWAH setelah tanda koma." },
      { front: "Oktal vs Heksa dalam bit", back: "1 digit Oktal = 3 bit biner (000–111); 1 digit Heksa = 4 bit biner (0000–1111)." },
      { front: "Nilai digit A–F Heksadesimal", back: "A=10, B=11, C=12, D=13, E=14, F=15." }
    ],
    quiz: [
      { q: "Hasil konversi pecahan desimal 5,625₁₀ ke bilangan biner adalah...", opts: ["A. 110,101₂","B. 101,110₂","C. 101,101₂","D. 101,011₂"], ans: "C", exp: "5 = 101₂; 0,625 = 0,5 + 0,125 = 0,101₂.", sec: 0, why: ["Bagian bulat 110₂ bernilai 6, bukan 5.","Pecahan 0,110₂ bernilai 0,5 + 0,25 = 0,75, bukan 0,625.","","Pecahan 0,011₂ bernilai 0,25 + 0,125 = 0,375, bukan 0,625."] },
      { q: "Hasil konversi 110001111₂ ke heksadesimal (pengelompokan 4 bit dari kanan) adalah...", opts: ["A. 18F₁₆","B. 17F₁₆","C. 19E₁₆","D. C71₁₆"], ans: "A", exp: "0001=1, 1000=8, 1111=F → 18F₁₆.", sec: 0, why: ["","Kelompok tengah 1000₂ bernilai 8, bukan 7 (0111₂).","Kelompok tengah 1000₂ adalah 8 dan 1111₂ adalah F, bukan 9 dan E.","C71₁₆ terjadi jika mengelompokkan 4 bit dari kiri alih-alih dari kanan."] },
      { q: "Hasil konversi EF₁₆ ke bilangan oktal adalah...", opts: ["A. 347₈","B. 367₈","C. 357₈","D. 257₈"], ans: "C", why: ["347 oktal bernilai 231. Kelompok tengah seharusnya 101 biner, bukan 100.","367 oktal bernilai 247. Kelompok tengah 110 terlalu besar satu tingkat.","","257 oktal bernilai 175. Dua bit terdepan EF adalah 11, bukan 10."], exp: "EF₁₆ = 11101111₂ → 011 101 111 = 357₈.", sec: 0 },
      { q: "Saat mengonversi pecahan 0,1011₂ ke desimal, nilai bobot bit paling kanan (ke-4 di belakang koma) adalah...", opts: ["A. 1/16 (0,0625)","B. 1/8 (0,125)","C. 1/32 (0,03125)","D. 1/4 (0,25)"], ans: "A", exp: "2⁻⁴ = 1/16 = 0,0625.", sec: 0, why: ["","1/8 (2⁻³) adalah bobot bit ke-3 di belakang koma, bukan bit ke-4.","1/32 (2⁻⁵) adalah bobot bit ke-5 di belakang koma.","1/4 (2⁻²) adalah bobot bit ke-2 di belakang koma."] }
    ],
    essays: [
      {
        case: "Mengapa komputer memakai heksadesimal untuk menampilkan alamat memori & warna RGB ketimbang biner panjang?",
        points: [
          "1 digit heksa tepat mewakili 4 bit biner (1 byte = 2 digit heksa, misal 255 = FF).",
          "Jauh lebih ringkas dan minim salah baca manusia dibanding deretan 32–64 angka 0 dan 1."
        ]
      }
    ]
  },
  {
    id: "ak09",
    code: "AK 09",
    lec: "Rangkaian Digital",
    title: "Rangkaian Digital Elektronik & Gerbang Logika",
    color: "linear-gradient(135deg, #06b6d4 0%, #2563eb 100%)",
    summary: "Mengenal 3 gerbang dasar (AND, OR, NOT), 4 gerbang turunan (NAND, NOR, XOR, XNOR), serta penyederhanaan rangkaian logika f(x, y) = xy + x'y.",
    keywords: "rangkaian digital gerbang logika and or not nand nor xor xnor boolean",
    sources: [
      { id: "ak-digital", location: "Hal 1", snippet: "Gerbang dasar AND, OR, NOT (inverter); gerbang turunan NAND, NOR, XOR, XNOR; contoh rangkaian f(x,y) = xy + x'y." }
    ],
    sections: [
      {
        heading: "Ringkasan 7 Gerbang Logika Utama",
        type: "table",
        headers: ["Gerbang", "Notasi", "Kapan Output = 1?"],
        rows: [
          ["AND", "A · B", "Semua input bernilai 1"],
          ["OR", "A + B", "Minimal satu input bernilai 1"],
          ["NOT", "A'", "Kebalikan input (0→1, 1→0)"],
          ["NAND", "(A · B)'", "Kebalikan AND (0 hanya saat semua input 1)"],
          ["NOR", "(A + B)'", "Kebalikan OR (1 hanya saat semua input 0)"],
          ["XOR", "A ⊕ B", "Input berbeda (1-0 atau 0-1)"],
          ["XNOR", "(A ⊕ B)'", "Input sama (0-0 atau 1-1)"]
        ],
        workedExample: {
          title: "Menyederhanakan f(x, y) = xy + x'y",
          problem: "Dari dokumen Rangkaian Digital Elektronik, sederhanakan ekspresi Boolean agar lebih hemat gerbang!",
          steps: [
            { label: "Faktorkan variabel sama", body: "xy + x'y = y · (x + x')." },
            { label: "Gunakan identitas komplemen", body: "x + x' = 1." },
            { label: "Hasil akhir", body: "y · 1 = y (output selalu sama persis dengan nilai input y, tanpa butuh 4 gerbang!)." }
          ],
          answer: "Penyederhanaan Boolean menghemat jumlah IC, daya, dan ruang PCB. Uji buktinya di Lab AK!"
        }
      }
    ],
    flashcards: [
      { front: "Gerbang Dasar vs Turunan", back: "Dasar: AND, OR, NOT. Turunan: NAND, NOR, XOR, XNOR." },
      { front: "Gerbang Universal (NAND/NOR)", back: "Semua fungsi logika lain (NOT, AND, OR) dapat dibentuk hanya dari gerbang NAND atau NOR saja." },
      { front: "Output gerbang XOR (1, 1)", back: "0 — karena kedua input sama." },
      { front: "Hasil xy + x'y", back: "y (sifat distributif dan identitas x + x' = 1)." }
    ],
    quiz: [
      { q: "Gerbang logika yang menghasilkan output 1 HANYA ketika kedua inputnya bernilai BERBEDA adalah...", opts: ["A. XNOR","B. XOR","C. AND","D. OR"], ans: "B", exp: "XOR (Exclusive OR) aktif saat A ≠ B.", sec: 0, why: ["XNOR justru menghasilkan 1 ketika kedua input bernilai sama, bukan berbeda.","","AND menghasilkan 1 hanya saat kedua input bernilai 1 (sama).","OR tetap menghasilkan 1 ketika kedua input sama-sama 1."] },
      { q: "Output gerbang NAND untuk input A = 1 dan B = 1 adalah...", opts: ["A. 1","B. A","C. Tidak tentu","D. 0"], ans: "D", exp: "AND(1,1)=1, lalu dinegasikan menjadi 0.", sec: 0, why: ["Output 1 adalah hasil gerbang AND(1,1), belum dinegasikan oleh NAND.","Gerbang logika dengan input konstanta 1 dan 1 menghasilkan konstanta pasti, bukan variabel A.","Fungsi logika NAND bersifat deterministik untuk setiap kombinasi 0/1.",""] },
      { q: "Bentuk paling sederhana dari fungsi Boolean f(x, y) = xy + x'y adalah...", opts: ["A. y","B. 1","C. 0","D. x"], ans: "A", why: ["","Saat y nol, kedua suku nol. Hasil tidak selalu satu.","Saat y satu, salah satu dari x dan komplemennya pasti satu sehingga hasil tidak selalu nol.","Ambil x nol dan y satu. Suku kedua bernilai satu walau x nol."], exp: "y(x + x') = y(1) = y.", sec: 0 },
      { q: "Gerbang yang hanya memiliki tepat satu saluran input (inverter) adalah...", opts: ["A. NOR","B. NOT","C. AND","D. XOR"], ans: "B", exp: "NOT membalik satu sinyal logika 0↔1.", sec: 0, why: ["NOR menggabungkan minimal dua input (negasi dari OR).","","AND memerlukan minimal dua input untuk operasi konjungsi.","XOR memerlukan minimal dua input untuk membandingkan perbedaan bit."] }
    ],
    essays: [
      {
        case: "Mengapa penyederhanaan ekspresi Boolean sangat penting sebelum merakit rangkaian digital nyata di PCB?",
        points: [
          "Mengurangi jumlah gerbang/IC yang harus dibeli dan disolder.",
          "Menekan konsumsi daya, panas, serta delay propagasi sinyal sehingga rangkaian lebih cepat dan andal."
        ]
      }
    ]
  },
  {
    id: "ak10",
    code: "AK 10",
    lec: "Praktikum 1–4 & IT Support",
    title: "Perakitan PC, Instalasi OS/Driver & Troubleshooting",
    color: "linear-gradient(135deg, #334155 0%, #0284c7 100%)",
    summary: "Prosedur aman K3 perakitan PC (anti-ESD), urutan pasang komponen ke motherboard, instalasi OS dan driver esensial, serta metode diagnosis masalah komputer & printer.",
    keywords: "perakitan pc esd pasta termal instalasi os driver troubleshooting printer it support",
    sources: [
      { id: "ak-rakit", location: "Panduan Perakitan", snippet: "Tahapan aman merakit PC dari persiapan alat, pemasangan CPU/RAM/motherboard/PSU/storage, hingga uji nyala." },
      { id: "ak-itsupport", location: "Modul IT Support", snippet: "Instalasi sistem operasi, driver perangkat keras, pemeliharaan rutin, dan troubleshooting sistematis." }
    ],
    sections: [
      {
        workedExample: {"title":"Kenali tahap kegagalan","problem":"Komputer menampilkan menu firmware dan daftar penyimpanan tetapi tidak memuat OS.","steps":["Catat apa yang sudah berhasil. Layar berfungsi dan firmware dapat dijalankan.","Bedakan drive yang terdeteksi dari entri boot yang valid. Keduanya tidak identik.","Bandingkan urutan boot dan keberadaan entri OS sebelum menyimpulkan drive rusak.","Mengapa langsung memasang ulang OS terlalu dini?"]},
        heading: "Alur Perakitan PC & Diagnosis Gangguan",
        type: "flow",
        steps: [
          { title: "1. Persiapan & Anti-ESD", body: "Lepas listrik, pakai gelang antistatis / sentuh logam casing.", pill: "Safety" },
          { title: "2. Rakitan di Luar", body: "Pasang CPU, pasta termal, cooler & RAM di atas mobo.", pill: "Core" },
          { title: "3. Casing & Kabel", body: "Standoff mobo, PSU, SSD, front panel & ATX 24-pin.", pill: "Power" },
          { title: "4. Uji BIOS, OS & Driver", body: "Cek suhu & storage -> install OS -> chipset/VGA/LAN driver.", pill: "Verifikasi" }
        ],
        pitfalls: [
          { wrong: "Memasang motherboard langsung menempel pelat besi casing tanpa standoff.", why: "Menyebabkan korsleting (short circuit) jalur solder di belakang motherboard!", fix: "Pastikan baut penyangga (standoff) terpasang tepat sesuai lubang ATX/mATX." }
        ]
      }
    ],
    flashcards: [
      { front: "Fungsi Thermal Paste", back: "Mengisi celah udara mikro antara IHS prosesor dan heatsink agar perpindahan panas optimal." },
      { front: "Kenapa hindari ESD saat merakit?", back: "Muatan listrik statis tubuh dapat merusak komponen semikonduktor sensitif (RAM/CPU/mobo)." },
      { front: "Urutan install driver pasca-OS", back: "Chipset dulu, lalu GPU/VGA, LAN/Wi-Fi, Audio, dan driver periferal (printer)." },
      { front: "Langkah awal troubleshooting printer", back: "Cek daya/kabel, status antrean cetak (print spooler), kertas/tinta, lalu uji driver/test page." }
    ],
    quiz: [
      { q: "Tujuan utama memasang standoff sebelum mengencangkan motherboard ke casing PC adalah...", opts: ["A. Mencegah korsleting","B. Mempercepat Wi-Fi","C. Menambah kapasitas RAM","D. Memperindah lampu RGB"], ans: "A", exp: "Standoff memberi jarak aman antara solder bawah motherboard dan bodi logam casing.", sec: 0, why: ["","Standoff adalah baut penyangga mekanis dan tidak berpengaruh pada kecepatan Wi-Fi.","Kapasitas RAM ditentukan oleh keping memori yang terpasang, bukan penyangga motherboard.","Standoff tersembunyi di belakang papan utama dan tidak mengatur pencahayaan RGB."] },
      { q: "Driver perangkat keras yang sebaiknya diinstal paling awal setelah sistem operasi selesai dipasang adalah...", opts: ["A. Tema desktop","B. Webcam eksternal","C. Game","D. Chipset"], ans: "D", why: ["Tema mengubah tampilan, bukan cara sistem mengenali pengendali perangkat.","Webcam hanya satu periferal yang bergantung pada dukungan bus seperti USB.","Game adalah aplikasi, bukan driver untuk pengendali utama.",""], exp: "Driver chipset membuat kontroler PCIe, USB, dan bus dikenali optimal.", sec: 0 },
      { q: "Jika PC baru dirakit mati total tanpa lampu indikator atau bunyi kipas, pemeriksaan pertama adalah...", opts: ["A. Kecepatan profil XMP RAM dan suhu pasta termal pada pendingin CPU","B. Pembaruan driver audio, versi BIOS, dan pengaturan resolusi monitor","C. Urutan boot pada UEFI serta kondisi partisi sistem di SSD NVMe","D. Sakelar PSU, kabel power, konektor 24-pin, dan front panel PWR_SW"], ans: "D", exp: "Tidak ada daya masuk umumnya bersumber dari jalur suplai listrik atau pin PWR_SW terpasang salah.", sec: 0, why: ["Profil XMP dan pasta termal baru berpengaruh setelah PC mendapat daya dan menyala.","Driver audio dan resolusi monitor baru aktif di dalam OS, bukan penyebab PC mati total tanpa daya.","Urutan boot UEFI dan SSD baru dicek saat BIOS menyala, setelah suplai listrik masuk.",""] },
      { q: "Gejala umum prosesor kepanasan akibat lupa melepas plastik pelindung heatsink (berlanjut dari thermal throttling hingga proteksi termal) adalah...", opts: ["A. Frekuensi clock naik otomatis agar panas cepat berpindah ke udara","B. PC melambat drastis (throttling) lalu mati mendadak (thermal shutdown)","C. Penggunaan kapasitas RAM berkurang setengah tanpa pesan peringatan","D. Kecepatan baca SSD turun tetapi suhu inti prosesor tetap stabil"], ans: "B", exp: "Thermal throttling memperlambat clock CPU saat suhu mendekati ambang batas. Bila panas tetap memuncak, CPU melakukan thermal shutdown (mati mendadak) untuk mencegah kerusakan.", sec: 0, why: ["Saat terlalu panas, CPU justru menurunkan frekuensi clock untuk mengurangi produksi panas.","","Kapasitas RAM terdeteksi tidak berkurang separuh akibat panas prosesor.","Hambatan transfer panas plastik pelindung langsung menaikkan suhu inti CPU secara drastis."] }
    ],
    essays: [
      {
        case: "Sebuah PC kantor bisa menyala dan masuk BIOS, tetapi muncul pesan 'No Bootable Device'. Uraikan 3 langkah troubleshooting berurutan!",
        points: [
          "Periksa kabel daya dan kabel SATA/slot M.2 NVMe apakah terdeteksi di menu Storage BIOS.",
          "Periksa urutan Boot Priority (pastikan SSD berisi OS berada di atas).",
          "Pastikan mode boot UEFI/Legacy sesuai format partisi disk (GPT vs MBR)."
        ]
      }
    ]
  }
];
