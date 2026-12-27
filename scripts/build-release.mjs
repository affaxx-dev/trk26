import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';

const PORTAL_DIR = process.env.PORTAL_DIR || path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const RELEASE_ROOT = process.env.PORTAL_RELEASE_ROOT || path.join(PORTAL_DIR, 'portal-release');
const OPENBOT_DIR = path.join(RELEASE_ROOT, 'openbot-site');
const CF_DIR = path.join(RELEASE_ROOT, 'cloudflare-pages');
const VERSION = '3.4.0-rc.1';
const CF_ZIP_PATH = path.join(RELEASE_ROOT, 'trk26-cf.zip');
const SUPABASE_URL_RE = /^https:\/\/[a-z0-9-]+\.supabase\.co$/i;
const ALLOWED_EXTS = new Set(['.html', '.css', '.js', '.json', '.svg', '.webp', '.png', '.jpg', '.jpeg', '.ico', '.woff2', '.txt', '.webmanifest']);

const CORE_FILES = [
  'assets/security.js',
  'assets/storage.js',
  'assets/sync.js',
  'assets/cloud-config.js',
  'assets/supabase-sync.js',
  'assets/labs/lab-registry.js'
];

const LAB_FILES = [
  'assets/erd-lab.js',
  'assets/labs/lab-pti.js',
  'assets/labs/lab-k3.js',
  'assets/labs/lab-so.js',
  'assets/labs/lab-algopro.js',
  'assets/labs/lab-arkom.js',
  'assets/labs/lab-matdis.js',
  'assets/labs/lab-dgm.js',
  'assets/labs/lab-bindo.js'
];

const DATA_FILES = [
  'data/courses.js',
  'data/sources.js',
  'data/pti.js',
  'data/k3.js',
  'data/sbd.js',
  'data/algopro.js',
  'data/so.js',
  'data/arkom.js',
  'data/matdis.js',
  'data/desain.js',
  'data/bindo.js'
];

// ================= PURE NODE.JS 1200x630 PNG GENERATOR =================
const CRC_TABLE = new Uint32Array(256);
for (let i = 0; i < 256; i++) {
  let c = i;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  CRC_TABLE[i] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const t = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
  return Buffer.concat([len, t, data, crcBuf]);
}

const FONT_5X7 = {
  'A': ['01110','10001','10001','11111','10001','10001','10001'],
  'B': ['11110','10001','10001','11110','10001','10001','11110'],
  'C': ['01111','10000','10000','10000','10000','10000','01111'],
  'D': ['11110','10001','10001','10001','10001','10001','11110'],
  'E': ['11111','10000','10000','11110','10000','10000','11111'],
  'F': ['11111','10000','10000','11110','10000','10000','10000'],
  'G': ['01111','10000','10000','10111','10001','10001','01111'],
  'H': ['10001','10001','10001','11111','10001','10001','10001'],
  'I': ['11111','00100','00100','00100','00100','00100','11111'],
  'J': ['00111','00010','00010','00010','10010','10010','01100'],
  'K': ['10001','10010','10100','11000','10100','10010','10001'],
  'L': ['10000','10000','10000','10000','10000','10000','11111'],
  'M': ['10001','11011','10101','10101','10001','10001','10001'],
  'N': ['10001','11001','10101','10011','10001','10001','10001'],
  'O': ['01110','10001','10001','10001','10001','10001','01110'],
  'P': ['11110','10001','10001','11110','10000','10000','10000'],
  'R': ['11110','10001','10001','11110','10100','10010','10001'],
  'S': ['01111','10000','10000','01110','00001','00001','11110'],
  'T': ['11111','00100','00100','00100','00100','00100','00100'],
  'U': ['10001','10001','10001','10001','10001','10001','01110'],
  'V': ['10001','10001','10001','10001','10001','01010','00100'],
  'W': ['10001','10001','10001','10101','10101','11011','10001'],
  'X': ['10001','10001','01010','00100','01010','10001','10001'],
  'Y': ['10001','10001','01010','00100','00100','00100','00100'],
  '0': ['01110','10001','10011','10101','11001','10001','01110'],
  '1': ['00100','01100','00100','00100','00100','00100','01110'],
  '2': ['01110','10001','00001','00110','01000','10000','11111'],
  '3': ['11110','00001','00001','01110','00001','00001','11110'],
  '4': ['00010','00110','01010','10010','11111','00010','00010'],
  '5': ['11111','10000','11110','00001','00001','10001','01110'],
  '6': ['01110','10000','11110','10001','10001','10001','01110'],
  '7': ['11111','00001','00010','00100','01000','01000','01000'],
  '8': ['01110','10001','10001','01110','10001','10001','01110'],
  '9': ['01110','10001','10001','01111','00001','00010','01100'],
  '/': ['00001','00010','00010','00100','01000','01000','10000'],
  '&': ['01100','10010','10100','01000','10101','10010','01101'],
  '-': ['00000','00000','00000','11111','00000','00000','00000'],
  '.': ['00000','00000','00000','00000','00000','01100','01100'],
  ' ': ['00000','00000','00000','00000','00000','00000','00000']
};

