window.AgendaToast = (function () {
  'use strict';

  let toastEl = null;
  let timer = null;

  function ensure() {
    if (!toastEl) toastEl = document.getElementById('toast');
    return toastEl;
  }

  function show(message, duration) {
    const el = ensure();
    if (!el) return;
    el.textContent = message;
    el.classList.add('visible');
    clearTimeout(timer);
    timer = setTimeout(() => {
      el.classList.remove('visible');
    }, duration || 2400);
  }

  return { show };
})();
