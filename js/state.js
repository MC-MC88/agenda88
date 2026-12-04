window.AgendaState = (function () {
  'use strict';

  const now = new Date();

  const state = {
    currentMonth: now.getMonth(),
    currentYear: now.getFullYear(),
    selectedDate: null,
    selectedColor: 'orange',
    events: window.AgendaStorage.getEvents(),
    themeIndex: 0
  };

  function get() {
    return state;
  }

  function set(key, value) {
    state[key] = value;
  }

  function refreshEvents() {
    state.events = window.AgendaStorage.getEvents();
  }

  return { get, set, refreshEvents };
})();
