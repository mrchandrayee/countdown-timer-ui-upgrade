(() => {
  // The recording begins at 05 days, 12 hours, 34 minutes and 04 seconds.
  const initialSeconds = 5 * 86400 + 12 * 3600 + 34 * 60 + 4;
  const deadline = Date.now() + initialSeconds * 1000;
  const units = ["days", "hours", "minutes", "seconds"];
  const timers = [...document.querySelectorAll(".timer")];

  function getTimeLeft() {
    const total = Math.max(0, Math.floor((deadline - Date.now()) / 1000));
    return {
      days: Math.floor(total / 86400),
      hours: Math.floor((total % 86400) / 3600),
      minutes: Math.floor((total % 3600) / 60),
      seconds: total % 60,
      expired: total === 0
    };
  }

  function render() {
    const time = getTimeLeft();
    timers.forEach(timer => {
      units.forEach(unit => {
        const value = timer.querySelector(`[data-unit="${unit}"]`);
        if (value) {
          const next = String(time[unit]).padStart(2, "0");
          if (value.textContent !== next) {
            value.textContent = next;
            value.classList.remove("is-changing");
            void value.offsetWidth;
            value.classList.add("is-changing");
          }
        }
      });
      timer.closest(".premium-card")?.classList.toggle("expired", time.expired);
    });
    if (time.expired) {
      document.querySelectorAll(".timer-message").forEach(el => {
        el.textContent = "The event has started!";
      });
    }
  }

  render();
  const interval = window.setInterval(() => {
    render();
    if (getTimeLeft().expired) window.clearInterval(interval);
  }, 250);
})();