// Custom cursor: mouse only; the native cursor stays for accessibility.
if (window.gsap && matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) {
  const cursor = document.querySelector('.cursor'), label = cursor.firstElementChild;
  const x = gsap.quickTo(cursor, 'x', { duration: 0.18, ease: 'power3' });
  const y = gsap.quickTo(cursor, 'y', { duration: 0.18, ease: 'power3' });
  const words = { view: ['عرض', 'View'], open: ['افتح', 'Open'] };
  addEventListener('pointermove', e => { document.documentElement.classList.add('has-cursor'); x(e.clientX); y(e.clientY); });
  document.addEventListener('pointerover', e => {
    const target = e.target.closest('a, button');
    const word = words[target?.dataset.cursor];
    cursor.classList.toggle('label', !!word);
    cursor.classList.toggle('link', !!target && !word);
    label.textContent = word ? word[document.documentElement.lang === 'ar' ? 0 : 1] : '';
  });
  document.documentElement.addEventListener('pointerleave', () => document.documentElement.classList.remove('has-cursor'));
}
