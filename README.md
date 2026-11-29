# Anany Hotel — modèle de site vitrine hôtelier

Site d'une page pour un hôtel balnéaire de luxe **fictif** à Assinie (Côte d'Ivoire).
Il sert de modèle de démonstration pour la prospection, puis de base à personnaliser pour chaque client.

## Lancer le site en local

1. Ouvrir le dossier dans VS Code.
2. Clic droit sur `index.html` > **Open with Live Server**.

Live Server est obligatoire : les modules JavaScript (`type="module"`) ne fonctionnent pas
si on ouvre `index.html` par un double-clic.

## Structure

- `index.html` : toute la page et tous les textes.
- `css/` : `tokens` (variables), `reset`, `base`, `layout`, `components`, `sections`, `utilities`, chargés dans cet ordre.
- `js/config.js` : données de l'hôtel utilisées par le JS (numéro WhatsApp, messages, réseaux, vidéo).
- `js/main.js` : point d'entrée, lance les modules de `js/modules/`.
- `assets/` : images, icônes, vidéo, favicons.

## Personnaliser pour un client

1. `css/tokens.css` : couleurs (revérifier les contrastes), polices.
2. `js/config.js` : nom, numéro WhatsApp, messages, réseaux sociaux, vidéo du hero.
3. `index.html` : textes, `<title>`, description, balises Open Graph, et remplacer l'ancien numéro
   WhatsApp dans les liens (Ctrl + Maj + H dans VS Code). Supprimer la balise `robots noindex`
   et la mention « site de démonstration » du footer.
4. `assets/` : remplacer les images en gardant **les mêmes noms et les mêmes proportions**.

## Images

Toutes les images actuelles sont **provisoires** (générées). À remplacer par de vraies photos
(Unsplash ou Pexels pour la démonstration), exportées en WebP avec Squoosh :

| Fichier | Dimensions |
| --- | --- |
| `hero/hero-desktop.webp` | 1920 × 1080 |
| `hero/hero-mobile.webp` | 1080 × 1620 (vertical) |
| `hotel-esprit.webp` | 1200 × 1500 |
| `chambres/*.webp` | 800 × 600 |
| `experiences/restaurant, spa, piscine, pirogue.webp` | 800 × 1000 |
| `experiences/evenements.webp` | 1200 × 800 |
| `galerie/galerie-XX.webp` | 600 × 450 |
| `galerie/galerie-XX-grand.webp` | 1600 × 1200 |
| `og-image.jpg` | 1200 × 630 (JPG) |

Si une dimension change, mettre à jour les attributs `width` et `height` de la balise `<img>`.

### Crédits photos

_(à compléter : photo, auteur, source)_

## En ligne

_(à compléter après la mise en ligne)_
