(function () {
  'use strict';

  window.PORTAL_DATA = window.PORTAL_DATA || { portal: {}, courses: [], modules: {}, sources: {} };
  const ACCESS_NOTE = "Arsip Materi Prodi TI (Google Drive - akses lihat tanpa minta izin)";
  const PRIVATE_NOTE = "Berkas tugas/laporan pribadi (tidak dipublikasikan ke Drive umum)";

  window.PORTAL_DATA.sources = Object.assign(window.PORTAL_DATA.sources || {}, {
    pti: {
      "pti-lec1-2": {
        id: "pti-lec1-2",
        title: "Lec 1-2: IS Overview",
        file: "[Lec 1-2] IS Overview.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 1-2] IS Overview.pdf",
        url: "https://drive.google.com/file/d/1v4qo4LsuuuMihYfGh4KOCVI95YaQrp-h/view",
        accessNote: ACCESS_NOTE
      },
      "pti-lec3": {
        id: "pti-lec3",
        title: "Lec 3: Introduction to Digital Economy",
        file: "[Lec 3] Introduction to Digital Economy.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 3] Introduction to Digital Economy.pdf",
        url: "https://drive.google.com/file/d/1vjVwkWkft_deDjGyiVTs4WZkt8Vz2Vzc/view",
        accessNote: ACCESS_NOTE
      },
      "pti-lec4": {
        id: "pti-lec4",
        title: "Lec 4: Digital Infrastructure for E-Business and E-Commerce",
        file: "[Lec 4] Digital Infrastructure for E-Business and E-Commerce.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 4] Digital Infrastructure for E-Business and E-Commerce.pdf",
        url: "https://drive.google.com/file/d/1cSz7-T4d1O8jbGkh5sO_zF-fEW2GwKdh/view",
        accessNote: ACCESS_NOTE
      },
      "pti-lec5-6": {
        id: "pti-lec5-6",
        title: "Lec 5-6: Hardware and Software",
        file: "[Lec 5-6] Hardware and Software.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 5-6] Hardware and Software.pdf",
        url: "https://drive.google.com/file/d/1D9H-UhhmOiYEUIVwu5YwXJcuswLe92JW/view",
        accessNote: ACCESS_NOTE
      },
      "pti-lec7-8": {
        id: "pti-lec7-8",
        title: "Lec 7-8: E-Commerce, M-Commerce and Enterprise Systems",
        file: "[Lec 7-8] E-Commerce, M-Commerce and Enterprise Systems.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 7-8] E-Commerce, M-Commerce and Enterprise Systems.pdf",
        url: "https://drive.google.com/file/d/1OXVlp7oYXr4qSIltSK6sjQeyYscvoz1W/view",
        accessNote: ACCESS_NOTE
      },
      "pti-lec9-10": {
        id: "pti-lec9-10",
        title: "Lec 9-10: Management Information System",
        file: "[Lec 9-10] Management Information System.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 9-10] Management Information System.pdf",
        url: "https://drive.google.com/file/d/1j_mU4m2ShVYVkEMLq71FTov6mU7uszIU/view",
        accessNote: ACCESS_NOTE
      },
      "pti-lec11": {
        id: "pti-lec11",
        title: "Lec 11: IT Development (SDLC)",
        file: "[Lec 11] IT Development.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 11] IT Development.pdf",
        url: "https://drive.google.com/file/d/1TvDZ0GPFeLiHYkTeqHIgYEa-gHF9hdsU/view",
        accessNote: ACCESS_NOTE
      },
      "pti-lec12": {
        id: "pti-lec12",
        title: "Lec 12: Business Intelligence",
        file: "[Lec 12] Business Intelligence.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 12] Business Intelligence.pdf",
        url: "https://drive.google.com/file/d/1ofmJwh3U0GLn27R2CWIWBN1vuFZO_hLY/view",
        accessNote: ACCESS_NOTE
      },
      "pti-lec13": {
        id: "pti-lec13",
        title: "Lec 13: Cloud Computing",
        file: "[Lec 13] Cloud Computing.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 13] Cloud Computing.pdf",
        url: "https://drive.google.com/file/d/1BYyk63gEY6ZiTCbRRiO1MZ_Iz2TdiZ5S/view",
        accessNote: ACCESS_NOTE
      },
      "pti-lec14": {
        id: "pti-lec14",
        title: "Lec 14: Immersive Technology",
        file: "[Lec 14] Immersive Technology.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Pengantar Teknologi Informasi/Materi/[Lec 14] Immersive Technology.pdf",
        url: "https://drive.google.com/file/d/1dR3ZB9VdBjFj9cwmXDN9VYAJx7HNWrjz/view",
        accessNote: ACCESS_NOTE
      }
    },
    k3: {
      "k3-ohsas": {
        id: "k3-ohsas",
        title: "Requirement OHSAS 18001 (Rev 1)",
        file: "3-Requirement OHSAS 18001- rev 1.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Kode Etik Profesi/Materi/3-Requirement OHSAS 18001- rev 1.pdf",
        url: "https://drive.google.com/file/d/13lj7OqV6IGd2DX0H3ztqwbnjqn7hyUxE/view",
        accessNote: ACCESS_NOTE
      },
      "k3-form-risiko": {
        id: "k3-form-risiko",
        title: "Form Tabel Penilaian Risiko (HIRADC 2025)",
        file: "form Tabel Penilaian Risiko-2025-rev1-1.doc",
        type: "DOCX",
        relPath: "../Mata Kuliah/Kode Etik Profesi/form Tabel Penilaian Risiko-2025-rev1-1.doc",
        url: "https://drive.google.com/file/d/1cS2kgnKbVCcMJhKhSyQPOOBboZOy3Wz7/view",
        accessNote: ACCESS_NOTE
      },
      "k3-kode-etik-ai": {
        id: "k3-kode-etik-ai",
        title: "Kode Etik AI/ML Engineer (dengan Pasal Organisasi)",
        file: "Kode_Etik_AI_ML_Engineer_dengan_Pasal_Organisasi.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Kode Etik Profesi/Kode_Etik_AI_ML_Engineer_dengan_Pasal_Organisasi.docx",
        url: "https://drive.google.com/file/d/1VU7Mh_I0bRz0NuZWswypysvs5PuQX0t9/view",
        accessNote: ACCESS_NOTE
      },
      "k3-soac-kos": {
        id: "k3-soac-kos",
        title: "Studi Kasus Identifikasi Bahaya & SOAC Hunian Kos",
        file: "Identifikasi_Bahaya_SOAC_Rapi.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Kode Etik Profesi/Hasil/Identifikasi_Bahaya_SOAC_Rapi.docx",
        url: "https://drive.google.com/file/d/1P8zUiOsAqOC6qwE8z8O3fchTLSBK8RIn/view",
        accessNote: ACCESS_NOTE
      }
    },
    sbd: {
      "sbd-rps": {
        id: "sbd-rps",
        title: "RPS Database 1 (D4 TRK Polines)",
        file: "RPS_Database_1.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Sistem Basis Data/Materi/RPS_Database_1.pdf",
        url: "https://drive.google.com/file/d/1mud8M5EmNZFp-IbOJ5sSJ-XqXcKLpG58/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-apex": {
        id: "sbd-apex",
        title: "Oracle APEX Student Guide",
        file: "APEX_Student_Guide.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Sistem Basis Data/Materi/APEX_Student_Guide.pdf",
        url: "https://drive.google.com/file/d/1f0NPw1RAIlR2m8wZZYM2VQWt5G55_xWJ/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-schema": {
        id: "sbd-schema",
        title: "Skema SQL Praktikum Oracle Academy",
        file: "SQL_Schema.sql",
        type: "FILE",
        relPath: "../Mata Kuliah/Sistem Basis Data/Materi/SQL_Schema.sql",
        url: "https://drive.google.com/file/d/1CvarMCL66IjafbXL-CQIwa4z59WUVS0t/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-rekap-oa": {
        id: "sbd-rekap-oa",
        title: "Rekap Oracle Academy DD & DP",
        file: "REKAP_NILAI_ORACLE_ACADEMY.md",
        type: "MD",
        relPath: "../Mata Kuliah/Sistem Basis Data/REKAP_NILAI_ORACLE_ACADEMY.md",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "sbd-dd1": {
        id: "sbd-dd1",
        title: "DD 1-1: Introduction to Oracle Academy & Database",
        file: "DD_1_1 - Slide.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1oI8ZHBWzFz8V_psC3MJLCOZKgBIA1X9o/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dd2": {
        id: "sbd-dd2",
        title: "DD 2-1: Entities and Attributes",
        file: "DD_2_1 - Slide.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1IaWKBgiWS63Plmpd4SUgBvEuBu0DQ1sh/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dd3": {
        id: "sbd-dd3",
        title: "DD 3-1: Relationship Basics",
        file: "DD_3_1 - Slide.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1OB4196J8AQqvifASVDMUYjHmyKDfSi0c/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dd4": {
        id: "sbd-dd4",
        title: "DD 4-1: Supertype, Subtype & Business Rules",
        file: "DD_4_1 - Slide.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1PAkv0Lcs1YP16RUGfhO3RZAe7yeBjspk/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dd6": {
        id: "sbd-dd6",
        title: "DD 6-1: UIDs and Normalization",
        file: "DD_6_1 - Slide.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1NmIbjewxvK621-ko7ysqgg7ng8PVL9Ez/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dd8": {
        id: "sbd-dd8",
        title: "DD 8-1: Changes and Historical Modeling",
        file: "DD_8_1 - Slide.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1i3lec1ughlGpHPuUkZF6fTpMHGEh-TMg/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dd9": {
        id: "sbd-dd9",
        title: "DD 9-1: Physical Mapping",
        file: "DD_9_1 - Slide.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1ivpMfmputEiVcRlJQsVgw-PaSJPPDscf/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp1": {
        id: "sbd-dp1",
        title: "DP 1-2: Relational Database Technology",
        file: "DP_1_2 Relational Database Technology.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1neXPx4YCg3kYgcIegUmznd65tkgetk88/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp4": {
        id: "sbd-dp4",
        title: "DP 4-1: Case and Character Manipulation",
        file: "DP_4_1 Case and Character Manipulation.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/12kka4x2phgR83Ip3NudUa05NrEY5lYQ8/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp6": {
        id: "sbd-dp6",
        title: "DP 6-1: Cross Joins and Natural Joins",
        file: "DP_6_1 Cross Joins and Natural Joins.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/149VEW4rkDiTb5yhd2GX9fuo3u-n0f37g/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp8": {
        id: "sbd-dp8",
        title: "DP 8-1: Group Functions",
        file: "DP_8_1 Group Functions.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1GzrJJVkWfMiIcU2fV-Y9IwLvRvisyb_R/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp10": {
        id: "sbd-dp10",
        title: "DP 10-1: Fundamentals of Subqueries",
        file: "DP_10_1 Fundamentals of Subqueries.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1e3pQp-RFUvgMuVGdVRe78G8tbbpTVrVC/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp12": {
        id: "sbd-dp12",
        title: "DP 12-1: Insert Statement (DML)",
        file: "DP_12_1 Insert Statement.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1I8ZlCGD6TEOd_HjPGlWLbBzgK0gfNk2N/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp13": {
        id: "sbd-dp13",
        title: "DP 13-1: Creating Tables (DDL)",
        file: "DP_13_1 Creating Tables.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/18c4ocXD3C3RFeuQma82G07k4qEdb5Fnh/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp14": {
        id: "sbd-dp14",
        title: "DP 14-1: Intro to Constraints (NOT NULL & UNIQUE)",
        file: "DP_14_1 Intro to Constraints_ NOT NULL and UNIQUE Constraints.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1RihOO0Kh1t7B7AM3IJk7a4mZVT5u4sIL/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp15": {
        id: "sbd-dp15",
        title: "DP 15-1: Creating Views",
        file: "DP_15_1 Creating Views.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/1bBgVl5JtAeHocKxu7ntY_8G6s4LzBaeW/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp16": {
        id: "sbd-dp16",
        title: "DP 16-1: Working With Sequences",
        file: "DP_16_1 Working With Sequences.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/15NKTRKcM1FimMp3b9SeaLbO_-sZ2J_1b/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp17": {
        id: "sbd-dp17",
        title: "DP 17-1: Controlling User Access (DCL)",
        file: "DP_17_1 Controlling User Access.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/120i9Sl1n7ATY3rRkeiw3NQHtOPwha2Ux/view",
        accessNote: ACCESS_NOTE
      },
      "sbd-dp18": {
        id: "sbd-dp18",
        title: "DP 18-1: Database Transactions (TCL)",
        file: "DP_18_1 Database Transactions.pdf",
        type: "PDF",
        relPath: "",
        url: "https://drive.google.com/file/d/17j_pQnU9VK6VTG6JLNC2MxCNkq6dkz-f/view",
        accessNote: ACCESS_NOTE
      }
    },
    so: {
      "so-p1-slide": {
        id: "so-p1-slide",
        title: "Slide Pengantar Praktikum 1: DOS & Command Prompt",
        file: "Slide_Pengantar_Praktikum_1_DOS_Revisi_Teori.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Sistem Operasi/Materi/Slide_Pengantar_Praktikum_1_DOS_Revisi_Teori.pptx",
        url: "https://drive.google.com/file/d/1S55i_AitVYNApByYoqbGrxFApjLREr4E/view",
        accessNote: ACCESS_NOTE
      },
      "so-p1-pdf": {
        id: "so-p1-pdf",
        title: "Modul Praktikum 1: DOS",
        file: "Sistem Operasi - Praktikum 1 - DOS.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Sistem Operasi/Materi/Sistem Operasi - Praktikum 1 - DOS.pdf",
        url: "https://drive.google.com/file/d/18pjHbtd2MZFTpp9ACDN89JcZdTSkktXe/view",
        accessNote: ACCESS_NOTE
      },
      "so-p2-basic": {
        id: "so-p2-basic",
        title: "Jobsheet Linux Basic Commands",
        file: "Jobsheet_Praktikum_Linux_Basic_Commands.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Sistem Operasi/Tugas/Jobsheet_Praktikum_Linux_Basic_Commands.pdf",
        url: "https://drive.google.com/file/d/1ajgFWyBRAqlNyAFYvrnik6PnqNPJbYeY/view",
        accessNote: ACCESS_NOTE
      },
      "so-p3-lubuntu": {
        id: "so-p3-lubuntu",
        title: "Materi Teori Praktikum 3: Instalasi Linux Lubuntu",
        file: "Materi_Teori_Pengantar_Praktikum_3_Instalasi_Linux_Lubuntu_VISUAL.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Sistem Operasi/Materi/Materi_Teori_Pengantar_Praktikum_3_Instalasi_Linux_Lubuntu_VISUAL.pptx",
        url: "https://drive.google.com/file/d/17zeHHqq9_J4Qghw7Rp1bAq1ZYiTgiBn8/view",
        accessNote: ACCESS_NOTE
      },
      "so-p4-ssh": {
        id: "so-p4-ssh",
        title: "Slide Praktikum SSH",
        file: "ssh-praktikum-ssh.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Sistem Operasi/Materi/ssh-praktikum-ssh.pptx",
        url: "https://drive.google.com/file/d/1kVhONpc27u-uEvJ7BSiyEMFwJPhd78r4/view",
        accessNote: ACCESS_NOTE
      },
      "so-p4-pdf": {
        id: "so-p4-pdf",
        title: "Modul Praktikum 4 Bag. 2: SSH dan Perintah Dasar Linux",
        file: "Sistem Operasi - Praktikum 4 Bag. 2 - SSH dan Perintah Dasar Linux.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Sistem Operasi/Materi/Sistem Operasi - Praktikum 4 Bag. 2 - SSH dan Perintah Dasar Linux.pdf",
        url: "https://drive.google.com/file/d/1SYZZo8SwGzg4z7BCYbJA8kwHwWfDGU1_/view",
        accessNote: ACCESS_NOTE
      },
      "so-p5-own": {
        id: "so-p5-own",
        title: "Modul Praktikum 5: Struktur Direktori & File Ownership",
        file: "Modul_Sistem_Operasi_Praktikum_5_File_Ownership_dan_Tools.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Sistem Operasi/Tugas/Modul_Sistem_Operasi_Praktikum_5_File_Ownership_dan_Tools.docx",
        url: "https://drive.google.com/file/d/1BRrMua-QHrcpB-_A6qFga6BudtrUVdz7/view",
        accessNote: ACCESS_NOTE
      },
      "so-redir": {
        id: "so-redir",
        title: "Rangkuman Latihan Redirection, Pipeline & Filter",
        file: "Rangkuman_Latihan_Linux_Redirection_Filter.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Sistem Operasi/Laporan/Rangkuman_Latihan_Linux_Redirection_Filter.docx",
        url: "https://drive.google.com/file/d/1PHcs46t7Wynwg4ZY27qnsEsPi3K6jH-P/view",
        accessNote: ACCESS_NOTE
      },
      "so-p7-proses": {
        id: "so-p7-proses",
        title: "Materi Teori Praktikum 7: Manajemen Proses",
        file: "Materi_Teori_Praktikum_7_Manajemen_Proses.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Sistem Operasi/Materi/Materi_Teori_Praktikum_7_Manajemen_Proses.pptx",
        url: "https://drive.google.com/file/d/1sGNs71IvAWpE9Gd4MfCsLiQUc3b1BsKC/view",
        accessNote: ACCESS_NOTE
      },
      "so-p8-shell1": {
        id: "so-p8-shell1",
        title: "Modul Praktikum 8: Pemrograman Shell I",
        file: "Sistem Operasi - Praktikum 8 - Pemrograman Shell.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Sistem Operasi/Tugas/Sistem Operasi - Praktikum 8 - Pemrograman Shell.pdf",
        url: "https://drive.google.com/file/d/19o0YVxvEMEUYfbahs5jvHBgcKLjncTNv/view",
        accessNote: ACCESS_NOTE
      },
      "so-p9-shell2": {
        id: "so-p9-shell2",
        title: "Modul Praktikum 9: Pemrograman Shell II",
        file: "Sistem Operasi - Praktikum 9 - Pemrograman Shell II.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Sistem Operasi/Tugas/Sistem Operasi - Praktikum 9 - Pemrograman Shell II.docx",
        url: "https://drive.google.com/file/d/1RiOX_tyV7jQwDb8t_aUl8BR7AltRtCaS/view",
        accessNote: ACCESS_NOTE
      },
      "so-p11-web": {
        id: "so-p11-web",
        title: "Modul Praktikum 11: Web Server (Revisi)",
        file: "Sistem Operasi - Praktikum 11 - WebServer [revised].pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Sistem Operasi/Tugas/Sistem Operasi - Praktikum 11 - WebServer [revised].pdf",
        url: "https://drive.google.com/file/d/1vsbqbnhok0ChJGLQrffkjwRADAGtVvU1/view",
        accessNote: ACCESS_NOTE
      },
      "so-p12-share": {
        id: "so-p12-share",
        title: "Modul Praktikum 12: File Sharing (FTP & NFS)",
        file: "Sistem Operasi - Praktikum 12 - File Sharing.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Sistem Operasi/Tugas/Sistem Operasi - Praktikum 12 - File Sharing.docx",
        url: "https://drive.google.com/file/d/1dHNc_dkszRddThwmd-_bvdgsAob9kalb/view",
        accessNote: ACCESS_NOTE
      },
      "so-uts": {
        id: "so-uts",
        title: "Soal UTS Praktikum Sistem Operasi",
        file: "Soal_UTS_Praktikum_Sistem_Operasi.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Sistem Operasi/Tugas/Soal_UTS_Praktikum_Sistem_Operasi.docx",
        url: "https://drive.google.com/file/d/1iFvgP-6Yl49l7TvqIaafUWkP9rEgzvcC/view",
        accessNote: ACCESS_NOTE
      },
      "so-uas": {
        id: "so-uas",
        title: "Soal UAS Praktikum Sistem Operasi",
        file: "UAS Praktikum SO.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Sistem Operasi/Tugas/UAS Praktikum SO.docx",
        url: "https://drive.google.com/file/d/12rdVJ619vbNCDfFo3YazSGyszyvVNDfV/view",
        accessNote: ACCESS_NOTE
      }
    },
    algopro: {
      "ap-kisi-uas": {
        id: "ap-kisi-uas",
        title: "Kisi-Kisi Materi & Soal Latihan UAS Algopro",
        file: "KISI KISI MATERI DAN SOAL LATIHAN UAS.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Algoritma dan Pemrogaman/Materi/KISI KISI MATERI DAN SOAL LATIHAN UAS.docx",
        url: "",
        accessNote: "Dokumen resmi kisi-kisi & soal latihan UAS kelas (referensi internal)"
      },
      "ap-buku": {
        id: "ap-buku",
        title: "Buku Ajar Algoritma & Pemrograman Python",
        file: "Buku - Algoritma Python FINAL.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Algoritma dan Pemrogaman/Materi/Buku - Algoritma Python FINAL.pdf",
        url: "https://drive.google.com/file/d/1P92y2DH9cGthd_0nvmEnISmvlOyOlrFv/view",
        accessNote: ACCESS_NOTE
      },
      "ap-pengantar": {
        id: "ap-pengantar",
        title: "PPT Pengantar Algoritma",
        file: "Pengantar_Algoritma_Ilustrasi.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Algoritma dan Pemrogaman/Materi/Pengantar_Algoritma_Ilustrasi.pptx",
        url: "https://drive.google.com/file/d/1ILJG7v3hi_Fw3mBXkagxQx-tu0nlUQPJ/view",
        accessNote: ACCESS_NOTE
      },
      "ap-js2": {
        id: "ap-js2",
        title: "Jobsheet 2: Flowchart",
        file: "JOBSHEET II Flowchart.docx",
        type: "DOCX",
        relPath: "",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "ap-js4": {
        id: "ap-js4",
        title: "Jobsheet 4: Dasar Logika Pemrograman Python",
        file: "JOBSHEET 4.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Algoritma dan Pemrogaman/Tugas/Materi/JOBSHEET 4.docx",
        url: "https://drive.google.com/file/d/1C-Kv6JAUPYmrSjz5VyK9Bg48T0TpEdDG/view",
        accessNote: ACCESS_NOTE
      },
      "ap-js5": {
        id: "ap-js5",
        title: "Jobsheet 5: Percabangan Python",
        file: "JOBSHEET 5.docx",
        type: "DOCX",
        relPath: "",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "ap-js6": {
        id: "ap-js6",
        title: "Jobsheet 6: Struktur Perulangan",
        file: "JOBSHEET 6_STRUKTUR PERULANGAN.docx",
        type: "DOCX",
        relPath: "",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "ap-js7": {
        id: "ap-js7",
        title: "Jobsheet 7: Struktur Data Dasar Python",
        file: "JOBSHEET 7_STRUKTUR DATA DASAR PYTHON.docx",
        type: "DOCX",
        relPath: "",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "ap-js8": {
        id: "ap-js8",
        title: "Jobsheet 8: Fungsi dan Pemrograman Modular",
        file: "JOBSHEET 8.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Algoritma dan Pemrogaman/Tugas/Materi/JOBSHEET 8.docx",
        url: "https://drive.google.com/file/d/1U_xpFX2Zhq3oWwwO96KayadBkfszN9-d/view",
        accessNote: ACCESS_NOTE
      },
      "ap-js9": {
        id: "ap-js9",
        title: "Jobsheet 9: File I/O, Exception, JSON & Searching",
        file: "JOBSHEET 9.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Algoritma dan Pemrogaman/Tugas/Materi/JOBSHEET 9.docx",
        url: "https://drive.google.com/file/d/1YtKrF8zHotYZzW9tziHnur7wysSqTMiG/view",
        accessNote: ACCESS_NOTE
      },
      "ap-uts": {
        id: "ap-uts",
        title: "UTS Algoritma & Pemrograman: Smart Parking",
        file: "UTS ALGORITMA DAN PEMROGRAMAN PYTHON.docx",
        type: "DOCX",
        relPath: "",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "ap-stego": {
        id: "ap-stego",
        title: "Modul Belajar Lengkap Proyek StegoVault",
        file: "Modul_Belajar_Lengkap_StegoVault.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Algoritma dan Pemrogaman/Stego Vault Prib/Modul_Belajar_Lengkap_StegoVault.docx",
        url: "https://drive.google.com/file/d/12dTj8Wtj_xapQmzwqAHUGcBwGIsM0ibT/view",
        accessNote: ACCESS_NOTE
      }
    },
    arkom: {
      "ak-bab1": {
        id: "ak-bab1",
        title: "BAB 1: Pendahuluan Organisasi & Arsitektur Komputer",
        file: "BAB 1-Pendahuluan.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/BAB 1-Pendahuluan.docx",
        url: "https://drive.google.com/file/d/13nwnR5ATfX6EWzRXyeiBPXolxWRryIO3/view",
        accessNote: ACCESS_NOTE
      },
      "ak-bab2": {
        id: "ak-bab2",
        title: "BAB 2: Evolusi Komputer",
        file: "BAB 2-Evolusi komputer.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/BAB 2-Evolusi komputer.docx",
        url: "https://drive.google.com/file/d/1TdVxU8RDwztbxEr4mzc0LY7Bw6unxeSC/view",
        accessNote: ACCESS_NOTE
      },
      "ak-bab3": {
        id: "ak-bab3",
        title: "BAB 3: Sistem Komputer",
        file: "BAB 3-Sistem Komputer.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/BAB 3-Sistem Komputer.docx",
        url: "https://drive.google.com/file/d/1-ed9me1iWODsd-Co5OOhVBvHPpB6VtJF/view",
        accessNote: ACCESS_NOTE
      },
      "ak-bab4": {
        id: "ak-bab4",
        title: "BAB 4: CPU & Eksekusi Instruksi",
        file: "Bab 4-CPU.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/Bab 4-CPU.docx",
        url: "https://drive.google.com/file/d/1cgt_mEPDKr-v0E9mCHUuSfHMm93vNK8y/view",
        accessNote: ACCESS_NOTE
      },
      "ak-bab5": {
        id: "ak-bab5",
        title: "BAB 5: Motherboard & Sistem Bus",
        file: "BAB 5-Motherboard & Bus.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/BAB 5-Motherboard & Bus.docx",
        url: "https://drive.google.com/file/d/1v17lfc72lxIZMGEx1_1hremu88tjZLMm/view",
        accessNote: ACCESS_NOTE
      },
      "ak-bab6": {
        id: "ak-bab6",
        title: "BAB 6: Memori Komputer",
        file: "BAB 6-Memori.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/BAB 6-Memori.docx",
        url: "https://drive.google.com/file/d/16umd_htpoMYyRNPqSi6xUXjoNLkp4EQk/view",
        accessNote: ACCESS_NOTE
      },
      "ak-bab7": {
        id: "ak-bab7",
        title: "BAB 7: Modul Input / Output",
        file: "BAB 7-ModulIO.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/BAB 7-ModulIO.docx",
        url: "https://drive.google.com/file/d/1h8qmQX1Tn7yQVkgRJyljIczsQCF_CZOu/view",
        accessNote: ACCESS_NOTE
      },
      "ak-bilangan": {
        id: "ak-bilangan",
        title: "Perkuliahan 10: Sistem Bilangan",
        file: "Perkuliahan 10 - Sistem Bilangan.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Arsitektur Komputer/Perkuliahan 10 - Sistem Bilangan.pdf",
        url: "https://drive.google.com/file/d/1Pp1-UJuz8ycEKq2KS5lJIshNwfsNkX1K/view",
        accessNote: ACCESS_NOTE
      },
      "ak-pecahan": {
        id: "ak-pecahan",
        title: "Tugas Konversi Bilangan Pecahan",
        file: "Tugas konversi pecahan.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/Tugas/Tugas konversi pecahan.docx",
        url: "https://drive.google.com/file/d/1MxUgx6m25lVFsotGg9p2bMR4YdavHsRH/view",
        accessNote: ACCESS_NOTE
      },
      "ak-digital": {
        id: "ak-digital",
        title: "Materi Rangkaian Digital Elektronik",
        file: "Rangkaian Digital Elektronik.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/Materi/Rangkaian Digital Elektronik.docx",
        url: "https://drive.google.com/file/d/1c7n9UyhAUsXkGslNQyy6HuAwFCtnH3dk/view",
        accessNote: ACCESS_NOTE
      },
      "ak-uts": {
        id: "ak-uts",
        title: "Soal UTS Arsitektur Komputer TI 2026",
        file: "soal uts ti1a-2026.docx",
        type: "DOCX",
        relPath: "../Mata Kuliah/Arsitektur Komputer/soal uts ti1a-2026.docx",
        url: "https://drive.google.com/file/d/1tY4nao0T5q_fPfOHr5599A1P6K3foozz/view",
        accessNote: ACCESS_NOTE
      },
      "ak-rakit": {
        id: "ak-rakit",
        title: "Buku Tutorial Perakitan & Instalasi Komputer",
        file: "Buku-Tutorial_Perakitan_dan_Instalasi_Komputer.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Arsitektur Komputer/Buku-Tutorial_Perakitan_dan_Instalasi_Komputer.pdf",
        url: "https://drive.google.com/file/d/122uaxbqVYWM3OA-rp8hURi95t0TteSNK/view",
        accessNote: ACCESS_NOTE
      },
      "ak-itsupport": {
        id: "ak-itsupport",
        title: "Modul IT Support",
        file: "MODUL IT SUPPORT.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Arsitektur Komputer/MODUL IT SUPPORT.pdf",
        url: "https://drive.google.com/file/d/1JH994Pz4jRgemx0GsLm_ySs90jnHAtOK/view",
        accessNote: ACCESS_NOTE
      }
    },
    matdis: {
      "md-m2": {
        id: "md-m2",
        title: "M2: Logika Proposisi & Logic Map",
        file: "Materi M2 MatDis.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Matematika Diskrit/Materi/Materi M2 MatDis.pdf",
        url: "https://drive.google.com/file/d/1fcG7AEiemFte4DKLHbGsSGbUCgDmGUlc/view",
        accessNote: ACCESS_NOTE
      },
      "md-m34": {
        id: "md-m34",
        title: "M3–M4: Menguji & Penalaran Logika (16 Kartu Kasus)",
        file: "M3-4 MatDis.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Matematika Diskrit/Materi/M3-4 MatDis.pdf",
        url: "https://drive.google.com/file/d/106kP7c6z9LbNgncIlM90MXiJ_6HnBYUa/view",
        accessNote: ACCESS_NOTE
      },
      "md-m57": {
        id: "md-m57",
        title: "M5–M7: Himpunan, Relasi & Fungsi (Marketplace)",
        file: "M5-7 Matdis (lanjutan).pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Matematika Diskrit/Materi/M5-7 Matdis (lanjutan).pdf",
        url: "https://drive.google.com/file/d/1oaJx1DJxllcZQJTL87axMwbDr45zs_K-/view",
        accessNote: ACCESS_NOTE
      },
      "md-m8": {
        id: "md-m8",
        title: "M8: Cybersecurity & Hubungan Kriptografi",
        file: "M8 CYBERSECURITY.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Matematika Diskrit/Materi/M8 CYBERSECURITY.pdf",
        url: "https://drive.google.com/file/d/1hli1W6BnpgItAzu9slEbB4UE0zN2wPEB/view",
        accessNote: ACCESS_NOTE
      },
      "md-m9": {
        id: "md-m9",
        title: "M9: Aplikasi Kriptografi & Caesar Cipher",
        file: "M9 Kriptografi.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Matematika Diskrit/Materi/M9 Kriptografi.pdf",
        url: "https://drive.google.com/file/d/1lExF7yNCej-5JVNRL4R5gOF1FtHFnLpB/view",
        accessNote: ACCESS_NOTE
      },
      "md-m10": {
        id: "md-m10",
        title: "M10: Cipher Klasik Lanjutan",
        file: "M10.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Matematika Diskrit/Materi/M10.pdf",
        url: "https://drive.google.com/file/d/1MynxUrN8HKZGcPW8mkAF4mczT3k-qBTq/view",
        accessNote: ACCESS_NOTE
      },
      "md-m12": {
        id: "md-m12",
        title: "M12: Teori Graf & Penerapannya",
        file: "M12 Jumat.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Matematika Diskrit/Materi/M12 Jumat.pdf",
        url: "https://drive.google.com/file/d/1RPVtPHfP0NyKJXJKjtMYxrtEe3Trlld6/view",
        accessNote: ACCESS_NOTE
      },
      "md-graf-doc": {
        id: "md-graf-doc",
        title: "Dokumentasi Proyek Graph Route Explorer Semarang",
        file: "CATATAN_REVISI_PROYEK_GRAF_SEMARANG.md",
        type: "MD",
        relPath: "../Mata Kuliah/Matematika Diskrit/CATATAN_REVISI_PROYEK_GRAF_SEMARANG.md",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "md-graf-app": {
        id: "md-graf-app",
        title: "Aplikasi Graph Route Explorer Semarang",
        file: "Graph_Route_Explorer_Semarang.html",
        type: "HTML",
        relPath: "../Mata Kuliah/Matematika Diskrit/Graph_Route_Explorer_Semarang.html",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "md-tree-pdf": {
        id: "md-tree-pdf",
        title: "Tantangan Plus: Pohon (Huffman Coding & LCA)",
        file: "Tantangan Plus.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Matematika Diskrit/Tugas/Tree/Tantangan Plus.pdf",
        url: "https://drive.google.com/file/d/1J-EAYc02uVGs_r_lqQYrCtfRStwD8PV6/view",
        accessNote: ACCESS_NOTE
      },
      "md-tree-app": {
        id: "md-tree-app",
        title: "Aplikasi Tree Lab Polines (LCA Visualizer)",
        file: "tree_lab_polines_v2.html",
        type: "HTML",
        relPath: "../Mata Kuliah/Matematika Diskrit/Tugas/Tree/tree_lab_polines_v2.html",
        url: "https://drive.google.com/file/d/1u_UwqULoayX157HLshm__ww1nKpbN9zN/view",
        accessNote: ACCESS_NOTE
      }
    },
    desain: {
      "dgm-kerangka": {
        id: "dgm-kerangka",
        title: "Kerangka Kerja Desain & Design Thinking",
        file: "Kerangka Desain.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Desain Grafis dan Multimedia/Materi/Kerangka Desain.pptx",
        url: "https://drive.google.com/file/d/1Z4N5gvCUcgaV1X9h7peXbdLJAVAoiP0l/view",
        accessNote: ACCESS_NOTE
      },
      "dgm-ideate": {
        id: "dgm-ideate",
        title: "Design Thinking: Tahap Ideate",
        file: "1.  Design Thinking _Ideate_.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Desain Grafis dan Multimedia/Materi/1.  Design Thinking _Ideate_.pdf",
        url: "https://drive.google.com/file/d/1m8B8SgDsgBxALDUIWNb4X-ml4xFK04PN/view",
        accessNote: ACCESS_NOTE
      },
      "dgm-poster": {
        id: "dgm-poster",
        title: "Materi Poster & Tipografi",
        file: "Materi Poster.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Desain Grafis dan Multimedia/Materi/Materi Poster.pdf",
        url: "https://drive.google.com/file/d/1p20P5JgxqyoicfELPUyHR8S-pDg5NwnF/view",
        accessNote: ACCESS_NOTE
      },
      "dgm-logo": {
        id: "dgm-logo",
        title: "Materi Perancangan Logo",
        file: "Materi Logo.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Desain Grafis dan Multimedia/Materi/Materi Logo.pptx",
        url: "https://drive.google.com/file/d/1hArZyHv_IqYVkDUZGXoxXQaPa2LSYODI/view",
        accessNote: ACCESS_NOTE
      },
      "dgm-infog": {
        id: "dgm-infog",
        title: "Referensi Infografis Teknologi",
        file: "Technology Infographics by Slidesgo.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Desain Grafis dan Multimedia/Materi/Technology Infographics by Slidesgo.pptx",
        url: "https://drive.google.com/file/d/1pQmXBwuDElUPnGhBbe43Ey4G4jDf28Xc/view",
        accessNote: ACCESS_NOTE
      },
      "dgm-brief-tahu": {
        id: "dgm-brief-tahu",
        title: "Project Brief 3: Rebranding UMKM Tahu Boss",
        file: "Project_Brief_3_Tahu_Boss.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Desain Grafis dan Multimedia/Tugas Kelompok Tahu/Project_Brief_3_Tahu_Boss.pptx",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "dgm-brief-athaya": {
        id: "dgm-brief-athaya",
        title: "Contoh Client Brief UMKM Athaya Kids Fashion",
        file: "CLIENT BRIEF UMKM ATHAYA KIDS FASHION.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Desain Grafis dan Multimedia/Materi/CLIENT BRIEF UMKM ATHAYA KIDS FASHION.pdf",
        url: "https://drive.google.com/file/d/1MgspkCeGPnBhAsLnLwHNtC1Os2yu2oA8/view",
        accessNote: ACCESS_NOTE
      },
      "dgm-brief-misha": {
        id: "dgm-brief-misha",
        title: "Contoh Client Brief & Project Brief Misha Story",
        file: "Client Brief dan Project Brief_Misha Story_Kelompok 3.pdf",
        type: "PDF",
        relPath: "../Mata Kuliah/Desain Grafis dan Multimedia/Materi/Client Brief dan Project Brief_Misha Story_Kelompok 3.pdf",
        url: "https://drive.google.com/file/d/15td9iTWVUs3TD4kZzuu8QMa9oFIe_wIi/view",
        accessNote: ACCESS_NOTE
      },
      "dgm-kemasan": {
        id: "dgm-kemasan",
        title: "Laporan Analisis Kemasan Produk",
        file: "LAPORAN ANALISIS KEMASAN PRODUK.docx",
        type: "DOCX",
        relPath: "",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "dgm-corel": {
        id: "dgm-corel",
        title: "Laporan Pengenalan CorelDRAW",
        file: "LAPORAN PENGENALAN CORELDRAW.docx",
        type: "DOCX",
        relPath: "",
        url: "",
        accessNote: PRIVATE_NOTE
      }
    },
    bindo: {
      "bi-catatan": {
        id: "bi-catatan",
        title: "Catatan Materi Bahasa Indonesia (9 Bab Lengkap — Sumber Ela & Alya)",
        file: "Catatan_Materi_Bahasa_Indonesia.md",
        type: "MD",
        relPath: "../Mata Kuliah/Bahasa Indonesia/Materi/Catatan_Materi_Bahasa_Indonesia.md",
        url: "https://drive.google.com/file/d/19fxdWhcN61ueIf-XX0fPHVqb-21l6cHc/view",
        accessNote: ACCESS_NOTE
      },
      "bi-ejaan": {
        id: "bi-ejaan",
        title: "Analisis Ejaan Komentar Netizen di TikTok (EYD)",
        file: "Analisis Ejaan Komentar TikTok.pptx",
        type: "PPTX",
        relPath: "../Mata Kuliah/Bahasa Indonesia/Hasil/Analisis Ejaan Komentar TikTok.pptx",
        url: "",
        accessNote: PRIVATE_NOTE
      },
      "bi-abstrak": {
        id: "bi-abstrak",
        title: "Analisis Abstrak vs Ringkasan & Kata Pengantar vs Prakata",
        file: "Tugas_Bahasa_Indonesia_Perbedaan_Abstrak_Ringkasan_Kata_Pengantar_Prakata.docx",
        type: "DOCX",
        relPath: "",
        url: "",
        accessNote: PRIVATE_NOTE
      }
    }
  });
})();
