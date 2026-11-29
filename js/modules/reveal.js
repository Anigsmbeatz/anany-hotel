/**
 * APPARITION AU DÉFILEMENT — fondu des éléments .reveal quand ils entrent à l'écran.
 * Le masquage initial n'existe que si le JS tourne (voir .js .reveal dans utilities.css).
 */
export function initReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (elements.length === 0) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Mouvement réduit ou navigateur trop ancien : on affiche tout, tout de suite.
  if (reducedMotion || !('IntersectionObserver' in window)) {
    elements.forEach((element) => element.classList.add('is-visible'));
    return;
  }

  // Léger décalage entre les cartes d'une même grille (effet de cascade).
  elements.forEach((element) => {
    const siblings = [...element.parentElement.children].filter((child) => child.classList.contains('reveal'));
    const index = siblings.indexOf(element);
    if (index > 0) element.style.transitionDelay = `${Math.min(index, 3) * 100}ms`;
  });

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target); // l'animation ne se joue qu'une fois
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );

  elements.forEach((element) => observer.observe(element));
}
