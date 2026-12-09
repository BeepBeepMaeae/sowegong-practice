(() => {
  const storageKey = 'study-theme-v1';
  const root = document.documentElement;
  const meta = document.querySelector('meta[name="theme-color"]');

  function updateLinks(theme) {
    for (const link of document.querySelectorAll('.subject-nav a, .brand')) {
      const url = new URL(link.href, location.href);
      url.searchParams.set('theme', theme);
      link.href = url.href;
    }
  }

  function applyTheme(theme) {
    root.dataset.theme = theme;
    if (meta) meta.content = theme === 'dark' ? '#111b18' : '#f6f4ee';
    const button = document.getElementById('theme-toggle');
    if (button) {
      button.textContent = theme === 'dark' ? '☀ 라이트 모드' : '☾ 다크 모드';
      button.setAttribute('aria-pressed', String(theme === 'dark'));
      updateLinks(theme);
    }
  }

  let savedTheme = 'light';
  try { savedTheme = localStorage.getItem(storageKey) === 'dark' ? 'dark' : 'light'; }
  catch { /* The theme still works when storage is unavailable. */ }
  const incomingTheme = new URL(location.href).searchParams.get('theme');
  if (incomingTheme === 'dark' || incomingTheme === 'light') {
    savedTheme = incomingTheme;
    try { localStorage.setItem(storageKey, savedTheme); }
    catch { /* Keep the current page's theme. */ }
    try {
      const cleanUrl = new URL(location.href);
      cleanUrl.searchParams.delete('theme');
      history.replaceState(history.state, '', cleanUrl.href);
    } catch { /* The link still opens when URL cleanup is restricted. */ }
  }
  applyTheme(savedTheme);

  document.addEventListener('DOMContentLoaded', () => {
    const button = document.createElement('button');
    button.id = 'theme-toggle';
    button.className = 'theme-toggle';
    button.type = 'button';
    button.setAttribute('aria-label', '라이트 모드와 다크 모드 전환');
    document.body.append(button);
    applyTheme(root.dataset.theme);
    button.addEventListener('click', () => {
      const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
      applyTheme(theme);
      try { localStorage.setItem(storageKey, theme); }
      catch { /* Keep the current page's theme. */ }
    });
  });

  window.addEventListener('storage', (event) => {
    if (event.key === storageKey) applyTheme(event.newValue === 'dark' ? 'dark' : 'light');
  });
})();
