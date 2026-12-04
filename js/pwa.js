window.AgendaPwa = (function () {
  'use strict';

  let deferredPrompt = null;
  let installBtn = null;

  function init() {
    installBtn = document.getElementById('installAppBtn');

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }

    if (window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true) {
      if (installBtn) installBtn.classList.add('hidden');
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
    });

    window.addEventListener('appinstalled', () => {
      if (installBtn) installBtn.classList.add('hidden');
      window.AgendaToast.show('agenda88 installed successfully');
    });

    if (installBtn) {
      installBtn.addEventListener('click', handleInstallClick);
    }

    window.addEventListener('online', () => {
      window.AgendaToast.show('Back online');
    });

    window.addEventListener('offline', () => {
      window.AgendaToast.show('You are offline — data is safe');
    });
  }

  function handleInstallClick() {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choice) => {
        if (choice.outcome === 'accepted') {
          if (installBtn) installBtn.classList.add('hidden');
        }
        deferredPrompt = null;
      });
    } else {
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
      if (isIOS) {
        window.AgendaToast.show('Tap "Share" then "Add to Home Screen" to install.');
      } else {
        window.AgendaToast.show('Use your browser menu and select "Install App" or "Add to Home Screen".');
      }
    }
  }

  return { init };
})();
