// GSAP: staggered hero + scroll reveals. Content stays visible if GSAP fails to load.
if (window.gsap && window.ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('.hero .h', { y: 40, autoAlpha: 0, duration: 0.8, ease: 'power3.out', stagger: 0.12 });
    gsap.set('.card', { y: 48, autoAlpha: 0 });
    ScrollTrigger.batch('.card', {
      start: 'top 90%', once: true,
      onEnter: batch => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 0.7, ease: 'power3.out', stagger: 0.08, overwrite: true })
    });
  });
  addEventListener('load', () => ScrollTrigger.refresh());
}
