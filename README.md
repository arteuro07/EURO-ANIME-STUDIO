# EURO ANIME STUDIO

Moteur de production anime original 2.5D, conçu pour fonctionner sans API vidéo payante.

## Version 0.1 — Combat Preview
- Prévisualisation temps réel avec PixiJS 8.
- Deux combattants originaux : Ren (électricité bleue) et Kael (énergie cramoisie).
- Décor de pont nocturne, éclairs, auras et impact.
- Timeline interactive : lecture, pause, redémarrage et scrubbing.
- Interface mobile-first.

## Développement
```bash
npm install
npm run dev -- --host 0.0.0.0
``

## Build
```bash
npm run build
npm run preview -- --host 0.0.0.0
``

Le rendu actuel est un prototype procédural 2D/2.5D. Les prochaines étapes ajouteront des rigs articulés, une chorégraphie par keyframes, des VFX et un export vidéo déterministe.

## Stack
- PixiJS 8.23.0
- Vite 6.4.1
- GitHub Actions / GitHub Pages
- Aucun service vidéo payant requis pour la prévisualisation.
