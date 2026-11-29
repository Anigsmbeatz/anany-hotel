/**
 * HEADER ET BARRE MOBILE
 * - Le header devient opaque dès qu'on quitte le haut de la page.
 * - La barre de réservation mobile apparaît une fois le hero dépassé
 *   (avant, elle ferait doublon avec le bouton du hero).
 */
export function initHeader() {
  const header = document.querySelector('[data-header]');
  const hero = document.querySelector('[data-hero]');
  const stickyCta = document.querySelector('[data-sticky-cta]');

  if (header) {
    const updateHeader = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    updateHeader();
    // passive: true indique au navigateur qu'on n'empêchera pas le défilement :
    // il peut faire défiler sans attendre notre code, donc plus de fluidité.
    window.addEventListener('scroll', updateHeader, { passive: true });
  }

  if (stickyCta && hero && 'IntersectionObserver' in window) {
    const link = stickyCta.querySelector('a');

    const observer = new IntersectionObserver(([entry]) => {
      const visible = !entry.isIntersecting;
      stickyCta.classList.toggle('is-visible', visible);
      // Masquée = ni atteignable au clavier, ni annoncée aux lecteurs d'écran.
      stickyCta.setAttribute('aria-hidden', String(!visible));
      if (link) link.tabIndex = visible ? 0 : -1;
    });

    observer.observe(hero);
  }
}
