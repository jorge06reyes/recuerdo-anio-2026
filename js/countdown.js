(() => {
  const unlockTime = Date.now() + 5 * 60 * 1000;
  // const unlockTime = Date.UTC(2027, 0, 1, 6);
  const screen = document.getElementById("countdown-screen");
  const corner = document.getElementById("envelope-corner");
  const error = document.getElementById("countdown-error");
  const fields = {
    days: document.getElementById("countdown-days"),
    hours: document.getElementById("countdown-hours"),
    minutes: document.getElementById("countdown-minutes"),
    seconds: document.getElementById("countdown-seconds")
  };
  let seguro = false;
  let taps = 0;
  let lastTap = 0;
  let timer;

  function loadScript(src, type) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = src;
      if (type) script.type = type;
      script.onload = resolve;
      script.onerror = reject;
      document.body.appendChild(script);
    });
  }

  async function unlock() {
    if (seguro) return;
    seguro = true;
    clearInterval(timer);
    try {
      await loadScript("https://cdn.jsdelivr.net/npm/vue@3.5.13/dist/vue.global.prod.js");
      await loadScript("https://cdn.jsdelivr.net/npm/vuetify@3.7.6/dist/vuetify.min.js");
      document.body.appendChild(document.getElementById("app-template").content.cloneNode(true));
      await loadScript("./js/app.js?v=5", "module");
      screen.remove();
    } catch (loadError) {
      console.error("No se pudo cargar la sorpresa.", loadError);
      document.getElementById("app")?.remove();
      error.hidden = false;
    }
  }

  function updateCountdown() {
    const remaining = unlockTime - Date.now();
    if (remaining <= 0) {
      unlock();
      return;
    }
    const seconds = Math.ceil(remaining / 1000);
    fields.days.textContent = String(Math.floor(seconds / 86400)).padStart(2, "0");
    fields.hours.textContent = String(Math.floor(seconds / 3600) % 24).padStart(2, "0");
    fields.minutes.textContent = String(Math.floor(seconds / 60) % 60).padStart(2, "0");
    fields.seconds.textContent = String(seconds % 60).padStart(2, "0");
  }

  document.addEventListener("click", (event) => {
    if (event.target !== corner) {
      taps = 0;
      return;
    }
    const now = Date.now();
    taps = now - lastTap <= 2000 ? taps + 1 : 1;
    lastTap = now;
    if (taps >= 10) unlock();
  });

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && !seguro) updateCountdown();
  });
  updateCountdown();
  if (!seguro) timer = setInterval(updateCountdown, 1000);
})();
