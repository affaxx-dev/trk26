window.PORTAL_DATA.modules.so = [
  {
    id: "home",
    isOverview: true,
    code: "Peta SO",
    lec: "Praktikum 1–12",
    title: "Peta Konsep Sistem Operasi (Linux, Shell, Web Server & File Sharing)",
    color: "linear-gradient(135deg, #0f172a 0%, #334155 100%)",
    summary: "Panduan lengkap Sistem Operasi D4 TRK Polines: mulai konsep OS & DOS/CMD, instalasi Lubuntu di VirtualBox, SSH, struktur direktori & permission chmod, I/O redirection, manajemen proses, Bash Shell I–II, hingga Web Server Apache2 dan File Sharing FTP/NFS.",
    keywords: "sistem operasi linux ubuntu lubuntu cmd dos ssh chmod chown umask redirection pipe grep sort ps kill bash shell apache nginx ftp nfs",
    sections: [
      {
        heading: "Peta 10 Modul Fokus & Lab Interaktif",
        type: "table",
        headers: ["Modul", "Cakupan Praktikum", "Kompetensi Inti"],
        rows: [
          ["Lab SO", "Linux Sandbox & chmod", "Kalkulator rwx/oktal 3x3 + terminal mini dengan pipeline & redirection"],
          ["SO 01", "Praktikum 1 • OS & DOS/CMD", "Fungsi OS, DOS vs CMD, manipulasi file & kasus UTS CMD"],
          ["SO 02", "Praktikum 3 • Linux & VirtualBox", "Kernel vs Distro, VM, ISO, instalasi Lubuntu 22.04 LTS"],
          ["SO 03", "Praktikum 2 & 4 • Perintah Dasar", "Navigasi direktori, ls/cd/cp/mv/rm/cat/nano"],
          ["SO 04", "Praktikum 4 • LAN & SSH", "Jaringan VirtualBox Host-Only/NAT, SSH port 22, remote terminal"],
          ["SO 05", "Praktikum 5 • FHS & Ownership", "Struktur direktori /, /etc, /var, chmod, chown, user/group"],
          ["SO 06", "Latihan • Redirection & Filter", "stdin/stdout/stderr, >, >>, 2>, pipe |, grep, sort, uniq, wc"],
          ["SO 07", "Praktikum 7 • Manajemen Proses", "PID/PPID, siklus proses, ps, pstree, top, kill, bg/fg/&"],
          ["SO 08", "Praktikum 8 • Shell Bash I", "Shebang, read, echo, chmod +x, eksekusi skrip pertama"],
          ["SO 09", "Praktikum 9 • Shell Bash II & UAS", "Variabel, expr, -eq/-gt/-lt, if..elif..fi, loop & kalkulasi nilai UAS"],
          ["SO 10", "Praktikum 11–12 • Web & Sharing", "Apache2/Nginx /var/www/html, FTP/FileZilla & NFS sharing"]
        ],
        detail: "Urutan modul mengikuti alur praktikum satu semester sehingga kamu bisa belajar dari operasi file dasar hingga administrasi server ringan dan skrip otomatisasi Bash."
      },
      {
        heading: "Peta Cheat Sheet Cepat Ujian Praktikum (UTS & UAS)",
        type: "cards",
        items: [
          { title: "💻 UTS CMD Windows", body: "Buat file teks, buka via notepad, copy, del file asli, ren file salinan, lalu tampilkan dengan type." },
          { title: "🔐 UTS Linux & Ownership", body: "Buat /var/public (777), buat user001–user003 & group employee, ubah chown dan chmod sesuai tugas." },
          { title: "📜 UAS Bash Shell", body: "Hitung nilai akhir (15% T1 + 15% T2 + 30% UTS + 40% UAS), lulus >= 75, redirect ke nilai_kelas_[nim].txt." },
          { title: "🌐 Server & Sharing", body: "Pastikan service apache2 aktif, port SSH 22 terbuka, serta bedakan FTP (transfer klien-server) vs NFS (mount jaringan)." }
        ]
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "lab-so",
    isLab: true,
    code: "Lab SO",
    lec: "Praktik Interaktif",
    title: "Linux Terminal Sandbox & Kalkulator chmod",
    color: "linear-gradient(135deg, #0f172a 0%, #0d9488 100%)",
    summary: "Coba langsung kalkulator izin akses rwx <-> oktal (755, 644, 777, 750, 600) dan jalankan perintah Linux dasar, redirection (>, >>, 2>), serta pipeline (|) lengkap dengan 5 tantangan praktikum otomatis.",
    keywords: "lab linux terminal sandbox chmod oktal rwx ls cat grep sort uniq wc pipeline redirection",
    sections: [
      {
        heading: "Simulasi chmod & Terminal Linux Offline",
        type: "lab",
        labId: "so-terminal",
        detail: "Gunakan tab Kalkulator chmod untuk membiasakan diri membaca string izin ls -l (-rwxr-xr-x) menjadi angka oktal, lalu pindah ke Mini Terminal Sandbox untuk menuntaskan 5 tantangan praktikum."
      }
    ],
    quiz: [],
    essays: []
  },
  {
    id: "so01",
    code: "SO 01",
    lec: "Praktikum 1",
    title: "Konsep Sistem Operasi & DOS / Command Prompt",
    color: "linear-gradient(135deg, #1e293b 0%, #475569 100%)",
    summary: "Peran Sistem Operasi sebagai penghubung pengguna, aplikasi, dan hardware; perbedaan historis DOS vs Command Prompt (CMD) Windows; serta perintah manipulasi file dasar di CLI.",
    keywords: "os sistem operasi dos cmd command prompt interpreter type copy del ren dir cd md",
    sources: [
      { id: "so-p1-slide", location: "Slide 2–5", snippet: "Sistem operasi mengelola CPU, memori, file, dan perangkat. DOS berbeda dengan Command Prompt Windows yang berperan sebagai command-line interpreter." },
      { id: "so-uts", location: "Bagian 1", snippet: "Tugas UTS CMD: buat file, edit dengan notepad, copy, hapus file asli, ubah nama (ren), lalu tampilkan dengan type." }
    ],
    sections: [
      {
        heading: "Lapisan Kerja Sistem Operasi & Command Interpreter",
        type: "flow",
        steps: [
          { title: "1. Pengguna", body: "Mengetik perintah teks atau klik ikon GUI.", pill: "User" },
          { title: "2. Command Interpreter", body: "Shell/CMD membaca sintaks dan memecah argumen.", pill: "CMD / Bash" },
          { title: "3. Sistem Operasi", body: "Mengatur CPU, RAM, file system & perangkat I/O.", pill: "Kernel OS" },
          { title: "4. Hardware", body: "Menjalankan operasi fisik di CPU, disk, dan layar.", pill: "Fisik" }
        ],
        note: "Perintah teks tidak langsung dimengerti hardware; selalu ada interpreter (shell) yang menerjemahkan instruksi ke layanan OS.",
        detail: "Slide Praktikum 1 menegaskan bahwa DOS (Disk Operating System seperti MS-DOS/PC-DOS) adalah keluarga sistem operasi berbasis teks di masa lalu, sedangkan Command Prompt (cmd.exe) di Windows modern hanyalah program interpreter yang menyediakan lingkungan baris perintah.",
        analogy: { title: "Pramusaji Restoran", body: "Pengguna memesan lewat teks perintah, Shell/CMD adalah pramusaji yang menerjemahkan pesanan, OS adalah kepala dapur yang mengatur bahan (RAM/CPU), dan hardware adalah kompor serta alat masaknya." },
        pitfalls: [
          { wrong: "Menyebut CMD Windows sama dengan MS-DOS.", why: "Windows modern sudah memakai kernel NT sendiri, bukan berjalan di atas MS-DOS.", fix: "Bedakan: DOS adalah sistem operasi historis, CMD adalah aplikasi command-line interpreter di Windows." }
        ]
      },
      {
        heading: "Perintah Esensial Command Prompt (Windows)",
        type: "table",
        headers: ["Perintah CMD", "Fungsi Utama", "Padanan di Linux"],
        rows: [
          ["dir", "Menampilkan isi direktori aktif", "ls"],
          ["cd <folder>", "Berpindah direktori kerja", "cd <folder>"],
          ["mkdir / md", "Membuat direktori baru", "mkdir"],
          ["copy <asal> <tujuan>", "Menyalin file", "cp"],
          ["del <file>", "Menghapus file", "rm"],
          ["ren <lama> <baru>", "Mengganti nama file", "mv"],
          ["type <file>", "Menampilkan isi file teks ke layar", "cat"]
        ],
        workedExample: {
          title: "Menyelesaikan Skenario UTS Praktikum 1 (CMD)",
          problem: "Buat file UTS-SO-nama.txt, edit lewat Notepad dari CMD, salin jadi -multiverse.txt, hapus file asli, ubah nama salinan menjadi -quantumania.txt, lalu tampilkan isinya.",
          steps: [
            { label: "Buat & edit file lewat Notepad dari CMD", body: "Jalankan perintah notepad langsung dengan nama file target.", code: "notepad UTS-SO-mhs.txt", lang: "CMD" },
            { label: "Salin file ke nama baru", body: "Isi biodata lalu simpan dan tutup Notepad, kemudian duplikasi file.", code: "copy UTS-SO-mhs.txt UTS-SO-mhs-multiverse.txt", lang: "CMD" },
            { label: "Hapus file asli & rename salinan", body: "Gunakan del untuk menghapus file pertama dan ren untuk mengganti nama salinan.", code: "del UTS-SO-mhs.txt\nren UTS-SO-mhs-multiverse.txt UTS-SO-mhs-quantumania.txt", lang: "CMD" },
            { label: "Verifikasi isi file", body: "Cetak isi file teks langsung di terminal menggunakan type.", code: "type UTS-SO-mhs-quantumania.txt", lang: "CMD" }
          ],
          answer: "Rangkaian perintah berhasil apabila type menampilkan biodata lengkap dan file asli sudah tidak tercantum di hasil dir."
        },
        pitfalls: [
          { wrong: "Menulis ren dengan path tujuan berbeda folder.", why: "Pada CMD, perintah ren hanya mengganti nama file di folder yang sama.", fix: "Gunakan move jika sekaligus memindahkan lokasi direktori." }
        ]
      }
    ],
    flashcards: [
      { front: "4 Fungsi Utama OS", back: "Mengelola CPU (penjadwalan proses), memori (RAM), file & penyimpanan, serta perangkat I/O." },
      { front: "DOS vs CMD Windows", back: "DOS adalah keluarga OS berbasis teks; CMD adalah program command-line interpreter di Windows modern." },
      { front: "type vs cat", back: "Keduanya mencetak isi file teks ke terminal: type dipakai di Windows CMD, cat dipakai di Linux/Unix." },
      { front: "ren vs mv", back: "ren hanya mengganti nama di Windows CMD; mv di Linux bisa mengganti nama sekaligus memindahkan file." }
    ],
    quiz: [
      { q: "Program yang bertugas membaca teks perintah pengguna, memeriksa sintaks, lalu meneruskannya ke sistem operasi disebut...", opts: ["A. Shell","B. BIOS","C. Compiler Grafis","D. Motherboard"], ans: "A", exp: "Shell atau command interpreter menjadi jembatan antara teks perintah pengguna dengan layanan OS.", sec: 0, why: ["","BIOS adalah firmware inisialisasi perangkat keras saat komputer baru dinyalakan.","Compiler menerjemahkan kode sumber program ke biner, bukan interpreter perintah interaktif.","Motherboard adalah papan sirkuit fisik tempat perangkat keras terpasang."] },
      { q: "Pernyataan yang paling tepat mengenai DOS dan Command Prompt Windows adalah...", opts: ["A. Command Prompt identik dengan kernel MS-DOS","B. DOS hanya ada di server Linux","C. DOS adalah OS, CMD penerjemah perintah","D. Keduanya sistem operasi yang berbeda vendor"], ans: "C", exp: "Praktikum 1 menegaskan bahwa DOS tidak sama dengan CMD Windows.", sec: 0, why: ["Command Prompt Windows modern berjalan di atas kernel Windows NT, bukan kernel MS-DOS.","DOS adalah sistem operasi keluarga mikrokomputer/IBM PC, bukan komponen server Linux.","","Command Prompt bukan sistem operasi terpisah, melainkan aplikasi penerjemah perintah di Windows."] },
      { q: "Perintah Windows CMD untuk menampilkan isi file teks langsung di layar terminal adalah...", opts: ["A. list","B. type","C. show","D. printdir"], ans: "B", why: ["list bukan perintah bawaan CMD untuk mencetak isi berkas teks.","","show tidak berperan sebagai pembaca teks pada CMD standar.","printdir tidak menampilkan isi berkas teks di CMD standar."], exp: "Perintah type <nama_file> menampilkan isi file teks (padanan cat di Linux).", sec: 1 },
      { q: "Untuk menyalin file A.txt menjadi B.txt lalu mengganti nama B.txt menjadi C.txt di CMD, urutan perintah yang tepat adalah...", opts: ["A. cp A.txt B.txt lalu mv B.txt C.txt","B. type A.txt B.txt lalu del B.txt","C. dir A.txt B.txt lalu cd C.txt","D. copy A.txt B.txt lalu ren B.txt C.txt"], ans: "D", exp: "CMD menggunakan copy untuk menyalin dan ren untuk mengganti nama dalam folder yang sama.", sec: 1, why: ["cp dan mv adalah perintah Linux/Unix, bukan perintah bawaan Command Prompt Windows.","type menampilkan isi file ke layar dan del menghapus file, bukan menyalin atau mengganti nama.","dir mendaftar isi folder dan cd berpindah direktori, bukan menyalin atau mengganti nama file.",""] }
    ],
    essays: [
      {
        case: "Mengapa mahasiswa TRK tetap wajib mempelajari Command Line (CLI) walaupun sistem operasi modern sudah memiliki antarmuka grafis (GUI)?",
        points: [
          "Otomatisasi & skrip: tugas berulang bisa dijalankan cepat lewat batch/shell script.",
          "Administrasi server & cloud: mayoritas server Linux dijalankan tanpa GUI (headless) dan diakses lewat SSH.",
          "Efisiensi & presisi: hemat RAM/bandwidth dan memudahkan penggunaan pipe, filter, serta debugging log error."
        ]
      }
    ]
  },
  {
    id: "so02",
    code: "SO 02",
    lec: "Praktikum 3",
    title: "Pengenalan Linux, Virtualisasi & Instalasi Lubuntu",
    color: "linear-gradient(135deg, #0f172a 0%, #2563eb 100%)",
    summary: "Sejarah ringkas Unix ke Linux, perbedaan Kernel dan Distribusi Linux, konsep Virtual Machine (VirtualBox), serta parameter penting saat memasang Lubuntu 22.04 LTS.",
    keywords: "linux unix gnu kernel distro lubuntu ubuntu virtualbox vm iso ram virtual hard disk nat host only",
    sources: [
      { id: "so-p3-lubuntu", location: "Slide 3–12", snippet: "Linux = kernel pengelola hardware; Distribusi (seperti Lubuntu 22.04 LTS) = kernel + software pendukung + package manager + desktop ringan." }
    ],
    sections: [
      {
        heading: "Dari Unix ke Linux: Kernel vs Distribusi",
        type: "flow",
        steps: [
          { title: "1969 • Unix", body: "Dikembangkan di AT&T Bell Labs.", pill: "Cikal Bakal" },
          { title: "1973 • Bahasa C", body: "Unix ditulis ulang dengan C agar portabel.", pill: "Portabel" },
          { title: "1991 • Linux Kernel", body: "Linus Torvalds merilis kernel Linux terbuka.", pill: "Open Source" },
          { title: "Distro Modern", body: "Kernel + GNU tools + package manager + GUI.", pill: "Lubuntu 22.04" }
        ],
        detail: "Kernel bertugas mengelola hardware, proses, memori, dan sistem file. Distribusi (distro) membungkus kernel tersebut bersama utilitas GNU, manajer paket (apt di Ubuntu/Debian), dan lingkungan desktop (LXQt pada Lubuntu sehingga ringan untuk VM praktikum).",
        analogy: { title: "Mesin Mobil vs Mobil Jadi", body: "Kernel ibarat mesin mobil murni, sedangkan distribusi Linux adalah mobil lengkap dengan bodi, setir (desktop GUI), dan bagasi (aplikasi serta apt)." },
        pitfalls: [
          { wrong: "Mengira Lubuntu adalah OS yang terpisah total dari Ubuntu/Linux.", why: "Lubuntu adalah varian resmi (flavor) Ubuntu dengan desktop ringan.", fix: "Semua perintah dasar, apt, dan layanan server di Lubuntu identik dengan Ubuntu." }
        ]
      },
      {
        heading: "Komponen Utama Virtual Machine (VirtualBox)",
        type: "cards",
        items: [
          { title: "🧠 RAM Virtual", body: "Alokasi sementara sebagian RAM laptop host (mis. 2 GB) untuk OS tamu." },
          { title: "💾 Virtual Hard Disk (.vdi)", body: "File disk virtual di host yang dianggap hard disk fisik oleh Linux tamu." },
          { title: "💿 File ISO", body: "Citra CD/DVD instalasi sistem operasi (Lubuntu 22.04 LTS) untuk proses boot awal." },
          { title: "🌐 Jaringan VM", body: "NAT (akses internet searah), Bridged (setara perangkat LAN), atau Host-Only (host ↔ VM)." }
        ],
        detailPoints: [
          "Keuntungan VM untuk praktikum: aman bereksperimen mengubah permission, user, dan partisi tanpa risiko merusak Windows utama.",
          "Setelah instalasi selesai, file ISO dilepas (eject) dari optical drive virtual agar VM booting dari hard disk virtual (.vdi), bukan mengulang installer."
        ],
        workedExample: {
          title: "Cek Konfigurasi VM Sebelum Boot Instalasi",
          problem: "Laptop host memiliki RAM 8 GB dan ruang kosong SSD 40 GB untuk praktikum Lubuntu.",
          steps: [
            { label: "Tentukan RAM VM", body: "Alokasikan 2048 MB (2 GB) agar Lubuntu lancar tanpa membuat Windows kehabisan RAM." },
            { label: "Buat Disk Virtual Dynamic", body: "Set batas 20 GB (dynamically allocated) supaya ruang SSD hanya terpakai sesuai isi sebenarnya." },
            { label: "Pasang ISO & Boot Order", body: "Pilih file ISO Lubuntu 22.04 LTS di Storage IDE/Optical lalu pastikan urutan boot Optical berada di atas Hard Disk." },
            { label: "Lepas ISO pascainstalasi", body: "Sesudah muncul instruksi restart, lepaskan ISO agar langsung masuk ke desktop/login Lubuntu." }
          ],
          answer: "VM siap dipakai untuk praktikum SSH, permission, dan Apache2 dengan performa stabil."
        }
      }
    ],
    flashcards: [
      { front: "Kernel vs Distribusi Linux", back: "Kernel = inti pengelola hardware; Distro = kernel + tools GNU + package manager + desktop environment." },
      { front: "Kenapa memilih Lubuntu 22.04 LTS?", back: "Desktop ringan (hemat RAM/CPU di VM), berbasis Ubuntu (apt & komunitas besar), serta Long-Term Support." },
      { front: "NAT vs Host-Only di VirtualBox", back: "NAT memberi VM akses internet lewat host; Host-Only membentuk jaringan privat langsung antara host dan VM (cocok untuk SSH)." },
      { front: "Fungsi File ISO", back: "Citra media instalasi OS yang di-mount ke drive virtual untuk melakukan booting awal installer." }
    ],
    quiz: [
      { q: "Bagian inti sistem operasi Linux yang langsung mengelola hardware, proses, dan memori disebut...", opts: ["A. Browser","B. Package Manager","C. Kernel","D. Desktop Environment"], ans: "C", why: ["Browser adalah aplikasi pengguna yang memanfaatkan layanan OS.","Pengelola paket mengurus instalasi dan pembaruan perangkat lunak.","","Lingkungan desktop menyediakan antarmuka visual di atas layanan inti."], exp: "Kernel adalah inti OS; komponen lain seperti aplikasi GNU dan GUI berjalan di atasnya.", sec: 0 },
      { q: "Mengapa Lubuntu cocok dijalankan di dalam VirtualBox untuk praktikum mahasiswa?", opts: ["A. Mengganti BIOS Windows otomatis","B. Desktop ringan berbasis Ubuntu","C. Tidak membutuhkan RAM sama sekali","D. Hanya bisa berjalan tanpa hard disk"], ans: "B", exp: "Lubuntu berbasis Ubuntu namun memakai desktop ringan sehingga ramah resource VM.", sec: 0, why: ["Guest OS di VirtualBox terisolasi di dalam VM dan tidak mengubah BIOS Windows host.","","Semua sistem operasi tetap membutuhkan alokasi RAM meskipun Lubuntu sangat hemat.","Instalasi Lubuntu tetap memerlukan hard disk virtual (VDI) untuk menyimpan sistem berkas."] },
      { q: "Jika VM kembali masuk ke menu installer terus-menerus setelah instalasi selesai, langkah perbaikan utamanya adalah...", opts: ["A. Menggandakan RAM hingga 100%","B. Menghapus seluruh hard disk virtual","C. Mengganti monitor host","D. Lepaskan ISO dari drive virtual"], ans: "D", exp: "Jika ISO masih terpasang di urutan boot teratas, VM akan terus booting ke installer.", sec: 1, why: ["Menambah RAM hingga 100% membuat host macet dan tidak mengubah urutan boot ISO.","Menghapus disk virtual justru membuang sistem operasi yang baru selesai diinstal.","Monitor host tidak ada hubungannya dengan urutan media boot VM.",""] },
      { q: "Mode jaringan VirtualBox yang paling tepat untuk menghubungkan Windows host ke Ubuntu VM via SSH secara terisolasi adalah...", opts: ["A. USB 3.0","B. Audio Passthrough","C. Host-Only Adapter","D. Not Attached"], ans: "C", exp: "Host-Only membentuk LAN privat langsung antara komputer host dan VM tamu.", sec: 1, why: ["USB 3.0 adalah pengontrol perangkat USB, bukan mode jaringan virtual.","Audio Passthrough hanya meneruskan keluaran suara, bukan lalu lintas jaringan SSH.","","Not Attached memutus kabel jaringan virtual sehingga host tidak bisa menghubungi VM."] }
    ],
    essays: [
      {
        case: "Sebuah komputer lab memiliki RAM 8 GB dan ingin dipakai menjalankan VM Ubuntu Server untuk simulasi SSH dan Web Server. Jelaskan pembagian resource VM yang aman dan pilihan jaringan yang tepat!",
        points: [
          "Alokasi RAM 2 GB dan CPU 1–2 core agar sistem operasi host tetap responsif.",
          "Gunakan disk virtual dinamis ~20 GB sehingga tidak menyita ruang SSD sekaligus.",
          "Gunakan NAT (untuk apt update/install paket) ditambah Host-Only Adapter (untuk akses SSH & browser dari host ke IP statis/privat VM)."
        ]
      }
    ]
  },
  {
    id: "so03",
    code: "SO 03",
    lec: "Praktikum 2 & 4",
    title: "Perintah Dasar Linux & Navigasi File System",
    color: "linear-gradient(135deg, #0f766e 0%, #0284c7 100%)",
    summary: "Menguasai perintah navigasi direktori, manipulasi berkas/folder, melihat isi teks, dan menyunting berkas dengan nano di terminal Linux.",
    keywords: "linux basic commands pwd ls cd mkdir touch cp mv rm cat nano less man case sensitive",
    sources: [
      { id: "so-p2-basic", location: "Jobsheet Praktikum 2", snippet: "Latihan perintah dasar Linux untuk navigasi direktori, membuat file/folder, menyalin, memindahkan, menghapus, dan membaca teks." },
      { id: "so-p4-pdf", location: "Bagian 2", snippet: "Operasi CLI pada Ubuntu/Lubuntu menggunakan pwd, ls, cd, mkdir, cp, mv, rm, cat, dan nano." }
    ],
    sections: [
      {
        heading: "Daftar Perintah Dasar Wajib Hafal",
        type: "table",
        headers: ["Perintah", "Flag Penting", "Fungsi"],
        rows: [
          ["pwd", "-", "Menampilkan lokasi direktori aktif saat ini (print working directory)"],
          ["ls", "-l, -a, -lh", "Melihat isi folder (detail izin, file tersembunyi bertitik, ukuran mudah dibaca)"],
          ["cd", "~, .., /path", "Berpindah ke home, folder induk, atau path tertentu"],
          ["mkdir", "-p", "Membuat folder (dengan -p sekaligus membuat folder induknya)"],
          ["touch", "-", "Membuat file kosong baru atau memperbarui timestamp"],
          ["cp", "-r", "Menyalin file (gunakan -r untuk menyalin folder beserta isinya)"],
          ["mv", "-", "Memindahkan file/folder atau mengganti nama (rename)"],
          ["rm", "-r, -i", "Menghapus file (-r untuk folder, -i konfirmasi sebelum hapus)"],
          ["cat / nano", "-", "Melihat isi file cepat (cat) atau mengedit teks (nano)"]
        ],
        detail: "Di Linux, nama file dan perintah bersifat case-sensitive (membedakan huruf besar dan kecil). Berkas Laporan.txt dan laporan.txt dianggap dua berkas berbeda.",
        pitfalls: [
          { wrong: "Menjalankan rm -rf / atau rm tanpa memeriksa pwd.", why: "Linux CLI tidak memiliki Recycle Bin; file yang dihapus via rm langsung lenyap permanen.", fix: "Selalu cek pwd dan ls terlebih dahulu, atau gunakan flag -i untuk konfirmasi." },
          { wrong: "Lupa menambahkan -r saat menyalin folder dengan cp.", why: "Tanpa -r (recursive), cp menolak menyalin direktori.", fix: "Gunakan cp -r folder_asal folder_tujuan." }
        ]
      },
      {
        heading: "Path Absolut vs Path Relatif",
        type: "cards",
        items: [
          { title: "📍 Path Absolut", body: "Selalu dimulai dari root /. Contoh: /var/public/data.txt (valid dari mana saja)." },
          { title: "🧭 Path Relatif", body: "Diukur dari posisi pwd saat ini. Contoh: ./data.txt atau ../dokumen/catatan.txt." },
          { title: "🏠 Shortcut Khusus", body: "~ = home directory user aktif, . = folder sekarang, .. = satu tingkat ke atas." }
        ],
        workedExample: {
          title: "Latihan Manipulasi File dari Nol",
          problem: "Dari /home/ti, buat folder latihan, buat file biodata.txt, salin ke backup.txt, lalu ganti nama salinan menjadi final.txt.",
          steps: [
            { label: "Masuk dan buat folder", body: "Gunakan mkdir lalu pindah ke dalamnya.", code: "mkdir -p ~/latihan && cd ~/latihan", lang: "BASH" },
            { label: "Buat file & isi cepat", body: "Buat file baru lalu sunting memakai nano.", code: "touch biodata.txt\nnano biodata.txt", lang: "BASH" },
            { label: "Salin dan rename", body: "Duplikasi file lalu ganti nama salinan.", code: "cp biodata.txt backup.txt\nmv backup.txt final.txt", lang: "BASH" },
            { label: "Cek hasil", body: "Tampilkan daftar detail dan isi file.", code: "ls -la && cat final.txt", lang: "BASH" }
          ],
          answer: "Folder ~/latihan berisi biodata.txt dan final.txt dengan isi yang identik."
        }
      }
    ],
    flashcards: [
      { front: "ls -la", back: "Menampilkan seluruh isi folder termasuk file tersembunyi (-a) dalam format detail izin, owner, ukuran (-l)." },
      { front: "Perbedaan cp dan mv", back: "cp menggandakan file sehingga file asal tetap ada; mv memindahkan atau mengganti nama file asal." },
      { front: "Path Absolut vs Relatif", back: "Absolut diawali root /; relatif dihitung dari direktori aktif (pwd) seperti ./file atau ../folder." },
      { front: "mkdir -p a/b/c", back: "Membuat direktori bertingkat sekaligus tanpa error walau folder induknya belum ada." }
    ],
    quiz: [
      { q: "Perintah untuk menampilkan file tersembunyi (diawali titik) sekaligus hak akses dan pemiliknya adalah...", opts: ["A. dir /p","B. ls -r","C. pwd -a","D. ls -la"], ans: "D", exp: "Flag -a menampilkan hidden file dan -l menampilkan format panjang (long listing).", sec: 0, why: ["dir /p adalah perintah Windows CMD untuk menampilkan direktori per halaman.","ls -r hanya membalik urutan tampilan tanpa menampilkan hidden file maupun detail izin.","pwd menampilkan lokasi direktori kerja saat ini dan tidak mendaftar isi file.",""] },
      { q: "Flag apa yang wajib ditambahkan pada perintah cp untuk menyalin sebuah direktori beserta seluruh isinya?", opts: ["A. -f","B. -r","C. -d","D. -x"], ans: "B", why: ["Opsi -f berkaitan dengan penanganan berkas tujuan dan tidak menelusuri isi direktori.","","Opsi -d mengatur perlakuan tautan, bukan penyalinan rekursif.","Opsi -x membatasi penelusuran ke sistem berkas yang sama, bukan mengaktifkan rekursi."], exp: "Flag -r (recursive) menyuruh cp menyalin isi direktori secara bertingkat.", sec: 0 },
      { q: "Manakah contoh path absolut di Linux?", opts: ["A. ../tugas.txt","B. ./tugas.txt","C. /var/public/tugas.txt","D. dokumen/tugas.txt"], ans: "C", exp: "Path absolut selalu berawal dari root filesystem (/).", sec: 1, why: ["../tugas.txt diawali .. sehingga bersifat relatif terhadap direktori induk aktif.","./tugas.txt diawali . sehingga bersifat relatif terhadap direktori saat ini.","","dokumen/tugas.txt tidak diawali garis miring / sehingga relatif dari direktori aktif."] },
      { q: "Jika kamu berada di /home/ti/tugas, ke mana perintah cd .. membawamu?", opts: ["A. /home/ti","B. /var","C. /","D. /home/tugas"], ans: "A", exp: "Simbol .. merujuk satu tingkat direktori induk di atas lokasi aktif (/home/ti/tugas -> /home/ti).", sec: 1, why: ["","/var adalah direktori terpisah di bawah root, bukan induk dari /home/ti/tugas.","Root / berjarak tiga tingkat ke atas, bukan satu tingkat dari /home/ti/tugas.","Satu tingkat ke atas membuang 'tugas', bukan membuang 'ti'."] }
    ],
    essays: [
      {
        case: "Jelaskan mengapa seorang pemula Linux sering mengalami error 'No such file or directory' padahal file ada di folder yang sama!",
        points: [
          "Perbedaan huruf besar/kecil (case-sensitive): Tugas.txt berbeda dengan tugas.txt.",
          "Spasi pada nama file tidak diapit tanda kutip atau di-escape (seharusnya \"data saya.txt\" atau data\\ saya.txt).",
          "Posisi pwd tidak berada di folder tempat file tersimpan sehingga path relatif meleset."
        ]
      }
    ]
  },
  {
    id: "so04",
    code: "SO 04",
    lec: "Praktikum 4",
    title: "Jaringan LAN VirtualBox & Akses Remote SSH",
    color: "linear-gradient(135deg, #1d4ed8 0%, #4f46e5 100%)",
    summary: "Menyiapkan koneksi LAN antara host Windows dan Ubuntu Server di VirtualBox, memeriksa IP address, mengaktifkan OpenSSH server (port 22), dan melakukan remote login SSH.",
    keywords: "ssh openssh port 22 lan ip a host-only nat remote terminal scp",
    sources: [
      { id: "so-p4-ssh", location: "Slide 2–8", snippet: "Akses terminal Ubuntu Server di VirtualBox dari Windows melalui layanan SSH." },
      { id: "so-p4-pdf", location: "Bagian 2", snippet: "Konfigurasi koneksi SSH dan verifikasi alamat IP antara host dan VM." }
    ],
    sections: [
      {
        workedExample: {"title":"Pisahkan peran komputer dan mesin virtual","problem":"Satu laptop menjalankan Windows dan Ubuntu virtual untuk praktikum. Siapa klien dan siapa server?","steps":["Identifikasi aplikasi yang memulai sesi. Dalam contoh ini terminal Windows bertindak sebagai klien.","Ubuntu menjalankan layanan penerima dan bertindak sebagai server.","Gambarkan alur permintaan dari klien ke layanan lalu balasan kembali ke klien. Lokasi fisik yang sama tidak menyatukan kedua OS.","Apakah peran klien selalu ditentukan oleh jenis OS?"]},
        heading: "Arsitektur Koneksi SSH (Host Windows ↔ Ubuntu VM)",
        type: "flow",
        steps: [
          { title: "1. Cek IP VM", body: "Jalankan ip a di server untuk melihat alamat IPv4.", pill: "192.168.56.x" },
          { title: "2. Pastikan sshd Aktif", body: "Service OpenSSH mendengarkan di port TCP 22.", pill: "Port 22" },
          { title: "3. Koneksi Klien", body: "Dari Windows Terminal jalankan ssh user@ip_vm.", pill: "Terenkripsi" },
          { title: "4. Sesi Remote", body: "Seluruh perintah dijalankan langsung di VM.", pill: "Aman" }
        ],
        detail: "SSH (Secure Shell) menggantikan Telnet yang tidak aman. Seluruh trafik (termasuk username, password, dan output terminal) dienkripsi sehingga aman dari penyadapan di jaringan LAN.",
        analogy: { title: "Pipa Telepon Terenkripsi", body: "Telnet seperti berbicara lewat megafon di koridor (semua orang bisa mendengar password), sedangkan SSH seperti telepon dengan pengacak suara khusus." },
        pitfalls: [
          { wrong: "Menghubungkan SSH ke IP NAT default 10.0.2.15 langsung dari Windows tanpa Port Forwarding.", why: "IP 10.0.2.15 terisolasi di balik NAT VirtualBox.", fix: "Gunakan Host-Only Adapter (biasanya 192.168.56.x) atau atur Port Forwarding pada adapter NAT." }
        ]
      },
      {
        heading: "Perintah Cek & Troubleshooting SSH",
        type: "code",
        lang: "BASH",
        code: "# 1. Di Ubuntu Server: cek IP & status OpenSSH\nip a\nsudo systemctl status ssh\n\n# Jika belum terpasang\nsudo apt update && sudo apt install -y openssh-server\nsudo systemctl enable --now ssh\n\n# 2. Di Windows PowerShell / CMD\nssh username@192.168.56.101\n\n# Salin file lewat jalur SSH (SCP)\nscp laporan.txt username@192.168.56.101:~/dokumen/",
        note: "Jika muncul 'Connection refused', periksa status service ssh dan firewall (ufw allow ssh). Jika 'Connection timed out', periksa IP dan mode adapter jaringan VM."
      }
    ],
    flashcards: [
      { front: "Port Default SSH", back: "TCP Port 22." },
      { front: "Kenapa SSH lebih aman dari Telnet?", back: "SSH mengenkripsi seluruh sesi komunikasi termasuk kredensial login, sedangkan Telnet mengirim teks polos (plaintext)." },
      { front: "Connection refused vs timed out", back: "Refused = IP terjangkau tapi layanan sshd mati/port tertutup; Timed out = paket tidak sampai (salah IP, jaringan beda, atau terblokir firewall)." },
      { front: "Perintah scp", back: "Secure Copy: menyalin berkas antar komputer melewati koneksi terenkripsi SSH." }
    ],
    quiz: [
      { q: "Nomor port TCP standar yang digunakan oleh layanan OpenSSH adalah...", opts: ["A. 21","B. 80","C. 443","D. 22"], ans: "D", why: ["21 lazim dipakai untuk saluran kontrol FTP.","80 adalah port bawaan HTTP.","443 lazim dipakai oleh HTTPS.",""], exp: "FTP memakai port 21, SSH memakai port 22, HTTP port 80, dan HTTPS port 443.", sec: 0 },
      { q: "Saat menjalankan ssh user@192.168.56.101 muncul pesan 'Connection refused'. Penyebab paling mungkin adalah...", opts: ["A. Hard disk host penuh","B. Layanan SSH tidak aktif","C. Monitor VM belum dinyalakan","D. Keyboard Windows rusak"], ans: "B", exp: "Refused artinya mesin target merespons namun tidak ada proses yang mendengarkan di port 22.", sec: 1, why: ["Kapasitas disk host yang penuh tidak menghasilkan respons TCP 'Connection refused' dari VM.","","Server SSH berjalan di latar belakang tanpa memerlukan monitor aktif.","Kerusakan keyboard mencegah pengetikan perintah, bukan menimbulkan pesan respons jaringan."] },
      { q: "Sintaks yang benar untuk login SSH ke server 192.168.56.105 dengan akun mahasiswa adalah...", opts: ["A. ssh mahasiswa@192.168.56.105","B. telnet -s mahasiswa@192.168.56.105","C. login 192.168.56.105:mahasiswa","D. connect mahasiswa/192.168.56.105"], ans: "A", exp: "Format standar OpenSSH adalah ssh <user>@<host_atau_ip>.", sec: 0, why: ["","telnet adalah protokol lama tanpa enkripsi dan bukan perintah klien OpenSSH.","login bukan perintah klien jaringan SSH untuk terhubung ke host jarak jauh.","connect bukan perintah standar Linux untuk sesi OpenSSH."] },
      { q: "Perintah Linux modern untuk memeriksa alamat IP pada antarmuka jaringan VM adalah...", opts: ["A. ipconfig /all","B. ls -ip","C. netdir","D. ip a"], ans: "D", exp: "Linux memakai ip a (ip addr) sebagai standar modern (pengganti ifconfig).", sec: 1, why: ["ipconfig /all adalah perintah Windows, bukan perintah jaringan Linux.","ls hanya mendaftar berkas dan tidak memiliki opsi -ip untuk antarmuka jaringan.","netdir bukan utilitas standar Linux untuk memeriksa alamat IP.",""] }
    ],
    essays: [
      {
        case: "Kamu bisa melakukan ping ke IP Host-Only VM, tetapi gagal login SSH dengan error Connection refused. Urutkan langkah diagnosisnya!",
        points: [
          "Cek status layanan dengan sudo systemctl status ssh di dalam VM.",
          "Jika belum terinstal, jalankan sudo apt install openssh-server lalu aktifkan dengan systemctl enable --now ssh.",
          "Pastikan firewall UFW tidak memblokir port 22 (sudo ufw status dan sudo ufw allow 22/tcp)."
        ]
      }
    ]
  },
  {
    id: "so05",
    code: "SO 05",
    lec: "Praktikum 5",
    title: "Struktur Direktori Linux, User/Group, chown & chmod",
    color: "linear-gradient(135deg, #0f766e 0%, #059669 100%)",
    summary: "Memahami hierarki direktori Linux (root /, /bin, /etc, /home, /var), manajemen user/group, kepemilikan berkas (chown), dan perhitungan izin akses rwx ke oktal (chmod).",
    keywords: "fhs root etc var bin home chmod chown useradd usermod groupadd rwx oktal 755 644 777",
    sources: [
      { id: "so-p5-own", location: "Dasar Teori & Percobaan", snippet: "Struktur direktori Linux berawal dari root /, /bin menyimpan binary umum, /etc menyimpan konfigurasi sistem. Praktikum mencakup modifikasi file ownership." },
      { id: "so-uts", location: "Bagian 2 & 3", snippet: "Buat /var/public dengan izin 777, buat user001-user003 dan grup employee, masukkan user002 ke employee, lalu ubah ownership dengan chown." }
    ],
    sections: [
      {
        heading: "Struktur Direktori Penting di Linux",
        type: "table",
        headers: ["Direktori", "Isi & Fungsi Utama", "Contoh Berkas"],
        rows: [
          ["/", "Root filesystem (akar seluruh hierarki direktori)", "Semua folder berawal dari /"],
          ["/bin", "Perintah/binary esensial yang bisa dipakai semua user", "ls, cp, mv, cat, bash"],
          ["/etc", "Konfigurasi sistem dan layanan server", "/etc/passwd, /etc/hosts, /etc/ssh/sshd_config"],
          ["/home", "Direktori kerja pribadi masing-masing user", "/home/ti, /home/user001"],
          ["/var", "Data dinamis yang sering berubah (log, web, public)", "/var/www/html, /var/log, /var/public"],
          ["/tmp", "Penyimpanan sementara lintas user (sering terhapus saat reboot)", "File cache sementara"]
        ],
        detail: "Tidak seperti Windows yang memisahkan drive C:\\ dan D:\\, seluruh partisi dan perangkat di Linux dipasang (mount) ke dalam satu pohon tunggal yang berakar di /."
      },
      {
        heading: "Aturan Hitung Permission (chmod): rwx ↔ Oktal",
        type: "formula",
        equation: "Nilai per kolom = r(4) + w(2) + x(1)   |   Urutan: Owner · Group · Others",
        explain: "Setiap berkas dan folder punya 3 kelompok pengguna: Owner (u), Group (g), dan Others (o). Jumlahkan bobot 4 (read), 2 (write), 1 (execute) per kelompok.",
        example: "rwx = 4+2+1 = 7 | r-x = 4+0+1 = 5 | r-- = 4+0+0 = 4 → rwxr-xr-x = 755",
        analogy: { title: "Kunci Gedung Kampus", body: "Owner adalah pemilik ruangan (boleh masuk, ubah isi, jalankan alat), Group adalah teman satu tim praktikum, Others adalah pengunjung luar." },
        workedExample: {
          title: "Menyelesaikan Kasus Ownership & Permission UTS",
          problem: "Buat direktori /var/public berizin rwx untuk semua user, buat user001 & user002, grup employee (user002 anggota), lalu ubah pemilik file data.txt ke user001:employee dan beri izin rwxr-x---.",
          steps: [
            { label: "Buat folder /var/public dengan izin penuh 777", body: "Owner=7, Group=7, Others=7 -> 777.", code: "sudo mkdir -p /var/public\nsudo chmod 777 /var/public", lang: "BASH" },
            { label: "Buat user & grup baru", body: "Tambahkan user001, user002, grup employee, dan masukkan user002 ke grup.", code: "sudo adduser user001\nsudo adduser user002\nsudo groupadd employee\nsudo usermod -aG employee user002", lang: "BASH" },
            { label: "Ubah ownership file", body: "Format chown adalah <user>:<group>.", code: "sudo chown user001:employee /var/public/data.txt", lang: "BASH" },
            { label: "Hitung & terapkan chmod rwxr-x---", body: "Owner rwx (4+2+1=7), Group r-x (4+0+1=5), Others --- (0).", code: "sudo chmod 750 /var/public/data.txt\nls -l /var/public/data.txt", lang: "BASH" }
          ],
          answer: "Output ls -l menampilkan -rwxr-x--- 1 user001 employee ... data.txt."
        },
        pitfalls: [
          { wrong: "Menjalankan usermod -G employee user002 tanpa flag -a.", why: "Tanpa -a (append), grup tambahan lama milik user002 akan terhapus tertimpa!", fix: "Selalu gunakan usermod -aG <grup> <user>." },
          { wrong: "Mengira izin 777 aman untuk file password atau skrip server.", why: "777 mengizinkan user mana pun di server mengubah atau menghapus file tersebut.", fix: "Gunakan 644 untuk file teks/HTML, 755 untuk skrip/folder web, dan 600 untuk SSH private key." }
        ]
      }
    ],
    flashcards: [
      { front: "Bobot r, w, x di chmod", back: "r (read) = 4, w (write) = 2, x (execute) = 1. Jumlahkan per kolom Owner, Group, Others." },
      { front: "Arti izin 644 (-rw-r--r--)", back: "Owner baca & tulis (6), Group hanya baca (4), Others hanya baca (4). Standar file dokumen/HTML." },
      { front: "Perbedaan chown vs chmod", back: "chown mengganti siapa pemilik (user:group); chmod mengganti izin akses (rwx) apa yang boleh dilakukan." },
      { front: "Flag -aG pada usermod", back: "Append Group: menambahkan user ke grup baru tanpa mengeluarkan user dari grup sebelumnya." }
    ],
    quiz: [
      { q: "Direktori Linux yang umumnya menyimpan file konfigurasi sistem seperti /etc/hosts adalah...", opts: ["A. /tmp","B. /home","C. /etc","D. /bin"], ans: "C", exp: "Folder /etc adalah pusat konfigurasi sistem dan layanan di Linux.", sec: 0, why: ["/tmp menyimpan berkas sementara yang bisa terhapus saat reboot, bukan konfigurasi sistem.","/home menyimpan berkas pribadi tiap pengguna biasa.","","/bin menyimpan berkas biner perintah dasar, bukan berkas konfigurasi layanan."] },
      { q: "Angka oktal untuk permission -rwxr-x--- adalah...", opts: ["A. 744","B. 755","C. 640","D. 750"], ans: "D", why: ["Digit kedua 4 kehilangan izin eksekusi grup. Digit terakhir 4 justru memberi izin baca ke pengguna lain.","Digit terakhir 5 memberi hak baca dan eksekusi kepada pengguna lain, padahal tiga tanda terakhir kosong.","Pemilik dan grup pada contoh sama-sama memiliki izin eksekusi. Angka 6 dan 4 tidak memuat bit tersebut.",""], exp: "Owner rwx = 7, Group r-x = 5, Others --- = 0 sehingga menjadi 750.", sec: 1 },
      { q: "Perintah yang benar untuk mengubah pemilik file app.sh menjadi user001 dan grup employee adalah...", opts: ["A. chmod user001:employee app.sh","B. chown user001:employee app.sh","C. usermod user001 employee app.sh","D. mv user001:employee app.sh"], ans: "B", exp: "Perintah chown mengatur kepemilikan user:group pada file/direktori.", sec: 1, why: ["chmod mengatur izin baca/tulis/eksekusi (rwx), bukan mengganti pemilik atau grup file.","","usermod memodifikasi akun pengguna di sistem, bukan kepemilikan file app.sh.","mv memindahkan atau mengganti nama file, bukan mengubah pemiliknya."] },
      { q: "Apa risiko jika menjalankan chmod 777 pada file konfigurasi penting di server multi-user?", opts: ["A. File otomatis terkompresi","B. Koneksi jaringan terputus","C. Semua pengguna bisa menulis","D. File tidak bisa dibaca siapa pun"], ans: "C", exp: "777 memberi akses read, write, dan execute penuh bagi Owner, Group, maupun Others.", sec: 1, why: ["chmod hanya mengubah bit izin akses dan tidak melakukan kompresi file.","Perubahan izin file tidak langsung memutus koneksi jaringan server.","","Angka 777 justru membuka akses penuh baca-tulis-eksekusi untuk semua pihak, bukan memblokir baca."] }
    ],
    essays: [
      {
        case: "Tim praktikum terdiri dari user001 (pemilik skrip) dan user002 (anggota grup employee). User luar (Others) tidak boleh mengakses file tersebut. Tentukan perintah chown, chmod, dan jelaskan alasannya!",
        points: [
          "Masukkan user002 ke grup employee: sudo usermod -aG employee user002.",
          "Atur kepemilikan: sudo chown user001:employee skrip.sh.",
          "Atur izin 750 (rwxr-x---) jika tim hanya boleh membaca/menjalankan, atau 770 jika boleh ikut mengedit; Others 0 agar tertutup dari user luar."
        ]
      }
    ]
  },
  {
    id: "so06",
    code: "SO 06",
    lec: "Latihan Mandiri",
    title: "I/O Redirection, Pipeline (|) & Filter Teks",
    color: "linear-gradient(135deg, #334155 0%, #0d9488 100%)",
    summary: "Mengalihkan aliran data standar (stdin 0, stdout 1, stderr 2), merangkai perintah dengan pipeline (|), dan mengolah teks memakai grep, sort, uniq, wc, head, serta tail.",
    keywords: "redirection stdin stdout stderr pipe pipeline grep sort uniq wc head tail 2> >>",
    sources: [
      { id: "so-redir", location: "Bagian 1 & 2", snippet: "Redirection memakai <, >, >>, 2> untuk stdin/stdout/stderr; Pipeline (|) menghubungkan stdout perintah kiri ke stdin perintah kanan." }
    ],
    sections: [
      {
        heading: "3 File Descriptor & Operator Redirection",
        type: "table",
        headers: ["Saluran / Operator", "Kode", "Fungsi"],
        rows: [
          ["stdin (<)", "0", "Mengambil input dari file sebagai pengganti keyboard"],
          ["stdout (>)", "1", "Menyimpan output normal ke file (MENIMPA isi lama)"],
          ["stdout append (>>)", "1", "Menambahkan output normal di baris akhir (AMAN, tidak menimpa)"],
          ["stderr (2> / 2>>)", "2", "Mengalihkan pesan error saja ke file log terpisah"],
          ["Pipeline (|)", "-", "Menyalurkan stdout perintah kiri menjadi stdin perintah kanan"]
        ],
        analogy: { title: "Pipa Air Pabrik", body: "Redirection mengarahkan output ke tangki penyimpanan (file), sedangkan pipeline (|) menyambungkan selang output mesin pertama langsung ke corong input mesin berikutnya." },
        workedExample: {
          title: "Latihan Redirection & Sort (Sesuai Modul)",
          problem: "Simpan isi direktori ke file baru, tambahkan info /etc/passwd, urutkan dan simpan ke baru.urut, lalu tangkap error mkdir folder yang sudah ada.",
          steps: [
            { label: "Overwrite file baru", body: "Operator > membuat file baru atau menimpa isi lama.", code: "ls -la > baru", lang: "BASH" },
            { label: "Append tanpa menghapus", body: "Gunakan >> agar isi ls -la di file baru tetap utuh.", code: "ls -l /etc/passwd >> baru", lang: "BASH" },
            { label: "Input + Output Redirection sekaligus", body: "sort membaca stdin dari baru dan menulis hasilnya ke baru.urut.", code: "sort < baru > baru.urut", lang: "BASH" },
            { label: "Tangkap pesan error (stderr)", body: "Gunakan 2> agar error 'File exists' masuk ke file log.", code: "mkdir latihan2\nmkdir latihan2 2> rmdirerror.txt", lang: "BASH" }
          ],
          answer: "Output normal dan error berhasil dipisahkan secara rapi ke file masing-masing."
        },
        pitfalls: [
          { wrong: "Menulis perintah sort < data.txt > data.txt (file input dan output sama).", why: "Shell mengosongkan file tujuan (>) lebih dulu sebelum sort selesai membacanya, sehingga data.txt menjadi kosong!", fix: "Simpan ke file sementara berbeda (sort < data.txt > data.urut)." },
          { wrong: "Mengira uniq otomatis menghapus semua duplikat di seluruh file.", why: "uniq hanya menghapus baris kembar yang BERDAMPINGAN.", fix: "Selalu urutkan dulu dengan sort: sort baru.txt | uniq." }
        ]
      },
      {
        heading: "Kumpulan Filter Teks Favorit Admin Linux",
        type: "chips",
        chips: [
          ["grep -i \"kata\"", "cari baris teks (abaikan kapital)"],
          ["sort -r", "urutkan terbalik (Z-A)"],
          ["uniq -c", "hitung frekuensi baris kembar berurutan"],
          ["wc -l", "hitung jumlah baris"],
          ["head -n 5", "5 baris teratas"],
          ["tail -n 5", "5 baris terbawah"]
        ]
      }
    ],
    flashcards: [
      { front: "> vs >>", back: "> menimpa total isi file lama (overwrite); >> menambahkan teks di baris akhir (append)." },
      { front: "Nomor FD stdin, stdout, stderr", back: "stdin = 0, stdout = 1, stderr = 2." },
      { front: "Kenapa sort file | uniq?", back: "Karena perintah uniq hanya mendeteksi baris duplikat yang saling berurutan/berdampingan." },
      { front: "Fungsi 2> error.log", back: "Mengalihkan saluran stderr (pesan error saja) ke error.log tanpa mencampuri stdout." }
    ],
    quiz: [
      { q: "Operator yang digunakan untuk menambahkan output ke akhir file tanpa menghapus isi sebelumnya adalah...", opts: ["A. |","B. >>","C. >","D. <"], ans: "B", why: ["Pipa menyalurkan keluaran ke perintah berikutnya.","","Satu tanda lebih besar mengganti isi berkas tujuan, bukan menambahkan di akhir.","Tanda kurang dari mengarahkan masukan ke perintah."], exp: "Operator >> melakukan append ke akhir berkas.", sec: 0 },
      { q: "Untuk menangkap pesan error dari perintah mkdir yang gagal ke file err.txt, gunakan...", opts: ["A. mkdir folder 2> err.txt","B. mkdir folder 0> err.txt","C. mkdir folder | err.txt","D. mkdir folder < err.txt"], ans: "A", exp: "Descriptor 2 mewakili standard error (stderr).", sec: 0, why: ["","Descriptor 0 adalah stdin (input standar), bukan saluran pesan error stderr.","Tanda pipe | menghubungkan stdout ke perintah lain, bukan menulis stderr langsung ke nama file.","Operator < membaca input dari berkas, bukan menangkap pesan kesalahan."] },
      { q: "Perintah paling tepat untuk menghitung berapa baris yang memuat kata 'Lulus' di nilai.txt adalah...", opts: ["A. uniq Lulus | cat","B. grep Lulus nilai.txt | wc -l","C. tail Lulus nilai.txt","D. sort nilai.txt > Lulus"], ans: "B", exp: "grep menyaring baris berisi 'Lulus', lalu wc -l menghitung jumlah barisnya.", sec: 1, why: ["uniq menghapus duplikat berurutan dan tidak menyaring kata kunci 'Lulus' atau menghitung baris.","","tail menampilkan baris-baris akhir file, bukan mencari kata 'Lulus' lalu menghitungnya.","sort mengurutkan seluruh baris lalu menimpanya ke file bernama 'Lulus'."] },
      { q: "Mengapa uniq gagal menghapus duplikat yang terpisah beberapa baris?", opts: ["A. uniq hanya membaca 10 baris","B. uniq hanya bekerja pada angka","C. uniq butuh hak root","D. uniq membandingkan baris berurutan"], ans: "D", exp: "Jalankan sort terlebih dahulu sebelum uniq agar baris kembar berdampingan.", sec: 1, why: ["Batas 10 baris adalah perilaku bawaan head/tail, bukan batasan uniq.","uniq bekerja pada baris teks apa pun, bukan hanya angka.","uniq tidak memerlukan hak akses root untuk memproses berkas biasa.",""] }
    ],
    essays: [
      {
        case: "Kamu diminta menganalisis file access.log berisi 5.000 baris untuk menemukan jumlah permintaan yang menghasilkan status 404. Rangkai perintah Linux yang efisien!",
        points: [
          "Gunakan grep \" 404 \" access.log untuk menyaring baris error 404.",
          "Sambungkan dengan pipe | ke wc -l: grep \" 404 \" access.log | wc -l.",
          "Jika ingin menyimpannya sekaligus ke laporan: tambahkan > laporan_404.txt."
        ]
      }
    ]
  },
  {
    id: "so07",
    code: "SO 07",
    lec: "Praktikum 7",
    title: "Manajemen Proses Linux & Job Control",
    color: "linear-gradient(135deg, #1e293b 0%, #7c3aed 100%)",
    summary: "Membedakan program vs proses, hubungan Parent-Child (PID/PPID), siklus status proses, memantau proses dengan ps/pstree/top, serta mengontrol job (foreground/background/kill).",
    keywords: "proses program pid ppid ps aux pstree top kill sigterm sigkill bg fg jobs ctrl z",
    sources: [
      { id: "so-p7-proses", location: "Slide 2–7", snippet: "Program = instruksi tersimpan; Proses = program yang sedang aktif. Komponen: PID, PPID, status (running/sleeping), dan penggunaan CPU/memori." }
    ],
    sections: [
      {
        workedExample: {"title":"Satu program, dua proses","problem":"Dua jendela editor dibuka sebagai dua proses mandiri.","steps":["Berkas program di penyimpanan dapat sama untuk keduanya.","Beri label proses contoh PID 210 dan 211. Masing-masing memiliki keadaan eksekusi sendiri.","Jika 210 menunggu masukan, 211 masih mungkin berjalan. Status milik proses, bukan berkas program.","Apakah menutup satu proses selalu menghapus berkas program?"]},
        heading: "Program vs Proses & Siklus Hidupnya",
        type: "flow",
        steps: [
          { title: "1. Dibuat", body: "Program diluncurkan, OS memberi PID unik.", pill: "PID / PPID" },
          { title: "2. Berjalan (R)", body: "Proses aktif memakai giliran waktu CPU.", pill: "Running" },
          { title: "3. Menunggu (S)", body: "Menanti input user, disk, atau jaringan.", pill: "Sleeping" },
          { title: "4. Selesai", body: "Melepas RAM & sumber daya ke OS.", pill: "Terminated" }
        ],
        detail: "Setiap proses di Linux memiliki PID (Process ID) unik dan PPID (Parent Process ID) yang menunjuk proses induk yang melahirkannya. Proses paling awal sistem umumnya memiliki PID 1.",
        analogy: { title: "Buku Resep vs Aktivitas Memasak", body: "Program adalah buku resep yang diam di rak (disk), sedangkan proses adalah kegiatan memasak resep tersebut di dapur (RAM & CPU). Satu resep bisa dimasak oleh dua koki sekaligus (dua proses dengan PID berbeda)." }
      },
      {
        heading: "Perintah Pemantauan & Kendali Job di Shell",
        type: "table",
        headers: ["Perintah / Sinyal", "Fungsi Utama", "Catatan Praktik"],
        rows: [
          ["ps aux / ps -ef", "Potret semua proses aktif (PID, CPU, MEM, CMD)", "Padukan dengan | grep nama"],
          ["pstree", "Menampilkan hierarki parent-child secara pohon", "Mudah melihat anak proses"],
          ["top / htop", "Pantau proses & beban CPU/RAM real-time", "Tekan q untuk keluar"],
          ["perintah &", "Langsung menjalankan proses di background", "Terminal tetap bebas dipakai"],
          ["Ctrl+Z / bg / fg", "Pause job (stopped), lanjut di background / foreground", "Lihat daftar via jobs"],
          ["kill -15 <PID>", "SIGTERM: minta proses berhenti dengan sopan", "Pilihan utama sebelum -9"],
          ["kill -9 <PID>", "SIGKILL: hentikan paksa seketika oleh kernel", "Hanya bila proses macet total"]
        ],
        pitfalls: [
          { wrong: "Langsung memakai kill -9 untuk menutup aplikasi normal atau database.", why: "SIGKILL tidak memberi kesempatan aplikasi menyimpan buffer/transaksi sehingga data bisa korup.", fix: "Gunakan kill <PID> (SIGTERM / 15) lebih dulu; pakai -9 hanya sebagai opsi terakhir." }
        ]
      }
    ],
    flashcards: [
      { front: "Program vs Proses", back: "Program = file instruksi statis di disk; Proses = program yang sedang dieksekusi di RAM dengan PID unik." },
      { front: "PID vs PPID", back: "PID adalah ID unik proses itu sendiri; PPID adalah ID proses induk yang melahirkannya." },
      { front: "kill -15 vs kill -9", back: "-15 (SIGTERM) meminta berhenti rapi/aman; -9 (SIGKILL) membunuh proses secara paksa seketika." },
      { front: "Shortcut Ctrl+Z", back: "Menjeda (stop/suspend) proses foreground sementara; bisa dilanjutkan lewat bg (background) atau fg (foreground)." }
    ],
    quiz: [
      { q: "Nomor identitas proses induk yang melahirkan sebuah proses baru di Linux disebut...", opts: ["A. PPID","B. UID","C. GID","D. TTY"], ans: "A", exp: "PPID (Parent Process ID) menyimpan PID milik proses induk.", sec: 0, why: ["","UID adalah nomor identitas akun pengguna (User ID), bukan proses induk.","GID adalah nomor identitas grup pengguna (Group ID).","TTY menunjukkan terminal pengendali tempat proses terhubung."] },
      { q: "Perintah paling sesuai untuk menampilkan hubungan hierarkis antar proses (parent dan child) adalah...", opts: ["A. cat /proc","B. chmod","C. ls -t","D. pstree"], ans: "D", exp: "pstree menampilkan pohon relasi induk-anak antar proses aktif.", sec: 1, why: ["/proc adalah direktori virtual sehingga cat /proc gagal menampilkan pohon proses.","chmod mengubah hak akses berkas, bukan menampilkan proses berjalan.","ls -t mengurutkan daftar file berdasarkan waktu modifikasi, bukan proses sistem.",""] },
      { q: "Sinyal kill yang aman digunakan pertama kali agar aplikasi sempat menutup file dan menyimpan data dengan rapi adalah...", opts: ["A. SIGTERM (15)","B. shutdown -h","C. kill -9 (SIGKILL)","D. rm -r"], ans: "A", exp: "SIGTERM (default perintah kill) meminta terminasi secara halus.", sec: 1, why: ["","shutdown -h mematikan seluruh sistem operasi, bukan menghentikan satu aplikasi saja.","kill -9 (SIGKILL) memaksa henti seketika tanpa memberi kesempatan aplikasi menyimpan data.","rm -r menghapus direktori beserta isinya, bukan mengirim sinyal ke proses."] },
      { q: "Untuk langsung menjalankan skrip berat di background agar terminal tetap bisa mengetik perintah lain, akhiri perintah dengan...", opts: ["A. #","B. !","C. &","D. ?"], ans: "C", why: ["Dalam posisi awal kata, pagar dapat menandai komentar pada skrip.","Tanda seru di awal pipeline dapat membalik status keberhasilan.","","Tanda tanya merupakan pola untuk satu karakter dalam ekspansi nama berkas."], exp: "Simbol & menempatkan job ke mode background sejak dijalankan.", sec: 1 }
    ],
    essays: [
      {
        case: "Sebuah skrip backup memakan CPU 99% dan terminal terlihat hang. Jelaskan langkah aman mencari PID-nya dan menghentikannya tanpa mengganggu layanan lain!",
        points: [
          "Buka sesi terminal baru (atau SSH tab kedua) lalu cari prosesnya: ps aux | grep backup.",
          "Pastikan PID target tepat (jangan membunuh PID milik proses grep atau layanan web).",
          "Hentikan dengan kill -15 <PID>; periksa kembali lewat ps; gunakan kill -9 <PID> hanya jika proses tidak merespons."
        ]
      }
    ]
  },
  {
    id: "so08",
    code: "SO 08",
    lec: "Praktikum 8",
    title: "Pemrograman Shell Bash I (Dasar Skrip)",
    color: "linear-gradient(135deg, #0f766e 0%, #4338ca 100%)",
    summary: "Membuat dan menjalankan skrip Bash pertama: shebang #!/bin/bash, komentar, variabel, menampilkan teks (echo), membaca input pengguna (read), dan memberi izin eksekusi chmod +x.",
    keywords: "bash shell script shebang echo read chmod +x ./skrip.sh variabel",
    sources: [
      { id: "so-p8-shell1", location: "Praktikum 8", snippet: "Dasar pembuatan skrip shell Linux, pembacaan input pengguna, penggunaan echo, dan tata cara eksekusi file skrip." }
    ],
    sections: [
      {
        workedExample: {"title":"Jaga spasi pada argumen","problem":"Sebuah skrip menerima nama kelas “TRK Pagi” sebagai satu argumen.","steps":["Tulis pemanggilan dengan tanda kutip agar nama tidak terpisah menjadi dua argumen.","Parameter $1 kini memuat TRK Pagi. Parameter $# bernilai 1.","Gunakan \"$1\" ketika meneruskan nilai tersebut agar spasi tetap utuh.","Bagaimana nilai $# berubah jika dua kata diberikan tanpa kutip?"]},
        heading: "Anatomi Skrip Shell Pertama",
        type: "code",
        lang: "BASH",
        code: "#!/bin/bash\n# Skrip sapaan mahasiswa TI\n\necho \"Masukkan nama kamu:\"\nread NAMA\necho \"Halo, $NAMA! Selamat belajar Shell di $(hostname).\"\n\n# Cara menjalankan:\n# 1) chmod +x sapa.sh && ./sapa.sh\n# 2) bash sapa.sh",
        note: "Baris pertama #!/bin/bash disebut shebang agar kernel tahu interpreter mana yang dipakai saat skrip dieksekusi langsung dengan ./sapa.sh.",
        detail: "Shell script mengeksekusi kumpulan perintah terminal secara berurutan dari atas ke bawah. Menyimpan perintah ke file .sh mencegah salah ketik saat menjalankan tugas administrasi berulang.",
        analogy: { title: "Resep Otomatis Dapur", body: "Alih-alih mengetik perintah satu per satu tiap pagi, skrip Bash adalah kartu resep otomatis: sekali panggil ./backup.sh, semua langkah berjalan urut." },
        pitfalls: [
          { wrong: "Menulis spasi di sekitar tanda = saat mengisi variabel: NAMA = \"Budi\".", why: "Bash mengira NAMA adalah nama perintah/program dengan argumen '=' dan '\"Budi\"'!", fix: "Tulis rapat tanpa spasi: NAMA=\"Budi\"." },
          { wrong: "Menjalankan sapa.sh langsung tanpa ./ di depan.", why: "Demi keamanan, direktori saat ini (.) tidak ada di variabel PATH Linux.", fix: "Tambahkan izin eksekusi chmod +x sapa.sh lalu jalankan ./sapa.sh." }
        ]
      },
      {
        heading: "Alur Membuat & Menjalankan Skrip",
        type: "flow",
        steps: [
          { title: "1. Tulis", body: "Gunakan nano sapa.sh diawali #!/bin/bash.", pill: "Editor" },
          { title: "2. Izin Eksekusi", body: "Jalankan chmod +x sapa.sh agar dapat dieksekusi.", pill: "chmod +x" },
          { title: "3. Eksekusi", body: "Jalankan ./sapa.sh dari folder yang sama.", pill: "./sapa.sh" },
          { title: "4. Debug", body: "Gunakan bash -x sapa.sh untuk trace baris.", pill: "Trace" }
        ]
      }
    ],
    flashcards: [
      { front: "Fungsi #!/bin/bash (shebang)", back: "Memberitahu sistem operasi agar mengeksekusi file skrip menggunakan interpreter Bash." },
      { front: "read NAMA vs echo $NAMA", back: "read menyimpan input keyboard ke variabel (tanpa $); echo menampilkan nilainya (pakai $)." },
      { front: "Aturan spasi assignment Bash", back: "TIDAK BOLEH ada spasi di kiri atau kanan tanda = (benar: NAMA=\"Budi\", salah: NAMA = \"Budi\")." },
      { front: "chmod +x nama.sh", back: "Menambahkan hak execute (x) agar skrip bisa dijalankan langsung dengan ./nama.sh." }
    ],
    quiz: [
      { q: "Baris pertama #!/bin/bash pada file skrip Bash dikenal sebagai...", opts: ["A. Pipeline","B. Compiler","C. Footer","D. Shebang"], ans: "D", why: ["Pipeline menghubungkan keluaran dan masukan antarkomando.","Compiler adalah program penerjemah, bukan nama baris penentu interpreter.","Footer berada di bagian akhir. Petunjuk interpreter harus berada di awal.",""], exp: "Shebang (#!) menunjuk lokasi interpreter penjalan skrip.", sec: 0 },
      { q: "Manakah penulisan variabel Bash yang BENAR?", opts: ["A. let KELAS == \"TI\"","B. KELAS = \"TI\"","C. KELAS=\"TI\"","D. $KELAS=\"TI\""], ans: "C", exp: "Assignment di Bash wajib rapat tanpa spasi di sekitar = dan tanpa tanda $ di sisi kiri.", sec: 0, why: ["Perintah let dipakai untuk ekspresi aritmetika dan == adalah perbandingan, bukan assignment string.","Spasi di sekitar '=' membuat Bash mengira KELAS adalah nama perintah dengan argumen '='.","","Tanda $ dipakai saat membaca isi variabel, bukan di sisi kiri saat memberi nilai."] },
      { q: "Mengapa ./skrip.sh memunculkan 'Permission denied' walau filenya sudah dibuat?", opts: ["A. Izin eksekusi belum ada","B. Nama file kurang panjang","C. Tidak memakai koneksi internet","D. Kurang RAM"], ans: "A", exp: "Dengan asumsi baris shebang valid dan partisi tidak dipasang sebagai noexec, beri izin eksekusi terlebih dahulu dengan chmod +x skrip.sh.", sec: 1, why: ["","Panjang nama file tidak memicu galat 'Permission denied'.","Eksekusi skrip lokal sama sekali tidak memerlukan koneksi internet.","Kekurangan RAM memicu galat memori, bukan penolakan izin eksekusi."] },
      { q: "Opsi berguna untuk melacak (debug) setiap baris skrip Bash saat dijalankan adalah...", opts: ["A. chmod -x skrip.sh","B. bash -x skrip.sh","C. echo -x skrip.sh","D. ls -x skrip.sh"], ans: "B", exp: "Flag -x mencetak tiap perintah yang dieksekusi beserta hasil substitusi variabelnya.", sec: 1, why: ["chmod -x justru mencabut izin eksekusi berkas skrip.","","echo -x hanya mencetak teks ke terminal, tidak mengeksekusi atau melacak skrip.","ls -x hanya menampilkan daftar direktori mendatar, bukan menjalankan skrip."] }
    ],
    essays: [
      {
        case: "Kamu menerima skrip backup.sh dari teman. Saat mengetik ./backup.sh muncul 'Permission denied', dan setelah diperbaiki muncul 'NAMA: command not found'. Jelaskan penyebab kedua error itu!",
        points: [
          "'Permission denied' muncul karena bit execute (x) belum aktif; perbaiki dengan chmod +x backup.sh.",
          "'NAMA: command not found' umumnya disebabkan spasi di sekitar '=' (misal NAMA = \"Andi\"); ubah menjadi NAMA=\"Andi\"."
        ]
      }
    ]
  },
  {
    id: "so09",
    code: "SO 09",
    lec: "Praktikum 9 & UAS",
    title: "Pemrograman Shell Bash II: Aritmetika, Percabangan & Loop",
    color: "linear-gradient(135deg, #4338ca 0%, #7c3aed 100%)",
    summary: "Aturan penamaan variabel valid/invalid, aritmetika expr & $((...)), operator perbandingan numerik (-eq/-ne/-gt/-lt/-ge/-le), percabangan if..elif..fi, loop for/while, hingga bedah rumus UAS Praktikum SO.",
    keywords: "bash shell ii expr aritmetika eq ne gt lt ge le if elif fi for while uas nilai_kelas",
    sources: [
      { id: "so-p9-shell2", location: "Dasar Teori", snippet: "Nama variabel hanya huruf, angka, underscore (tak boleh diawali angka). Operator numerik: -eq, -ne, -gt, -lt, -ge, -le. Percabangan: if..elif..fi." },
      { id: "so-uas", location: "Soal UAS", snippet: "Nilai Akhir = 15%*T1 + 15%*T2 + 30%*UTS + 40%*UAS; Lulus >= 75; simpan output ke nilai_kelas_[nim].txt." }
    ],
    sections: [
      {
        heading: "Variabel Valid, Operator Aritmetika & Perbandingan",
        type: "table",
        headers: ["Kategori", "Contoh Valid / Operator", "Catatan Penting"],
        rows: [
          ["Nama Variabel", "VALID: _ALI, TOKEN_A, VAR_1", "TIDAK VALID: 2_VAR, -VAR, VAR1-VAR2, VAR_A!"],
          ["Aritmetika", "`expr $a + $b` atau $((a + b))", "Pada expr, kali wajib di-escape: expr $a \\* $b"],
          ["Numerik Sama/Beda", "-eq (==), -ne (!=)", "Wajib pakai spasi di dalam kurung: [ $a -eq $b ]"],
          ["Numerik Besar/Kecil", "-gt (>), -lt (<), -ge (>=), -le (<=)", "Jangan gunakan > di [ ], itu akan dianggap redirect!"],
          ["String", "= , != , -z (kosong)", "Apit variabel dengan tanda kutip: [ \"$st\" = \"Ya\" ]"]
        ],
        pitfalls: [
          { wrong: "Menulis [ $nilai > 75 ] atau [$nilai -ge 75] di Bash.", why: "Tanda > di dalam [ ] membuat file kosong bernama 75 (redirection!), dan tanpa spasi setelah [ perintah gagal.", fix: "Tulis [ \"$nilai\" -ge 75 ] dengan spasi rapi di kiri dan kanan." },
          { wrong: "Menulis expr $a * $b tanpa backslash.", why: "Simbol * diperluas shell menjadi daftar seluruh file di folder aktif (wildcard)!", fix: "Gunakan expr $a \\* $b atau sintaks modern $((a * b))." }
        ]
      },
      {
        heading: "Bedah Kasus UAS: Kalkulator Nilai Akhir Mahasiswa",
        type: "code",
        lang: "BASH",
        code: "#!/bin/bash\nOUT=\"nilai_kelas_433260XX.txt\"\n: > \"$OUT\"\nread -p \"Jumlah Mahasiswa: \" N\nTOTAL=0\n\nfor ((i=1; i<=N; i++)); do\n  read -p \"Nama $i: \" NAMA\n  read -p \"T1 T2 UTS UAS: \" T1 T2 UTS UAS\n  NA=$(( (15*T1 + 15*T2 + 30*UTS + 40*UAS + 50) / 100 ))\n  if [ \"$NA\" -ge 75 ]; then\n    STATUS=\"Lulus\"\n  else\n    STATUS=\"Tidak Lulus\"\n  fi\n  TOTAL=$((TOTAL + NA))\n  echo \"$NAMA | NA: $NA | $STATUS\" | tee -a \"$OUT\"\ndone\nRATA=$((TOTAL / N))\necho \"Nilai Rata-Rata Kelas: $RATA\" | tee -a \"$OUT\"",
        note: "Menambahkan +50 sebelum dibagi 100 memberi pembulatan bulat terdekat di Bash (karena Bash default hanya mendukung bilangan bulat). tee -a mencetak ke layar sekaligus menyimpan ke file.",
        workedExample: {
          title: "Verifikasi Rumus UAS dengan Contoh Resmi Soal",
          problem: "Hitung Nilai Akhir untuk Doni (60,60,60,60), Indra (55,65,70,50), dan Suko (75,75,80,80).",
          steps: [
            { label: "Mahasiswa 1: Doni", body: "15%(60)+15%(60)+30%(60)+40%(60) = 9+9+18+24 = 60 -> Tidak Lulus (<75)." },
            { label: "Mahasiswa 2: Indra", body: "15%(55)+15%(65)+30%(70)+40%(50) = 8,25+9,75+21+20 = 59 (atau 58 jika dipotong per suku int) -> Tidak Lulus." },
            { label: "Mahasiswa 3: Suko", body: "15%(75)+15%(75)+30%(80)+40%(80) = 11,25+11,25+24+32 = 78,5 ≈ 79 -> Lulus (>=75)." },
            { label: "Rata-rata Kelas", body: "(60 + 59 + 79) / 3 = 198 / 3 = 66." }
          ],
          answer: "Seluruh angka cocok dengan spesifikasi output UAS Praktikum SO dan otomatis tersimpan ke nilai_kelas_[nim].txt."
        }
      }
    ],
    flashcards: [
      { front: "Kenapa 2_VAR tidak valid di Bash?", back: "Nama variabel tidak boleh diawali angka; hanya boleh huruf, angka, dan underscore (_)." },
      { front: "Operator -ge dan -lt di Bash", back: "-ge berarti >= (greater or equal), -lt berarti < (less than) khusus perbandingan numerik." },
      { front: "Struktur if Bash", back: "if [ kondisi ]; then ... elif [ kondisi ]; then ... else ... fi (ditutup fi, kebalikan if)." },
      { front: "Fungsi tee -a file.txt", back: "Menampilkan output ke layar terminal SEKALIGUS menambahkannya (append) ke dalam file." }
    ],
    quiz: [
      { q: "Manakah nama variabel shell Bash yang TIDAK valid sesuai aturan Praktikum 9?", opts: ["A. 2_VAR","B. VAR_1","C. _ALI","D. TOKEN_A"], ans: "A", exp: "Nama variabel dilarang diawali angka atau mengandung tanda minus/tanda seru.", sec: 0, why: ["","VAR_1 diawali huruf dan hanya berisi huruf, garis bawah, dan angka sehingga valid.","_ALI diawali garis bawah (_) yang diperbolehkan dalam aturan penamaan variabel Bash.","TOKEN_A diawali huruf dan memakai garis bawah sehingga sepenuhnya valid."] },
      { q: "Pada perbandingan angka [ $a -ge 75 ], arti operator -ge adalah...", opts: ["A. Lebih kecil dari","B. Tidak sama dengan","C. Lebih besar atau sama dengan","D. Sama persis"], ans: "C", exp: "-ge = greater than or equal (>=).", sec: 0, why: ["Lebih kecil dari dinyatakan dengan operator -lt (less than).","Tidak sama dengan dinyatakan dengan operator -ne (not equal).","","Sama persis untuk angka dinyatakan dengan operator -eq (equal)."] },
      { q: "Penulisan perkalian yang benar menggunakan perintah expr di Bash adalah...", opts: ["A. expr $a x $b","B. expr ($a * $b)","C. expr $a * $b","D. expr $a \\* $b"], ans: "D", exp: "Tanda bintang * wajib di-escape dengan \\ agar tidak dianggap wildcard daftar file oleh shell. Pada Bash modern, aritmetika umumnya juga ditulis memakai $((a * b)).", sec: 0, why: ["expr tidak mengenal huruf 'x' sebagai operator perkalian.","Tanda kurung di shell memiliki arti subshell dan bintang tetap diekspansi bila tanpa escape.","Tanpa backslash, shell mengganti * dengan daftar semua file di direktori aktif.",""] },
      { q: "Kata kunci penutup blok percabangan if di dalam skrip shell Bash adalah...", opts: ["A. fi","B. end","C. endif","D. done"], ans: "A", why: ["","end bukan penutup sintaks if pada Bash.","endif dipakai pada sintaks lain. Bash memakai bentuk terbalik dari if.","done menutup badan perulangan seperti for atau while."], exp: "Blok if diakhiri fi, sedangkan loop for/while diakhiri done.", sec: 1 }
    ],
    essays: [
      {
        case: "Mengapa di dalam perhitungan integer Bash seperti UAS Nilai Akhir, hasil 15*55/100 + 15*65/100 berbeda 1 poin dibanding (15*55 + 15*65)/100?",
        points: [
          "Bash melakukan pembagian bilangan bulat (integer truncation/membuang desimal).",
          "Jika dibagi per suku lebih awal: 825/100 = 8 dan 975/100 = 9 (total 17, kehilangan 1,00 poin).",
          "Sebaiknya jumlahkan dulu semua pembilang baru dibagi 100 di akhir: (825+975)/100 = 18 agar lebih akurat."
        ]
      }
    ]
  },
  {
    id: "so10",
    code: "SO 10",
    lec: "Praktikum 11–12",
    title: "Web Server (Apache2/Nginx) & File Sharing (FTP & NFS)",
    color: "linear-gradient(135deg, #0369a1 0%, #0f766e 100%)",
    summary: "Konsep layanan Web Server di Linux (Apache2, Nginx, document root /var/www/html, port 80/443) serta mekanisme berbagi berkas jaringan memakai FTP (FileZilla/WinSCP) vs NFS.",
    keywords: "web server apache2 nginx /var/www/html http 80 https 443 ftp sftp filezilla nfs mount exports",
    sources: [
      { id: "so-p11-web", location: "Praktikum 11", snippet: "Instalasi dan pengujian layanan Web Server pada Linux untuk melayani permintaan HTTP dari browser." },
      { id: "so-p12-share", location: "Dasar Teori", snippet: "FTP dipakai untuk upload/download file (client: FileZilla, WinSCP); NFS (Network File System) dikembangkan Sun Microsystems untuk berbagi direktori di jaringan." }
    ],
    sections: [
      {
        workedExample: {"title":"Dari alamat ke berkas","problem":"Situs praktikum memetakan / ke direktori /srv/kelas dan tidak memakai aturan pengalihan.","steps":["Pisahkan nama host dari jalur /materi/bab1.html.","Gabungkan akar dokumen dengan jalur. Kandidat berkasnya /srv/kelas/materi/bab1.html.","Jika berkas ada dan dapat dibaca, server dapat mengirim isi HTML. Jika tidak ditemukan, respons yang lazim adalah 404.","Mengapa alamat web tidak perlu memuat /srv/kelas?"]},
        heading: "Arsitektur Web Server Linux",
        type: "cards",
        items: [
          { title: "🌍 Apache2 & Nginx", body: "Layanan HTTP/HTTPS populer di Linux. Apache unggul fleksibilitas .htaccess; Nginx unggul efisiensi tinggi & reverse proxy." },
          { title: "📂 Document Root", body: "Lokasi default file website statis: /var/www/html/index.html." },
          { title: "🔌 Port Layanan", body: "HTTP berjalan di TCP 80 (polos); HTTPS berjalan di TCP 443 (terenkripsi TLS)." },
          { title: "⚙️ Kendali Service", body: "sudo systemctl start|stop|restart|status apache2 dan cek via browser http://<ip_vm>." }
        ],
        detail: "Ketika browser meminta http://192.168.56.101, web server mencari index.html di document root lalu mengirimkannya sebagai respons HTTP 200 OK."
      },
      {
        heading: "Perbandingan FTP vs NFS untuk File Sharing",
        type: "table",
        headers: ["Aspek", "FTP (File Transfer Protocol)", "NFS (Network File System)"],
        rows: [
          ["Model Akses", "Transfer upload/download eksplisit", "Direktori remote di-mount seolah folder lokal"],
          ["Aplikasi / Tools", "FileZilla Client, WinSCP, vsftpd", "nfs-kernel-server (/etc/exports), mount"],
          ["Port Umum", "TCP 21 (kontrol) & 20 (data)", "TCP/UDP 2049"],
          ["Kebutuhan Ideal", "Upload halaman web ke hosting / kirim tugas", "Berbagi folder bersama antarserver Linux di LAN"],
          ["Catatan Keamanan", "FTP biasa tidak terenkripsi -> utamakan SFTP/FTPS", "Batasi subnet/IP klien pada /etc/exports"]
        ],
        pitfalls: [
          { wrong: "Mengirim password admin melalui FTP polos di jaringan Wi-Fi publik.", why: "FTP klasik mengirim kredensial dan isi file tanpa enkripsi.", fix: "Gunakan SFTP (lewat SSH port 22) atau FTPS saat mentransfer berkas sensitif." }
        ]
      }
    ],
    flashcards: [
      { front: "Document root default Apache2", back: "/var/www/html (file utama: index.html)." },
      { front: "Port HTTP vs HTTPS vs FTP", back: "HTTP = 80, HTTPS = 443, FTP = 21." },
      { front: "FTP vs NFS", back: "FTP untuk transfer upload/download eksplisit (FileZilla); NFS untuk me-mount folder jaringan seolah direktori lokal Linux." },
      { front: "File konfigurasi export NFS", back: "/etc/exports berisi daftar direktori yang dibagikan dan izin IP kliennya." }
    ],
    quiz: [
      { q: "Direktori default tempat Apache2 di Ubuntu menyimpan file halaman utama index.html adalah...", opts: ["A. /etc/apache","B. /var/www/html","C. /home/web","D. /bin/www"], ans: "B", exp: "Ubuntu/Debian memakai /var/www/html sebagai document root bawaan Apache2.", sec: 0, why: ["Folder konfigurasi Apache2 di Ubuntu berada di /etc/apache2, bukan tempat menyimpan index.html bawaan.","","/home/web bukan document root bawaan instalasi standar Apache2 di Ubuntu.","/bin/www tidak digunakan sebagai folder halaman web di distribusi Linux."] },
      { q: "Contoh aplikasi FTP Client populer yang disebut dalam modul Praktikum 12 adalah...", opts: ["A. FileZilla","B. LibreOffice","C. VirtualBox","D. Wireshark"], ans: "A", exp: "FileZilla Client dan WinSCP umum dipakai untuk upload/download ke server FTP/SFTP.", sec: 1, why: ["","LibreOffice adalah paket aplikasi perkantoran, bukan aplikasi klien FTP.","VirtualBox adalah hypervisor mesin virtual, bukan klien transfer berkas FTP.","Wireshark adalah penganalisis paket jaringan, bukan klien upload/download FTP."] },
      { q: "Keunggulan utama NFS dibandingkan FTP saat digunakan antar server Linux di LAN adalah...", opts: ["A. Berjalan otomatis tanpa konfigurasi","B. Bisa menggantikan sistem operasi","C. Direktori jaringan dapat di-mount","D. Tidak membutuhkan alamat IP"], ans: "C", exp: "NFS memungkinkan sistem file jarak jauh dipasang langsung ke hierarki direktori klien.", sec: 1, why: ["NFS tetap memerlukan konfigurasi /etc/exports di server dan perintah mount di klien.","NFS hanya protokol berbagi berkas jaringan, bukan pengganti sistem operasi.","","NFS bekerja di atas jaringan TCP/IP sehingga tetap membutuhkan alamat IP atau hostname."] },
      { q: "Untuk mengamankan transfer file FTP yang masih mengirim teks polos, protokol pengganti berbasis SSH adalah...", opts: ["A. HTTP","B. SFTP","C. Telnet","D. ICMP"], ans: "B", why: ["HTTP adalah protokol web, bukan subsistem transfer berkas melalui SSH.","","Telnet menyediakan sesi terminal dan tidak memakai SSH.","ICMP mengirim pesan kendali jaringan, bukan berkas pengguna."], exp: "SFTP mengenkripsi login dan seluruh isi transfer melewati saluran SSH (port 22).", sec: 1 }
    ],
    essays: [
      {
        case: "Setelah menginstal Apache2, kamu mengedit index.html namun halaman tidak terbuka dari browser Windows. Sebutkan 3 titik pemeriksaan utama!",
        points: [
          "Pastikan service aktif lewat sudo systemctl status apache2.",
          "Pastikan alamat IP VM benar dan mode jaringan (Host-Only/Bridged) mengizinkan akses host ke VM.",
          "Periksa firewall (sudo ufw status; aktifkan allow 'Apache' atau port 80/tcp) serta izin baca file (644) di /var/www/html/index.html."
        ]
      }
    ]
  }
];
