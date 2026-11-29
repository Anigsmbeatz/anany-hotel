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
- `css/` : `fonts` (polices locales), `tokens` (variables), `reset`, `base`, `layout`, `components`, `sections`, `utilities`, chargés dans cet ordre.
- `js/config.js` : données de l'hôtel utilisées par le JS (numéro WhatsApp, messages, réseaux, vidéo).
- `js/main.js` : point d'entrée, lance les modules de `js/modules/`.
- `assets/` : images, icônes, vidéo, favicons, polices (avec leurs licences OFL).

## Personnaliser pour un client

1. `css/tokens.css` : couleurs (revérifier les contrastes), polices. Une nouvelle police se
   dépose en `.woff2` dans `assets/fonts/` et se déclare dans `css/fonts.css`.
   Capacité des chambres du formulaire : attribut `data-max` des `<option>` dans `index.html`.
2. `js/config.js` : nom, numéro WhatsApp, messages, réseaux sociaux, vidéo du hero.
3. `index.html` : textes, `<title>`, description, balises Open Graph, et remplacer l'ancien numéro
   WhatsApp dans les liens (Ctrl + Maj + H dans VS Code). Supprimer la balise `robots noindex`
   et la mention « site de démonstration » du footer.
4. `assets/` : remplacer les images en gardant **les mêmes noms et les mêmes proportions**.

## Images et vidéo

Les originaux (lourds) sont dans `assets/images/_photos-originales/`, ignoré par Git.
Les fichiers du site sont recadrés et compressés en WebP à partir de ces originaux.

| Fichier | Dimensions | Source dans `_photos-originales` |
| --- | --- | --- |
| `hero/hero-desktop.webp` | 1920 × 1080 | Première image de la vidéo (poster) |
| `hero/hero-mobile.webp` | 640 × 960 | `hero-mobile.jpg` (basse résolution, à remplacer si possible) |
| `hotel-esprit.webp` | 1000 × 1250 | photo de terrasse fournie directement en WebP |
| `chambres/chambre-lagune.webp` | 640 × 480 | `chambre-avec-lumiere-solaire.jpg` (basse résolution) |
| `chambres/suite-ocean.webp` | 800 × 600 | `chambre-de-luxe.jpg` |
| `chambres/villa-famille.webp` | 800 × 600 | `villa-famille.jpg` |
| `experiences/*.webp` | 800 × 1000 | `restaurant`, `spa`, `piscine`, `pirogue` |
| `experiences/evenements.webp` | 1200 × 800 | `evenements.jpg` |
| `galerie/galerie-01.webp` | 1200 × 900 | `galerie-02.jpg` (horizontale, pour la grande case) |
| `galerie/galerie-02.webp` | 600 × 450 | `galerie-01.jpg` |
| `galerie/galerie-05.webp` | 600 × 450 | `galerie-06.jpg` |
| `galerie/galerie-06.webp` | 1200 × 450 | `galerie-05.jpg` (horizontale, pour la case large) |
| autres `galerie-XX.webp` | 600 × 450 | même numéro |
| `galerie/galerie-XX-grand.webp` | 1600 px sur le grand côté | proportions d'origine |
| `video/hero-loop.mp4` | 1920 × 1080, 16 s, 2,8 Mo | `hero-video.mp4`, extrait de 8 s à 25 s, boucle en fondu |

Si une dimension change, mettre à jour les attributs `width` et `height` de la balise `<img>`.

### Crédits photos et vidéo

_(à compléter : fichier, auteur, lien de la page Unsplash ou Pexels)_

## En ligne

_(à compléter après la mise en ligne)_
