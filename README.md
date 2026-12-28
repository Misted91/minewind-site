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
│  │  ├─ chrome.css          bouton thème, onglets, sections Codex, en-tête commun, footer
│  │  ├─ codex.css           onglet Codex : recherche, légende, boutons aléatoires, cartes
│  │  ├─ build.css           onglet Équipement : sets, slots, âmes, liste d'achat
│  │  ├─ talents.css         onglet Talents : planificateur Warrior/Rogue/Wizard
│  │  ├─ changelog.css       onglet Changelog : patch notes résumés
│  │  ├─ blocks.css          Codex > Blocks : catalogue des infinity blocks
│  │  ├─ responsive.css      media queries + préférences de mouvement
│  │  ├─ cloud.css           barre compte / indicateur de sauvegarde cloud
│  │  └─ server-status.css   pastille de statut du serveur (en-tête)
│  └─ js/
│     ├─ data.js            données des essences (280, Origin 24/24 ; append-only)
│     ├─ strings.js         chaînes d'interface (anglais uniquement, window.__STRINGS__)
│     ├─ codex.js           logique de l'onglet Codex (recherche, cartes, thème)
│     ├─ build.js           logique de l'onglet Équipement (sets, slots, liste d'achat)
│     ├─ esspicker.js       combobox autocomplete partagé (essences)
│     ├─ selectpick.js      dropdown stylé partagé pour les <select>
│     ├─ talents-data.js    données des 142 talents (captures en jeu, Origin)
│     ├─ talents-effects.js effets quantifiés curés (résumé des stats)
│     └─ talents.js         planificateur de talents (31 points, partage par lien)
│     ├─ changelog-data.js  entrées du changelog (résumées depuis minewind.com/changelog)
│     ├─ changelog.js       onglet Changelog (liste + recherche)
│     ├─ blocks-data.js     catalogue infinity blocks (631 blocs, 36 catégories, source swrd.io)
│     ├─ blocks.js          Codex > Blocks (recherche + filtres catégorie/tier de prix)
│     ├─ cloud.js           connexion Discord (Supabase) + sauvegarde cloud
│     ├─ trade.js           annonces Trade (Supabase public.listings)
│     └─ server-status.js   statut serveur Minewind via api.mcsrvstat.us (60 s)
└─ csv/                     sources brutes (prix, alias, descriptions) ayant servi à data.js
```

## Ordre de chargement

Les fichiers sont de simples `<script>`/`<link>` (pas d'ES modules, pour
fonctionner aussi en `file://`). L'ordre dans `index.html` compte :

- **CSS** : `base → chrome → codex → build → talents → responsive → changelog → blocks → cloud → server-status → trade` (cascade).
- **JS** : `data` puis `strings` puis `esspicker`,
  `selectpick`, `codex`, `build`, `talents-data`, `talents`,
  `changelog-data`, `changelog`, `blocks-data`, `blocks`,
  puis le client Supabase (CDN épinglé), `cloud` (compte + sauvegarde cloud,
  clé publishable publique uniquement, RLS côté Supabase), `trade`
  (annonces d'essences : lecture publique, puis bloc « My shop » regroupant
  ses annonces et le formulaire de vente, publication réservée aux comptes
  Discord, pseudo Trade unique par compte modifiable dans My shop avec le
  pseudo Discord toujours affiché à côté, prix saisissable en eggs / s (stack = 64) / sh (shegg = 1 728)
  et stocké en dragon eggs, expiration 24 h / 3 j / 7 j, max 10 annonces actives par joueur,
  aucun paiement sur le site ; schéma et policies dans
  `docs/supabase-trade.sql`) et `server-status`
  (pastille joueurs en ligne / maintenance / hors ligne dans l'en-tête, via
  l'API publique mcsrvstat.us, rafraîchie toutes les 60 s ; aucune donnée
  personnelle envoyée).

## Essence prices

Source: "Official Minewind Essence Price Charts (ChristieBot)" community
spreadsheet (header still dated 13 December 2026, "update in progress"),
transcribed 2026-12-22 and rechecked 2026-12-26: Origin prices are now
filled in, plus a few Chaos changes (Exp Gain Boost V, Quickstep,
Safe Teleport). Rechecked again 2026-12-28: Grug Stomp BB -> BBB,
Eye of Zeus II X -> SSS, everything else unchanged.
`assets/js/data.js` holds 280 essences, including all 24 Origin essences
(the 18 newest appended at the end with a New badge; their effects are not
documented yet). Prices are indicative community
tiers (Z = bidding wars, X = 1-2 sheggs, SSS = 15s-26s ... CCC = 1s or
less, CC = at most 32 dragon eggs, C = at most 16 dragon eggs).
The file is append-only: share links and Trade listings encode essences by
index, so never reorder or insert in the middle.

## Cache busting

Les URLs des assets portent un suffixe `?v=AAAAMMJJx`. Incrémente-le quand tu
modifies un fichier pour forcer le rechargement côté navigateur.

## Changelog updates (automated check)

Source: https://minewind.com/changelog/ (official). Data lives in
`assets/js/changelog-data.js`: `window.__CHANGELOG__.entries`, newest first.
Each entry: `{ id, date: 'YYYY-MM-DD', title, summary, points: [...], url? }`
where `id` is a stable `date + slug` (e.g. `2026-12-15-balance-and-fixes`).

Update procedure:
1. Fetch the official page and list its dated headings.
2. An entry is new when its date is newer than the newest local entry, or its
   `id` is absent from `changelog-data.js` (same-date additions).
3. Summarize each new entry in English (do not copy long text verbatim; keep
   balance numbers exact), prepend it, bump `updated` and the
   `changelog-data.js?v=` cache-busting suffix in `index.html`.
4. Republish (push to `main`); if nothing is new, change nothing.

## Infinity Blocks

Source: https://swrd.io/guides/infinity-blocks/ (community catalog,
transcribed 2026-12-22). Data lives in `assets/js/blocks-data.js`:
631 blocks in 36 categories, including the 150 new infinity blocks
added 2026-12-19 (marked New; Pale Oak and Poplar wood, Tuff, Resin,
Cinnabar and Sulfur sets, copper bulb/grate/bars/chiseled/chain and
waxed variants, wool and concrete stairs/slabs in 16 colors, Pale
Moss, Potent Sulfur and Poplar Leaves), identified from a community
icon sheet. Prices are indicative community tiers
from the "Infinity Block price chart by DjX and Patchika" spreadsheet
(AAA = 7s ... C = at most 32 dragon eggs; 1s = 64 dragon eggs),
transcribed 2026-12-22, prices rechecked and updated 2026-12-26
(126 tiers changed), rechecked again 2026-12-28
(Block of Redstone B -> A, everything else unchanged): 351 blocks have a spreadsheet tier, 218 more
use its generic slab/stairs (20-32 dragon eggs) and wall (25-32)
rules, and 62 have no price yet. Spreadsheet rows for blocks outside
the catalog are not shown. The file is append-only: add
new blocks at the end of their category, never reorder. In game, the
blocks come from the Malphas Key, opened at `/warp auction-house`.
