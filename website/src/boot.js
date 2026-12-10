(() => {
  const root = document.documentElement;
  try {
    const mode = localStorage.getItem('sl-theme');
    if (mode === 'light' || mode === 'dark') root.setAttribute('data-theme', mode);
  } catch (err) {
    /* A browser that blocks storage shows the scheme of the system */
  }
  const now = new Date();
  const day = Math.floor((now - new Date(now.getFullYear(), 0, 1)) / 864e5);
  const month = now.getMonth() + 1;
  const season = day > 355 || day < 5 ? 'newyear' : month < 3 || month > 11 ? 'winter' : month < 6 ? 'spring' : month < 9 ? 'summer' : 'autumn';
  root.setAttribute('data-season', season);
})();
