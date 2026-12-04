window.AgendaPwa = (function () {
  'use strict';

  let deferredPrompt = null;
  let installBtn = null;

  function init() {
    installBtn = document.getElementById('installAppBtn');

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.classList.remove('hidden');
    });

    window.addEventListener('appinstalled', () => {
      if (installBtn) installBtn.classList.add('hidden');
      window.AgendaStorage.dismissInstall();
      window.AgendaToast.show('agenda88 installed');
    });

    if (installBtn) {
      installBtn.addEventListener('click', promptInstall);
    }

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
        if (installBtn) installBtn.classList.add('hidden');
      }
      deferredPrompt = null;
    });
  }

  return { init };
})();
