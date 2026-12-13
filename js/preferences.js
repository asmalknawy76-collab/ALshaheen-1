// Theme + language
(() => {
  const root = document.documentElement;
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };
  document.getElementById('theme').addEventListener('click', () => {
    const dark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = dark ? 'light' : 'dark';
    save('theme', root.dataset.theme);
  });
  const nodes = [...document.querySelectorAll('[data-en]')].map(el => ({ el, ar: el.textContent, en: el.dataset.en }));
  const button = document.getElementById('lang');
  const setLang = lang => {
    root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    nodes.forEach(n => { n.el.textContent = n[lang]; });
    button.textContent = lang === 'ar' ? 'EN' : 'ع';
    save('lang', lang);
    window.ScrollTrigger?.refresh();
  };
  button.addEventListener('click', () => setLang(root.lang === 'ar' ? 'en' : 'ar'));
  try { if (localStorage.getItem('lang') === 'en') setLang('en'); } catch {}
})();
