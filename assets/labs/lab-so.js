(function () {
  'use strict';

  const esc = v => (window.PortalSecurity ? window.PortalSecurity.esc(v) : String(v ?? ''));

  const state = {
    tab: 'chmod',
    chmod: { u: 7, g: 5, o: 5, isDir: false, owner: 'user001', group: 'employee', name: 'skrip_ti.sh' },
    cwd: '/home/ti',
    history: [
      { kind: 'info', text: 'Selamat datang di Linux Sandbox TI (simulasi offline in-memory).' },
      { kind: 'info', text: 'Ketik "help" untuk daftar perintah, atau klik salah satu perintah contoh di bawah.' }
    ],
    cmdInput: '',
    challengesDone: {},
    fs: null
  };

  function makeInitialFs() {
    const now = 'Des 22 09:00';
    return {
      '/': { type: 'dir', mode: 0o755, owner: 'root', group: 'root', mtime: now },
      '/home': { type: 'dir', mode: 0o755, owner: 'root', group: 'root', mtime: now },
      '/home/ti': { type: 'dir', mode: 0o755, owner: 'ti', group: 'ti', mtime: now },
      '/home/ti/baru.txt': { type: 'file', mode: 0o644, owner: 'ti', group: 'ti', mtime: now, content: 'zebra\napel\nmangga\napel\njeruk' },
      '/home/ti/catatan.txt': { type: 'file', mode: 0o644, owner: 'ti', group: 'ti', mtime: now, content: 'Praktikum Linux TI\nSSH menggunakan port 22\nApache menyimpan web di /var/www/html\nPermission 755 untuk direktori dan skrip' },
      '/home/ti/nilai.txt': { type: 'file', mode: 0o644, owner: 'ti', group: 'ti', mtime: now, content: 'Budi:82:Lulus\nSiti:91:Lulus\nAndi:65:Tidak Lulus\nRina:78:Lulus' },
      '/home/ti/.bashrc': { type: 'file', mode: 0o644, owner: 'ti', group: 'ti', mtime: now, content: '# Konfigurasi Bash pengguna\nexport LANG=id_ID.UTF-8' },
      '/var': { type: 'dir', mode: 0o755, owner: 'root', group: 'root', mtime: now },
      '/var/public': { type: 'dir', mode: 0o755, owner: 'root', group: 'root', mtime: now },
      '/var/www': { type: 'dir', mode: 0o755, owner: 'root', group: 'root', mtime: now },
      '/var/www/html': { type: 'dir', mode: 0o755, owner: 'www-data', group: 'www-data', mtime: now },
      '/var/www/html/index.html': { type: 'file', mode: 0o644, owner: 'www-data', group: 'www-data', mtime: now, content: '<h1>Halo dari Apache2 TI</h1>' },
      '/etc': { type: 'dir', mode: 0o755, owner: 'root', group: 'root', mtime: now },
      '/etc/passwd': { type: 'file', mode: 0o644, owner: 'root', group: 'root', mtime: now, content: 'root:x:0:0:root:/root:/bin/bash\nti:x:1000:1000:Mahasiswa TI:/home/ti:/bin/bash\nuser001:x:1001:1001:Akun Uji 1:/home/user001:/bin/bash\nwww-data:x:33:33:www-data:/var/www:/usr/sbin/nologin' }
    };
  }

  state.fs = makeInitialFs();

  const CHALLENGES = [
    { id: 'c1', label: 'Buat folder bernama "lab_so" di direktori aktif (mkdir lab_so)', check: () => state.fs['/home/ti/lab_so']?.type === 'dir' },
    { id: 'c2', label: 'Set izin /var/public menjadi 777 sesuai skenario UTS (chmod 777 /var/public)', check: () => state.fs['/var/public'] && (state.fs['/var/public'].mode & 0o777) === 0o777 },
    { id: 'c3', label: 'Redirect teks ke file "halo.txt" (echo Halo Linux > halo.txt)', check: () => state.fs['/home/ti/halo.txt']?.type === 'file' && state.fs['/home/ti/halo.txt'].content.trim().length > 0 },
    { id: 'c4', label: 'Gunakan pipeline untuk menyaring "Lulus" dari nilai.txt (grep / |)', check: cmd => cmd.includes('|') && cmd.includes('grep') && cmd.includes('nilai.txt') },
    { id: 'c5', label: 'Urutkan & hapus duplikat baru.txt (sort baru.txt | uniq)', check: cmd => cmd.includes('sort') && cmd.includes('uniq') && cmd.includes('baru.txt') }
  ];

  const CHMOD_PRESETS = [
    { label: '755 (Skrip / Dir)', u: 7, g: 5, o: 5, isDir: false, name: 'skrip_ti.sh' },
    { label: '644 (File Biasa)', u: 6, g: 4, o: 4, isDir: false, name: 'index.html' },
    { label: '777 (/var/public)', u: 7, g: 7, o: 7, isDir: true, name: 'public' },
    { label: '750 (Grup Terbatas)', u: 7, g: 5, o: 0, isDir: true, name: 'proyek_tim' },
    { label: '600 (Privat / SSH Key)', u: 6, g: 0, o: 0, isDir: false, name: 'id_ed25519' }
  ];

  function bitsToStr(n) {
    return (n & 4 ? 'r' : '-') + (n & 2 ? 'w' : '-') + (n & 1 ? 'x' : '-');
  }

  function bitsToSym(n) {
    let s = '';
    if (n & 4) s += 'r';
    if (n & 2) s += 'w';
    if (n & 1) s += 'x';
    return s || '-';
  }

  function modeToRwx(mode, isDir) {
    const u = (mode >> 6) & 7;
    const g = (mode >> 3) & 7;
    const o = mode & 7;
    return (isDir ? 'd' : '-') + bitsToStr(u) + bitsToStr(g) + bitsToStr(o);
  }

  function resolvePath(raw) {
    if (!raw || raw === '.') return state.cwd;
    if (raw === '~') return '/home/ti';
    let target = raw.startsWith('/') ? raw : (state.cwd === '/' ? '/' + raw : state.cwd + '/' + raw);
    if (raw.startsWith('~/')) target = '/home/ti/' + raw.slice(2);
    const parts = target.split('/').filter(Boolean);
    const stack = [];
    for (const p of parts) {
      if (p === '.') continue;
      if (p === '..') stack.pop();
      else stack.push(p);
    }
    return '/' + stack.join('/');
  }

  function parentDir(p) {
    if (p === '/') return '/';
    const idx = p.lastIndexOf('/');
    return idx <= 0 ? '/' : p.slice(0, idx);
  }

  function baseName(p) {
    if (p === '/') return '/';
    return p.slice(p.lastIndexOf('/') + 1);
  }

  function listChildren(dirPath) {
    const prefix = dirPath === '/' ? '/' : dirPath + '/';
    const names = [];
    Object.keys(state.fs).forEach(k => {
      if (!k.startsWith(prefix) || k === dirPath) return;
      const rest = k.slice(prefix.length);
      if (!rest.includes('/')) names.push(rest);
    });
    return names.sort();
  }

  function tokenize(str) {
    const tokens = [];
    const re = /"([^"]*)"|'([^']*)'|(\S+)/g;
    let m;
    while ((m = re.exec(str)) !== null) {
      tokens.push(m[1] !== undefined ? m[1] : (m[2] !== undefined ? m[2] : m[3]));
    }
    return tokens;
  }

  function splitPipeline(line) {
    const parts = [];
    let cur = '', quote = '';
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if ((ch === '"' || ch === "'") && !quote) quote = ch;
      else if (ch === quote) quote = '';
      if (ch === '|' && !quote) {
        parts.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    if (cur.trim()) parts.push(cur.trim());
    return parts;
  }

  function runSingleCmd(rawCmd, stdinText) {
    const redirMatch = rawCmd.match(/\s+(2>>|2>|>>|>)\s*(\S+)\s*$/);
    let redirOp = null, redirFile = null;
    let cmdBody = rawCmd.trim();
    if (redirMatch) {
      redirOp = redirMatch[1];
      redirFile = redirMatch[2];
      cmdBody = rawCmd.slice(0, redirMatch.index).trim();
    }

    const args = tokenize(cmdBody);
    const cmd = args.shift() || '';
    let out = '', err = '';

    if (!cmd) return { out: '', err: '', clear: false };

    if (cmd === 'clear') return { out: '', err: '', clear: true };
    if (cmd === 'help') {
      out = [
        'Perintah tersedia:',
        '  pwd, ls [-l|-a|-la], cd <dir>, mkdir <dir>, touch <file>, cat <file>',
        '  echo <teks>, cp <src> <dst>, mv <src> <dst>, rm <file>, chmod <oktal> <path>',
        '  chown <user>:<group> <path>, whoami, ps, grep <kata> [file]',
        '  sort [file], uniq [file], wc [-l] [file], head [-n N] [file], tail [-n N] [file]',
        'Operator: pipeline (|) dan redirection (>, >>, 2>)'
      ].join('\n');
    } else if (cmd === 'pwd') {
      out = state.cwd;
    } else if (cmd === 'whoami') {
      out = 'ti';
    } else if (cmd === 'ps') {
      out = [
        '  PID  PPID STAT CMD',
        '    1     0 Ss   /sbin/init',
        '  412     1 Ss   /usr/sbin/sshd -D',
        '  580     1 Ss   /usr/sbin/apache2 -k start',
        ' 1024   412 Ss   -bash',
        ' 1188  1024 R+   ps'
      ].join('\n');
    } else if (cmd === 'ls') {
      let showLong = false, showAll = false, targetArg = '';
      for (const a of args) {
        if (a.startsWith('-')) {
          if (a.includes('l')) showLong = true;
          if (a.includes('a')) showAll = true;
        } else {
          targetArg = a;
        }
      }
      const p = resolvePath(targetArg || state.cwd);
      const node = state.fs[p];
      if (!node) err = `ls: cannot access '${targetArg || p}': No such file or directory`;
      else if (node.type === 'file') {
        out = showLong
          ? `${modeToRwx(node.mode, false)} 1 ${node.owner} ${node.group} ${String(node.content.length).padStart(4)} ${node.mtime} ${baseName(p)}`
          : baseName(p);
      } else {
        let names = listChildren(p);
        if (!showAll) names = names.filter(n => !n.startsWith('.'));
        if (showLong) {
          out = names.map(n => {
            const full = p === '/' ? '/' + n : p + '/' + n;
            const c = state.fs[full];
            const sz = c.type === 'dir' ? 4096 : c.content.length;
            return `${modeToRwx(c.mode, c.type === 'dir')} 1 ${c.owner} ${c.group} ${String(sz).padStart(4)} ${c.mtime} ${n}`;
          }).join('\n') || '(direktori kosong)';
        } else {
          out = names.join('  ') || '(kosong)';
        }
      }
    } else if (cmd === 'cd') {
      const p = resolvePath(args[0] || '/home/ti');
      if (!state.fs[p]) err = `cd: ${args[0] || p}: No such file or directory`;
      else if (state.fs[p].type !== 'dir') err = `cd: ${args[0]}: Not a directory`;
      else state.cwd = p;
    } else if (cmd === 'mkdir') {
      const name = args[0];
      if (!name) err = 'mkdir: missing operand';
      else {
        const p = resolvePath(name);
        if (state.fs[p]) err = `mkdir: cannot create directory '${name}': File exists`;
        else if (!state.fs[parentDir(p)] || state.fs[parentDir(p)].type !== 'dir') err = `mkdir: cannot create '${name}': No such file or directory`;
        else state.fs[p] = { type: 'dir', mode: 0o755, owner: 'ti', group: 'ti', mtime: 'Des 22 09:05' };
      }
    } else if (cmd === 'touch') {
      const name = args[0];
      if (!name) err = 'touch: missing file operand';
      else {
        const p = resolvePath(name);
        if (!state.fs[parentDir(p)]) err = `touch: cannot touch '${name}': No such file or directory`;
        else if (!state.fs[p]) state.fs[p] = { type: 'file', mode: 0o644, owner: 'ti', group: 'ti', mtime: 'Des 22 09:05', content: '' };
      }
    } else if (cmd === 'echo') {
      out = args.join(' ');
    } else if (cmd === 'cat') {
      if (!args.length && stdinText !== null) out = stdinText;
      else if (!args.length) err = 'cat: missing file operand';
      else {
        const p = resolvePath(args[0]);
        const node = state.fs[p];
        if (!node) err = `cat: ${args[0]}: No such file or directory`;
        else if (node.type === 'dir') err = `cat: ${args[0]}: Is a directory`;
        else out = node.content;
      }
    } else if (cmd === 'cp') {
      if (args.length < 2) err = 'cp: usage: cp <sumber> <tujuan>';
      else {
        const sp = resolvePath(args[0]), dp = resolvePath(args[1]);
        if (!state.fs[sp] || state.fs[sp].type !== 'file') err = `cp: cannot stat '${args[0]}': File tidak ditemukan`;
        else if (!state.fs[parentDir(dp)]) err = `cp: target directory not found`;
        else state.fs[dp] = Object.assign({}, state.fs[sp], { mtime: 'Des 22 09:05' });
      }
    } else if (cmd === 'mv') {
      if (args.length < 2) err = 'mv: usage: mv <sumber> <tujuan>';
      else {
        const sp = resolvePath(args[0]), dp = resolvePath(args[1]);
        if (!state.fs[sp]) err = `mv: cannot stat '${args[0]}': No such file or directory`;
        else if (!state.fs[parentDir(dp)]) err = `mv: target directory not found`;
        else { state.fs[dp] = state.fs[sp]; delete state.fs[sp]; }
      }
    } else if (cmd === 'rm') {
      const name = args[0];
      if (!name) err = 'rm: missing operand';
      else {
        const p = resolvePath(name);
        if (!state.fs[p]) err = `rm: cannot remove '${name}': No such file or directory`;
        else if (state.fs[p].type === 'dir') err = `rm: cannot remove '${name}': Is a directory`;
        else delete state.fs[p];
      }
    } else if (cmd === 'chmod') {
      if (args.length < 2) err = 'chmod: usage: chmod <oktal 3 digit> <path>';
      else if (!/^[0-7]{3}$/.test(args[0])) err = `chmod: invalid mode '${args[0]}' (gunakan oktal 000-777)`;
      else {
        const p = resolvePath(args[1]);
        if (!state.fs[p]) err = `chmod: cannot access '${args[1]}': No such file or directory`;
        else {
          state.fs[p].mode = parseInt(args[0], 8);
          out = `Permission ${args[1]} diubah menjadi ${args[0]} (${modeToRwx(state.fs[p].mode, state.fs[p].type === 'dir')})`;
        }
      }
    } else if (cmd === 'chown') {
      if (args.length < 2) err = 'chown: usage: chown <user>[:<group>] <path>';
      else {
        const [u, g] = args[0].split(':');
        const p = resolvePath(args[1]);
        if (!state.fs[p]) err = `chown: cannot access '${args[1]}': No such file or directory`;
        else {
          if (u) state.fs[p].owner = u.slice(0, 20);
          if (g) state.fs[p].group = g.slice(0, 20);
          out = `Ownership ${args[1]} -> ${state.fs[p].owner}:${state.fs[p].group}`;
        }
      }
    } else if (cmd === 'grep') {
      const pat = args[0];
      if (!pat) err = 'grep: missing pattern';
      else {
        let src = stdinText;
        if (args[1]) {
          const p = resolvePath(args[1]);
          if (!state.fs[p] || state.fs[p].type === 'dir') { err = `grep: ${args[1]}: File tidak valid`; src = null; }
          else src = state.fs[p].content;
        }
        if (src !== null) {
          const low = pat.toLowerCase();
          out = src.split('\n').filter(ln => ln.toLowerCase().includes(low)).join('\n');
        }
      }
    } else if (cmd === 'sort' || cmd === 'uniq' || cmd === 'wc' || cmd === 'head' || cmd === 'tail') {
      let flag = '';
      let fileArg = '';
      let countN = 5;
      for (let i = 0; i < args.length; i++) {
        if (args[i] === '-n' && args[i + 1]) { countN = Math.max(1, parseInt(args[i + 1], 10) || 5); i++; }
        else if (args[i].startsWith('-')) flag = args[i];
        else fileArg = args[i];
      }
      let src = stdinText;
      if (fileArg) {
        const p = resolvePath(fileArg);
        if (!state.fs[p] || state.fs[p].type === 'dir') { err = `${cmd}: ${fileArg}: File tidak valid`; src = null; }
        else src = state.fs[p].content;
      }
      if (src !== null) {
        const lines = src === '' ? [] : src.split('\n');
        if (cmd === 'sort') out = (flag === '-r' ? [...lines].sort().reverse() : [...lines].sort()).join('\n');
        else if (cmd === 'uniq') out = lines.filter((ln, i) => i === 0 || ln !== lines[i - 1]).join('\n');
        else if (cmd === 'wc') {
          if (flag === '-l') out = String(lines.length);
          else {
            const words = src.trim() ? src.trim().split(/\s+/).length : 0;
            out = `${lines.length} baris  ${words} kata  ${src.length} byte`;
          }
        } else if (cmd === 'head') out = lines.slice(0, countN).join('\n');
        else if (cmd === 'tail') out = lines.slice(-countN).join('\n');
      }
    } else {
      err = `${cmd}: command not found (ketik "help")`;
    }

    if (redirOp && redirFile) {
      const rp = resolvePath(redirFile);
      if (state.fs[parentDir(rp)]) {
        if (redirOp === '2>' || redirOp === '2>>') {
          const prev = state.fs[rp]?.content || '';
          const next = redirOp === '2>>' ? (prev ? prev + '\n' + err : err) : err;
          state.fs[rp] = { type: 'file', mode: 0o644, owner: 'ti', group: 'ti', mtime: 'Des 22 09:05', content: next };
          err = '';
        } else {
          const prev = state.fs[rp]?.content || '';
          const next = redirOp === '>>' ? (prev ? prev + '\n' + out : out) : out;
          state.fs[rp] = { type: 'file', mode: 0o644, owner: 'ti', group: 'ti', mtime: 'Des 22 09:05', content: next };
          out = '';
        }
      } else {
        err = `redirection: direktori tujuan '${redirFile}' tidak ada`;
      }
    }

    return { out, err, clear: false };
  }

  function execCommandLine(line) {
    const clean = String(line || '').trim();
    if (!clean) return;
    state.history.push({ kind: 'cmd', prompt: `ti@vm:${state.cwd}$`, text: clean });
    const stages = splitPipeline(clean);
    let pipeData = null;
    let lastErr = '';
    for (let i = 0; i < stages.length; i++) {
      const res = runSingleCmd(stages[i], pipeData);
      if (res.clear) {
        state.history = [{ kind: 'info', text: 'Layar dibersihkan.' }];
        return;
      }
      if (res.err) lastErr = res.err;
      pipeData = res.out;
    }
    if (pipeData) state.history.push({ kind: 'out', text: pipeData });
    if (lastErr) state.history.push({ kind: 'err', text: lastErr });
    if (state.history.length > 80) state.history = state.history.slice(-80);

    CHALLENGES.forEach(ch => {
      if (!state.challengesDone[ch.id] && ch.check(clean)) {
        state.challengesDone[ch.id] = true;
        state.history.push({ kind: 'ok', text: `✅ Tantangan selesai: ${ch.label}` });
      }
    });
  }

  function renderChmodTab() {
    const c = state.chmod;
    const oct = `${c.u}${c.g}${c.o}`;
    const mode = (c.u << 6) | (c.g << 3) | c.o;
    const rwx = modeToRwx(mode, c.isDir);
    const sym = `chmod u=${bitsToSym(c.u)},g=${bitsToSym(c.g)},o=${bitsToSym(c.o)} ${c.name}`;
    const cols = [
      { key: 'u', title: 'Owner (Pemilik)', val: c.u },
      { key: 'g', title: 'Group (Kelompok)', val: c.g },
      { key: 'o', title: 'Others (Lainnya)', val: c.o }
    ];
    const flags = [
      { bit: 4, label: 'Read (r)', desc: '4' },
      { bit: 2, label: 'Write (w)', desc: '2' },
      { bit: 1, label: 'Execute (x)', desc: '1' }
    ];
    return `
      <div class="plab-presets">
        ${CHMOD_PRESETS.map((p, idx) => `<button type="button" class="plab-chip-btn ${c.u === p.u && c.g === p.g && c.o === p.o ? 'active' : ''}" data-so-preset="${idx}">${esc(p.label)}</button>`).join('')}
      </div>
      <div class="plab-chmod-grid">
        ${cols.map(col => `
          <div class="plab-chmod-col">
            <h5><span>${esc(col.title)}</span><span class="plab-mono">${col.val} (${bitsToStr(col.val)})</span></h5>
            ${flags.map(fl => {
              const on = Boolean(col.val & fl.bit);
              return `<button type="button" class="plab-perm-toggle ${on ? 'on' : ''}" data-so-bit="${col.key}:${fl.bit}"><span>${on ? '✓' : '○'} ${fl.label}</span><strong class="plab-mono">${on ? fl.desc : '0'}</strong></button>`;
            }).join('')}
          </div>
        `).join('')}
      </div>
      <div class="plab-chmod-octal">
        <span class="plab-octal-badge">${esc(oct)}</span>
        <div style="flex:1;min-width:220px;">
          <div><strong>Preview ls -l:</strong> ${esc(rwx)} 1 ${esc(c.owner)} ${esc(c.group)} ${c.isDir ? '4096' : ' 512'} Des 22 09:00 ${esc(c.name)}</div>
          <div><strong>Perintah Oktal:</strong> chmod ${esc(oct)} ${esc(c.name)}</div>
          <div><strong>Perintah Simbolik:</strong> ${esc(sym)}</div>
        </div>
      </div>
      <div class="plab-toolbar">
        <label style="font-size:12.5px;font-weight:700;">Input Oktal (3 digit):
          <input class="plab-input plab-mono" type="text" maxlength="3" style="width:76px;margin-left:6px;" data-so-octal value="${esc(oct)}" aria-label="Input oktal chmod" />
        </label>
        <button type="button" class="plab-chip-btn ${c.isDir ? 'active' : ''}" data-so-toggle-dir="1">${c.isDir ? '📁 Tipe: Direktori (d)' : '📄 Tipe: Berkas (-)'}</button>
        <span style="font-size:12px;color:var(--muted);">${c.u === 7 && c.g === 7 && c.o === 7 ? '⚠️ 777 memberi akses penuh ke semua user; hindari untuk file produksi/sensitif.' : 'Hitung per kolom: r=4 + w=2 + x=1.'}</span>
      </div>
    `;
  }

  function renderTermTab() {
    const doneCount = Object.keys(state.challengesDone).length;
    const samples = [
      'ls -la',
      'cat nilai.txt | grep Lulus',
      'sort baru.txt | uniq',
      'wc -l catatan.txt',
      'mkdir lab_so',
      'chmod 777 /var/public',
      'ps',
      'mkdir /var/public 2> err.txt'
    ];
    return `
      <div class="plab-grid asymmetric">
        <div class="plab-panel">
          <h4><span>🖥️ Terminal Linux Mini</span><button type="button" class="plab-chip-btn" data-so-reset-fs="1">↺ Reset FS</button></h4>
          <div class="plab-term-screen" id="soTermScreen">
            ${state.history.map(h => {
              if (h.kind === 'cmd') return `<div class="plab-term-line"><span class="plab-term-prompt">${esc(h.prompt)}</span> ${esc(h.text)}</div>`;
              if (h.kind === 'err') return `<div class="plab-term-line err">${esc(h.text)}</div>`;
              if (h.kind === 'ok') return `<div class="plab-term-line ok">${esc(h.text)}</div>`;
              return `<div class="plab-term-line">${esc(h.text)}</div>`;
            }).join('')}
          </div>
          <div class="plab-term-input-row">
            <span class="plab-term-prompt plab-mono" style="font-size:12px;">ti@vm:${esc(state.cwd)}$</span>
            <input class="plab-input" type="text" data-so-cmd-input value="${esc(state.cmdInput)}" placeholder="Ketik perintah (mis. ls -la)" aria-label="Perintah terminal Linux" />
            <button type="button" class="btn primary sm" data-so-run="1">Jalankan</button>
          </div>
          <div class="plab-presets">
            ${samples.map(s => `<button type="button" class="plab-chip-btn plab-mono" data-so-sample="${esc(s)}">${esc(s)}</button>`).join('')}
          </div>
        </div>
        <div class="plab-panel">
          <h4><span>🎯 5 Tantangan Praktikum</span><span class="status-chip ${doneCount === 5 ? 'ok' : ''}">${doneCount}/5</span></h4>
          ${CHALLENGES.map(ch => {
            const done = Boolean(state.challengesDone[ch.id]);
            return `<div class="plab-check-item ${done ? 'done' : ''}"><span>${done ? '✅' : '⬜'}</span><span>${esc(ch.label)}</span></div>`;
          }).join('')}
          <div class="note-bar" style="margin-top:4px;">Tip: semua input terminal di-escape aman sebelum dirender ke DOM (tidak mengeksekusi HTML/JS).</div>
        </div>
      </div>
    `;
  }

  function render(el) {
    el.innerHTML = `
      <div class="plab-shell">
        <div class="plab-tabs">
          <button type="button" class="plab-tab ${state.tab === 'chmod' ? 'active' : ''}" data-so-tab="chmod">🔐 Kalkulator chmod</button>
          <button type="button" class="plab-tab ${state.tab === 'term' ? 'active' : ''}" data-so-tab="term">🐧 Mini Terminal Sandbox</button>
        </div>
        ${state.tab === 'chmod' ? renderChmodTab() : renderTermTab()}
      </div>
    `;
    const scr = el.querySelector('#soTermScreen');
    if (scr) scr.scrollTop = scr.scrollHeight;
  }

  function bindEvents(el) {
    if (el.__plabBound) return;
    el.__plabBound = true;

    el.addEventListener('click', e => {
      const t = e.target.closest('button');
      if (!t || !el.contains(t)) return;
      if (t.hasAttribute('data-so-tab')) {
        state.tab = t.getAttribute('data-so-tab');
        render(el);
      } else if (t.hasAttribute('data-so-preset')) {
        const p = CHMOD_PRESETS[Number(t.getAttribute('data-so-preset'))];
        if (p) Object.assign(state.chmod, p);
        render(el);
      } else if (t.hasAttribute('data-so-bit')) {
        const [k, b] = t.getAttribute('data-so-bit').split(':');
        if (k === 'u' || k === 'g' || k === 'o') {
          state.chmod[k] ^= Number(b);
          render(el);
        }
      } else if (t.hasAttribute('data-so-toggle-dir')) {
        state.chmod.isDir = !state.chmod.isDir;
        render(el);
      } else if (t.hasAttribute('data-so-run')) {
        const inp = el.querySelector('[data-so-cmd-input]');
        const cmd = inp ? inp.value : state.cmdInput;
        state.cmdInput = '';
        execCommandLine(cmd);
        render(el);
        const nextInp = el.querySelector('[data-so-cmd-input]');
        if (nextInp) nextInp.focus();
      } else if (t.hasAttribute('data-so-sample')) {
        execCommandLine(t.getAttribute('data-so-sample'));
        render(el);
      } else if (t.hasAttribute('data-so-reset-fs')) {
        state.fs = makeInitialFs();
        state.cwd = '/home/ti';
        state.challengesDone = {};
        state.history = [{ kind: 'info', text: 'Filesystem direset ke kondisi awal.' }];
        render(el);
      }
    });

    el.addEventListener('input', e => {
      const t = e.target;
      if (t.hasAttribute('data-so-octal')) {
        const raw = t.value.replace(/[^0-7]/g, '').slice(0, 3);
        if (raw.length === 3) {
          state.chmod.u = Number(raw[0]);
          state.chmod.g = Number(raw[1]);
          state.chmod.o = Number(raw[2]);
          render(el);
          const ni = el.querySelector('[data-so-octal]');
          if (ni) { ni.focus(); ni.setSelectionRange(3, 3); }
        }
      } else if (t.hasAttribute('data-so-cmd-input')) {
        state.cmdInput = t.value;
      }
    });

    el.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.hasAttribute('data-so-cmd-input')) {
        e.preventDefault();
        const cmd = e.target.value;
        state.cmdInput = '';
        execCommandLine(cmd);
        render(el);
        const ni = el.querySelector('[data-so-cmd-input]');
        if (ni) ni.focus();
      }
    });
  }

  window.PORTAL_LABS.register('so-terminal', {
    title: 'Linux Terminal Sandbox & chmod Simulator',
    mount(el) {
      bindEvents(el);
      render(el);
    }
  });
})();