function generateOgPreviewPng(outPath) {
  const W = 1200, H = 630;
  const rgba = new Uint8Array(W * H * 4);

  const setPx = (x, y, r, g, b, a = 255) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const i = (y * W + x) * 4;
    if (a === 255) {
      rgba[i] = r; rgba[i + 1] = g; rgba[i + 2] = b; rgba[i + 3] = 255;
    } else {
      const f = a / 255;
      rgba[i] = Math.round(rgba[i] * (1 - f) + r * f);
      rgba[i + 1] = Math.round(rgba[i + 1] * (1 - f) + g * f);
      rgba[i + 2] = Math.round(rgba[i + 2] * (1 - f) + b * f);
      rgba[i + 3] = 255;
    }
  };

  // Gradient background + subtle accent glow
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const t = (x * 0.65 + y * 0.35) / (W * 0.65 + H * 0.35);
      let r = Math.round(10 + t * 20);
      let g = Math.round(20 + t * 52);
      let b = Math.round(44 + t * 120);
      // soft radial teal glow top-right
      const dx1 = (x - 1020) / 360, dy1 = (y - 90) / 260;
      const d1 = Math.max(0, 1 - Math.sqrt(dx1 * dx1 + dy1 * dy1));
      r = Math.min(255, Math.round(r + d1 * 18));
      g = Math.min(255, Math.round(g + d1 * 95));
      b = Math.min(255, Math.round(b + d1 * 110));
      // soft blue glow bottom-left
      const dx2 = (x - 180) / 380, dy2 = (y - 540) / 260;
      const d2 = Math.max(0, 1 - Math.sqrt(dx2 * dx2 + dy2 * dy2));
      r = Math.min(255, Math.round(r + d2 * 22));
      g = Math.min(255, Math.round(g + d2 * 52));
      b = Math.min(255, Math.round(b + d2 * 130));
      // subtle dot grid
      if (x % 40 === 0 && y % 40 === 0) {
        r = Math.min(255, r + 18); g = Math.min(255, g + 26); b = Math.min(255, b + 38);
      }
      setPx(x, y, r, g, b, 255);
    }
  }

  const fillRoundRect = (rx, ry, rw, rh, rad, r, g, b, a = 255) => {
    for (let y = ry; y < ry + rh; y++) {
      for (let x = rx; x < rx + rw; x++) {
        let cx = x < rx + rad ? rx + rad : x > rx + rw - rad - 1 ? rx + rw - rad - 1 : x;
        let cy = y < ry + rad ? ry + rad : y > ry + rh - rad - 1 ? ry + rh - rad - 1 : y;
        const dx = x - cx, dy = y - cy;
        if (dx * dx + dy * dy <= rad * rad) setPx(x, y, r, g, b, a);
      }
    }
  };

  const drawText = (text, startX, startY, scale, color, spacing = 1) => {
    const up = text.toUpperCase();
    let cx = startX;
    for (const ch of up) {
      const glyph = FONT_5X7[ch] || FONT_5X7[' '];
      for (let row = 0; row < 7; row++) {
        for (let col = 0; col < 5; col++) {
          if (glyph[row][col] === '1') {
            for (let sy = 0; sy < scale; sy++) {
              for (let sx = 0; sx < scale; sx++) {
                setPx(cx + col * scale + sx, startY + row * scale + sy, color[0], color[1], color[2], 255);
              }
            }
          }
        }
      }
      cx += (5 + spacing) * scale;
    }
  };

  const measureText = (text, scale, spacing = 1) => Math.max(0, text.length * (5 + spacing) * scale - spacing * scale);

  // Outer crisp frame card
  fillRoundRect(58, 56, W - 116, H - 112, 28, 255, 255, 255, 22);
  fillRoundRect(60, 58, W - 120, H - 116, 26, 13, 24, 48, 205);

  // Badge pill: OFFLINE-FIRST PWA V${VERSION}
  const badgeText = `OFFLINE-FIRST PWA  V${VERSION}`;
  const bw = measureText(badgeText, 3, 1) + 46;
  fillRoundRect(108, 108, bw, 46, 23, 37, 99, 235, 230);
  drawText(badgeText, 131, 121, 3, [255, 255, 255], 1);

  // Accent bar beside title
  fillRoundRect(108, 198, 10, 120, 5, 56, 189, 248, 255);

  // Main title (two crisp lines)
  drawText('PORTAL BELAJAR', 140, 198, 8, [255, 255, 255], 1);
  drawText('TRK26 POLINES', 140, 272, 8, [125, 211, 252], 1);

  // Subtitle
  drawText('D4 TRK - 9 MATKUL - 9 LAB INTERAKTIF', 140, 360, 3, [203, 213, 225], 1);

  // 9 course pills across bottom of card
  const pills = [
    ['PTI', [37, 99, 235]],
    ['K3', [217, 119, 6]],
    ['SBD', [13, 148, 136]],
    ['AP', [79, 70, 229]],
    ['SO', [71, 85, 105]],
    ['AR', [2, 132, 199]],
    ['MD', [124, 58, 237]],
    ['DG', [225, 29, 72]],
    ['BI', [22, 163, 74]]
  ];
  const pw = 96, gap = 14, totalPw = pills.length * pw + (pills.length - 1) * gap;
  let px = Math.round((W - totalPw) / 2);
  const py = 456;
  for (const [label, rgb] of pills) {
    fillRoundRect(px, py, pw, 62, 14, rgb[0], rgb[1], rgb[2], 240);
    const tw = measureText(label, 3, 1);
    drawText(label, px + Math.round((pw - tw) / 2), py + 21, 3, [255, 255, 255], 1);
    px += pw + gap;
  }

  // Raw PNG scanlines
  const stride = W * 4;
  const raw = Buffer.alloc(H * (1 + stride));
  for (let y = 0; y < H; y++) {
    raw[y * (1 + stride)] = 0;
    Buffer.from(rgba.buffer, y * stride, stride).copy(raw, y * (1 + stride) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const png = Buffer.concat([
    sig,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', zlib.deflateSync(raw, { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, png);
  return png.length;
}

function sanitizePublicSourcesJs(rawSourcesCode) {
  const ctx = { window: { PORTAL_DATA: { portal: {}, courses: [], modules: {}, sources: {} } } };
  vm.runInNewContext(rawSourcesCode, ctx);
  const sources = ctx.window.PORTAL_DATA.sources || {};
  const extraPatterns = String(process.env.PORTAL_REDACT_PATTERNS || '')
    .split(',')
    .map(p => p.trim())
    .filter(Boolean)
    .map(p => new RegExp(p, 'gi'));
  const redact = (str) => {
    let out = String(str || '').replace(/_?\d\.?\d{2}\.?\d{2}\.?\d\.?\d{2}/g, '');
    for (const re of extraPatterns) out = out.replace(re, '');
    return out
      .replace(/_{2,}/g, '_')
      .replace(/\s{2,}/g, ' ')
      .replace(/_\./g, '.')
      .trim();
  };

  const cleaned = {};
  for (const cid of Object.keys(sources)) {
    cleaned[cid] = {};
    for (const k of Object.keys(sources[cid])) {
      const s = sources[cid][k];
      cleaned[cid][k] = {
        id: s.id,
        title: redact(s.title),
        file: redact(s.file),
        type: s.type,
        relPath: '',
        url: s.url || '',
        accessNote: s.accessNote || 'Khusus akun kampus @mhs.polines.ac.id'
      };
    }
  }
  return `(function () {\n  'use strict';\n  window.PORTAL_DATA = window.PORTAL_DATA || { portal: {}, courses: [], modules: {}, sources: {} };\n  window.PORTAL_DATA.sources = Object.assign(window.PORTAL_DATA.sources || {}, ${JSON.stringify(cleaned)});\n})();\n`;
}

function joinJsFiles(relList, transformFn) {
  return relList.map(rel => {
    const raw = fs.readFileSync(path.join(PORTAL_DIR, rel), 'utf8');
    const code = transformFn ? transformFn(rel, raw) : raw;
    return `/* === ${rel} === */\n${code.trim()}`;
  }).join('\n;\n') + '\n';
}

function readCloudOrigin() {
  try {
    const raw = fs.readFileSync(path.join(PORTAL_DIR, 'assets', 'cloud-config.js'), 'utf8');
    const ctx = { window: {} };
    vm.runInNewContext(raw, ctx);
    const url = String(ctx.window?.PORTAL_CLOUD_CONFIG?.supabaseUrl || '').trim().replace(/\/+$/, '');
    return SUPABASE_URL_RE.test(url) ? url : '';
  } catch {
    return '';
  }
}

function buildCsp({ supabaseOrigin = '', includeCfAnalytics = false, includeFrameAncestors = false } = {}) {
  const scriptSrc = ["'self'"];
  const connectSrc = ["'self'"];
  if (includeCfAnalytics) {
    scriptSrc.push('https://static.cloudflareinsights.com');
    connectSrc.push('https://cloudflareinsights.com');
  }
  if (supabaseOrigin) {
    connectSrc.push(supabaseOrigin);
  }
  const parts = [
    "default-src 'self'",
    `script-src ${scriptSrc.join(' ')}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    `connect-src ${connectSrc.join(' ')}`,
    "frame-src https://drive.google.com https://docs.google.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'"
  ];
  if (includeFrameAncestors) parts.push("frame-ancestors 'none'");
  return parts.join('; ') + ';';
}

function buildCfHeaders({ supabaseOrigin = '' } = {}) {
  const csp = buildCsp({ supabaseOrigin, includeCfAnalytics: true, includeFrameAncestors: true });
  return `# Header keamanan untuk deployment Cloudflare Pages / Netlify.
/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Content-Security-Policy: ${csp}

/sw.js
  Cache-Control: no-cache, no-store, must-revalidate

/belajar/sw.js
  Cache-Control: no-cache, no-store, must-revalidate
`;
}

function computePortalStats() {
  const ctx = { window: { PORTAL_DATA: { portal: {}, courses: [], modules: {}, sources: {} } } };
  for (const rel of DATA_FILES) {
    const raw = fs.readFileSync(path.join(PORTAL_DIR, rel), 'utf8');
    vm.runInNewContext(raw, ctx);
  }
  const D = ctx.window.PORTAL_DATA || {};
  const latest = D.releases?.[0];
  if (D.portal?.version !== VERSION || latest?.version !== VERSION ||
      !['added','changed','fixed'].some(key => latest[key]?.length)) {
    throw Error('Lengkapi catatan rilis di data/courses.js dan samakan versi portal sebelum build.');
  }
  const courses = Array.isArray(D.courses) ? D.courses : [];
  let studyMods = 0;
  let quizCount = 0;
  let labCount = 0;
  let driveCount = 0;
  for (const c of courses) {
    const mods = (D.modules && D.modules[c.id]) || [];
    let hasLab = false;
    for (const m of mods) {
      const isLab = Boolean(m.isLab || m.id === 'lab-erd' || /^lab-/.test(m.id || '') || (m.sections || []).some(s => s.type === 'lab' || s.type === 'erd-lab'));
      if (!m.isOverview && !isLab) studyMods++;
      quizCount += (m.quiz || []).length;
      if (isLab) hasLab = true;
    }
    if (hasLab) labCount++;
  }
  for (const cid of Object.keys(D.sources || {})) {
    for (const k of Object.keys(D.sources[cid] || {})) {
      if (D.sources[cid][k] && D.sources[cid][k].url) driveCount++;
    }
  }
  return { courses: courses.length, studyMods, quizCount, labCount, driveCount };
}

function buildRootHubHtml({ csp, siteOrigin, version, stats }) {
  const cleanOrigin = String(siteOrigin || 'https://trk26.pages.dev').trim().replace(/\/+$/, '');
  const ogImg = `${cleanOrigin}/belajar/assets/og-preview.png`;
  return `<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <title>TRK26 — Portal Belajar Polines</title>
  <meta name="description" content="Portal belajar mandiri D4 Teknologi Rekayasa Komputer (TRK) 2026 Polines: ${stats.courses} matkul, ${stats.studyMods} modul, ${stats.quizCount} soal ujian, ${stats.labCount} lab interaktif, dan ${stats.driveCount} berkas Drive." />
  <meta name="theme-color" content="#2563eb" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <meta http-equiv="Content-Security-Policy" content="${csp}" />
  <meta property="og:title" content="TRK26 — Portal Belajar Polines" />
  <meta property="og:description" content="TRK26 (${stats.courses} matkul, ${stats.studyMods} modul, ${stats.quizCount} soal PG, ${stats.labCount} lab praktik) untuk D4 TRK 2026 Polines." />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />
  <meta property="og:url" content="${cleanOrigin}/" />
  <meta property="og:image" content="${ogImg}" />
  <meta property="og:image:alt" content="TRK26 — Portal Belajar D4 TRK Polines" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="TRK26 — Portal Belajar Polines" />
  <meta name="twitter:description" content="Materi kuliah, latihan ujian, lab interaktif, dan arsip Drive Semester 1 D4 TRK 2026 Polines." />
  <meta name="twitter:image" content="${ogImg}" />
  <link rel="canonical" href="${cleanOrigin}/" />
  <link rel="icon" type="image/svg+xml" href="belajar/assets/icon.svg" />
  <link rel="apple-touch-icon" href="belajar/assets/icon-192.png" />
  <script src="./belajar/assets/theme-init.js"></script>
  <style>
    :root {
      color-scheme: light dark;
      --bg: #f4f7fb;
      --card: #ffffff;
      --card-muted: #f8fafc;
      --text: #0f172a;
      --muted: #475569;
      --border: #dbe4f0;
      --primary: #1d4ed8;
      --primary-hover: #1e40af;
      --accent-soft: #eff6ff;
      --badge-ok-bg: #dcfce7;
      --badge-ok-tx: #166534;
      --hero-bg: #0f172a;
      --shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
    }
    @media all {
      :root[data-scheme="dark"] {
        --bg: #0b1220;
        --card: #111b2e;
        --card-muted: #162238;
        --text: #f1f5f9;
        --muted: #94a3b8;
        --border: #25344f;
        --primary: #3b82f6;
        --primary-hover: #60a5fa;
        --accent-soft: rgba(59, 130, 246, 0.14);
        --badge-ok-bg: rgba(34, 197, 94, 0.16);
        --badge-ok-tx: #86efac;
        --hero-bg: #13223d;
        --shadow: 0 12px 28px rgba(0, 0, 0, 0.36);
      }
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      background: var(--bg);
      color: var(--text);
      line-height: 1.55;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
    }
    .wrap {
      width: 100%;
      max-width: 920px;
      margin: 0 auto;
      padding: calc(20px + env(safe-area-inset-top)) 18px calc(36px + env(safe-area-inset-bottom));
      display: flex;
      flex-direction: column;
      gap: 20px;
      flex: 1;
    }
    header.topbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }
    .brand-icon {
      width: 40px;
      height: 40px;
      border-radius: 10px;
      overflow: hidden;
      flex: 0 0 auto;
    }
    .brand-icon img { display: block; width: 100%; height: 100%; }
    .brand-title {
      margin: 0;
      font-size: 1.1rem;
      font-weight: 800;
      letter-spacing: -0.02em;
    }
    .brand-sub {
      margin: 0;
      font-size: 0.84rem;
      color: var(--muted);
    }
    .top-links {
      display: flex;
      align-items: center;
      gap: 8px;
      flex-wrap: wrap;
    }
    .top-link {
      font-size: 0.88rem;
      font-weight: 600;
      color: var(--muted);
      text-decoration: none;
      padding: 8px 12px;
      border-radius: 10px;
      border: 1px solid var(--border);
      background: var(--card);
      transition: border-color .16s ease, color .16s ease;
    }
    .top-link:hover { color: var(--text); border-color: var(--primary); }
    .hero {
      background: var(--hero-bg);
      color: #fff;
      border-radius: 16px;
      padding: 32px 28px;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      gap: 12px;
    }
    .hero-kicker {
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #93c5fd;
    }
    .hero h1 {
      margin: 0;
      font-size: clamp(1.65rem, 3.4vw, 2.25rem);
      line-height: 1.18;
      letter-spacing: -0.025em;
      max-width: 660px;
    }
    .hero p {
      margin: 0;
      font-size: 0.98rem;
      color: rgba(255, 255, 255, 0.86);
      max-width: 620px;
    }
    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 8px;
    }
    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: #ffffff;
      color: #0f172a;
      font-weight: 800;
      font-size: 0.95rem;
      text-decoration: none;
      padding: 11px 18px;
      border-radius: 10px;
      transition: opacity .15s ease;
    }
    .btn-primary:hover { opacity: 0.92; }
    .btn-ghost {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(255, 255, 255, 0.12);
      color: #ffffff;
      border: 1px solid rgba(255, 255, 255, 0.28);
      font-weight: 700;
      font-size: 0.93rem;
      text-decoration: none;
      padding: 11px 16px;
      border-radius: 10px;
      transition: background .15s ease;
    }
    .btn-ghost:hover { background: rgba(255, 255, 255, 0.2); }
    .featured {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: 16px;
      padding: 22px;
      box-shadow: var(--shadow);
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    .featured-head {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      padding: 4px 10px;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
      background: var(--badge-ok-bg);
      color: var(--badge-ok-tx);
    }
    .road-path {
      font-family: ui-monospace, SFMono-Regular, Consolas, monospace;
      font-size: 0.82rem;
      color: var(--muted);
    }
    .featured h2 { margin: 6px 0 4px; font-size: 1.28rem; }
    .featured p { margin: 0; color: var(--muted); font-size: 0.94rem; max-width: 660px; }
    .stat-row {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(125px, 1fr));
      gap: 10px;
    }
    .stat {
      background: var(--card-muted);
      border: 1px solid var(--border);
      border-radius: 12px;
      padding: 12px 14px;
    }
    .stat strong { display: block; font-size: 1.15rem; color: var(--primary); }
    :root[data-scheme="dark"] .stat strong { color:#60a5fa; }
    .stat span { font-size: 0.82rem; color: var(--muted); }
    .plan-strip {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 8px;
      padding: 12px 16px;
      border-radius: 12px;
      background: var(--card);
      border: 1px solid var(--border);
      font-size: 0.88rem;
      color: var(--muted);
    }
    .plan-strip strong { color: var(--text); }
    footer {
      margin-top: auto;
      border-top: 1px solid var(--border);
      padding-top: 16px;
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 10px;
      font-size: 0.85rem;
      color: var(--muted);
    }
    footer a { color: var(--primary); text-decoration: none; font-weight: 600; }
    footer a:hover { text-decoration: underline; }
    @media (max-width: 640px) {
      .hero { padding: 24px 20px; }
      .featured { padding: 18px; }
    }
    :root[data-theme="paper"] { --bg:#faf6ed; --card:#fffaf0; --primary:#92400e; }
    :root[data-theme="mint"] { --bg:#ecfdf5; --primary:#0f766e; }
    :root[data-theme="nord"] { --bg:#2e3440; --card:#3b4252; }
    :root[data-theme="obsidian"] { --bg:#11111c; --card:#191927; }
  </style>
</head>
<body>
  <div class="wrap">
    <header class="topbar">
      <div class="brand">
        <div class="brand-icon"><img src="belajar/assets/icon.svg" alt="" width="40" height="40" /></div>
        <div>
          <p class="brand-title">TRK26 Polines</p>
          <p class="brand-sub">D4 Teknologi Rekayasa Komputer · Angkatan 2026</p>
        </div>
      </div>
      <div class="top-links">
        <a class="top-link" href="./belajar/#login">Masuk Google</a>
        <a class="top-link" href="./privacy">Kebijakan Privasi</a>
      </div>
    </header>

    <section class="hero">
      <span class="hero-kicker">Semester 1 · D4 TRK Polines</span>
      <h1>Belajar dan arsip materi TRK26</h1>
      <p>Ringkasan ujian, uraian sesuai topik, flashcard 3D, simulasi ujian acak, 9 lab praktik interaktif, dan ${stats.driveCount} berkas Google Drive kelas yang bisa langsung dipakai tanpa wajib login.</p>
      <div class="hero-actions">
        <a class="btn-primary" href="./belajar/">Mulai belajar &rarr;</a>
        <a class="btn-ghost" href="./belajar/#materi">Akses Materi (${stats.driveCount} File)</a>
      </div>
    </section>

    <article class="featured">
      <div class="featured-head">
        <div>
          <span class="badge">Aktif · v${version}</span>
          <h2>Materi TRK26</h2>
          <p>Dapat dipasang di layar utama HP (PWA) dan tetap bisa dipakai offline untuk membaca modul, flashcard, latihan soal, maupun lab praktik.</p>
        </div>
        <span class="road-path">/belajar/</span>
      </div>
      <div class="stat-row">
        <div class="stat"><strong>${stats.courses} Matkul</strong><span>Semester 1 aktif</span></div>
        <div class="stat"><strong>${stats.studyMods} Modul</strong><span>Ringkas &amp; detail</span></div>
        <div class="stat"><strong>${stats.quizCount} Soal</strong><span>Bank kuis &amp; ujian</span></div>
        <div class="stat"><strong>${stats.labCount} Lab</strong><span>Simulasi interaktif</span></div>
        <div class="stat"><strong>${stats.driveCount} File</strong><span>Arsip Drive publik</span></div>
      </div>
    </article>

    <div class="plan-strip">
      <span><strong>Rencana modul berikutnya:</strong> Jadwal kelas (<code>/jadwal/</code>), rekap kas (<code>/kas/</code>), dan etalase proyek (<code>/proyek/</code>).</span>
      <a href="./belajar/" style="color:var(--primary);text-decoration:none;font-weight:700;">Mulai belajar &rarr;</a>
    </div>

    <footer>
      <span>TRK26 &middot; D4 Teknologi Rekayasa Komputer Polines</span>
      <span><a href="./belajar/">Portal Belajar</a> &middot; <a href="./privacy">Kebijakan Privasi</a></span>
    </footer>
  </div>
</body>
</html>
`;
}

function buildRootPrivacyHtml({ csp, appSubpath }) {
  const raw = fs.readFileSync(path.join(PORTAL_DIR, 'privacy.html'), 'utf8');
  return raw
    .replace(/<title>.*?<\/title>/, '<title>Kebijakan Privasi — TRK26</title>')
    .replace(/<meta http-equiv="Content-Security-Policy" content="[^"]*" \/>/, `<meta http-equiv="Content-Security-Policy" content="${csp}" />`)
    .replace(/(src|href)="assets\//g, `$1="${appSubpath}/assets/`)
    .replace(
      '<a class="back-link" href="./">&larr; Kembali ke TRK26</a>',
      '<a class="back-link" href="./belajar/">&larr; Buka TRK26</a> &nbsp;&middot;&nbsp; <a class="back-link" href="./">Hub TRK26</a>'
    )
    .replace(
      'TRK26 &middot; <a href="./">Beranda Portal</a>',
      'TRK26 &middot; <a href="./">Hub Angkatan</a> &middot; <a href="./belajar/">TRK26</a>'
    )
    .replaceAll('href="./belajar/', `href="./${appSubpath}/`);
}

function buildBundleHtml(dataScriptTags, { csp, publicUrl = '' } = {}) {
  const effectiveCsp = csp || buildCsp();
  const cleanPublicUrl = String(publicUrl || '').trim().replace(/\/+$/, '');
  const ogExtra = cleanPublicUrl
    ? `\n  <meta property="og:url" content="${cleanPublicUrl}/" />\n  <meta property="og:image" content="${cleanPublicUrl}/assets/og-preview.png" />\n  <meta property="og:image:alt" content="TRK26 D4 TRK Polines" />\n  <meta name="twitter:card" content="summary_large_image" />\n  <meta name="twitter:image" content="${cleanPublicUrl}/assets/og-preview.png" />`
    : `\n  <meta name="twitter:card" content="summary" />`;
  return `<!DOCTYPE html>
<html lang="id" data-theme="light" data-scheme="light">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
  <meta name="mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
  <title>TRK26 — D4 TRK Polines</title>
  <meta name="description" content="Portal belajar interaktif offline-first untuk 9 mata kuliah dan 9 lab praktik Prodi D4 TRK Polines." />
  <meta name="theme-color" content="#2563eb" />
  <meta name="referrer" content="strict-origin-when-cross-origin" />
  <meta http-equiv="Content-Security-Policy" content="${effectiveCsp}" />
  <meta property="og:title" content="TRK26 — D4 TRK Polines" />
  <meta property="og:description" content="9 mata kuliah, 9 lab interaktif, flashcard 3D, simulasi ujian, dan materi ringkas/detail offline-first." />
  <meta property="og:type" content="website" />
  <meta property="og:locale" content="id_ID" />${ogExtra}
  <meta name="twitter:title" content="TRK26 — D4 TRK Polines" />
  <meta name="twitter:description" content="Portal belajar interaktif offline-first untuk 9 mata kuliah dan 9 lab Prodi D4 TRK Polines." />
  ${cleanPublicUrl ? `<link rel="canonical" href="${cleanPublicUrl}/" />\n  ` : ''}<link rel="manifest" href="manifest.json" />
  <link rel="icon" type="image/svg+xml" href="assets/icon.svg" />
  <link rel="apple-touch-icon" href="assets/icon-192.png" />
  <script src="assets/theme-init.js"></script>
  <link rel="stylesheet" href="assets/app.css" />
</head>
<body>
  <div id="readingProgressBar" class="reading-progress-bar" aria-hidden="true">
    <div id="readingProgressFill" class="reading-progress-fill"></div>
  </div>
  <div id="appRoot"><p role="status">Memuat TRK26… Jika halaman belum terbuka, sambungkan internet dan muat ulang. Data lokal tidak perlu dihapus.</p></div>
  <div id="portalOverlayRoot"></div>

  <script src="assets/core.bundle.js"></script>
  ${dataScriptTags.map(t => `<script src="${t}"></script>`).join('\n  ')}
  <script src="assets/labs.bundle.js"></script>
  <script src="assets/app.js"></script>
</body>
</html>
`;
}

function buildBundleSw(precacheList, dir) {
  // Use the same install and fetch policy for source and bundled deployments.
  const source = fs.readFileSync(path.join(PORTAL_DIR, 'sw.js'), 'utf8');
  const name = /const CACHE_NAME = 'portal-ti1a-v[^']+';/;
  const urls = /const PRECACHE_URLS = \[[\s\S]*?\];/;
  if (!name.test(source) || !urls.test(source)) throw new Error('Format sw.js tidak dikenali');
  const hash = createHash('sha256').update(source);
  for (const url of precacheList) hash.update(url).update(fs.readFileSync(path.join(dir, url === './' ? 'index.html' : url)));
  return source
    .replace(name, `const CACHE_NAME = 'portal-ti1a-v${VERSION}-bundle-${hash.digest('hex').slice(0,16)}';`)
    .replace(urls, () => 'const PRECACHE_URLS = ' + JSON.stringify(precacheList, null, 2) + ';');
}

function listFilesRecursive(dir, root = dir) {
  let out = [];
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, ent.name);
    if (ent.isDirectory()) out = out.concat(listFilesRecursive(full, root));
    else out.push({ full, rel: path.relative(root, full).replace(/\\/g, '/'), size: fs.statSync(full).size });
  }
  return out;
}

function writePosixZip(srcDir, zipPath) {
  const entries = listFilesRecursive(srcDir).sort((a, b) => a.rel.localeCompare(b.rel));
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const ent of entries) {
    const posixName = ent.rel.replace(/\\/g, '/');
    const nameBuf = Buffer.from(posixName, 'utf8');
    const data = fs.readFileSync(ent.full);
    const compressed = zlib.deflateRawSync(data, { level: 9 });
    const crc = crc32(data);

    // Local file header (30 bytes + name)
    const lh = Buffer.alloc(30);
    lh.writeUInt32LE(0x04034b50, 0);
    lh.writeUInt16LE(20, 4);      // version needed
    lh.writeUInt16LE(0x0800, 6);  // UTF-8 flag
    lh.writeUInt16LE(8, 8);       // deflate
    lh.writeUInt16LE(0, 10);      // mod time
    lh.writeUInt16LE(0x5421, 12); // mod date (2022-01-01)
    lh.writeUInt32LE(crc, 14);
    lh.writeUInt32LE(compressed.length, 18);
    lh.writeUInt32LE(data.length, 22);
    lh.writeUInt16LE(nameBuf.length, 26);
    lh.writeUInt16LE(0, 28);
    localParts.push(lh, nameBuf, compressed);

    // Central directory header (46 bytes + name)
    const ch = Buffer.alloc(46);
    ch.writeUInt32LE(0x02014b50, 0);
    ch.writeUInt16LE(20, 4);      // version made by
    ch.writeUInt16LE(20, 6);      // version needed
    ch.writeUInt16LE(0x0800, 8);  // UTF-8 flag
    ch.writeUInt16LE(8, 10);      // deflate
    ch.writeUInt16LE(0, 12);      // mod time
    ch.writeUInt16LE(0x5421, 14); // mod date
    ch.writeUInt32LE(crc, 16);
    ch.writeUInt32LE(compressed.length, 20);
    ch.writeUInt32LE(data.length, 24);
    ch.writeUInt16LE(nameBuf.length, 28);
    ch.writeUInt16LE(0, 30);      // extra len
    ch.writeUInt16LE(0, 32);      // comment len
    ch.writeUInt16LE(0, 34);      // disk start
    ch.writeUInt16LE(0, 36);      // internal attr
    ch.writeUInt32LE(0, 38);      // external attr
    ch.writeUInt32LE(offset, 42);
    centralParts.push(ch, nameBuf);

    offset += lh.length + nameBuf.length + compressed.length;
  }

  const centralBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(centralBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  const zipBuf = Buffer.concat([...localParts, centralBuf, eocd]);
  fs.writeFileSync(zipPath, zipBuf);
  return { count: entries.length, bytes: zipBuf.length, names: entries.map(e => e.rel.replace(/\\/g, '/')) };
}

function main() {
  const supabaseOrigin = readCloudOrigin();
  const siteOrigin = String(process.env.PORTAL_SITE_ORIGIN || process.env.PORTAL_PUBLIC_URL || 'https://trk26.pages.dev').trim().replace(/\/+$/, '');
  const rawSubpath = Object.prototype.hasOwnProperty.call(process.env, 'PORTAL_APP_SUBPATH')
    ? process.env.PORTAL_APP_SUBPATH
    : 'belajar';
  const appSubpath = String(rawSubpath || '').trim().replace(/^\/+|\/+$/g, '');
  const appPublicUrl = appSubpath ? `${siteOrigin}/${appSubpath}` : siteOrigin;
  const stats = computePortalStats();

  // 1. Generate OG Preview PNG into source portal assets
  const ogSourcePath = path.join(PORTAL_DIR, 'assets', 'og-preview.png');
  const ogBytes = generateOgPreviewPng(ogSourcePath);

  // 2. Recreate release directories cleanly
  fs.rmSync(OPENBOT_DIR, { recursive: true, force: true });
  fs.rmSync(CF_DIR, { recursive: true, force: true });
  fs.rmSync(CF_ZIP_PATH, { force: true });
  fs.mkdirSync(path.join(OPENBOT_DIR, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(OPENBOT_DIR, 'data'), { recursive: true });

  // 3. Copy static assets
  const copyList = [
    'manifest.json',
    'privacy.html',
    'assets/app.css',
    'assets/theme-init.js',
    'assets/app.js',
    'assets/icon.svg',
    'assets/icon-192.png',
    'assets/icon-512.png',
    'assets/og-preview.png'
  ];
  for (const rel of copyList) {
    fs.copyFileSync(path.join(PORTAL_DIR, rel), path.join(OPENBOT_DIR, rel));
  }

  // 4. Bundle JS cleanly (redact local relPath & NIM inside public sources.js)
  const coreBundle = joinJsFiles(CORE_FILES);
  const labsBundle = joinJsFiles(LAB_FILES);
  fs.writeFileSync(path.join(OPENBOT_DIR, 'assets', 'core.bundle.js'), coreBundle, 'utf8');
  fs.writeFileSync(path.join(OPENBOT_DIR, 'assets', 'labs.bundle.js'), labsBundle, 'utf8');

  const combinedData = joinJsFiles(DATA_FILES, (rel, raw) => {
    if (rel === 'data/sources.js') return sanitizePublicSourcesJs(raw);
    return raw;
  });

  let dataScripts = [];
  if (Buffer.byteLength(combinedData, 'utf8') <= 900_000) {
    fs.writeFileSync(path.join(OPENBOT_DIR, 'data', 'courses.bundle.js'), combinedData, 'utf8');
    dataScripts = ['data/courses.bundle.js'];
  } else {
    const mid = Math.ceil(DATA_FILES.length / 2);
    const partA = joinJsFiles(DATA_FILES.slice(0, mid), (rel, raw) => rel === 'data/sources.js' ? sanitizePublicSourcesJs(raw) : raw);
    const partB = joinJsFiles(DATA_FILES.slice(mid), (rel, raw) => rel === 'data/sources.js' ? sanitizePublicSourcesJs(raw) : raw);
    fs.writeFileSync(path.join(OPENBOT_DIR, 'data', 'courses-a.bundle.js'), partA, 'utf8');
    fs.writeFileSync(path.join(OPENBOT_DIR, 'data', 'courses-b.bundle.js'), partB, 'utf8');
    dataScripts = ['data/courses-a.bundle.js', 'data/courses-b.bundle.js'];
  }

  // 5. Write index.html & sw.js (openbot-site stays strict without Cloudflare analytics domain)
  fs.writeFileSync(
    path.join(OPENBOT_DIR, 'index.html'),
    buildBundleHtml(dataScripts, { csp: buildCsp({ supabaseOrigin, includeCfAnalytics: false, includeFrameAncestors: false }) }),
    'utf8'
  );
  const precache = [
    './',
    './index.html',
    './privacy.html',
    './manifest.json',
    './assets/app.css',
    './assets/theme-init.js',
    './assets/core.bundle.js',
    ...dataScripts.map(s => './' + s),
    './assets/labs.bundle.js',
    './assets/app.js',
    './assets/icon.svg',
    './assets/icon-192.png',
    './assets/icon-512.png',
    './assets/og-preview.png'
  ];
  fs.writeFileSync(path.join(OPENBOT_DIR, 'sw.js'), buildBundleSw(precache, OPENBOT_DIR), 'utf8');

  // 6. Build cloudflare-pages/ with expandable root Hub + /belajar/ subpath + root privacy + _headers + POSIX ZIP
  fs.mkdirSync(CF_DIR, { recursive: true });
  const cfAppDir = appSubpath ? path.join(CF_DIR, appSubpath) : CF_DIR;
  fs.cpSync(OPENBOT_DIR, cfAppDir, { recursive: true });
  const cfCsp = buildCsp({ supabaseOrigin, includeCfAnalytics: true, includeFrameAncestors: false });
  fs.writeFileSync(
    path.join(cfAppDir, 'index.html'),
    buildBundleHtml(dataScripts, { csp: cfCsp, publicUrl: appPublicUrl }),
    'utf8'
  );
  if (appSubpath) {
    fs.writeFileSync(
      path.join(CF_DIR, 'index.html'),
      buildRootHubHtml({ csp: cfCsp, siteOrigin, version: VERSION, stats }),
      'utf8'
    );
    fs.writeFileSync(
      path.join(CF_DIR, 'privacy.html'),
      buildRootPrivacyHtml({ csp: cfCsp, appSubpath }),
      'utf8'
    );
  }
  fs.writeFileSync(path.join(CF_DIR, '_headers'), buildCfHeaders({ supabaseOrigin }), 'utf8');
  fs.writeFileSync(path.join(cfAppDir, 'sw.js'), buildBundleSw(precache, cfAppDir), 'utf8');
  const zipInfo = writePosixZip(CF_DIR, CF_ZIP_PATH);

  // 7. Strict assertions on openbot-site/, cloudflare-pages/, and POSIX ZIP
  const files = listFilesRecursive(OPENBOT_DIR);
  const totalBytes = files.reduce((s, f) => s + f.size, 0);
  if (files.length > 20) throw new Error(`openbot-site file count ${files.length} > 20`);
  if (totalBytes > 2_000_000) throw new Error(`openbot-site total size ${totalBytes} > 2 MB`);
  for (const f of files) {
    const ext = path.extname(f.rel).toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) throw new Error(`Disallowed extension in openbot-site: ${f.rel}`);
    if (f.size > 1_000_000) throw new Error(`File exceeds 1 MB: ${f.rel} (${f.size})`);
    if (ext === '.js') {
      execFileSync(process.execPath, ['--check', f.full], { stdio: 'inherit' });
    }
    if (['.html', '.js', '.css', '.json'].includes(ext)) {
      const txt = fs.readFileSync(f.full, 'utf8');
      if (/4\.?33\.?26\.?0\.?02/.test(txt)) {
        throw new Error(`NIM leak detected in release file: ${f.rel}`);
      }
    }
  }
  const cfFiles = listFilesRecursive(CF_DIR);
  for (const f of cfFiles) {
    const ext = path.extname(f.rel).toLowerCase();
    if (ext === '.js') {
      execFileSync(process.execPath, ['--check', f.full], { stdio: 'inherit' });
    }
    if (['.html', '.js', '.css', '.json'].includes(ext) || f.rel === '_headers') {
      const txt = fs.readFileSync(f.full, 'utf8');
      if (/4\.?33\.?26\.?0\.?02/.test(txt)) {
        throw new Error(`NIM leak detected in cloudflare-pages file: ${f.rel}`);
      }
    }
  }
  for (const name of zipInfo.names) {
    if (name.includes('\\')) throw new Error(`Backslash found in ZIP entry: ${name}`);
  }
  // Ensure every precache URL exists in both openbot-site/ and cloudflare-pages/<appSubpath>/
  for (const u of precache) {
    if (u === './') continue;
    const relP = u.replace(/^\.\//, '');
    if (!fs.existsSync(path.join(OPENBOT_DIR, relP))) throw new Error(`Missing precache file in openbot-site: ${u}`);
    if (!fs.existsSync(path.join(cfAppDir, relP))) throw new Error(`Missing precache file in cloudflare-pages app dir: ${u}`);
  }

  console.log(JSON.stringify({
    ok: true,
    version: VERSION,
    supabaseOrigin: supabaseOrigin || null,
    siteOrigin,
    appSubpath: appSubpath || null,
    appPublicUrl,
    stats,
    ogPreviewBytes: ogBytes,
    openbotFileCount: files.length,
    openbotTotalBytes: totalBytes,
    cfFileCount: cfFiles.length,
    cfZipPath: CF_ZIP_PATH,
    cfZipBytes: zipInfo.bytes,
    cfZipEntryCount: zipInfo.count,
    cfZipEntries: zipInfo.names,
    dataBundles: dataScripts,
    files: files.map(f => ({ rel: f.rel, bytes: f.size }))
  }, null, 2));
}

main();
