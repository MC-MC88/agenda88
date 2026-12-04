window.AgendaEvents = (function () {
  'use strict';

  const COLOR_MAP = {
    orange: '#e67e22',
    blue: '#3498db',
    green: '#2ecc71',
    red: '#e74c3c',
    purple: '#9b59b6'
  };

  let modal = null;
  let titleInput = null;
  let timeInput = null;
  let descInput = null;
  let colorPicker = null;
  let eventList = null;
  let modalDate = null;

  function init() {
    modal = document.getElementById('eventModal');
    titleInput = document.getElementById('eventTitle');
    timeInput = document.getElementById('eventTime');
    descInput = document.getElementById('eventDesc');
    colorPicker = document.getElementById('colorPicker');
    eventList = document.getElementById('eventList');
    modalDate = document.getElementById('modalDate');

    document.getElementById('saveEvent').addEventListener('click', saveEvent);
    document.getElementById('closeEventModal').addEventListener('click', close);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) close();
    });

    colorPicker.addEventListener('click', (e) => {
      const btn = e.target.closest('.color-dot');
      if (!btn) return;
      colorPicker.querySelectorAll('.color-dot').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      window.AgendaState.set('selectedColor', btn.dataset.color);
    });

    titleInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        saveEvent();
      }
    });
  }

  function makeKey(year, month, day) {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  }

  function open(day, month, year) {
    const key = makeKey(year, month, day);
    window.AgendaState.set('selectedDate', key);
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    modalDate.textContent = `${months[month]} ${day}, ${year}`;
    titleInput.value = '';
    timeInput.value = '';
    descInput.value = '';
    window.AgendaState.set('selectedColor', 'orange');
    colorPicker.querySelectorAll('.color-dot').forEach((b, i) => {
      b.classList.toggle('active', i === 0);
    });
    modal.classList.add('active');
    renderList();
    setTimeout(() => titleInput.focus(), 250);
  }

  function close() {
    modal.classList.remove('active');
    window.AgendaState.set('selectedDate', null);
  }

  function saveEvent() {
    const title = titleInput.value.trim();
    if (!title) {
      titleInput.focus();
      window.AgendaToast.show('Title is required');
      return;
    }
    const time = timeInput.value.trim();
    const desc = descInput.value.trim();
    const color = window.AgendaState.get().selectedColor || 'orange';
    const key = window.AgendaState.get().selectedDate;
    if (!key) return;

    const events = window.AgendaStorage.getEvents();
    if (!events[key]) events[key] = [];
    events[key].push({
      id: Date.now() + '-' + Math.random().toString(36).slice(2, 8),
      title,
      time,
      desc,
      color
    });
    events[key].sort((a, b) => (a.time || '99:99').localeCompare(b.time || '99:99'));
    window.AgendaStorage.saveEvents(events);
    window.AgendaState.refreshEvents();

    titleInput.value = '';
    timeInput.value = '';
    descInput.value = '';
    titleInput.focus();

    renderList();
    window.AgendaCalendar.render();
    window.AgendaToast.show('Event saved');
  }

  function deleteEvent(id) {
    const key = window.AgendaState.get().selectedDate;
    if (!key) return;
    const events = window.AgendaStorage.getEvents();
    if (!events[key]) return;
    events[key] = events[key].filter((evt) => evt.id !== id);
    if (events[key].length === 0) delete events[key];
    window.AgendaStorage.saveEvents(events);
    window.AgendaState.refreshEvents();
    renderList();
    window.AgendaCalendar.render();
    window.AgendaToast.show('Event deleted');
  }

  function renderList() {
    eventList.innerHTML = '';
    const key = window.AgendaState.get().selectedDate;
    const events = window.AgendaStorage.getEvents();
    if (!key || !events[key] || events[key].length === 0) return;

    events[key].forEach((evt) => {
      const item = document.createElement('div');
      item.className = 'event-item';
      item.style.setProperty('--evt-color', COLOR_MAP[evt.color] || COLOR_MAP.orange);

      const main = document.createElement('div');
      main.className = 'event-item-main';

      const title = document.createElement('div');
      title.className = 'event-item-title';
      title.textContent = evt.title;
      main.appendChild(title);

      if (evt.time) {
        const time = document.createElement('div');
        time.className = 'event-item-time';
        time.textContent = evt.time;
        main.appendChild(time);
      }

      if (evt.desc) {
        const desc = document.createElement('div');
        desc.className = 'event-item-desc';
        desc.textContent = evt.desc;
        main.appendChild(desc);
      }

      item.appendChild(main);

      const del = document.createElement('button');
      del.className = 'delete-event';
      del.setAttribute('aria-label', 'Delete event');
      del.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
      del.addEventListener('click', () => deleteEvent(evt.id));
      item.appendChild(del);

      eventList.appendChild(item);
    });
  }

  return { init, open, close, makeKey, COLOR_MAP };
})();
