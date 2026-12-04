window.AgendaThemes = (function () {
  'use strict';

  const THEMES = ['cream', 'midnight', 'sepia', 'ocean', 'forest', 'sunset', 'lavender', 'mono', 'blossom', 'neon'];

  const COLORS = {
    cream: '#fdfbf7',
    midnight: '#1a1a2e',
    sepia: '#f4ecd8',
    ocean: '#e0f2f7',
    forest: '#eaf4e8',
    sunset: '#fff3e0',
    lavender: '#f3e8ff',
    mono: '#f5f5f5',
    blossom: '#fce4ec',
    neon: '#0a0a0a'
  };

  function apply(index, persist) {
    const idx = ((index % THEMES.length) + THEMES.length) % THEMES.length;
    const theme = THEMES[idx];
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', COLORS[theme]);
    window.AgendaState.set('themeIndex', idx);
    if (persist) window.AgendaStorage.saveTheme(theme);
  }

  function next() {
    const current = window.AgendaState.get().themeIndex;
    apply(current + 1, true);
  }

  function init() {
    const saved = window.AgendaStorage.getTheme();
    const idx = saved && THEMES.indexOf(saved) > -1 ? THEMES.indexOf(saved) : 0;
    apply(idx, false);
  }

  return { init, next, apply, THEMES };
})();
