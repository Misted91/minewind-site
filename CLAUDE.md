# CLAUDE.md — Codex des Essences (Minewind)

Site **statique** vanilla (HTML/CSS/JS), **sans build, sans framework, sans
dépendances**. On ouvre `index.html` directement (compatible `file://`) ou on
sert le dossier. Pas d'étape de compilation.

## Structure

- `index.html` — page unique. Charge les CSS puis les JS **dans un ordre qui
  compte** (voir plus bas). Un script inline dans `<head>` pose `data-theme` et
  `data-tab` sur `<html>` avant le premier rendu (pas de flash) ; `build.js`
  garde `data-tab` à jour.
- `assets/css/` — styles découpés par responsabilité :
  - `base.css` : variables (`:root`), thèmes clair/sombre, reset, layout, icônes
  - `chrome.css` : bouton thème, onglets, sections Codex
    (Essences/Blocks), en-tête commun des onglets (`.view-head`), footer
  - `codex.css` : onglet Codex (recherche, légende, boutons aléatoires, cartes)
  - `build.css` : onglet Équipement (sets, slots, âmes, liste d'achat)
  - `talents.css` : onglet Talents (planificateur Warrior/Rogue/Wizard)
  - `changelog.css` : onglet Changelog (patch notes)
  - `blocks.css` : section Blocks du Codex (catalogue infinity blocks)
  - `responsive.css` : media queries + reduced-motion
  - `cloud.css` : barre compte / indicateur cloud (dans la barre supérieure)
  - `server-status.css` : pastille de statut serveur dans la barre d'en-tête
  - `trade.css` : onglet Trade (annonces d'essences entre joueurs)
- `assets/js/`
  - `data.js` : données des essences (280, dont les 24 Origin complètes
    depuis le 2026-12-22 ; prix communautaires indicatifs du tableur
    « Official Minewind Essence Price Charts (ChristieBot) » (en-tête
    13.12.2026 « update in progress », revérifié les 2026-12-26 et
    2026-12-28 (Grug Stomp BB→BBB, Eye of Zeus II X→SSS) : prix
    Origin remplis, Exp Gain Boost V / Quickstep / Safe Teleport changés), tiers Z/X/SSS…CCC/CC/C/TBD, CC = ≤32 dragon eggs,
    C = ≤16). **Append-only** : liens de partage Loadout et annonces Trade
    encodent par index, ne jamais réordonner ni insérer au milieu ; les
    nouvelles essences vont en fin de tableau. Les 18 Origin ajoutées le
    2026-12-22 ont une description neutre (« effect not documented yet »)
    et un type déduit du nom, à corriger quand les effets seront connus.
  - `strings.js` : chaînes d'UI en anglais (site anglais uniquement, décision
    d'Aurélien le 2026-12-18) ; remplit `window.__STRINGS__`.
  - `esspicker.js` : combobox autocomplete stylé partagé, branché sur tout
    `<input data-esspick>` (remplace le `<datalist>` natif non stylable).
    Expose `window.EssPicker.filters` pour des filtres de candidats par input ;
    `build.js` y enregistre `filters.build` (essences éligibles à un slot).
  - `selectpick.js` : dropdown stylé partagé pour les `<select>` natifs
    (`.lvl-select`, `.soul-count`, `.talent-tag-select`).
  - `codex.js` : logique onglet Codex (recherche, cartes, thème).
  - `build.js` : logique onglet Équipement (sets multiples, slots, liste d'achat).
    Gère aussi la barre d'onglets globale (Trade/Codex/Loadout/Talents/Changelog ;
    Trade = accueil des nouveaux visiteurs, Codex = sections Essences/Blocks).
  - `talents-data.js` : données des 142 talents (47 Warrior, 46 Rogue, 49 Wizard) ;
  `talents-effects.js` : effets quantifiés curés par talent pour le résumé des stats
  (les talents absents ou flagués `special` sont listés en effets spéciaux),
    transcrites de captures en jeu (Origin, déc. 2026). **Ordre append-only** :
    les liens de partage `#t=` encodent les niveaux par index dans chaque classe.
  - `talents.js` : planificateur de talents (paliers 0–30 points par classe,
    plafond 31 points, retrait bloqué si un palier deviendrait orphelin,
    partage `#t=`, persistance `minewind-talents`).
  - `changelog-data.js` / `changelog.js` : onglet Changelog. Entrées résumées
    (anglais, chiffres d'équilibrage exacts, pas de copie mot pour mot) depuis
    https://minewind.com/changelog/, plus récente en tête, `id` stable
    `date + slug` pour détecter les nouveautés sans doublon. Procédure de
    mise à jour automatique dans README.md (« Changelog updates ») : comparer
    les dates/`id`, prépendre les nouvelles entrées, bumper `updated` et le
    cache-busting, republier ; rien de nouveau = rien changer.
  - `blocks-data.js` / `blocks.js` : section Blocks du Codex, catalogue des
    infinity blocks (631 blocs, 36 catégories) transcrit le 2026-12-22,
    dont les 150 nouveaux du 2026-12-19 marqués New (Pale Oak, Poplar,
    Tuff, Resin, Cinnabar, Sulfur, copper bulb/grate/bars/chiseled/chain
    + cirés, stairs/slabs Wool et Concrete 16 couleurs, Pale Moss,
    Potent Sulfur, Poplar Leaves) identifiés depuis une planche d'icônes
    communautaire
    depuis le catalogue communautaire
    https://swrd.io/guides/infinity-blocks/, prix communautaires
    indicatifs du tableur « Infinity Block price chart by DjX and
    Patchika » transcrit le même jour, prix revérifiés et mis à jour le
    2026-12-26 (126 tiers changés), revérifiés le 2026-12-28
    (Block of Redstone B→A, reste inchangé ; tiers AAA=7s … C=≤32 dragon
    eggs, 1s=64 ; 351 tiers spécifiques, 218 prix génériques
    slabs/stairs 20–32 et walls 25–32, 62 sans prix ; les lignes du
    tableur hors catalogue ne sont pas affichées). **Append-only**
    comme les autres données : ajouter en fin de catégorie, ne jamais
    réordonner. En jeu : Malphas Key ouverte à `/warp auction-house`.
- `csv/` : sources brutes (`prices`, `aliases`, `explanations`) ayant servi à
  produire `data.js`.
- `README.md` : doc utilisateur de la structure.

## Conventions

- **Scripts en globals, pas d'ES modules.** Chaque JS est une IIFE qui lit/écrit
  des globals (`window.__MINEWIND_DATA__`, `window.__STRINGS__`). Garder des
  `<script>` classiques pour rester compatible `file://`. Ne pas introduire
  `import`/`export` sans passer le site sous serveur HTTP.
- **Type d'essence non affiché** (décision d'Aurélien le 2026-12-21) :
  weapon/armor/spell ne s'affichent nulle part dans l'UI (ni badges, ni
  filtres, ni boutons aléatoires par type, ni méta Trade, ni code couleur).
  Le champ `type` de `data.js` reste interne : logique Loadout par
  emplacement, validation Trade. Ne pas réintroduire l'affichage sans demande.
- **Langue** : site en anglais uniquement (pas de sélecteur). Les
  noms/descriptions d'essences restent tels quels. Les valeurs de légende
  de `data.js` sont en anglais depuis le 2026-12-22 ; `strings.js` garde
  `orLess` / `notTraded` en repli pour d'anciennes données en cache.
- **Cache-busting** : les URLs d'assets portent `?v=AAAAMMJJx`. Incrémenter ce
  suffixe (dans `index.html`) à chaque modif d'un fichier pour forcer le
  rechargement navigateur. `legal.html` charge aussi `base.css` : y reporter la
  même version.
- **Persistance** : `localStorage` (`minewind-theme`, `minewind-tab`,
  `minewind-codex-section` (Essences/Blocks ; l'ancien onglet sauvegardé
  `blocks` migre vers Codex > Blocks),
  `minewind-builds`, `minewind-talents`). `build.js` migre l'ancien format
  `minewind-build` → `minewind-builds`.
- **Compte + sauvegarde cloud** (`cloud.js`, Supabase projet `minewind-site`,
  Paris) : connexion Discord optionnelle ; sans compte, localStorage
  seul comme avant. Connecté, loadout/talents/favoris/préférences/pseudo Trade
  sont mirroités en un document JSON dans `public.user_data` (RLS par
  utilisateur). Seule la clé publishable (publique) est dans le code ; jamais
  de clé secrète. Conflit local/cloud à la première connexion = choix
  explicite de l'utilisateur, jamais d'écrasement silencieux.
- **Trade** (`trade.js`, réintroduit le 2026-12-19 à la demande d'Aurélien,
  sur Supabase — pas l'ancien Firebase supprimé) : annonces d'essences
  uniquement dans `public.listings` (schéma, RLS, grants et trigger limite
  10 annonces actives dans `docs/supabase-trade.sql`). Lecture publique des
  annonces actives non expirées ; publication réservée aux connectés Discord.
  Page : annonces publiques d'abord (recherche/tri, bouton « Sell an
  essence » dans l'en-tête), puis bloc « My shop » regroupant ses annonces
  (compteur x/10, prolongation/retrait, relist si expirée) et le formulaire
  de vente intégré ; non connecté, My shop est une invitation à se connecter.
  Pseudo Trade unique par compte, modifiable dans My shop (champ
  `seller_name`, réglage synchronisé via le document cloud `tradeName` +
  localStorage `minewind-trade-name`, changement appliqué à toutes ses
  annonces) ; le pseudo Discord vérifié (`seller_discord`, immuable) est
  toujours affiché à côté et copiable pour le contact. Prix saisissable en
  eggs / s (stack = 64) / sh (shegg = 1 728), décimales acceptées en s/sh,
  toujours stocké en dragon eggs (`price_eggs`, aucune unité en base) et
  affiché dans l'unité la plus lisible, durée
  24 h / 3 j / 7 j, retrait et prolongation par le propriétaire seul.
  Aucun paiement sur le site : contact Discord, échange en jeu. Les annonces
  référencent les essences par index dans `data.js` (append-only, ne jamais
  réordonner). `cloud.js` expose `getClient/getUser/openSignIn` et émet
  l'événement `minewind-auth` pour `trade.js`.
- **Statut serveur** (`server-status.js`) : pastille dans la barre d'en-tête
  (à côté de Sign in) via l'API publique `api.mcsrvstat.us/3/minewind.com`
  (gratuite, sans clé, cache ~1 min → refresh 60 s max + retour d'onglet
  throttlé). États : checking, online « N players online », maintenance
  (orange, message MOTD via `textContent` uniquement, jamais `innerHTML`),
  offline, et « Status unavailable » neutre si l'API est injoignable (ne
  jamais affirmer que le serveur est down dans ce cas). La pastille se
  ré-attache via MutationObserver quand `cloud.js` reconstruit la barre.

## Ordre de chargement (à préserver)

- CSS : `base → chrome → codex → build → talents → responsive → changelog → blocks → cloud → server-status → trade`.
- JS : `data → strings → esspicker → selectpick → codex →
  build → talents-data → talents → changelog-data → changelog → blocks-data → blocks → client Supabase (CDN épinglé) → cloud → trade → server-status`. `esspicker.js` **doit** venir avant `build.js` (qui
  enregistre son filtre via `window.EssPicker`).

## Pas de tests / lint / CI

Vérification = ouvrir `index.html` dans un navigateur. Aucun runner configuré.
