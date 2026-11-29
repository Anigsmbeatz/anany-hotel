/**
 * FOOTER — année en cours et liens des réseaux sociaux depuis config.js.
 */
import { config } from '../config.js';

export function initFooter() {
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = new Date().getFullYear();

  document.querySelectorAll('[data-social]').forEach((link) => {
    const url = config.social[link.dataset.social];
    const item = link.closest('li') ?? link;

    if (url) {
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener';
    } else {
      item.hidden = true; // réseau non renseigné : on masque le lien
    }
  });

  // Si aucun réseau n'est renseigné, on masque toute la liste.
  const socialNav = document.querySelector('[data-social-nav]');
  if (socialNav && !socialNav.querySelector('li:not([hidden])')) {
    socialNav.hidden = true;
  }
}
