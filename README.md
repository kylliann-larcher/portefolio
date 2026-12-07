# Portfolio · Kylliann Larcher

Site statique (HTML, CSS, JavaScript sans dépendance), en ligne sur Vercel : https://portefolio-weld-six.vercel.app

## Contenu

- **Projets à la une** : Brain (second cerveau pour deux IA), production vidéo automatisée, CarOutremer, Atelier-IA.
- **Labo** : projets d'algorithmique, de data et d'applications, filtrables par catégorie.
- Compétences, parcours, contact.

## Fonctionnalités

- Thème clair / sombre (suit le système, choix mémorisé)
- Navigation active au défilement, menu mobile
- Animations d'apparition (désactivées si `prefers-reduced-motion`)
- Responsive jusqu'à 360 px

## Lancer en local

```bash
python -m http.server 8080
```

puis ouvrir http://localhost:8080.

## Modifier

- Projets : `index.html` (sections `#projets` et `#labo`). Pour le filtre, chaque carte du labo porte `data-cat="algo|data|app"`.
- Couleurs et polices : variables CSS en haut de `styles/styles.css`.
- Photo : `img/profile.webp` (format carré).
