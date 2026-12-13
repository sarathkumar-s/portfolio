const root = document.documentElement;
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#primary-nav');
const themeButton = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('.theme-toggle-icon');
const themeLabel = document.querySelector('.theme-toggle-label');
const themeColorMeta = document.querySelector('meta[name="theme-color"]');

function closeNavigation() {
  if (!menuButton || !navigation) return;
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.setAttribute('aria-label', 'Open navigation');
  navigation.classList.remove('is-open');
}

function setTheme(theme, persist = false) {
  const selectedTheme = theme === 'dark' ? 'dark' : 'light';
  root.dataset.theme = selectedTheme;
  const nextTheme = selectedTheme === 'dark' ? 'light' : 'dark';

  if (themeButton) {
    themeButton.setAttribute('aria-label', `Switch to ${nextTheme} theme`);
    themeButton.setAttribute('aria-pressed', String(selectedTheme === 'dark'));
  }
  if (themeIcon) themeIcon.textContent = selectedTheme === 'dark' ? '☼' : '☾';
  if (themeLabel) themeLabel.textContent = selectedTheme === 'dark' ? 'Light' : 'Dark';
  if (themeColorMeta) themeColorMeta.setAttribute('content', selectedTheme === 'dark' ? '#081321' : '#f4f7fa');

  if (persist) {
    try { localStorage.setItem('sarath-portfolio-theme', selectedTheme); } catch (_) { /* Theme still works when storage is unavailable. */ }
  }
}

try {
  const savedTheme = localStorage.getItem('sarath-portfolio-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') setTheme(savedTheme);
} catch (_) {
  // Keep the default light theme when browser storage is unavailable.
}

themeButton?.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme, true);
});

menuButton?.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
  navigation?.classList.toggle('is-open', !isOpen);
});

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', closeNavigation);
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeNavigation();
});
