(function () {
  'use strict';

  const S = window.PortalSecurity;
  const esc = v => (S ? S.esc(v) : String(v ?? ''));

  const LOGIC_PRESETS = [
    { label: 'P ∧ Q', expr: 'P ∧ Q' },
    { label: 'P ∨ Q', expr: 'P ∨ Q' },
    { label: 'P ⊕ Q', expr: 'P ⊕ Q' },
    { label: 'P → Q', expr: 'P → Q' },
    { label: 'P ↔ Q', expr: 'P ↔ Q' },
    { label: 'De Morgan', expr: '¬(P ∧ Q) ↔ (¬P ∨ ¬Q)' },
    { label: '(P ∧ Q) → R', expr: '(P ∧ Q) → R' }
  ];

  const CIPHER_PRESETS = [
    { label: 'HALO (Caesar +3)', algo: 'caesar', mode: 'enc', text: 'HALO', shift: 3, key: 'CAMPUS', rails: 2 },
    { label: 'KAMPUS (Atbash)', algo: 'atbash', mode: 'enc', text: 'KAMPUS', shift: 3, key: 'CAMPUS', rails: 2 },
    { label: 'BELAJAR (Vigenère)', algo: 'vigenere', mode: 'enc', text: 'BELAJAR', shift: 3, key: 'CAMPUS', rails: 2 },
    { label: 'BELAJAR (Rail Fence 2)', algo: 'rail', mode: 'enc', text: 'BELAJAR', shift: 3, key: 'CAMPUS', rails: 2 }
  ];

  // Semarang 7 vertices & 11 weighted edges (km) from CATATAN_REVISI_PROYEK_GRAF_SEMARANG.md
  const NODES = {
    A: { name: 'Tembalang', x: 85, y: 295 },
    B: { name: 'Banyumanik', x: 205, y: 295 },
    C: { name: 'Jatingaleh', x: 185, y: 195 },
    D: { name: 'Simpang Lima', x: 355, y: 180 },
    E: { name: 'Tugumuda', x: 375, y: 52 },
    F: { name: 'Sam Poo Kong', x: 205, y: 92 },
    G: { name: 'Lawang Sewu', x: 470, y: 120 }
  };

  const EDGES = [
    { id: 'e1', u: 'A', v: 'B', w: 4.2 },
    { id: 'e2', u: 'A', v: 'C', w: 6.1 },
    { id: 'e3', u: 'B', v: 'C', w: 3.8 },
    { id: 'e4', u: 'B', v: 'D', w: 8.5 },
    { id: 'e5', u: 'C', v: 'F', w: 5.3 },
    { id: 'e6', u: 'F', v: 'E', w: 3.1 },
    { id: 'e7', u: 'D', v: 'E', w: 2.4 },
    { id: 'e8', u: 'E', v: 'G', w: 0.4 },
    { id: 'e9', u: 'D', v: 'G', w: 2.1 },
    { id: 'e10', u: 'F', v: 'G', w: 3.6 },
    { id: 'e11', u: 'C', v: 'D', w: 4.7 }
  ];

  const state = {
    tab: 'logic',
    expr: '¬(P ∧ Q) ↔ (¬P ∨ ¬Q)',
    algo: 'caesar',
    mode: 'enc',
    text: 'HALO',
    shift: 3,
    key: 'CAMPUS',
    rails: 2,
    startNode: 'A',
    endNode: 'G',
    graphAlgo: 'dijkstra'
  };

  // ================= PURE RECURSIVE-DESCENT LOGIC PARSER (NO EVAL) =================
  function tokenizeLogic(raw) {
    const src = String(raw || '')
      .replace(/<->|<=>/g, '↔')
      .replace(/->|=>/g, '→')
      .replace(/&&|\bAND\b/gi, '∧')
      .replace(/\|\||\bOR\b/gi, '∨')
      .replace(/\bXOR\b|\^/gi, '⊕')
      .replace(/!|~|\bNOT\b/gi, '¬');
    const tokens = [];
    for (let i = 0; i < src.length; i++) {
      const ch = src[i];
      if (/\s/.test(ch)) continue;
      if ('()¬∧∨⊕→↔'.includes(ch)) tokens.push({ type: ch, val: ch });
      else if (/[PQRS]/i.test(ch)) tokens.push({ type: 'VAR', val: ch.toUpperCase() });
      else return { ok: false, error: `Simbol tidak dikenal: "${ch}". Gunakan variabel P, Q, R, S dan operator ¬ ∧ ∨ ⊕ → ↔.` };
    }
    return { ok: true, tokens };
  }

  function compileLogic(raw) {
    const lex = tokenizeLogic(raw);
    if (!lex.ok) return lex;
    const tokens = lex.tokens;
    if (!tokens.length) return { ok: false, error: 'Masukkan ekspresi logika (misal P ∧ Q).' };
    let pos = 0;
    const vars = new Set();
    const peek = () => tokens[pos];
    const eat = () => tokens[pos++];

    function parseIff() {
      let left = parseImp();
      while (peek() && peek().type === '↔') {
        eat();
        const right = parseImp();
        const l = left;
        left = env => l(env) === right(env);
      }
      return left;
    }
    function parseImp() {
      let left = parseOr();
      if (peek() && peek().type === '→') {
        eat();
        const right = parseImp(); // right-associative
        const l = left;
        return env => (!l(env)) || right(env);
      }
      return left;
    }
    function parseOr() {
      let left = parseAnd();
      while (peek() && (peek().type === '∨' || peek().type === '⊕')) {
        const op = eat().type;
        const right = parseAnd();
        const l = left;
        left = op === '∨' ? (env => l(env) || right(env)) : (env => l(env) !== right(env));
      }
      return left;
    }
    function parseAnd() {
      let left = parseNot();
      while (peek() && peek().type === '∧') {
        eat();
        const right = parseNot();
        const l = left;
        left = env => l(env) && right(env);
      }
      return left;
    }
    function parseNot() {
      if (peek() && peek().type === '¬') {
        eat();
        const sub = parseNot();
        return env => !sub(env);
      }
      return parseAtom();
    }
    function parseAtom() {
      const tok = peek();
      if (!tok) throw new Error('Ekspresi belum lengkap.');
      if (tok.type === 'VAR') {
        eat();
        vars.add(tok.val);
        return env => Boolean(env[tok.val]);
      }
      if (tok.type === '(') {
        eat();
        const inner = parseIff();
        if (!peek() || peek().type !== ')') throw new Error('Tanda kurung tutup ")" kurang.');
        eat();
        return inner;
      }
      throw new Error(`Token tak terduga: "${tok.val}".`);
    }

    try {
      const fn = parseIff();
      if (pos !== tokens.length) throw new Error(`Sisa token tidak valid mulai "${tokens[pos].val}".`);
      const varList = Array.from(vars).sort();
      return { ok: true, fn, vars: varList };
    } catch (err) {
      return { ok: false, error: err.message };
    }
  }

  function renderLogicTab() {
    const res = compileLogic(state.expr);
    let body = '';
    if (!res.ok) {
      body = `<div class="import-error">${esc(res.error)}</div>`;
    } else {
      const n = res.vars.length;
      const total = 1 << n;
      const rows = [];
      let trueCount = 0;
      for (let mask = total - 1; mask >= 0; mask--) {
        const env = {};
        for (let i = 0; i < n; i++) env[res.vars[i]] = Boolean((mask >> (n - 1 - i)) & 1);
        const val = Boolean(res.fn(env));
        if (val) trueCount++;
        rows.push({ env, val });
      }
      const badgeCls = trueCount === total ? 'pass' : (trueCount === 0 ? 'fail' : 'warn');
      body = `
        <div class="plab-status-bar">
          <span>Jumlah baris: <strong>${total}</strong> (2<sup>${n}</sup>)</span>
          <span class="plab-contrast-badge ${badgeCls}">${trueCount === total ? 'TAUTOLOGI (Selalu Benar)' : (trueCount === 0 ? 'KONTRADIKSI (Selalu Salah)' : 'KONTINGENSI (Campuran T/F)')}</span>
        </div>
        <div style="overflow-x:auto;">
          <table class="plab-truth-table">
            <thead><tr>${res.vars.map(v => `<th>${esc(v)}</th>`).join('')}<th>${esc(state.expr)}</th></tr></thead>
            <tbody>
              ${rows.map(r => `<tr>${res.vars.map(v => `<td>${r.env[v] ? 'T' : 'F'}</td>`).join('')}<td style="font-weight:800;color:${r.val ? 'var(--success)' : 'var(--danger)'};">${r.val ? 'T' : 'F'}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
    return `
      <div class="plab-presets">
        ${LOGIC_PRESETS.map((p, i) => `<button type="button" class="plab-chip-btn ${state.expr === p.expr ? 'active' : ''}" data-md-logic-preset="${i}">${esc(p.label)}</button>`).join('')}
      </div>
      <div class="plab-toolbar">
        <input class="plab-input plab-mono" style="flex:1;min-width:190px;" type="text" data-md-expr value="${esc(state.expr)}" placeholder="Mis. ¬(P ∧ Q) ↔ (¬P ∨ ¬Q)" aria-label="Ekspresi logika" />
        ${['¬', '∧', '∨', '⊕', '→', '↔', '(', ')'].map(op => `<button type="button" class="plab-chip-btn plab-mono" data-md-op="${op}">${op}</button>`).join('')}
      </div>
      ${body}
    `;
  }

  // ================= 4-CIPHER SIMULATOR (M9 & M10) =================
  function computeCipher() {
    const cleanText = String(state.text || '').toUpperCase().slice(0, 60);
    const enc = state.mode === 'enc';
    const steps = [];
    let result = '';
    let railGrid = null;

    if (state.algo === 'caesar') {
      const k = ((Number(state.shift) || 0) % 26 + 26) % 26;
      const delta = enc ? k : (26 - k) % 26;
      for (const ch of cleanText) {
        if (ch >= 'A' && ch <= 'Z') {
          const p = ch.charCodeAt(0) - 65;
          const c = (p + delta) % 26;
          const out = String.fromCharCode(c + 65);
          result += out;
          steps.push({ src: ch, meta: `${p}${enc ? '+' : '-'}${k} mod 26`, dst: out });
        } else {
          result += ch;
          steps.push({ src: ch, meta: 'tetap', dst: ch });
        }
      }
    } else if (state.algo === 'atbash') {
      for (const ch of cleanText) {
        if (ch >= 'A' && ch <= 'Z') {
          const p = ch.charCodeAt(0) - 65;
          const c = 25 - p;
          const out = String.fromCharCode(c + 65);
          result += out;
          steps.push({ src: ch, meta: `25-${p}=${c}`, dst: out });
        } else {
          result += ch;
          steps.push({ src: ch, meta: 'tetap', dst: ch });
        }
      }
    } else if (state.algo === 'vigenere') {
      const cleanKey = String(state.key || 'A').toUpperCase().replace(/[^A-Z]/g, '') || 'A';
      let ki = 0;
      for (const ch of cleanText) {
        if (ch >= 'A' && ch <= 'Z') {
          const p = ch.charCodeAt(0) - 65;
          const kch = cleanKey[ki % cleanKey.length];
          const kv = kch.charCodeAt(0) - 65;
          const c = enc ? (p + kv) % 26 : (p - kv + 26) % 26;
          const out = String.fromCharCode(c + 65);
          result += out;
          steps.push({ src: ch, meta: `k:${kch}(${kv})`, dst: out });
          ki++;
        } else {
          result += ch;
          steps.push({ src: ch, meta: 'tetap', dst: ch });
        }
      }
    } else if (state.algo === 'rail') {
      const rails = Math.max(2, Math.min(5, Number(state.rails) || 2));
      const letters = cleanText.replace(/\s+/g, '');
      const len = letters.length;
      if (!len) return { result: '', steps: [], railGrid: null };
      const grid = Array.from({ length: rails }, () => Array(len).fill(''));
      let r = 0, dir = 1;
      const pattern = [];
      for (let i = 0; i < len; i++) {
        pattern.push(r);
        if (r === 0) dir = 1;
        else if (r === rails - 1) dir = -1;
        r += dir;
      }
      if (enc) {
        for (let i = 0; i < len; i++) grid[pattern[i]][i] = letters[i];
        result = grid.map(row => row.join('')).join('');
      } else {
        let idx = 0;
        for (let rr = 0; rr < rails; rr++) {
          for (let cc = 0; cc < len; cc++) {
            if (pattern[cc] === rr) grid[rr][cc] = letters[idx++] || '';
          }
        }
        result = pattern.map((pr, i) => grid[pr][i]).join('');
      }
      railGrid = { rails, len, grid };
    }
    return { result, steps, railGrid };
  }

  function renderCipherTab() {
    const out = computeCipher();
    return `
      <div class="plab-presets">
        ${CIPHER_PRESETS.map((p, i) => `<button type="button" class="plab-chip-btn" data-md-cipher-preset="${i}">${esc(p.label)}</button>`).join('')}
      </div>
      <div class="plab-toolbar">
        <select class="plab-select" data-md-algo aria-label="Pilih algoritma cipher">
          <option value="caesar" ${state.algo === 'caesar' ? 'selected' : ''}>Caesar Cipher (M9)</option>
          <option value="atbash" ${state.algo === 'atbash' ? 'selected' : ''}>Atbash Cipher (M10)</option>
          <option value="vigenere" ${state.algo === 'vigenere' ? 'selected' : ''}>Vigenère Cipher (M10)</option>
          <option value="rail" ${state.algo === 'rail' ? 'selected' : ''}>Rail Fence Transposisi (M10)</option>
        </select>
        <select class="plab-select" data-md-mode aria-label="Mode enkripsi atau dekripsi">
          <option value="enc" ${state.mode === 'enc' ? 'selected' : ''}>🔒 Enkripsi</option>
          <option value="dec" ${state.mode === 'dec' ? 'selected' : ''}>🔓 Dekripsi</option>
        </select>
        <input class="plab-input plab-mono" type="text" data-md-text value="${esc(state.text)}" placeholder="Teks pesan" style="flex:1;min-width:150px;" aria-label="Teks input cipher" />
        ${state.algo === 'caesar' ? `<input class="plab-input plab-mono" type="number" min="0" max="25" data-md-shift value="${state.shift}" style="width:74px;" title="Pergeseran" aria-label="Shift Caesar" />` : ''}
        ${state.algo === 'vigenere' ? `<input class="plab-input plab-mono" type="text" data-md-key value="${esc(state.key)}" placeholder="Kunci huruf" style="width:120px;" aria-label="Kunci Vigenere" />` : ''}
        ${state.algo === 'rail' ? `<input class="plab-input plab-mono" type="number" min="2" max="5" data-md-rails value="${state.rails}" style="width:74px;" title="Jumlah rail" aria-label="Jumlah rail" />` : ''}
      </div>
      <div class="plab-panel">
        <h4><span>Hasil ${state.mode === 'enc' ? 'Ciphertext' : 'Plaintext'}</span><span class="status-chip ok plab-mono" style="font-size:14px;">${esc(out.result || '-')}</span></h4>
        ${out.railGrid ? `
          <div class="plab-rail-grid" style="grid-template-columns:repeat(${out.railGrid.len}, 26px);">
            ${out.railGrid.grid.map(row => row.map(cell => `<div class="plab-rail-cell ${cell ? 'filled' : ''}">${esc(cell || '·')}</div>`).join('')).join('')}
          </div>
          <div style="font-size:12px;color:var(--muted);">Rail Fence membaca karakter secara baris per baris dari pola zigzag ${out.railGrid.rails} rel.</div>
        ` : `
          <div class="plab-cipher-strip">
            ${out.steps.slice(0, 24).map(st => `<div class="plab-cipher-cell"><span>${esc(st.src)}</span><strong>${esc(st.dst)}</strong><span style="font-size:9.5px;color:var(--muted);">${esc(st.meta)}</span></div>`).join('')}
          </div>
        `}
      </div>
    `;
  }

  // ================= SEMARANG GRAPH VISUALIZER (M12) =================
  function buildAdj() {
    const adj = {};
    Object.keys(NODES).forEach(k => adj[k] = []);
    EDGES.forEach(e => {
      adj[e.u].push({ to: e.v, w: e.w, id: e.id });
      adj[e.v].push({ to: e.u, w: e.w, id: e.id });
    });
    Object.keys(adj).forEach(k => adj[k].sort((a, b) => a.to.localeCompare(b.to)));
    return adj;
  }

  function runGraphAlgo(start, goal, algo) {
    const adj = buildAdj();
    if (start === goal) return { path: [start], visited: [start], totalKm: 0 };

    if (algo === 'bfs') {
      const q = [[start]];
      const seen = new Set([start]);
      const visited = [start];
      while (q.length) {
        const path = q.shift();
        const cur = path[path.length - 1];
        if (cur === goal) return { path, visited, totalKm: pathWeight(path) };
        for (const nb of adj[cur]) {
          if (!seen.has(nb.to)) {
            seen.add(nb.to);
            visited.push(nb.to);
            q.push([...path, nb.to]);
          }
        }
      }
    } else if (algo === 'dfs') {
      const stack = [[start]];
      const seen = new Set();
      const visited = [];
      while (stack.length) {
        const path = stack.pop();
        const cur = path[path.length - 1];
        if (seen.has(cur)) continue;
        seen.add(cur);
        visited.push(cur);
        if (cur === goal) return { path, visited, totalKm: pathWeight(path) };
        const nbs = [...adj[cur]].reverse();
        for (const nb of nbs) {
          if (!seen.has(nb.to)) stack.push([...path, nb.to]);
        }
      }
    } else {
      const dist = {};
      const prev = {};
      const unvisited = new Set(Object.keys(NODES));
      const visited = [];
      Object.keys(NODES).forEach(k => dist[k] = Infinity);
      dist[start] = 0;
      while (unvisited.size) {
        let u = null;
        for (const k of unvisited) {
          if (u === null || dist[k] < dist[u]) u = k;
        }
        if (u === null || dist[u] === Infinity) break;
        unvisited.delete(u);
        visited.push(u);
        if (u === goal) break;
        for (const nb of adj[u]) {
          if (!unvisited.has(nb.to)) continue;
          const alt = Number((dist[u] + nb.w).toFixed(2));
          if (alt < dist[nb.to]) { dist[nb.to] = alt; prev[nb.to] = u; }
        }
      }
      const path = [];
      let cur = goal;
      while (cur) { path.unshift(cur); cur = prev[cur]; }
      return { path, visited, totalKm: dist[goal] };
    }
    return { path: [], visited: [], totalKm: 0 };
  }

  function pathWeight(path) {
    let sum = 0;
    for (let i = 0; i < path.length - 1; i++) {
      const e = EDGES.find(ed => (ed.u === path[i] && ed.v === path[i + 1]) || (ed.u === path[i + 1] && ed.v === path[i]));
      if (e) sum += e.w;
    }
    return Number(sum.toFixed(1));
  }

  function renderGraphTab() {
    const res = runGraphAlgo(state.startNode, state.endNode, state.graphAlgo);
    const activeEdges = new Set();
    for (let i = 0; i < res.path.length - 1; i++) {
      const a = res.path[i], b = res.path[i + 1];
      activeEdges.add(`${a}-${b}`);
      activeEdges.add(`${b}-${a}`);
    }
    const isLocal = S && S.isLocalFileContext();
    const grafHref = isLocal && S ? S.safeRelPath('../Mata Kuliah/Matematika Diskrit/Graph_Route_Explorer_Semarang.html') : '';
    const treeHref = isLocal && S ? S.safeRelPath('../Mata Kuliah/Matematika Diskrit/Tugas/Tree/tree_lab_polines_v2.html') : '';

    return `
      <div class="plab-toolbar">
        <label style="font-size:12.5px;font-weight:700;">Asal:
          <select class="plab-select" data-md-start style="margin-left:4px;">
            ${Object.keys(NODES).map(k => `<option value="${k}" ${state.startNode === k ? 'selected' : ''}>${k} (${esc(NODES[k].name)})</option>`).join('')}
          </select>
        </label>
        <label style="font-size:12.5px;font-weight:700;">Tujuan:
          <select class="plab-select" data-md-end style="margin-left:4px;">
            ${Object.keys(NODES).map(k => `<option value="${k}" ${state.endNode === k ? 'selected' : ''}>${k} (${esc(NODES[k].name)})</option>`).join('')}
          </select>
        </label>
        <select class="plab-select" data-md-galgo aria-label="Algoritma graf">
          <option value="dijkstra" ${state.graphAlgo === 'dijkstra' ? 'selected' : ''}>Dijkstra (Jarak Terpendek km)</option>
          <option value="bfs" ${state.graphAlgo === 'bfs' ? 'selected' : ''}>BFS (Sedikit Sisi)</option>
          <option value="dfs" ${state.graphAlgo === 'dfs' ? 'selected' : ''}>DFS (Telusur Mendalam)</option>
        </select>
      </div>
      <div class="plab-grid asymmetric">
        <svg class="plab-graph-svg" viewBox="0 0 555 350" aria-label="Graf rute Kota Semarang 7 simpul 11 sisi">
          ${EDGES.map(e => {
            const p1 = NODES[e.u], p2 = NODES[e.v];
            const hit = activeEdges.has(`${e.u}-${e.v}`);
            const mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
            const lx = e.id === 'e10' ? mx - 22 : mx;
            const ly = e.id === 'e10' ? my + 12 : my;
            return `
              <line x1="${p1.x}" y1="${p1.y}" x2="${p2.x}" y2="${p2.y}" stroke="${hit ? 'var(--success)' : 'var(--border)'}" stroke-width="${hit ? 5 : 2.5}" />
              <rect x="${lx - 18}" y="${ly - 9}" width="36" height="18" rx="6" fill="var(--surface)" stroke="${hit ? 'var(--success)' : 'var(--border)'}" stroke-width="1" />
              <text x="${lx}" y="${ly + 4}" text-anchor="middle" fill="${hit ? 'var(--success)' : 'var(--muted)'}" font-size="10.5" font-weight="700">${e.w}</text>
            `;
          }).join('')}
          ${Object.keys(NODES).map(k => {
            const n = NODES[k];
            const inPath = res.path.includes(k);
            const isEnd = k === state.startNode || k === state.endNode;
            return `
              <circle cx="${n.x}" cy="${n.y}" r="${isEnd ? 21 : 18}" fill="${isEnd ? 'var(--primary)' : (inPath ? 'var(--success)' : 'var(--surface-2)')}" stroke="${isEnd ? 'var(--primary)' : (inPath ? 'var(--success)' : 'var(--text)')}" stroke-width="2.5" />
              <text x="${n.x}" y="${n.y + 5}" text-anchor="middle" fill="${inPath || isEnd ? '#fff' : 'var(--text)'}" font-size="13.5" font-weight="800">${k}</text>
              <text x="${n.x}" y="${n.y + 34}" text-anchor="middle" fill="var(--text)" font-size="11" font-weight="700">${esc(n.name)}</text>
            `;
          }).join('')}
        </svg>
        <div class="plab-panel">
          <h4><span>📍 Hasil Rute (${esc(state.graphAlgo.toUpperCase())})</span></h4>
          <div class="plab-status-bar">
            <span>Jalur: <strong class="plab-mono">${esc(res.path.join(' → '))}</strong></span>
          </div>
          <div class="plab-status-bar">
            <span>Total jarak: <strong>${res.totalKm.toFixed(1)} km</strong></span>
            <span>Jumlah sisi: <strong>${Math.max(0, res.path.length - 1)}</strong></span>
          </div>
          <div class="note-bar" style="margin-top:0;"><strong>Urutan kunjungan simpul:</strong> <span class="plab-mono">${esc(res.visited.join(' → '))}</span></div>
          ${isLocal && grafHref && treeHref ? `
            <div class="plab-toolbar" style="margin-top:4px;">
              <a class="btn soft sm" href="${esc(grafHref)}" target="_blank" rel="noopener noreferrer">🗺️ Buka Graph Explorer Lengkap</a>
              <a class="btn soft sm" href="${esc(treeHref)}" target="_blank" rel="noopener noreferrer">🌳 Buka Tree LCA Lab</a>
            </div>
          ` : `
            <div class="source-cloud-note">Aplikasi mandiri <em>Graph_Route_Explorer_Semarang.html</em> dan <em>tree_lab_polines_v2.html</em> tersedia saat membuka portal secara lokal (<code>file://</code>).</div>
          `}
        </div>
      </div>
    `;
  }

  function render(el) {
    el.innerHTML = `
      <div class="plab-shell">
        <div class="plab-tabs">
          <button type="button" class="plab-tab ${state.tab === 'logic' ? 'active' : ''}" data-md-tab="logic">⊨ Tabel Kebenaran</button>
          <button type="button" class="plab-tab ${state.tab === 'cipher' ? 'active' : ''}" data-md-tab="cipher">🔐 4 Cipher (M9–M10)</button>
          <button type="button" class="plab-tab ${state.tab === 'graph' ? 'active' : ''}" data-md-tab="graph">🗺️ Graf Semarang (M12)</button>
        </div>
        ${state.tab === 'logic' ? renderLogicTab() : (state.tab === 'cipher' ? renderCipherTab() : renderGraphTab())}
      </div>
    `;
  }

  function bindEvents(el) {
    if (el.__plabBound) return;
    el.__plabBound = true;

    el.addEventListener('click', e => {
      const btn = e.target.closest('button');
      if (!btn || !el.contains(btn)) return;
      if (btn.hasAttribute('data-md-tab')) {
        state.tab = btn.getAttribute('data-md-tab');
        render(el);
      } else if (btn.hasAttribute('data-md-logic-preset')) {
        const p = LOGIC_PRESETS[Number(btn.getAttribute('data-md-logic-preset'))];
        if (p) { state.expr = p.expr; render(el); }
      } else if (btn.hasAttribute('data-md-op')) {
        state.expr += (state.expr && !state.expr.endsWith(' ') && !state.expr.endsWith('(') ? ' ' : '') + btn.getAttribute('data-md-op');
        render(el);
      } else if (btn.hasAttribute('data-md-cipher-preset')) {
        const p = CIPHER_PRESETS[Number(btn.getAttribute('data-md-cipher-preset'))];
        if (p) {
          state.algo = p.algo; state.mode = p.mode; state.text = p.text;
          state.shift = p.shift; state.key = p.key; state.rails = p.rails;
          render(el);
        }
      }
    });

    el.addEventListener('input', e => {
      const t = e.target;
      const keepFocus = (attr) => {
        const pos = t.selectionStart;
        render(el);
        const ni = el.querySelector(`[${attr}]`);
        if (ni) { ni.focus(); try { ni.setSelectionRange(pos, pos); } catch {} }
      };
      if (t.hasAttribute('data-md-expr')) { state.expr = t.value; keepFocus('data-md-expr'); }
      else if (t.hasAttribute('data-md-text')) { state.text = t.value; keepFocus('data-md-text'); }
      else if (t.hasAttribute('data-md-key')) { state.key = t.value; keepFocus('data-md-key'); }
      else if (t.hasAttribute('data-md-shift')) { state.shift = Number(t.value) || 0; render(el); }
      else if (t.hasAttribute('data-md-rails')) { state.rails = Number(t.value) || 2; render(el); }
    });

    el.addEventListener('change', e => {
      const t = e.target;
      if (t.hasAttribute('data-md-algo')) { state.algo = t.value; render(el); }
      else if (t.hasAttribute('data-md-mode')) { state.mode = t.value; render(el); }
      else if (t.hasAttribute('data-md-start')) { state.startNode = t.value; render(el); }
      else if (t.hasAttribute('data-md-end')) { state.endNode = t.value; render(el); }
      else if (t.hasAttribute('data-md-galgo')) { state.graphAlgo = t.value; render(el); }
    });
  }

  window.PORTAL_LABS.register('matdis-studio', {
    title: 'Lab Logika, Kriptografi & Graf Semarang',
    mount(el) {
      bindEvents(el);
      render(el);
    }
  });
})();
