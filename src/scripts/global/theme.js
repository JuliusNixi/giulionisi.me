// Runs in the head, before the navbar is parsed. The choice and the displayed
// theme differ in system mode, so only the choice belongs in the cookie.
(() => {
  const system = window.matchMedia('(prefers-color-scheme: dark)');

  function readMode() {
    try {
      return document.cookie.match(/(?:^|;\s*)theme=(light|dark|system)(?:;|$)/)?.[1] ?? 'system';
    } catch {
      return 'system';
    }
  }

  let mode = readMode();

  function applyTheme() {
    const theme = mode === 'system' ? (system.matches ? 'dark' : 'light') : mode;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.themeMode = mode;

    const favicon = document.getElementById('favicon');
    const icon = theme === 'dark' ? favicon.dataset.forDark : favicon.dataset.forLight;
    favicon.setAttribute('href', icon);
    document.getElementById('header-logo')?.setAttribute('src', icon);

    const radio = document.querySelector('#theme-switcher input[value="' + mode + '"]');
    if (radio) radio.checked = true;
  }

  function chooseTheme(event) {
    const radio = event.target;
    if (!(radio instanceof HTMLInputElement) || !radio.checked) return;
    if (event.type === 'change' && radio.value === mode) return;
    mode = radio.value;
    applyTheme();
    try {
      document.cookie = 'theme=' + mode + '; Max-Age=31536000; Path=/; SameSite=Lax' +
        (location.protocol === 'https:' ? '; Secure' : '');
    } catch {
      // The selection still works for this visit if cookies are disabled.
    }
  }

  applyTheme();
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    const picker = document.getElementById('theme-switcher');
    // Click also records an explicit choice of the already selected system default.
    picker.addEventListener('click', chooseTheme);
    picker.addEventListener('change', chooseTheme);
  });

  // Sync the persistent navbar after Astro moves it and before the next paint.
  document.addEventListener('astro:after-swap', applyTheme);

  system.addEventListener('change', () => {
    if (mode === 'system') applyTheme();
  });

  window.addEventListener('pageshow', (event) => {
    if (!event.persisted) return;
    mode = readMode();
    applyTheme();
  });
})();
