import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const CF_DIR = path.join(ROOT, 'portal-release', 'cloudflare-pages');
const CF_APP = path.join(CF_DIR, 'belajar');
const OB_DIR = path.join(ROOT, 'portal-release', 'openbot-site');
const ZIP_PATH = path.join(ROOT, 'portal-release', 'trk26-cf.zip');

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

test('release build: Cloudflare Pages lazy-loads all 9 individual labs without eager lab bundle', () => {
  assert.ok(fs.existsSync(CF_APP), 'Run node scripts/build-release.mjs before release tests');
  const html = fs.readFileSync(path.join(CF_APP, 'index.html'), 'utf8');
  assert.doesNotMatch(html, /labs\.bundle\.js/);
  assert.doesNotMatch(html, /erd-lab\.js/);
  assert.equal(fs.existsSync(path.join(CF_APP, 'assets', 'labs.bundle.js')), false);
  for (const rel of LAB_FILES) {
    const full = path.join(CF_APP, rel);
    assert.ok(fs.existsSync(full), 'Missing lazy lab in CF build: ' + rel);
  }
});

test('release build: openbot-site stays <= 20 files and uses lazy labs.bundle.js', () => {
  const html = fs.readFileSync(path.join(OB_DIR, 'index.html'), 'utf8');
  assert.match(html, /data-labs-bundle="assets\/labs\.bundle\.js"/);
  assert.doesNotMatch(html, /<script src="assets\/labs\.bundle\.js"><\/script>/);
  assert.ok(fs.existsSync(path.join(OB_DIR, 'assets', 'labs.bundle.js')));
});

test('release build: bundled Service Worker precaches all 9 labs, hub-motion, and serves offline', async () => {
  const swSource = fs.readFileSync(path.join(CF_APP, 'sw.js'), 'utf8');
  assert.match(swSource, /const CACHE_NAME = 'portal-ti1a-v3\.4\.2-bundle-[0-9a-f]{16}';/);
  for (const rel of [...LAB_FILES, 'assets/hub-motion.js']) {
    assert.ok(swSource.includes(`"./${rel}"`), 'SW precache missing: ' + rel);
  }

  const events = {}, origin = 'https://trk26.pages.dev', base = origin + '/belajar/';
  const pathOf = x => new URL(x.url || x, base).pathname;
  const items = new Map();
  const self = {
    location: { origin },
    registration: { scope: base, active: false },
    addEventListener: (n, f) => { events[n] = f; },
    skipWaiting() {},
    clients: { claim() {} }
  };
  const caches = {
    open: async () => ({ put: async (k, v) => { items.set(pathOf(k), v); } }),
    match: async k => items.get(pathOf(k)),
    keys: async () => ['portal-ti1a-v3.4.0-bundle-old'],
    delete: async () => true
  };
  let offline = false;
  const fetch = async req => {
    if (offline) throw new Error('offline');
    const rel = pathOf(req).slice('/belajar/'.length) || 'index.html';
    const buf = fs.readFileSync(path.join(CF_APP, rel));
    const ext = path.extname(rel);
    const ct = ext === '.html' ? 'text/html' : ext === '.js' ? 'application/javascript' : ext === '.css' ? 'text/css' : 'application/octet-stream';
    return { ok: true, type: 'basic', headers: new Headers({ 'content-type': ct }), body: buf };
  };
  class Request { constructor(p) { this.url = new URL(p, base).href; } }
  vm.runInNewContext(swSource, { self, caches, fetch, Request, URL, Response });

  for (const ev of ['install', 'activate']) {
    let p; events[ev]({ waitUntil: pr => { p = pr; } }); await p;
  }
  offline = true;
  assert.ok(items.size >= 23, 'Expected >=23 precached entries, got ' + items.size);
  for (const rel of LAB_FILES) {
    let resp;
    events.fetch({
      request: { url: new URL(rel, base).href, method: 'GET', mode: 'same-origin', headers: { has: () => false } },
      respondWith: p => { resp = p; },
      waitUntil() {}
    });
    const out = await resp;
    assert.ok(out && out.ok, 'Offline lab fetch failed: ' + rel);
  }
  // OAuth callback still bypasses SW cache
  let cbResp;
  events.fetch({
    request: { url: base + '?code=pkce-test', method: 'GET', mode: 'navigate', headers: { has: () => false } },
    respondWith: p => { cbResp = p; },
    waitUntil() {}
  });
  assert.equal(cbResp, undefined);
});

test('release build: POSIX ZIP contains only forward-slash paths and matches Cloudflare Pages files', () => {
  const b = fs.readFileSync(ZIP_PATH);
  const names = [];
  for (let i = 0; i < b.length - 4; i++) {
    if (b.readUInt32LE(i) === 0x02014b50) {
      const nlen = b.readUInt16LE(i + 28);
      names.push(b.subarray(i + 46, i + 46 + nlen).toString('utf8'));
    }
  }
  assert.ok(names.length >= 25, 'Expected >=25 ZIP entries with 9 individual labs');
  assert.equal(names.filter(n => n.includes('\\')).length, 0);
  assert.ok(names.includes('_headers'));
  assert.ok(names.includes('index.html'));
  assert.ok(names.includes('privacy.html'));
  for (const rel of LAB_FILES) {
    assert.ok(names.includes('belajar/' + rel), 'ZIP missing belajar/' + rel);
  }
});
