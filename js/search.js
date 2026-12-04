window.AgendaSearch = (function () {
  'use strict';

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  let modal = null;
  let input = null;
  let results = null;

  function init() {
    modal = document.getElementById('searchModal');
    input = document.getElementById('searchInput');
    results = document.getElementById('searchResults');

    document.getElementById('closeSearchModal').addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    input.addEventListener('input', () => render(input.value));

    results.addEventListener('click', (e) => {
      const item = e.target.closest('.search-item');
      if (!item) return;
      const date = item.dataset.date;
      if (!date) return;
      const parts = date.split('-').map(Number);
      window.AgendaState.set('currentYear', parts[0]);
      window.AgendaState.set('currentMonth', parts[1] - 1);
      window.AgendaCalendar.render();
      close();
      setTimeout(() => window.AgendaEvents.open(parts[2], parts[1] - 1, parts[0]), 200);
    });
  }

  function open() {
    modal.classList.add('active');
    input.value = '';
    results.innerHTML = '';
    setTimeout(() => input.focus(), 200);
  }

  function close() {
    modal.classList.remove('active');
  }

  function render(query) {
    results.innerHTML = '';
    const q = query.trim().toLowerCase();
    if (!q) return;

    const events = window.AgendaStorage.getEvents();
    const matches = [];
    Object.keys(events).forEach((key) => {
      events[key].forEach((evt) => {
        const haystack = `${evt.title} ${evt.desc || ''}`.toLowerCase();
        if (haystack.indexOf(q) !== -1) matches.push({ key, evt });
      });
    });

    if (matches.length === 0) {
      const empty = document.createElement('div');
      empty.className = 'search-empty';
      empty.textContent = 'No events found.';
      results.appendChild(empty);
      return;
    }

    matches.sort((a, b) => a.key.localeCompare(b.key));

    matches.forEach(({ key, evt }) => {
      const parts = key.split('-').map(Number);
      const dateLabel = `${MONTHS[parts[1] - 1]} ${parts[2]}, ${parts[0]}`;

      const item = document.createElement('div');
      item.className = 'search-item';
      item.dataset.date = key;
      item.style.setProperty('--evt-color', window.AgendaEvents.COLOR_MAP[evt.color] || window.AgendaEvents.COLOR_MAP.orange);

      const dateEl = document.createElement('div');
      dateEl.className = 'search-item-date';
      dateEl.textContent = evt.time ? `${dateLabel} — ${evt.time}` : dateLabel;

      const titleEl = document.createElement('div');
      titleEl.className = 'search-item-title';
      titleEl.textContent = evt.title;

      item.appendChild(dateEl);
      item.appendChild(titleEl);
      results.appendChild(item);
    });
  }

  return { init, open, close };
})();
