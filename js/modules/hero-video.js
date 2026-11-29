/**
 * VIDÉO DU HERO — la leçon du site Virgin Limited Edition.
 * La photo s'affiche toujours en premier. La vidéo n'est AJOUTÉE (donc
 * téléchargée) que si toutes les conditions sont réunies. Cacher une vidéo
 * en CSS ne l'empêche pas de se télécharger : ici, sur mobile, elle n'existe pas.
 */
import { config } from '../config.js';

export function initHeroVideo() {
  const media = document.querySelector('[data-hero-media]');
  const { src, minWidth } = config.heroVideo ?? {};

  if (!media || !src) return;                                                   // pas de vidéo prévue
  if (!window.matchMedia(`(min-width: ${minWidth})`).matches) return;            // mobile, tablette
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;     // choix du visiteur
  if (navigator.connection?.saveData) return;                                   // économie de données

  const addVideo = () => {
    const poster = media.querySelector('img');
    const video = document.createElement('video');

    video.className = 'hero__video';
    video.muted = true;          // obligatoire pour la lecture automatique
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;    // évite le plein écran forcé sur iPhone
    video.setAttribute('aria-hidden', 'true');
    if (poster) video.poster = poster.currentSrc || poster.src;

    video.src = src;
    // Bouton pause : obligatoire pour une animation de plus de 5 s (WCAG 2.2.2).
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'hero__video-toggle';
    const updateLabel = () => {
      button.textContent = video.paused ? 'Lire la vidéo' : 'Mettre en pause';
    };
    button.addEventListener('click', () => (video.paused ? video.play() : video.pause()));
    video.addEventListener('play', updateLabel);
    video.addEventListener('pause', updateLabel);

    // Fondu d'apparition (et bouton) seulement quand la vidéo joue vraiment.
    video.addEventListener('playing', () => {
      video.classList.add('is-ready');
      updateLabel();
      media.parentElement.append(button);
    }, { once: true });

    media.prepend(video);
  };

  // On attend que tout le reste de la page soit chargé.
  if (document.readyState === 'complete') {
    addVideo();
  } else {
    window.addEventListener('load', addVideo, { once: true });
  }
}
