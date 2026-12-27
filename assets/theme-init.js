(function () {
  'use strict';
  try {
    var THEME_META = {
      light: { scheme: 'light', color: '#2563eb' },
      paper: { scheme: 'light', color: '#b45309' },
      mint: { scheme: 'light', color: '#0f766e' },
      dark: { scheme: 'dark', color: '#111b2e' },
      nord: { scheme: 'dark', color: '#2e3440' },
      obsidian: { scheme: 'dark', color: '#11111c' }
    };
    var session = JSON.parse(localStorage.getItem('portal_ti1a_cloud_session_v1') || 'null');
    var suffix = session?.access_token && session.user?.id ? ':user:' + session.user.id : ':guest';
    var raw = JSON.parse(localStorage.getItem('portal_ti1a_state_v1' + suffix) || '{}');
    var theme = (raw && Object.prototype.hasOwnProperty.call(THEME_META, raw.theme)) ? raw.theme : (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    var meta = THEME_META[theme];
    var el = document.documentElement;
    el.setAttribute('data-theme', theme);
    el.setAttribute('data-scheme', meta.scheme);
    var tc = document.querySelector('meta[name="theme-color"]');
    if (tc) tc.setAttribute('content', meta.color);
  } catch (e) {}
})();
