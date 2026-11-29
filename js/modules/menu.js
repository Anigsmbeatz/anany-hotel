/**
 * MENU MOBILE — ouvre et ferme le panneau de navigation.
 * Fermeture : bouton, clic sur un lien, touche Échap, passage en affichage ordinateur.
 */
export function initMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  const header = document.querySelector('[data-header]');
  const label = document.querySelector('[data-menu-label]');

  // Le module ne fait rien si le menu n'existe pas sur la page.
  if (!toggle || !menu) return;

  const desktop = window.matchMedia('(min-width: 64em)');

  // Tout ce que le panneau recouvre : désactivé tant qu'il est ouvert (clavier, lecteurs d'écran).
  const covered = document.querySelectorAll('.skip-link, main, .site-footer, [data-sticky-cta]');

  function setOpen(isOpen) {
    covered.forEach((element) => { element.inert = isOpen; });
    toggle.setAttribute('aria-expanded', String(isOpen));
    menu.classList.toggle('is-open', isOpen);
    header?.classList.toggle('is-menu-open', isOpen);
    document.body.classList.toggle('no-scroll', isOpen);
    if (label) label.textContent = isOpen ? 'Fermer le menu' : 'Ouvrir le menu';
  }

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  toggle.addEventListener('click', () => {
    setOpen(!isOpen());
  });

  // Un clic sur n'importe quel lien du menu le ferme (délégation d'événement).
  menu.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) {
      setOpen(false);
      toggle.focus();
    }
  });

  // Si l'écran passe en largeur ordinateur, on remet le menu à zéro.
  desktop.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}
