(function () {
  'use strict';

  const DANGEROUS_KEYS = Object.freeze(['__proto__', 'constructor', 'prototype']);
  const VALID_COLOR_RE = /^(?:#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})|(?:rgb|rgba|hsl|hsla)\(\s*[0-9.,%\s/+-]+\)|var\(--[a-z0-9-]+\))$/i;
  const VALID_GRADIENT_RE = /^(?:repeating-)?(?:linear|radial)-gradient\([0-9a-zA-Z#(),.%\s/+_-]+\)$/;
  const PROTOCOL_SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;

  function esc(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeExternalUrl(raw) {
    if (typeof raw !== 'string') return '';
    const trimmed = raw.trim();
    if (!trimmed) return '';
    try {
      const parsed = new URL(trimmed);
      if (parsed.username || parsed.password) return '';
      const proto = parsed.protocol.toLowerCase();
      if (proto === 'https:') return parsed.href;
      if (proto === 'http:' && (parsed.hostname === 'localhost' || parsed.hostname === '127.0.0.1')) {
        return parsed.href;
      }
      return '';
    } catch {
      return '';
    }
  }

  function safeRelPath(raw) {
    if (typeof raw !== 'string') return '';
    const trimmed = raw.trim();
    if (!trimmed || trimmed.indexOf('\0') !== -1) return '';
    if (PROTOCOL_SCHEME_RE.test(trimmed)) return '';
    if (/^[/\\]{2}/.test(trimmed)) return '';
    const normalized = trimmed.replace(/\\/g, '/');
    const segments = normalized.split('/');
    const encoded = [];
    for (let i = 0; i < segments.length; i++) {
      const seg = segments[i];
      if (!seg && i === 0) return ''; // disallow root-relative paths
      if (!seg) continue;
      if (seg === '.' || seg === '..') {
        encoded.push(seg);
      } else {
        encoded.push(encodeURIComponent(seg));
      }
    }
    return encoded.join('/');
  }

  function isLocalFileContext() {
    try {
      return typeof location !== 'undefined' && location.protocol === 'file:';
    } catch {
      return false;
    }
  }

  function isLocalDevContext() {
    try {
      if (typeof location === 'undefined') return false;
      return (
        location.protocol === 'file:' ||
        location.hostname === 'localhost' ||
        location.hostname === '127.0.0.1'
      );
    } catch {
      return false;
    }
  }

  function safeCssColor(raw, fallback) {
    const fb = typeof fallback === 'string' ? fallback : '#2563eb';
    if (typeof raw !== 'string') return fb;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 80) return fb;
    return VALID_COLOR_RE.test(trimmed) ? trimmed : fb;
  }

  function safeCssGradient(raw, fallback) {
    const fb = typeof fallback === 'string'
      ? fallback
      : 'linear-gradient(135deg, #1d4ed8 0%, #0284c7 100%)';
    if (typeof raw !== 'string') return fb;
    const trimmed = raw.trim();
    if (!trimmed || trimmed.length > 240) return fb;
    const lower = trimmed.toLowerCase();
    if (
      lower.includes(';') ||
      lower.includes('{') ||
      lower.includes('}') ||
      lower.includes('url(') ||
      lower.includes('expression(') ||
      lower.includes('@import') ||
      lower.includes('<') ||
      lower.includes('>')
    ) {
      return fb;
    }
    if (/^linear-gradient\(/i.test(trimmed) && VALID_GRADIENT_RE.test(trimmed)) {
      return trimmed;
    }
    return fb;
  }

  function stripDangerousKeys(value, depth) {
    const d = depth || 0;
    if (d > 12) return null;
    if (value === null || typeof value !== 'object') return value;
    if (Array.isArray(value)) {
      return value.map(item => stripDangerousKeys(item, d + 1));
    }
    const clean = Object.create(null);
    const keys = Object.keys(value);
    for (let i = 0; i < keys.length; i++) {
      const k = keys[i];
      if (DANGEROUS_KEYS.indexOf(k) !== -1) continue;
      clean[k] = stripDangerousKeys(value[k], d + 1);
    }
    return Object.assign({}, clean);
  }

  function sanitizeText(raw, maxLen) {
    if (raw === null || raw === undefined) return '';
    let str = String(raw);
    // Remove ASCII control chars except \t (0x09), \n (0x0A), \r (0x0D)
    str = str.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '');
    const limit = typeof maxLen === 'number' && maxLen >= 0 ? maxLen : str.length;
    if (str.length > limit) {
      str = str.slice(0, limit);
    }
    return str;
  }

  function clampNumber(n, min, max, fallback) {
    const num = Number(n);
    if (!Number.isFinite(num)) return fallback;
    if (num < min) return min;
    if (num > max) return max;
    return num;
  }

  window.PortalSecurity = Object.freeze({
    esc,
    safeExternalUrl,
    safeRelPath,
    isLocalFileContext,
    isLocalDevContext,
    safeCssColor,
    safeCssGradient,
    stripDangerousKeys,
    sanitizeText,
    clampNumber
  });
})();
