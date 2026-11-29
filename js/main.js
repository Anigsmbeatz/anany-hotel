/**
 * POINT D'ENTRÉE — le seul fichier chargé par le HTML.
 * Il importe chaque module et le lance. Aucune logique ici.
 */
import { initMenu } from './modules/menu.js';
import { initHeader } from './modules/header.js';
import { initWhatsappLinks, initWhatsappForms } from './modules/whatsapp.js';
import { initReveal } from './modules/reveal.js';
import { initGallery } from './modules/gallery.js';
import { initHeroVideo } from './modules/hero-video.js';
import { initFooter } from './modules/footer.js';

initMenu();
initHeader();
initWhatsappLinks();
initWhatsappForms();
initReveal();
initGallery();
initHeroVideo();
initFooter();

// Tout a démarré : le script de index.html peut garder la classe .js.
document.documentElement.dataset.ready = '';
