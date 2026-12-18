# Codex des Essences — Minewind

Site statique (HTML/CSS/JS vanilla, **sans build**). Il suffit d'ouvrir
`index.html` ou de servir le dossier tel quel.

## Structure

```
minewind-site/
├─ index.html              Page unique : charge les CSS puis les JS dans l'ordre
├─ assets/
│  ├─ css/                 Feuilles de style découpées par responsabilité
│  │  ├─ base.css            tokens (variables), thèmes clair/sombre, reset, layout, icônes
│  │  ├─ chrome.css          bouton thème, hero, onglets, en-tête commun des onglets, footer
│  │  ├─ codex.css           onglet Codex : recherche, légende, boutons aléatoires, cartes
│  │  ├─ build.css           onglet Équipement : sets, slots, âmes, liste d'achat
│  │  ├─ inventory.css       onglet Inventaire : essences possédées en jeu
│  │  ├─ talents.css         onglet Talents : planificateur Warrior/Rogue/Wizard
│  │  └─ responsive.css      media queries + préférences de mouvement (chargé en dernier)
│  └─ js/
│     ├─ data.js            données des essences (généré — ne pas éditer à la main)
│     ├─ strings.js         chaînes d'interface (anglais uniquement, window.__STRINGS__)
│     ├─ codex.js           logique de l'onglet Codex (recherche, cartes, thème, guide)
│     ├─ build.js           logique de l'onglet Équipement (sets, slots, liste d'achat)
│     ├─ esspicker.js       combobox autocomplete partagé (essences)
│     ├─ selectpick.js      dropdown stylé partagé pour les <select>
│     ├─ inventory.js       onglet Inventaire : essences possédées en jeu (localStorage)
│     ├─ talents-data.js    données des 142 talents (captures en jeu, Origin)
│     ├─ talents-effects.js effets quantifiés curés (résumé des stats)
│     └─ talents.js         planificateur de talents (31 points, partage par lien)
│     └─ cloud.js           connexion Google/Discord (Supabase) + sauvegarde cloud
└─ csv/                     sources brutes (prix, alias, descriptions) ayant servi à data.js
```

## Ordre de chargement

Les fichiers sont de simples `<script>`/`<link>` (pas d'ES modules, pour
fonctionner aussi en `file://`). L'ordre dans `index.html` compte :

- **CSS** : `base → chrome → codex → build → inventory → talents → responsive → cloud` (cascade).
- **JS** : `data` puis `strings` puis `esspicker`,
  `selectpick`, `codex`, `build`, `inventory`, `talents-data`, `talents`,
  puis le client Supabase (CDN épinglé) et `cloud` (compte + sauvegarde cloud,
  clé publishable publique uniquement, RLS côté Supabase).

## Cache busting

Les URLs des assets portent un suffixe `?v=AAAAMMJJx`. Incrémente-le quand tu
modifies un fichier pour forcer le rechargement côté navigateur.
