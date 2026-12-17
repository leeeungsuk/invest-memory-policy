(() => {
  const key = 'invest-memory-language';
  const explicit = new URLSearchParams(location.search).get('lang');
  let preferred;
  try { preferred = localStorage.getItem(key); } catch {}
  const code = (explicit || preferred || navigator.language || 'en').slice(0,2).toLowerCase();
  const lang = ['en','ja','ko'].includes(code) ? code : 'en';
  document.documentElement.lang = lang;
  if (explicit) { try { localStorage.setItem(key, lang); } catch {} }
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.querySelector('[data-page][lang="' + lang + '"]');
    document.title = page.getAttribute('data-title');
    page.querySelector('nav a[lang="' + lang + '"]').setAttribute('aria-current', 'true');
  });
})();
