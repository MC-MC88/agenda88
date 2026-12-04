window.AgendaCalendar = (function () {
  'use strict';

  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

  let grid = null;
  let monthYearEl = null;
  let swipeStartX = null;
  let swipeStartY = null;

  function init() {
    grid = document.getElementById('calendarGrid');
    monthYearEl = document.getElementById('monthYear');

    document.getElementById('prevMonth').addEventListener('click', prev);
    document.getElementById('nextMonth').addEventListener('click', next);

    grid.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      swipeStartX = e.touches[0].clientX;
      swipeStartY = e.touches[0].clientY;
    }, { passive: true });

    grid.addEventListener('touchend', (e) => {
      if (swipeStartX === null || !e.changedTouches[0]) return;
      const dx = e.changedTouches[0].clientX - swipeStartX;
      const dy = e.changedTouches[0].clientY - swipeStartY;
      swipeStartX = null;
      swipeStartY = null;
      if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx)) return;
      if (dx > 0) prev();
      else next();
    }, { passive: true });

    render();
  }

  function render() {
    const state = window.AgendaState.get();
    grid.innerHTML = '';
    monthYearEl.textContent = `${MONTHS[state.currentMonth]} ${state.currentYear}`;

    const firstDay = new Date(state.currentYear, state.currentMonth, 1).getDay();
    const daysInMonth = new Date(state.currentYear, state.currentMonth + 1, 0).getDate();
    const today = new Date();
    const events = window.AgendaStorage.getEvents();

    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement('div');
      empty.className = 'day empty';
      grid.appendChild(empty);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const cell = document.createElement('div');
      cell.className = 'day';
      cell.setAttribute('role', 'gridcell');
      cell.setAttribute('tabindex', '0');

      const key = window.AgendaEvents.makeKey(state.currentYear, state.currentMonth, day);

      if (
        day === today.getDate() &&
        state.currentMonth === today.getMonth() &&
        state.currentYear === today.getFullYear()
      ) {
        cell.classList.add('today');
      }

      const num = document.createElement('span');
      num.className = 'day-number';
      num.textContent = day;
      cell.appendChild(num);

      if (events[key] && events[key].length > 0) {
        const dots = document.createElement('div');
        dots.className = 'day-events';
        const shown = events[key].slice(0, 3);
        shown.forEach((evt) => {
          const dot = document.createElement('span');
          dot.className = 'day-event-dot';
          dot.style.setProperty('--dot-color', window.AgendaEvents.COLOR_MAP[evt.color] || window.AgendaEvents.COLOR_MAP.orange);
          dots.appendChild(dot);
        });
        cell.appendChild(dots);
      }

      const onActivate = () => window.AgendaEvents.open(day, state.currentMonth, state.currentYear);
      cell.addEventListener('click', onActivate);
      cell.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onActivate();
        }
      });

      grid.appendChild(cell);
    }
  }

  function prev() {
    const state = window.AgendaState.get();
    let month = state.currentMonth - 1;
    let year = state.currentYear;
    if (month < 0) { month = 11; year--; }
    window.AgendaState.set('currentMonth', month);
    window.AgendaState.set('currentYear', year);
    render();
  }

  function next() {
    const state = window.AgendaState.get();
    let month = state.currentMonth + 1;
    let year = state.currentYear;
    if (month > 11) { month = 0; year++; }
    window.AgendaState.set('currentMonth', month);
    window.AgendaState.set('currentYear', year);
    render();
  }

  function goToToday() {
    const now = new Date();
    window.AgendaState.set('currentMonth', now.getMonth());
    window.AgendaState.set('currentYear', now.getFullYear());
    render();
  }

  return { init, render, prev, next, goToToday };
})();
