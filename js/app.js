(function () {
  'use strict';

  const loadStart = Date.now();
  let preloaderHidden = false;

  function hidePreloader() {
    if (preloaderHidden) return;
    preloaderHidden = true;
    const preloader = document.getElementById('preloader');
    const app = document.getElementById('app');
    if (preloader) preloader.classList.add('hidden');
    if (app) app.classList.add('ready');
  }

  function closeAllModals() {
    document.querySelectorAll('.modal.active').forEach((m) => m.classList.remove('active'));
  }

  function exportData() {
    const data = {
      app: 'agenda88',
      version: '2.0.0',
      exportedAt: new Date().toISOString(),
      events: window.AgendaStorage.getEvents(),
      theme: window.AgendaStorage.getTheme()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `agenda88-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    window.AgendaToast.show('Data exported');
  }

  function importData(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (!parsed || typeof parsed !== 'object') throw new Error('Invalid');
        if (parsed.events && typeof parsed.events === 'object') {
          window.AgendaStorage.saveEvents(parsed.events);
        }
        if (parsed.theme && window.AgendaThemes.THEMES.indexOf(parsed.theme) > -1) {
          window.AgendaThemes.apply(window.AgendaThemes.THEMES.indexOf(parsed.theme), true);
        }
        window.AgendaState.refreshEvents();
        window.AgendaCalendar.render();
        window.AgendaToast.show('Data imported');
        document.getElementById('settingsModal').classList.remove('active');
      } catch (err) {
        window.AgendaToast.show('Invalid file');
      }
    };
    reader.readAsText(file);
  }

  function bindHeader() {
    document.getElementById('themeToggle').addEventListener('click', window.AgendaThemes.next);
    document.getElementById('searchBtn').addEventListener('click', window.AgendaSearch.open);
    document.getElementById('settingsBtn').addEventListener('click', () => {
      document.getElementById('settingsModal').classList.add('active');
    });
    document.getElementById('closeSettingsModal').addEventListener('click', () => {
      document.getElementById('settingsModal').classList.remove('active');
    });
    document.getElementById('settingsModal').addEventListener('click', (e) => {
      if (e.target.id === 'settingsModal') e.target.classList.remove('active');
    });
    document.getElementById('exportBtn').addEventListener('click', exportData);
    document.getElementById('importBtn').addEventListener('click', () => {
      document.getElementById('importFile').click();
    });
    document.getElementById('importFile').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (file) importData(file);
      e.target.value = '';
    });
    document.getElementById('clearBtn').addEventListener('click', () => {
      if (!confirm('Delete all events and reset settings?')) return;
      window.AgendaStorage.clearAll();
      window.AgendaState.refreshEvents();
      window.AgendaState.set('currentMonth', new Date().getMonth());
      window.AgendaState.set('currentYear', new Date().getFullYear());
      window.AgendaCalendar.render();
      window.AgendaThemes.apply(0, false);
      document.getElementById('settingsModal').classList.remove('active');
      window.AgendaToast.show('All data cleared');
    });
  }

  function bindKeyboard() {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAllModals();
        return;
      }
      const tag = (e.target.tagName || '').toLowerCase();
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;

      switch (e.key) {
        case 'ArrowLeft':
          window.AgendaCalendar.prev();
          break;
        case 'ArrowRight':
          window.AgendaCalendar.next();
          break;
        case 't':
        case 'T':
          window.AgendaThemes.next();
          break;
        case '/':
          e.preventDefault();
          window.AgendaSearch.open();
          break;
        case 'n':
        case 'N':
          window.AgendaEvents.open(new Date().getDate(), new Date().getMonth(), new Date().getFullYear());
          break;
      }
    });
  }

  function handleQueryParams() {
    const params = new URLSearchParams(location.search);
    if (params.get('today') === '1') {
      window.AgendaCalendar.goToToday();
    }
    if (params.get('search') === '1') {
      setTimeout(window.AgendaSearch.open, 400);
    }
  }

  function init() {
    window.AgendaThemes.init();
    window.AgendaEvents.init();
    window.AgendaCalendar.init();
    window.AgendaSearch.init();
    window.AgendaPwa.init();
    bindHeader();
    bindKeyboard();
    handleQueryParams();

    window.addEventListener('load', () => {
      const elapsed = Date.now() - loadStart;
      const delay = Math.max(0, 700 - elapsed);
      setTimeout(hidePreloader, delay);
    });
    setTimeout(hidePreloader, 2200);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
