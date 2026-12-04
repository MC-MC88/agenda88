window.AgendaStorage = (function () {
  'use strict';

  const EVENTS_KEY = 'agenda88_events';
  const THEME_KEY = 'agenda88_theme';
  const INSTALL_KEY = 'agenda88_install_dismissed';

  function getEvents() {
    try {
      return JSON.parse(localStorage.getItem(EVENTS_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveEvents(events) {
    localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
  }

  function getTheme() {
    return localStorage.getItem(THEME_KEY);
  }

  function saveTheme(theme) {
    localStorage.setItem(THEME_KEY, theme);
  }

  function isInstallDismissed() {
    return localStorage.getItem(INSTALL_KEY) === 'true';
  }

  function dismissInstall() {
    localStorage.setItem(INSTALL_KEY, 'true');
  }

  function clearAll() {
    localStorage.removeItem(EVENTS_KEY);
    localStorage.removeItem(THEME_KEY);
    localStorage.removeItem(INSTALL_KEY);
  }

  return {
    getEvents,
    saveEvents,
    getTheme,
    saveTheme,
    isInstallDismissed,
    dismissInstall,
    clearAll
  };
})();
