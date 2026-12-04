window.AgendaPwa = (function () {
  'use strict';

  let deferredPrompt = null;
  let banner = null;

  function init() {
    banner = document.getElementById('installBanner');

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (!window.AgendaStorage.isInstallDismissed()) {
        banner.classList.add('visible');
      }
    });

    window.addEventListener('appinstalled', () => {
      banner.classList.remove('visible');
      window.AgendaStorage.dismissInstall();
      window.AgendaToast.show('agenda88 installed');
    });

    document.getElementById('installBtn').addEventListener('click', promptInstall);
    document.getElementById('dismissInstall').addEventListener('click', () => {
      banner.classList.remove('visible');
      window.AgendaStorage.dismissInstall();
    });

    window.addEventListener('online', () => {
      window.AgendaToast.show('Back online');
    });

    window.addEventListener('offline', () => {
      window.AgendaToast.show('You are offline — data is safe');
    });
  }

  function promptInstall() {
    if (!deferredPrompt) {
      window.AgendaToast.show('Installation not available');
      return;
    }
    deferredPrompt.prompt();
    deferredPrompt.userChoice.then((choice) => {
      if (choice.outcome === 'accepted') {
        banner.classList.remove('visible');
      }
      deferredPrompt = null;
    });
  }

  return { init };
})();
