(function () {
  'use strict';

  const esc = v => (window.PortalSecurity ? window.PortalSecurity.esc(v) : String(v ?? ''));

  const SYSTEM_CASES = [
    {
      id: 'sc1',
      title: 'Minimarket Catat Stok & Kasir Manual',
      prompt: 'Kasir masih menulis transaksi di buku sehingga hitung kembalian lambat dan stok barang laris sering habis tanpa peringatan.',
      ansSystem: 'TPS',
      altSystems: ['TPS', 'MIS'],
      ansPorter: 'Cost Leadership',
      explain: 'TPS (POS kasir real-time) menangkap setiap transaksi secara akurat dan cepat, lalu dipadukan MIS untuk laporan stok menipis guna menekan selisih biaya (Cost Leadership).'
    },
    {
      id: 'sc2',
      title: 'Silo Data Sales, Gudang & Produksi',
      prompt: 'Pabrik sering gagal kirim tepat waktu karena tim sales menjual barang yang stok bahan bakunya sebenarnya habis di gudang dan tidak terlihat oleh divisi produksi.',
      ansSystem: 'ERP',
      altSystems: ['ERP'],
      ansPorter: 'Cost Leadership',
      explain: 'ERP menyatukan database lintas divisi (sales, gudang, produksi, keuangan) dalam satu sistem terpadu sehingga silo informasi terhapus dan biaya keterlambatan turun.'
    },
    {
      id: 'sc3',
      title: 'Alarm Otomatis Cacat Produksi > 3%',
      prompt: 'Manajer pabrik tidak ingin membaca ratusan halaman laporan tiap hari; ia hanya mau menerima peringatan otomatis bila tingkat cacat melewati 3%.',
      ansSystem: 'MIS',
      altSystems: ['MIS'],
      ansPorter: 'Differentiation',
      explain: 'Exception Report adalah bagian dari MIS yang terpicu otomatis saat metrik melampaui ambang batas (trigger point), menjaga kualitas produk unggulan (Differentiation).'
    },
    {
      id: 'sc4',
      title: 'Simulasi What-If Kenaikan Bahan Baku',
      prompt: 'Direksi ingin menguji dampak kenaikan harga bahan baku impor 15% dan perubahan kurs terhadap proyeksi laba bersih tahun depan.',
      ansSystem: 'DSS',
      altSystems: ['DSS'],
      ansPorter: 'Differentiation',
      explain: 'Keputusan semi/tidak terstruktur dengan skenario what-if paling tepat didukung Model-Driven DSS (Data, Model, & User Interface Management).'
    },
    {
      id: 'sc5',
      title: 'Riwayat Komplain & Preferensi VIP',
      prompt: 'Butik premium ingin mengingat ukuran, riwayat pembelian, dan tiket keluhan pelanggan VIP agar layanan purna jual terasa personal.',
      ansSystem: 'CRM',
      altSystems: ['CRM'],
      ansPorter: 'Focus',
      explain: 'CRM mengelola seluruh interaksi di sisi hilir (marketing, sales, CS), sangat efektif melayani segmen spesifik bernilai tinggi (Focus / Niche).'
    },
    {
      id: 'sc6',
      title: 'Optimasi Rute Distribusi Multi-Cabang',
      prompt: 'Perusahaan logistik memakai data historis dan real-time untuk merekomendasikan rute truk termurah antar-gudang setiap pagi.',
      ansSystem: 'BI',
      altSystems: ['BI', 'SCM'],
      ansPorter: 'Cost Leadership',
      explain: 'Analitik Prescriptive pada BI merekomendasikan tindakan optimal (rute terbaik) untuk memangkas biaya distribusi (Cost Leadership).'
    }
  ];

  const SYSTEM_OPTIONS = ['TPS', 'ERP', 'CRM', 'SCM', 'MIS', 'DSS', 'BI'];
  const PORTER_OPTIONS = ['Cost Leadership', 'Differentiation', 'Focus'];

  const CLOUD_PRESETS = [
    {
      id: 'bank',
      label: 'Bank (Hybrid + PaaS)',
      sensitivity: 'strict',
      traffic: 'spike',
      control: 'code',
      team: 'medium'
    },
    {
      id: 'startup',
      label: 'Startup E-Commerce',
      sensitivity: 'public',
      traffic: 'spike',
      control: 'code',
      team: 'small'
    },
    {
      id: 'hospital',
      label: 'Konsorsium RS',
      sensitivity: 'consortium',
      traffic: 'steady',
      control: 'ready',
      team: 'small'
    }
  ];

  const CLOUD_LAYERS = [
    { key: 'data', label: 'Data & Akses Pengguna' },
    { key: 'app', label: 'Aplikasi & Logika Bisnis' },
    { key: 'runtime', label: 'Runtime & Middleware' },
    { key: 'os', label: 'Sistem Operasi (OS)' },
    { key: 'virt', label: 'Virtualisasi / Hypervisor' },
    { key: 'hw', label: 'Server Fisik & Jaringan' }
  ];

  const ETL_STEPS = [
    {
      title: '1. Sumber OLTP',
      pill: 'Transaksi Harian',
      body: 'Data mentah datang dari POS kasir, web e-commerce, dan ERP cabang dengan format tanggal/mata uang yang kadang berbeda.',
      sample: 'Cabang A: 22/12/2026 | Rp150.000\nCabang B: 2026-12-22 | 150000'
    },
    {
      title: '2. Extract (E)',
      pill: 'Pengambilan',
      body: 'Skrip ETL menarik data inkremental dari seluruh sumber operasional tanpa mengganggu performa transaksi pelanggan.',
      sample: 'SELECT id, tgl, total FROM transaksi_hari_ini;'
    },
    {
      title: '3. Transform (T)',
      pill: 'Pembersihan',
      body: 'Menyeragamkan format tanggal ISO, membuang duplikat, mengisi nilai kosong (NULL), dan menghitung kolom agregasi.',
      sample: 'ISO: 2026-12-22 | Int: 150000 | Dedup: OK'
    },
    {
      title: '4. Load (L) → Warehouse',
      pill: 'OLAP Siap Pakai',
      body: 'Data bersih dimuat ke Data Warehouse terpusat sebagai fakta historis agar siap diolah cepat oleh kueri OLAP.',
      sample: 'Loaded 14.280 baris bersih ke fact_sales.'
    },
    {
      title: '5. BI Dashboard',
      pill: 'Actionable Insight',
      body: 'Eksekutif membaca tren KPI, perbandingan cabang, dan rekomendasi stok lewat grafik interaktif.',
      sample: 'KPI: Omzet +14,2% | Retur 1,1% | Prediksi Q1 naik'
    }
  ];

  const BI_CASES = [
    {
      id: 'b1',
      q: 'Menampilkan ringkasan total penjualan kuartal lalu dan daftar 10 produk terlaris.',
      ans: 'Descriptive',
      why: 'Menjawab "Apa yang sudah terjadi?" dari data historis.'
    },
    {
      id: 'b2',
      q: 'Menyelidiki mengapa transaksi cabang Tembalang turun 20% setiap akhir pekan.',
      ans: 'Diagnostic',
      why: 'Menjawab "Mengapa itu terjadi?" dengan mencari akar penyebab & korelasi.'
    },
    {
      id: 'b3',
      q: 'Meramalkan jumlah permintaan galon & LPG minggu depan saat musim libur.',
      ans: 'Predictive',
      why: 'Menjawab "Apa yang kemungkinan akan terjadi?" memakai pola masa lalu.'
    },
    {
      id: 'b4',
      q: 'Merekomendasikan harga promo & jadwal pengiriman optimal untuk memaksimalkan margin.',
      ans: 'Prescriptive',
      why: 'Menjawab "Apa tindakan terbaik yang harus diambil?" dengan simulasi optimasi.'
    },
    {
      id: 'b5',
      q: 'Memprediksi pelanggan mana yang berisiko berhenti berlangganan (churn) bulan depan.',
      ans: 'Predictive',
      why: 'Berfokus pada estimasi probabilitas kejadian di masa mendatang.'
    },
    {
      id: 'b6',
      q: 'Membedah apakah lonjakan komplain disebabkan keterlambatan kurir atau cacat kemasan.',
      ans: 'Diagnostic',
      why: 'Mengurai faktor penyebab utama dari suatu anomali metrik.'
    }
  ];

  const BI_TYPES = ['Descriptive', 'Diagnostic', 'Predictive', 'Prescriptive'];

  const state = {
    tab: 'systems',
    sysPicks: {},
    sysChecked: {},
    cloud: {
      sensitivity: 'strict',
      traffic: 'spike',
      control: 'code',
      team: 'medium'
    },
    etlStep: 0,
    biPicks: {},
    biChecked: {}
  };

  function recommendCloud(cfg) {
    let service = 'PaaS';
    let serviceWhy = 'Tim cukup fokus menulis kode aplikasi sementara runtime, OS, dan patching dikelola penyedia cloud.';
    if (cfg.control === 'full') {
      service = 'IaaS';
      serviceWhy = 'Kontrol penuh atas OS, jaringan virtual, dan konfigurasi server khusus (seperti VM/compute).';
    } else if (cfg.control === 'ready') {
      service = 'SaaS';
      serviceWhy = 'Langsung pakai aplikasi jadi berbasis browser tanpa memelihara kode atau server sendiri.';
    } else if (cfg.team === 'small' && cfg.control !== 'full') {
      service = 'PaaS';
      serviceWhy = 'Cocok untuk tim ramping: deploy cepat tanpa beban administrasi server & OS.';
    }

    let deployment = 'Public Cloud';
    let deployWhy = 'Biaya awal rendah, akses global, dan siap memanfaatkan Rapid Elasticity untuk skala besar.';
    if (cfg.sensitivity === 'strict' && cfg.traffic === 'spike') {
      deployment = 'Hybrid Cloud';
      deployWhy = 'Data sensitif & patuh regulasi disimpan di Private Cloud, sementara portal publik menikmati elastisitas Public Cloud.';
    } else if (cfg.sensitivity === 'strict') {
      deployment = 'Private Cloud';
      deployWhy = 'Infrastruktur terdedikasi untuk satu organisasi demi keamanan, audit, dan kepatuhan regulasi ketat.';
    } else if (cfg.sensitivity === 'consortium') {
      deployment = 'Community Cloud';
      deployWhy = 'Dipakai bersama beberapa organisasi (mis. rumah sakit atau kampus) yang memiliki misi dan regulasi serupa.';
    }

    const pricing = cfg.traffic === 'spike'
      ? { model: 'On-Demand (Pay-per-use)', why: 'Kapasitas otomatis naik saat lonjakan promo dan turun kembali saat sepi agar tidak boros biaya tetap.' }
      : { model: 'Subscription-Based', why: 'Beban stabil lebih hemat dengan paket langganan bulanan/tahunan yang terprediksi.' };

    const userManaged = {
      IaaS: ['data', 'app', 'runtime', 'os'],
      PaaS: ['data', 'app'],
      SaaS: ['data']
    }[service];

    return { service, serviceWhy, deployment, deployWhy, pricing, userManaged };
  }

  function renderSystemsTab() {
    let correctCount = 0;
    let checkedCount = 0;
    SYSTEM_CASES.forEach(sc => {
      if (state.sysChecked[sc.id]) {
        checkedCount++;
        const pick = state.sysPicks[sc.id] || {};
        if (pick.sys === sc.ansSystem && pick.porter === sc.ansPorter) correctCount++;
      }
    });

    return `
      <div class="plab-status-bar">
        <span>Cocokkan tiap kasus ujian dengan <strong>Sistem Informasi utama</strong> dan <strong>Strategi Porter</strong> yang paling tepat.</span>
        <strong>Skor Terperiksa: ${correctCount} / ${SYSTEM_CASES.length} (${checkedCount} dicek)</strong>
      </div>
      <div class="plab-grid">
        ${SYSTEM_CASES.map(sc => {
          const pick = state.sysPicks[sc.id] || { sys: '', porter: '' };
          const checked = Boolean(state.sysChecked[sc.id]);
          const okSys = pick.sys === sc.ansSystem;
          const okPorter = pick.porter === sc.ansPorter;
          const allOk = checked && okSys && okPorter;
          return `
            <div class="plab-panel">
              <h4>
                <span>${esc(sc.title)}</span>
                ${checked ? `<span class="plab-badge ${allOk ? 'ok' : 'warn'}">${allOk ? '✓ Tepat' : '↺ Cek Ulang'}</span>` : ''}
              </h4>
              <p style="margin:0;font-size:13px;color:var(--muted);">${esc(sc.prompt)}</p>
              <div class="plab-field-row">
                <label class="plab-mini-lbl">Sistem Utama
                  <select class="plab-select" data-pti-sys="${esc(sc.id)}">
                    <option value="">-- Pilih sistem --</option>
                    ${SYSTEM_OPTIONS.map(opt => `<option value="${esc(opt)}" ${pick.sys === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
                  </select>
                </label>
                <label class="plab-mini-lbl">Strategi Porter
                  <select class="plab-select" data-pti-porter="${esc(sc.id)}">
                    <option value="">-- Pilih strategi --</option>
                    ${PORTER_OPTIONS.map(opt => `<option value="${esc(opt)}" ${pick.porter === opt ? 'selected' : ''}>${esc(opt)}</option>`).join('')}
                  </select>
                </label>
              </div>
              <div class="plab-toolbar">
                <button type="button" class="btn primary sm" data-pti-check-sys="${esc(sc.id)}">✓ Periksa Jawaban</button>
                ${checked ? `<span style="font-size:12px;color:${allOk ? 'var(--success)' : 'var(--danger)'};font-weight:700;">Kunci: ${esc(sc.ansSystem)} + ${esc(sc.ansPorter)}</span>` : ''}
              </div>
              ${checked ? `<div class="note-bar" style="margin-top:0;">${esc(sc.explain)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
      <div class="plab-toolbar">
        <button type="button" class="btn sm" data-pti-reset-sys="1">↺ Reset Semua Kasus</button>
      </div>
    `;
  }

  function renderCloudTab() {
    const rec = recommendCloud(state.cloud);
    return `
      <div class="plab-presets">
        <span style="font-size:12px;font-weight:700;color:var(--muted);align-self:center;">Preset Kasus:</span>
        ${CLOUD_PRESETS.map(p => {
          const active = state.cloud.sensitivity === p.sensitivity &&
            state.cloud.traffic === p.traffic &&
            state.cloud.control === p.control &&
            state.cloud.team === p.team;
          return `<button type="button" class="plab-chip-btn ${active ? 'active' : ''}" data-pti-cloud-preset="${esc(p.id)}">${esc(p.label)}</button>`;
        }).join('')}
      </div>

      <div class="plab-grid asymmetric">
        <div class="plab-panel">
          <h4>⚙️ Parameter Kebutuhan Bisnis</h4>
          <label class="plab-mini-lbl">Sensitivitas & Regulasi Data
            <select class="plab-select" data-pti-cloud-field="sensitivity">
              <option value="public" ${state.cloud.sensitivity === 'public' ? 'selected' : ''}>Publik / Risiko Rendah</option>
              <option value="strict" ${state.cloud.sensitivity === 'strict' ? 'selected' : ''}>Ketat / Rahasia (Bank, Keuangan, Pemerintah)</option>
              <option value="consortium" ${state.cloud.sensitivity === 'consortium' ? 'selected' : ''}>Konsorsium Bersama (RS / Kampus)</option>
            </select>
          </label>
          <label class="plab-mini-lbl">Pola Trafik & Beban Kerja
            <select class="plab-select" data-pti-cloud-field="traffic">
              <option value="steady" ${state.cloud.traffic === 'steady' ? 'selected' : ''}>Stabil Sepanjang Bulan</option>
              <option value="spike" ${state.cloud.traffic === 'spike' ? 'selected' : ''}>Lonjakan Promo / Musiman (Rapid Elasticity)</option>
            </select>
          </label>
          <label class="plab-mini-lbl">Tingkat Kontrol OS & Server
            <select class="plab-select" data-pti-cloud-field="control">
              <option value="full" ${state.cloud.control === 'full' ? 'selected' : ''}>Penuh / Custom OS & Kernel</option>
              <option value="code" ${state.cloud.control === 'code' ? 'selected' : ''}>Fokus Kode & Deploy Saja</option>
              <option value="ready" ${state.cloud.control === 'ready' ? 'selected' : ''}>Aplikasi Siap Pakai</option>
            </select>
          </label>
          <label class="plab-mini-lbl">Ukuran Tim IT Internal
            <select class="plab-select" data-pti-cloud-field="team">
              <option value="small" ${state.cloud.team === 'small' ? 'selected' : ''}>Kecil / Terbatas</option>
              <option value="medium" ${state.cloud.team === 'medium' ? 'selected' : ''}>Menengah</option>
              <option value="large" ${state.cloud.team === 'large' ? 'selected' : ''}>Besar (Ada Tim Infra Khusus)</option>
            </select>
          </label>
          <div class="plab-status-bar" style="flex-direction:column;align-items:flex-start;">
            <div><strong>Service:</strong> <span class="plab-badge ok">${esc(rec.service)}</span> — ${esc(rec.serviceWhy)}</div>
            <div><strong>Deployment:</strong> <span class="plab-badge info">${esc(rec.deployment)}</span> — ${esc(rec.deployWhy)}</div>
            <div><strong>Pricing:</strong> <span class="plab-badge warn">${esc(rec.pricing.model)}</span> — ${esc(rec.pricing.why)}</div>
          </div>
        </div>

        <div class="plab-panel">
          <h4>
            <span>🧱 Matriks Shared Responsibility (${esc(rec.service)})</span>
          </h4>
          <p style="margin:0;font-size:12.5px;color:var(--muted);">Menunjukkan pembagian lapisan teknis yang dikelola oleh <strong>Pengguna</strong> vs <strong>Penyedia Cloud</strong>.</p>
          <div class="plab-resp-grid">
            ${CLOUD_LAYERS.map(l => {
              const byUser = rec.userManaged.indexOf(l.key) !== -1;
              return `
                <div class="plab-resp-row ${byUser ? 'user' : 'provider'}">
                  <span>${esc(l.label)}</span>
                  <span class="plab-badge ${byUser ? 'warn' : 'ok'}">${byUser ? 'Anda Kelola' : 'Penyedia Cloud'}</span>
                </div>
              `;
            }).join('')}
          </div>
          <div class="note-bar" style="margin-top:0;">
            ${rec.service === 'IaaS' ? 'Pada IaaS, pengguna bebas mengatur OS tetapi juga wajib rutin melakukan patching keamanan sendiri.' :
              rec.service === 'PaaS' ? 'Pada PaaS, beban patching OS berpindah ke penyedia sehingga tim fokus pada kualitas kode & data.' :
              'Pada SaaS, hampir semua lapisan dikelola penyedia; pengguna cukup fokus menjaga data & hak akses akun.'}
          </div>
        </div>
      </div>
    `;
  }

  function renderBiTab() {
    const step = ETL_STEPS[state.etlStep] || ETL_STEPS[0];
    let correct = 0;
    let checked = 0;
    BI_CASES.forEach(bc => {
      if (state.biChecked[bc.id]) {
        checked++;
        if (state.biPicks[bc.id] === bc.ans) correct++;
      }
    });

    return `
      <div class="plab-panel">
        <h4>
          <span>🔄 Simulator Alur OLTP → ETL → Data Warehouse → Dashboard</span>
          <span class="plab-badge info">Tahap ${state.etlStep + 1} / ${ETL_STEPS.length}</span>
        </h4>
        <div class="plab-presets">
          ${ETL_STEPS.map((st, idx) => `
            <button type="button" class="plab-chip-btn ${idx === state.etlStep ? 'active' : ''}" data-pti-etl-step="${idx}">${esc(st.title)}</button>
          `).join('')}
        </div>
        <div class="plab-grid asymmetric">
          <div style="display:flex;flex-direction:column;gap:8px;">
            <div><span class="plab-badge ok">${esc(step.pill)}</span></div>
            <div style="font-size:14px;font-weight:800;color:var(--text);">${esc(step.title)}</div>
            <div style="font-size:13px;color:var(--muted);">${esc(step.body)}</div>
            <div class="plab-toolbar">
              <button type="button" class="btn sm" data-pti-etl-nav="-1" ${state.etlStep === 0 ? 'disabled' : ''}>← Sebelumnya</button>
              <button type="button" class="btn primary sm" data-pti-etl-nav="1" ${state.etlStep === ETL_STEPS.length - 1 ? 'disabled' : ''}>Berikutnya →</button>
            </div>
          </div>
          <div class="plab-console">${esc(step.sample)}</div>
        </div>
      </div>

      <div class="plab-status-bar">
        <span>Klasifikasikan tiap pertanyaan bisnis ke dalam <strong>4 Tipe Analitik BI</strong>.</span>
        <strong>Skor: ${correct} / ${BI_CASES.length} (${checked} dicek)</strong>
      </div>

      <div class="plab-grid">
        ${BI_CASES.map(bc => {
          const picked = state.biPicks[bc.id] || '';
          const isChecked = Boolean(state.biChecked[bc.id]);
          const isOk = isChecked && picked === bc.ans;
          return `
            <div class="plab-panel">
              <h4>
                <span>Kasus #${esc(bc.id.slice(1))}</span>
                ${isChecked ? `<span class="plab-badge ${isOk ? 'ok' : 'err'}">${isOk ? '✓ Benar' : '✕ ' + esc(bc.ans)}</span>` : ''}
              </h4>
              <p style="margin:0;font-size:13px;color:var(--text);">${esc(bc.q)}</p>
              <div class="plab-presets">
                ${BI_TYPES.map(tp => `
                  <button type="button" class="plab-chip-btn ${picked === tp ? 'active' : ''}" data-pti-bi-pick="${esc(bc.id)}" data-pti-bi-val="${esc(tp)}">${esc(tp)}</button>
                `).join('')}
              </div>
              ${isChecked ? `<div style="font-size:12.5px;color:var(--muted);">${esc(bc.why)}</div>` : ''}
            </div>
          `;
        }).join('')}
      </div>
      <div class="plab-toolbar">
        <button type="button" class="btn sm" data-pti-reset-bi="1">↺ Reset Latihan Analitik</button>
      </div>
    `;
  }

  function render(el) {
    el.innerHTML = `
      <div class="plab-shell">
        <div class="plab-tabs" role="tablist">
          <button type="button" class="plab-tab ${state.tab === 'systems' ? 'active' : ''}" data-pti-tab="systems">🏢 Pemeta Sistem & Porter</button>
          <button type="button" class="plab-tab ${state.tab === 'cloud' ? 'active' : ''}" data-pti-tab="cloud">☁️ Arsitek Cloud & Shared Resp.</button>
          <button type="button" class="plab-tab ${state.tab === 'bi' ? 'active' : ''}" data-pti-tab="bi">📊 Alur ETL & 4 Analitik BI</button>
        </div>
        ${state.tab === 'systems' ? renderSystemsTab() : state.tab === 'cloud' ? renderCloudTab() : renderBiTab()}
      </div>
    `;
  }

  function bindEvents(el) {
    if (el.getAttribute('data-pti-bound') === '1') return;
    el.setAttribute('data-pti-bound', '1');

    el.addEventListener('click', e => {
      const t = e.target.closest('button');
      if (!t) return;

      if (t.hasAttribute('data-pti-tab')) {
        state.tab = t.getAttribute('data-pti-tab');
        render(el);
      } else if (t.hasAttribute('data-pti-check-sys')) {
        const id = t.getAttribute('data-pti-check-sys');
        state.sysChecked[id] = true;
        render(el);
      } else if (t.hasAttribute('data-pti-reset-sys')) {
        state.sysPicks = {};
        state.sysChecked = {};
        render(el);
      } else if (t.hasAttribute('data-pti-cloud-preset')) {
        const pid = t.getAttribute('data-pti-cloud-preset');
        const p = CLOUD_PRESETS.find(item => item.id === pid);
        if (p) {
          state.cloud = {
            sensitivity: p.sensitivity,
            traffic: p.traffic,
            control: p.control,
            team: p.team
          };
          render(el);
        }
      } else if (t.hasAttribute('data-pti-etl-step')) {
        state.etlStep = Math.max(0, Math.min(ETL_STEPS.length - 1, Number(t.getAttribute('data-pti-etl-step'))));
        render(el);
      } else if (t.hasAttribute('data-pti-etl-nav')) {
        const delta = Number(t.getAttribute('data-pti-etl-nav'));
        state.etlStep = Math.max(0, Math.min(ETL_STEPS.length - 1, state.etlStep + delta));
        render(el);
      } else if (t.hasAttribute('data-pti-bi-pick')) {
        const id = t.getAttribute('data-pti-bi-pick');
        const val = t.getAttribute('data-pti-bi-val');
        state.biPicks[id] = val;
        state.biChecked[id] = true;
        render(el);
      } else if (t.hasAttribute('data-pti-reset-bi')) {
        state.biPicks = {};
        state.biChecked = {};
        render(el);
      }
    });

    el.addEventListener('change', e => {
      const t = e.target;
      if (t.hasAttribute('data-pti-sys')) {
        const id = t.getAttribute('data-pti-sys');
        state.sysPicks[id] = Object.assign({}, state.sysPicks[id], { sys: t.value });
        delete state.sysChecked[id];
      } else if (t.hasAttribute('data-pti-porter')) {
        const id = t.getAttribute('data-pti-porter');
        state.sysPicks[id] = Object.assign({}, state.sysPicks[id], { porter: t.value });
        delete state.sysChecked[id];
      } else if (t.hasAttribute('data-pti-cloud-field')) {
        const field = t.getAttribute('data-pti-cloud-field');
        state.cloud[field] = t.value;
        render(el);
      }
    });
  }

  window.PORTAL_LABS.register('pti-studio', {
    title: 'Lab Arsitektur Sistem Bisnis, Cloud & BI Analytics',
    mount(el) {
      bindEvents(el);
      render(el);
    }
  });
})();
