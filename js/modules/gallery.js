/**
 * GALERIE — ouvre les images en grand dans un <dialog> natif.
 * Sans JS (ou sans support de <dialog>), chaque miniature reste un simple lien
 * vers la grande image : rien n'est cassé.
 */
export function initGallery() {
  const gallery = document.querySelector('[data-gallery]');
  const dialog = document.querySelector('[data-lightbox]');
  if (!gallery || !dialog || typeof dialog.showModal !== 'function') return;

  const links = [...gallery.querySelectorAll('a')];
  const image = dialog.querySelector('[data-lightbox-image]');
  const caption = dialog.querySelector('[data-lightbox-caption]');
  let currentIndex = 0;
  let opener = null;

  function show(index) {
    // Modulo : après la dernière image on revient à la première, et inversement.
    currentIndex = (index + links.length) % links.length;
    const link = links[currentIndex];
    const thumbnail = link.querySelector('img');

    image.src = link.href;
    image.alt = thumbnail?.alt ?? '';
    caption.textContent = `${thumbnail?.alt ?? ''} — ${currentIndex + 1} / ${links.length}`;
  }

  gallery.addEventListener('click', (event) => {
    const link = event.target.closest('a');
    if (!link) return;

    event.preventDefault();
    opener = link;
    show(links.indexOf(link));
    dialog.showModal();
  });

  dialog.querySelector('[data-lightbox-prev]')?.addEventListener('click', () => show(currentIndex - 1));
  dialog.querySelector('[data-lightbox-next]')?.addEventListener('click', () => show(currentIndex + 1));
  dialog.querySelector('[data-lightbox-close]')?.addEventListener('click', () => dialog.close());

  // Flèches du clavier (Échap est géré nativement par <dialog>).
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(currentIndex - 1);
    if (event.key === 'ArrowRight') show(currentIndex + 1);
  });

  // Balayage horizontal au doigt (un seul doigt : le zoom à deux doigts reste libre).
  let touchStart = null;
  dialog.addEventListener('touchstart', (event) => {
    touchStart = event.touches.length === 1 ? event.touches[0] : null;
  }, { passive: true });
  dialog.addEventListener('touchend', (event) => {
    if (!touchStart) return;
    const dx = event.changedTouches[0].clientX - touchStart.clientX;
    const dy = event.changedTouches[0].clientY - touchStart.clientY;
    touchStart = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) show(currentIndex + (dx < 0 ? 1 : -1));
  });

  // Un clic sur le fond sombre (le dialog lui-même, pas son contenu) ferme la visionneuse.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });

  // À la fermeture, le focus revient sur la miniature d'origine.
  dialog.addEventListener('close', () => {
    opener?.focus();
  });
}
