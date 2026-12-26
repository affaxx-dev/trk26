(function () {
  'use strict';

  // Konfigurasi publik opsional untuk Cloud Sync (Supabase + Google Sign-In).
  // Biarkan kosong untuk menjalankan portal dalam mode Offline-First (Lokal) tanpa panggilan jaringan eksternal.
  window.PORTAL_CLOUD_CONFIG = Object.freeze({
    provider: 'supabase',
    supabaseUrl: 'https://ipcesvugkleendfwkivv.supabase.co',
    supabaseAnonKey: 'sb_publishable_x2pSTaEXk6AAjvtoxqlsdQ_VbvfN9yi',
    allowedEmailDomain: '',
    autoSyncOnLogin: true
  });
})();
