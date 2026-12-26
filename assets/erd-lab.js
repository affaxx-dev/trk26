(function () {
  'use strict';

  const STORAGE_KEY = 'portal_ti1a_erd_lab_v1';

  const PRESETS = {
    gas: {
      label: 'Toko Gas & Air Mineral',
      entities: [
        {
          id: 'e1', name: 'PELANGGAN', x: 40, y: 50,
          attrs: [
            { sym: '#', name: 'id_pelanggan', type: 'NUMBER(6)' },
            { sym: '*', name: 'nama_pelanggan', type: 'VARCHAR2(60)' },
            { sym: '*', name: 'no_hp', type: 'VARCHAR2(15)' },
            { sym: 'o', name: 'alamat', type: 'VARCHAR2(150)' }
          ]
        },
        {
          id: 'e2', name: 'TRANSAKSI', x: 350, y: 50,
          attrs: [
            { sym: '#', name: 'id_transaksi', type: 'NUMBER(8)' },
            { sym: '*', name: 'tgl_transaksi', type: 'DATE' },
            { sym: '*', name: 'metode_bayar', type: 'VARCHAR2(20)' }
          ]
        },
        {
          id: 'e3', name: 'PRODUK', x: 350, y: 270,
          attrs: [
            { sym: '#', name: 'id_produk', type: 'NUMBER(6)' },
            { sym: '*', name: 'nama_produk', type: 'VARCHAR2(50)' },
            { sym: '*', name: 'harga_satuan', type: 'NUMBER(10,2)' },
            { sym: '*', name: 'stok', type: 'NUMBER(5)' }
          ]
        }
      ],
      rels: [
        { id: 'r1', from: 'e1', to: 'e2', verbAB: 'melakukan', verbBA: 'dilakukan oleh', optA: 'may', cardA: '1', optB: 'must', cardB: 'M' },
        { id: 'r2', from: 'e2', to: 'e3', verbAB: 'memuat', verbBA: 'tercatat pada', optA: 'must', cardA: 'M', optB: 'may', cardB: 'M' }
      ]
    },
    hr: {
      label: 'HR Oracle Academy',
      entities: [
        {
          id: 'e1', name: 'DEPARTMENT', x: 60, y: 90,
          attrs: [
            { sym: '#', name: 'department_id', type: 'NUMBER(4)' },
            { sym: '*', name: 'department_name', type: 'VARCHAR2(30)' },
            { sym: 'o', name: 'location_id', type: 'NUMBER(4)' }
          ]
        },
        {
          id: 'e2', name: 'EMPLOYEE', x: 400, y: 70,
          attrs: [
            { sym: '#', name: 'employee_id', type: 'NUMBER(6)' },
            { sym: '*', name: 'last_name', type: 'VARCHAR2(25)' },
            { sym: '*', name: 'hire_date', type: 'DATE' },
            { sym: '*', name: 'salary', type: 'NUMBER(8,2)' },
            { sym: 'o', name: 'commission_pct', type: 'NUMBER(2,2)' }
          ]
        }
      ],
      rels: [
        { id: 'r1', from: 'e1', to: 'e2', verbAB: 'memiliki', verbBA: 'bekerja di', optA: 'may', cardA: '1', optB: 'must', cardB: 'M' }
      ]
    },
    perpus: {
      label: 'Perpustakaan Kampus (M:M)',
      entities: [
        {
          id: 'e1', name: 'MAHASISWA', x: 55, y: 90,
          attrs: [
            { sym: '#', name: 'nim', type: 'VARCHAR2(15)' },
            { sym: '*', name: 'nama', type: 'VARCHAR2(60)' },
            { sym: '*', name: 'prodi', type: 'VARCHAR2(40)' }
          ]
        },
        {
          id: 'e2', name: 'BUKU', x: 410, y: 90,
          attrs: [
            { sym: '#', name: 'isbn', type: 'VARCHAR2(20)' },
            { sym: '*', name: 'judul', type: 'VARCHAR2(100)' },
            { sym: 'o', name: 'tahun_terbit', type: 'NUMBER(4)' }
          ]
        }
      ],
      rels: [
        { id: 'r1', from: 'e1', to: 'e2', verbAB: 'meminjam', verbBA: 'dipinjam oleh', optA: 'may', cardA: 'M', optB: 'may', cardB: 'M' }
      ]
    }
  };

  const VALID_SYMS = ['#', '*', 'o'];
  const VALID_OPTS = ['may', 'must'];
  const VALID_CARDS = ['1', 'M'];

  function clone(obj) { return JSON.parse(JSON.stringify(obj)); }

  function esc(s) {
    if (window.PortalSecurity && typeof window.PortalSecurity.esc === 'function') {
      return window.PortalSecurity.esc(s);
    }
    return String(s ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeText(s, maxLen) {
    if (window.PortalSecurity && typeof window.PortalSecurity.sanitizeText === 'function') {
      return window.PortalSecurity.sanitizeText(s, maxLen).replace(/[\r\n\t]+/g, ' ').trim();
    }
    return String(s ?? '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
  }

  function clampNum(n, min, max, fallback) {
    if (window.PortalSecurity && typeof window.PortalSecurity.clampNumber === 'function') {
      return window.PortalSecurity.clampNumber(n, min, max, fallback);
    }
    const v = Number(n);
    if (!Number.isFinite(v)) return fallback;
    return Math.min(max, Math.max(min, v));
  }

  function sanitizeState(raw) {
    if (window.PortalStorage && typeof window.PortalStorage.sanitizeErdState === 'function') {
      return window.PortalStorage.sanitizeErdState(raw);
    }
    return raw && Array.isArray(raw.entities) && Array.isArray(raw.rels) ? clone(raw) : clone(PRESETS.gas);
  }

  function uid(prefix) { return prefix + '_' + Math.random().toString(36).slice(2, 7); }

  let labState = loadLab();
  let selectedEntityId = labState.entities[0]?.id || null;
  let activeTab = 'erdish'; // 'erdish' | 'sql'

  function loadLab() {
    if (window.PortalStorage && typeof window.PortalStorage.loadErdState === 'function') {
      const loaded = window.PortalStorage.loadErdState(PRESETS.gas);
      if (loaded) return loaded;
    }
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = sanitizeState(JSON.parse(raw));
        if (parsed) return parsed;
      }
    } catch (_) {}
    return clone(PRESETS.gas);
  }

  function saveLab() {
    if (window.PortalStorage && typeof window.PortalStorage.saveErdState === 'function') {
      const saved = window.PortalStorage.saveErdState(labState);
      if (!saved) window.dispatchEvent(new Event('portal-erd-save-error'));
      return saved;
    }
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(labState)); } catch (_) {}
  }

  function getEntityDims(ent) {
    const w = 215;
    const h = 40 + Math.max(1, ent.attrs.length) * 22 + 12;
    return { w, h };
  }

  function getBoxAnchor(ent, targetX, targetY) {
    const { w, h } = getEntityDims(ent);
    const cx = ent.x + w / 2;
    const cy = ent.y + h / 2;
    const dx = targetX - cx;
    const dy = targetY - cy;
    if (dx === 0 && dy === 0) return { x: cx, y: cy, nx: 1, ny: 0 };
    const absDx = Math.abs(dx);
    const absDy = Math.abs(dy);
    const scaleX = (w / 2) / (absDx || 0.001);
    const scaleY = (h / 2) / (absDy || 0.001);
    const t = Math.min(scaleX, scaleY);
    const x = cx + dx * t;
    const y = cy + dy * t;
    let nx = 0, ny = 0;
    if (scaleX < scaleY) nx = dx > 0 ? 1 : -1;
    else ny = dy > 0 ? 1 : -1;
    return { x, y, nx, ny };
  }

  function buildCrowsFoot(ax, ay, nx, ny, isMany) {
    const px = -ny;
    const py = nx;
    const back = 14;
    const spread = 8;
    const bx = ax + nx * back;
    const by = ay + ny * back;
    if (isMany) {
      return `
        <line x1="${bx}" y1="${by}" x2="${ax + px * spread}" y2="${ay + py * spread}" stroke="currentColor" stroke-width="2" />
        <line x1="${bx}" y1="${by}" x2="${ax}" y2="${ay}" stroke="currentColor" stroke-width="2" />
        <line x1="${bx}" y1="${by}" x2="${ax - px * spread}" y2="${ay - py * spread}" stroke="currentColor" stroke-width="2" />
      `;
    }
    const barX = ax + nx * 9;
    const barY = ay + ny * 9;
    return `<line x1="${barX + px * 7}" y1="${barY + py * 7}" x2="${barX - px * 7}" y2="${barY - py * 7}" stroke="currentColor" stroke-width="2" />`;
  }

  function clipLabel(text, maxChars) {
    const s = String(text ?? '');
    return s.length > maxChars ? s.slice(0, maxChars - 1) + '…' : s;
  }

  function renderSvg() {
    const ents = labState.entities;
    const rels = labState.rels;

    const relSvg = rels.map(r => {
      const ea = ents.find(e => e.id === r.from);
      const eb = ents.find(e => e.id === r.to);
      if (!ea || !eb) return '';
      const da = getEntityDims(ea);
      const db = getEntityDims(eb);
      const cax = ea.x + da.w / 2, cay = ea.y + da.h / 2;
      const cbx = eb.x + db.w / 2, cby = eb.y + db.h / 2;
      const pA = getBoxAnchor(ea, cbx, cby);
      const pB = getBoxAnchor(eb, cax, cay);
      const mx = (pA.x + pB.x) / 2;
      const my = (pA.y + pB.y) / 2;
      const dashA = r.optA === 'may' ? 'stroke-dasharray="6,5"' : '';
      const dashB = r.optB === 'may' ? 'stroke-dasharray="6,5"' : '';
      const cA = r.cardA === 'M' ? 'M' : '1';
      const cB = r.cardB === 'M' ? 'M' : '1';

      return `
        <g class="erd-rel-group">
          <line x1="${pA.x}" y1="${pA.y}" x2="${mx}" y2="${my}" stroke="currentColor" stroke-width="2" ${dashA} />
          <line x1="${mx}" y1="${my}" x2="${pB.x}" y2="${pB.y}" stroke="currentColor" stroke-width="2" ${dashB} />
          ${buildCrowsFoot(pA.x, pA.y, pA.nx, pA.ny, cA === 'M')}
          ${buildCrowsFoot(pB.x, pB.y, pB.nx, pB.ny, cB === 'M')}
          <rect x="${mx - 58}" y="${my - 12}" width="116" height="22" rx="11" class="erd-rel-pill" />
          <text x="${mx}" y="${my + 3}" text-anchor="middle" class="erd-rel-label">${esc(clipLabel(r.verbAB, 16))} (${cA}:${cB})</text>
        </g>
      `;
    }).join('');

    const entSvg = ents.map(e => {
      const { w, h } = getEntityDims(e);
      const ex = clampNum(e.x, 0, 660, 40);
      const ey = clampNum(e.y, 0, 400, 40);
      const sel = e.id === selectedEntityId;
      const attrsSvg = e.attrs.map((a, idx) => {
        const y = 56 + idx * 22;
        const symColor = a.sym === '#' ? '#f59e0b' : a.sym === '*' ? '#ef4444' : '#64748b';
        return `
          <text x="12" y="${y}" class="erd-attr-sym" fill="${symColor}">${esc(a.sym)}</text>
          <text x="27" y="${y}" class="erd-attr-name"><title>${esc(a.name)}</title>${esc(clipLabel(a.name, 16))}</text>
          <text x="${w - 10}" y="${y}" text-anchor="end" class="erd-attr-type">${esc(clipLabel(a.type || '', 12))}</text>
        `;
      }).join('');

      return `
        <g class="erd-entity ${sel ? 'selected' : ''}" data-ent-id="${esc(e.id)}" transform="translate(${ex},${ey})">
          <rect width="${w}" height="${h}" rx="12" class="erd-box" />
          <path d="M0 12 Q0 0 12 0 L${w - 12} 0 Q${w} 0 ${w} 12 L${w} 34 L0 34 Z" class="erd-box-head" />
          <text x="${w / 2}" y="22" text-anchor="middle" class="erd-box-title"><title>${esc(e.name)}</title>${esc(clipLabel(e.name, 20))}</text>
          ${attrsSvg || `<text x="${w / 2}" y="56" text-anchor="middle" class="erd-attr-type">(belum ada atribut)</text>`}
        </g>
      `;
    }).join('');

    return `
      <svg id="erdCanvasSvg" class="erd-svg" viewBox="0 0 700 440" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="erdGrid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(148,163,184,0.18)" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#erdGrid)" />
        ${relSvg}
        ${entSvg}
      </svg>
    `;
  }

  function generateErdish() {
    if (!labState.rels.length) return ['Belum ada relasi. Tambahkan relasi di panel kanan untuk melihat kalimat ERDish otomatis.'];
    const lines = [];
    labState.rels.forEach(r => {
      const ea = labState.entities.find(e => e.id === r.from);
      const eb = labState.entities.find(e => e.id === r.to);
      if (!ea || !eb) return;
      const optATxt = r.optA === 'must' ? 'MUST BE' : 'MAY BE';
      const optBTxt = r.optB === 'must' ? 'MUST BE' : 'MAY BE';
      const cardBTxt = r.cardB === 'M' ? 'one or more' : 'one and only one';
      const cardATxt = r.cardA === 'M' ? 'one or more' : 'one and only one';
      lines.push(`Each ${ea.name} ${optATxt} ${r.verbAB} ${cardBTxt} ${eb.name}.`);
      lines.push(`Each ${eb.name} ${optBTxt} ${r.verbBA || 'terhubung ke'} ${cardATxt} ${ea.name}.`);
    });
    return lines;
  }

  function pluralize(name) {
    const clean = String(name || 'entity').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_');
    const safe = clean || 'entity';
    return safe.endsWith('s') ? safe : safe + 's';
  }

  function sanitizeSqlIdent(raw, fallback) {
    const clean = String(raw || '').trim().toLowerCase().replace(/[^a-z0-9_]+/g, '_').replace(/^_+|_+$/g, '');
    return clean || fallback || 'kolom';
  }

  function sanitizeSqlType(raw) {
    const clean = String(raw || 'VARCHAR2(50)').trim().toUpperCase().replace(/[^A-Z0-9(), ]+/g, '');
    return clean || 'VARCHAR2(50)';
  }

  function findUid(ent) {
    return ent.attrs.find(a => a.sym === '#') || ent.attrs[0] || { name: sanitizeSqlIdent(ent.name, 'entity') + '_id', type: 'NUMBER(6)' };
  }

  function generateSql() {
    if (!labState.entities.length) return '-- Tambahkan minimal 1 entitas untuk menghasilkan DDL Oracle SQL.';
    const fkMap = Object.create(null);
    const intersections = [];

    labState.rels.forEach(r => {
      const ea = labState.entities.find(e => e.id === r.from);
      const eb = labState.entities.find(e => e.id === r.to);
      if (!ea || !eb) return;
      const pkA = findUid(ea);
      const pkB = findUid(eb);
      const pkACol = sanitizeSqlIdent(pkA.name, 'id_a');
      const pkBCol = sanitizeSqlIdent(pkB.name, 'id_b');

      if (r.cardA === '1' && r.cardB === 'M') {
        (fkMap[eb.id] = fkMap[eb.id] || []).push({
          col: pkACol, type: sanitizeSqlType(pkA.type),
          refTable: pluralize(ea.name), refCol: pkACol,
          notNull: r.optB === 'must', unique: false
        });
      } else if (r.cardA === 'M' && r.cardB === '1') {
        (fkMap[ea.id] = fkMap[ea.id] || []).push({
          col: pkBCol, type: sanitizeSqlType(pkB.type),
          refTable: pluralize(eb.name), refCol: pkBCol,
          notNull: r.optA === 'must', unique: false
        });
      } else if (r.cardA === '1' && r.cardB === '1') {
        (fkMap[eb.id] = fkMap[eb.id] || []).push({
          col: pkACol, type: sanitizeSqlType(pkA.type),
          refTable: pluralize(ea.name), refCol: pkACol,
          notNull: r.optB === 'must', unique: true
        });
      } else {
        intersections.push({ ea, eb, pkA: { name: pkACol, type: sanitizeSqlType(pkA.type) }, pkB: { name: pkBCol, type: sanitizeSqlType(pkB.type) } });
      }
    });

    const blocks = [];
    blocks.push('-- Generated Oracle SQL DDL (Physical Mapping dari Lab ERD)');

    labState.entities.forEach(e => {
      const tname = pluralize(e.name);
      const lines = [];
      const pks = [];
      e.attrs.forEach(a => {
        const col = sanitizeSqlIdent(a.name, 'kolom');
        const nn = (a.sym === '#' || a.sym === '*') ? ' NOT NULL' : '';
        lines.push(`  ${col} ${sanitizeSqlType(a.type)}${nn}`);
        if (a.sym === '#') pks.push(col);
      });
      const fks = fkMap[e.id] || [];
      fks.forEach(f => {
        const exists = e.attrs.some(a => sanitizeSqlIdent(a.name, '') === f.col);
        if (!exists) {
          lines.push(`  ${f.col} ${f.type}${f.notNull ? ' NOT NULL' : ''}${f.unique ? ' UNIQUE' : ''}`);
        }
      });
      if (pks.length) {
        lines.push(`  CONSTRAINT ${tname}_pk PRIMARY KEY (${pks.join(', ')})`);
      }
      fks.forEach((f, idx) => {
        lines.push(`  CONSTRAINT ${tname}_fk${idx + 1} FOREIGN KEY (${f.col}) REFERENCES ${f.refTable}(${f.refCol})`);
      });
      blocks.push(`CREATE TABLE ${tname} (\n${lines.join(',\n')}\n);`);
    });

    intersections.forEach(it => {
      const tA = pluralize(it.ea.name);
      const tB = pluralize(it.eb.name);
      const tInt = `${sanitizeSqlIdent(it.ea.name, 'a')}_${sanitizeSqlIdent(it.eb.name, 'b')}`;
      blocks.push(
`-- Intersection Table untuk memecah relasi M:M (${sanitizeSqlIdent(it.ea.name, 'a').toUpperCase()} <-> ${sanitizeSqlIdent(it.eb.name, 'b').toUpperCase()})
CREATE TABLE ${tInt} (
  ${it.pkA.name} ${it.pkA.type} NOT NULL,
  ${it.pkB.name} ${it.pkB.type} NOT NULL,
  CONSTRAINT ${tInt}_pk PRIMARY KEY (${it.pkA.name}, ${it.pkB.name}),
  CONSTRAINT ${tInt}_fk1 FOREIGN KEY (${it.pkA.name}) REFERENCES ${tA}(${it.pkA.name}),
  CONSTRAINT ${tInt}_fk2 FOREIGN KEY (${it.pkB.name}) REFERENCES ${tB}(${it.pkB.name})
);`
      );
    });

    return blocks.join('\n\n');
  }

  function renderInspector() {
    const selEnt = labState.entities.find(e => e.id === selectedEntityId) || labState.entities[0];
    if (selEnt) selectedEntityId = selEnt.id;

    const entOpts = labState.entities.map(e => `<option value="${esc(e.id)}">${esc(e.name)}</option>`).join('');

    return `
      <div class="erd-panel-box">
        <h4>➕ Tambah Entitas Baru</h4>
        <div class="erd-row">
          <input id="erdNewEntName" class="erd-input" type="text" maxlength="40" placeholder="Nama entitas tunggal (misal: DOSEN)" />
          <button type="button" class="btn primary sm" data-erd-action="add-entity">Tambah</button>
        </div>
      </div>

      ${selEnt ? `
        <div class="erd-panel-box">
          <div class="erd-row-between">
            <h4>📦 Atribut: ${esc(selEnt.name)}</h4>
            <button type="button" class="btn sm" data-erd-action="delete-entity" data-ent-id="${esc(selEnt.id)}" title="Hapus entitas">🗑️ Hapus</button>
          </div>
          <div class="erd-attr-list">
            ${selEnt.attrs.map((a, idx) => `
              <div class="erd-attr-item">
                <span><strong class="erd-sym-badge">${esc(a.sym)}</strong> ${esc(a.name)} <small style="color:var(--muted)">(${esc(a.type)})</small></span>
                <button type="button" class="erd-x" data-erd-action="remove-attr" data-ent-id="${esc(selEnt.id)}" data-attr-idx="${idx}">×</button>
              </div>
            `).join('') || '<div style="font-size:12px;color:var(--muted);">Belum ada atribut.</div>'}
          </div>
          <div class="erd-attr-form">
            <select id="erdAttrSym" class="erd-input" style="max-width:74px;">
              <option value="#"># UID</option>
              <option value="*" selected>* Wajib</option>
              <option value="o">o Ops</option>
            </select>
            <input id="erdAttrName" class="erd-input" type="text" maxlength="40" placeholder="nama_atribut" />
            <input id="erdAttrType" class="erd-input" type="text" maxlength="30" value="VARCHAR2(50)" style="max-width:110px;" />
            <button type="button" class="btn primary sm" data-erd-action="add-attr" data-ent-id="${esc(selEnt.id)}">+</button>
          </div>
        </div>
      ` : ''}

      <div class="erd-panel-box">
        <h4>🔗 Tambah Relasi (Crow's Foot)</h4>
        ${labState.entities.length >= 2 ? `
          <div class="erd-rel-form">
            <div class="erd-row">
              <select id="erdRelFrom" class="erd-input">${entOpts}</select>
              <select id="erdRelTo" class="erd-input">${entOpts}</select>
            </div>
            <div class="erd-row">
              <select id="erdRelOptA" class="erd-input" title="Optionality dari Entitas 1">
                <option value="may">A: MAY BE (putus)</option>
                <option value="must">A: MUST BE (penuh)</option>
              </select>
              <select id="erdRelCard" class="erd-input" title="Kardinalitas">
                <option value="1:M" selected>1 : M (One to Many)</option>
                <option value="1:1">1 : 1 (One to One)</option>
                <option value="M:M">M : M (Many to Many)</option>
              </select>
            </div>
            <div class="erd-row">
              <select id="erdRelOptB" class="erd-input" title="Optionality dari Entitas 2">
                <option value="must" selected>B: MUST BE (penuh)</option>
                <option value="may">B: MAY BE (putus)</option>
              </select>
              <input id="erdRelVerb" class="erd-input" type="text" maxlength="40" placeholder="kata kerja (misal: memiliki)" />
            </div>
            <button type="button" class="btn primary sm" style="width:100%;" data-erd-action="add-rel">➕ Hubungkan Entitas</button>
          </div>
        ` : '<div style="font-size:12px;color:var(--muted);">Butuh minimal 2 entitas untuk membuat relasi.</div>'}

        ${labState.rels.length ? `
          <div class="erd-rel-list">
            ${labState.rels.map(r => {
              const ea = labState.entities.find(e => e.id === r.from)?.name || '?';
              const eb = labState.entities.find(e => e.id === r.to)?.name || '?';
              const cA = r.cardA === 'M' ? 'M' : '1';
              const cB = r.cardB === 'M' ? 'M' : '1';
              return `
                <div class="erd-attr-item">
                  <span><strong>${esc(ea)}</strong> ${cA}:${cB} <strong>${esc(eb)}</strong> (${esc(r.verbAB)})</span>
                  <button type="button" class="erd-x" data-erd-action="remove-rel" data-rel-id="${esc(r.id)}">×</button>
                </div>
              `;
            }).join('')}
          </div>
        ` : ''}
      </div>
    `;
  }

  function handleDelegatedClick(e) {
    const btn = e.target.closest('[data-erd-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-erd-action');
    if (action === 'load-preset') api.loadPreset(btn.getAttribute('data-preset'));
    else if (action === 'download-svg') api.downloadSvg();
    else if (action === 'clear-all') api.clearAll();
    else if (action === 'set-tab') api.setTab(btn.getAttribute('data-tab'));
    else if (action === 'add-entity') api.addEntity();
    else if (action === 'delete-entity') api.deleteEntity(btn.getAttribute('data-ent-id'));
    else if (action === 'add-attr') api.addAttr(btn.getAttribute('data-ent-id'));
    else if (action === 'remove-attr') api.removeAttr(btn.getAttribute('data-ent-id'), Number(btn.getAttribute('data-attr-idx')));
    else if (action === 'add-rel') api.addRel();
    else if (action === 'remove-rel') api.removeRel(btn.getAttribute('data-rel-id'));
  }

  function renderInto(mount) {
    const erdishLines = generateErdish();
    const sqlText = generateSql();

    mount.innerHTML = `
      <div class="erd-lab">
        <div class="erd-toolbar">
          <div class="topbar-group">
            <span style="font-size:12.5px;font-weight:700;color:var(--muted);">Preset Kasus:</span>
            ${Object.entries(PRESETS).map(([k, p]) => `<button type="button" class="btn sm" data-erd-action="load-preset" data-preset="${esc(k)}">${esc(p.label)}</button>`).join('')}
          </div>
          <div class="topbar-group">
            <button type="button" class="btn sm" data-erd-action="download-svg">⬇ Unduh SVG</button>
            <button type="button" class="btn sm" data-erd-action="clear-all">🧹 Kosongkan</button>
          </div>
        </div>

        <div class="erd-workspace">
          <div class="erd-canvas-wrap">
            <div class="erd-hint">💡 Klik kotak entitas untuk mengedit atributnya • Seret (drag) kotak bebas di kanvas • Garis putus = Optional (MAY BE), Garis penuh = Mandatory (MUST BE)</div>
            ${renderSvg()}
          </div>
          <div class="erd-inspector">
            ${renderInspector()}
          </div>
        </div>

        <div class="erd-output-box">
          <div class="erd-output-tabs">
            <button type="button" class="mode-btn ${activeTab === 'erdish' ? 'active' : ''}" data-erd-action="set-tab" data-tab="erdish">🗣️ Validasi ERDish Otomatis</button>
            <button type="button" class="mode-btn ${activeTab === 'sql' ? 'active' : ''}" data-erd-action="set-tab" data-tab="sql">⚡ Generate Oracle SQL DDL</button>
          </div>
          ${activeTab === 'erdish' ? `
            <ul class="erd-erdish-list">
              ${erdishLines.map(l => `<li>${esc(l)}</li>`).join('')}
            </ul>
          ` : `
            <div class="code-wrap" style="margin-top:8px;">
              <div class="code-bar">
                <span>Oracle SQL DDL — Hasil Physical Mapping</span>
                <button type="button" class="btn sm" data-action="copy-code">📋 Salin SQL</button>
              </div>
              <pre>${esc(sqlText)}</pre>
            </div>
          `}
        </div>
      </div>
    `;

    if (mount.getAttribute('data-erd-bound') !== '1') {
      mount.setAttribute('data-erd-bound', '1');
      mount.addEventListener('click', handleDelegatedClick);
    }

    attachDrag(mount);
  }

  function attachDrag(mount) {
    const svg = mount.querySelector('#erdCanvasSvg');
    if (!svg) return;
    let dragging = null;

    function getSvgCoords(evt) {
      const pt = svg.createSVGPoint();
      pt.x = evt.clientX;
      pt.y = evt.clientY;
      const ctm = svg.getScreenCTM();
      return ctm ? pt.matrixTransform(ctm.inverse()) : { x: evt.clientX, y: evt.clientY };
    }

    svg.addEventListener('pointerdown', e => {
      const g = e.target.closest('.erd-entity');
      if (!g) return;
      const id = g.getAttribute('data-ent-id');
      const ent = labState.entities.find(x => x.id === id);
      if (!ent) return;
      selectedEntityId = id;
      const p = getSvgCoords(e);
      dragging = { id, ent, offsetX: p.x - ent.x, offsetY: p.y - ent.y };
      try { svg.setPointerCapture(e.pointerId); } catch (_) {}
    });

    svg.addEventListener('pointermove', e => {
      if (!dragging) return;
      const p = getSvgCoords(e);
      const { w, h } = getEntityDims(dragging.ent);
      dragging.ent.x = Math.round(clampNum(p.x - dragging.offsetX, 8, Math.max(8, 700 - w - 8), 8));
      dragging.ent.y = Math.round(clampNum(p.y - dragging.offsetY, 8, Math.max(8, 440 - h - 8), 8));
      const wrap = mount.querySelector('.erd-canvas-wrap');
      const oldSvg = wrap && wrap.querySelector('#erdCanvasSvg');
      if (oldSvg) {
        const tmp = document.createElement('div');
        tmp.innerHTML = renderSvg();
        oldSvg.innerHTML = tmp.firstElementChild.innerHTML;
      }
    });

    svg.addEventListener('pointerup', e => {
      if (!dragging) return;
      try { svg.releasePointerCapture(e.pointerId); } catch (_) {}
      dragging = null;
      saveLab();
      mountAll();
    });
  }

  function mountAll() {
    document.querySelectorAll('.erd-lab-mount').forEach(el => renderInto(el));
  }

  const api = {
    mountAll,
    getState() {
      return sanitizeState(labState);
    },
    setState(nextState, persist = true) {
      const clean = sanitizeState(nextState);
      if (!clean || (persist && !window.PortalStorage.saveErdState(clean))) return false;
      labState = clean;
      selectedEntityId = labState.entities[0]?.id || null;
      mountAll();
      return true;
    },
    resetState() {
      labState = clone(PRESETS.gas);
      selectedEntityId = labState.entities[0]?.id || null;
      saveLab();
      mountAll();
    },
    loadPreset(key) {
      if (!key || !Object.prototype.hasOwnProperty.call(PRESETS, key)) return;
      labState = clone(PRESETS[key]);
      selectedEntityId = labState.entities[0]?.id || null;
      saveLab();
      mountAll();
    },
    clearAll() {
      labState = { label: 'Kanvas Kosong', entities: [], rels: [] };
      selectedEntityId = null;
      saveLab();
      mountAll();
    },
    setTab(t) {
      if (t !== 'erdish' && t !== 'sql') return;
      activeTab = t;
      mountAll();
    },
    addEntity() {
      if (labState.entities.length >= 40) return;
      const inp = document.getElementById('erdNewEntName');
      const raw = sanitizeText(inp?.value || '', 40).toUpperCase().replace(/\s+/g, '_');
      if (!raw) return;
      const id = uid('e');
      const idx = labState.entities.length;
      const colIdent = sanitizeSqlIdent(raw, 'entitas');
      labState.entities.push({
        id,
        name: raw,
        x: Math.round(clampNum(35 + (idx % 3) * 225, 0, 480, 35)),
        y: Math.round(clampNum(35 + Math.floor(idx / 3) * 180, 0, 320, 35)),
        attrs: [{ sym: '#', name: 'id_' + colIdent, type: 'NUMBER(6)' }]
      });
      selectedEntityId = id;
      saveLab();
      mountAll();
    },
    deleteEntity(id) {
      labState.entities = labState.entities.filter(e => e.id !== id);
      labState.rels = labState.rels.filter(r => r.from !== id && r.to !== id);
      selectedEntityId = labState.entities[0]?.id || null;
      saveLab();
      mountAll();
    },
    addAttr(entId) {
      const ent = labState.entities.find(e => e.id === entId);
      if (!ent || ent.attrs.length >= 30) return;
      const symRaw = document.getElementById('erdAttrSym')?.value || '*';
      const sym = VALID_SYMS.indexOf(symRaw) !== -1 ? symRaw : '*';
      const name = sanitizeText(document.getElementById('erdAttrName')?.value || '', 40).toLowerCase().replace(/\s+/g, '_');
      const type = sanitizeText(document.getElementById('erdAttrType')?.value || 'VARCHAR2(50)', 30).toUpperCase() || 'VARCHAR2(50)';
      if (!name) return;
      ent.attrs.push({ sym, name, type });
      saveLab();
      mountAll();
    },
    removeAttr(entId, idx) {
      const ent = labState.entities.find(e => e.id === entId);
      if (!ent || !Number.isInteger(idx) || idx < 0 || idx >= ent.attrs.length) return;
      ent.attrs.splice(idx, 1);
      saveLab();
      mountAll();
    },
    addRel() {
      if (labState.rels.length >= 80) return;
      const from = document.getElementById('erdRelFrom')?.value;
      const to = document.getElementById('erdRelTo')?.value;
      if (!from || !to || from === to) return;
      if (!labState.entities.some(e => e.id === from) || !labState.entities.some(e => e.id === to)) return;
      const optARaw = document.getElementById('erdRelOptA')?.value || 'may';
      const optBRaw = document.getElementById('erdRelOptB')?.value || 'must';
      const optA = VALID_OPTS.indexOf(optARaw) !== -1 ? optARaw : 'may';
      const optB = VALID_OPTS.indexOf(optBRaw) !== -1 ? optBRaw : 'must';
      const card = (document.getElementById('erdRelCard')?.value || '1:M').split(':');
      const cardA = VALID_CARDS.indexOf(card[0]) !== -1 ? card[0] : '1';
      const cardB = VALID_CARDS.indexOf(card[1]) !== -1 ? card[1] : 'M';
      const verbAB = sanitizeText(document.getElementById('erdRelVerb')?.value || 'terhubung dengan', 40) || 'terhubung dengan';
      labState.rels.push({
        id: uid('r'),
        from,
        to,
        verbAB,
        verbBA: 'dimiliki oleh',
        optA,
        optB,
        cardA,
        cardB
      });
      saveLab();
      mountAll();
    },
    removeRel(id) {
      labState.rels = labState.rels.filter(r => r.id !== id);
      saveLab();
      mountAll();
    },
    downloadSvg() {
      const svg = document.getElementById('erdCanvasSvg');
      if (!svg) return;
      const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'erd_praktik_ti.svg';
      a.rel = 'noopener';
      a.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

  window.ERDLab = api;
})();
