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
  - `chrome.css` : bouton thème, hero (compact hors Codex
    via `html[data-tab]`), onglets, en-tête commun des onglets (`.view-head`), footer
  - `codex.css` : onglet Codex (recherche, légende, boutons aléatoires, cartes)
  - `build.css` : onglet Équipement (sets, slots, âmes, liste d'achat)
  - `inventory.css` : onglet Inventaire (essences possédées en jeu)
  - `talents.css` : onglet Talents (planificateur Warrior/Rogue/Wizard)
  - `changelog.css` : onglet Changelog (patch notes)
  - `responsive.css` : media queries + reduced-motion
  - `cloud.css` : barre compte / indicateur cloud (en flux, au-dessus du hero)
  - `server-status.css` : pastille de statut serveur dans la barre d'en-tête
- `assets/js/`
  - `data.js` : données des essences. **Généré** — ne pas éditer à la main.
  - `strings.js` : chaînes d'UI en anglais (site anglais uniquement, décision
    d'Aurélien le 2026-12-18) ; remplit `window.__STRINGS__`.
  - `esspicker.js` : combobox autocomplete stylé partagé, branché sur tout
    `<input data-esspick>` (remplace le `<datalist>` natif non stylable).
    Expose `window.EssPicker.filters` pour des filtres de candidats par input ;
    `build.js` y enregistre `filters.build` (essences éligibles à un slot).
  - `selectpick.js` : dropdown stylé partagé pour les `<select>` natifs
    (`.form-select`, `.lvl-select`, `.soul-count`).
  - `codex.js` : logique onglet Codex (recherche, cartes, thème, guide).
  - `build.js` : logique onglet Équipement (sets multiples, slots, liste d'achat).
    Gère aussi la barre d'onglets globale (Codex/Équipement/Inventaire).
  - `inventory.js` : onglet Inventaire (essences possédées en jeu, quantités,
    valeur estimée). Persiste `minewind-inventory` et émet `invchange`, que
    `build.js` écoute pour le badge « dans ton inventaire » de la liste d'achat.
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
- `csv/` : sources brutes (`prices`, `aliases`, `explanations`) ayant servi à
  produire `data.js`.
- `README.md` : doc utilisateur de la structure.

## Conventions

- **Scripts en globals, pas d'ES modules.** Chaque JS est une IIFE qui lit/écrit
  des globals (`window.__MINEWIND_DATA__`, `window.__STRINGS__`). Garder des
  `<script>` classiques pour rester compatible `file://`. Ne pas introduire
  `import`/`export` sans passer le site sous serveur HTTP.
- **Langue** : site en anglais uniquement (pas de sélecteur). Les
  noms/descriptions d'essences restent tels quels. Les valeurs de légende sont
  stockées en français dans `data.js` ; `strings.js` fournit `orLess` /
  `notTraded` pour traduire ces fragments.
- **Cache-busting** : les URLs d'assets portent `?v=AAAAMMJJx`. Incrémenter ce
  suffixe (dans `index.html`) à chaque modif d'un fichier pour forcer le
  rechargement navigateur. `legal.html` charge aussi `base.css` : y reporter la
  même version.
- **Persistance** : `localStorage` (`minewind-theme`, `minewind-tab`,
  `minewind-builds`, `minewind-inventory`, `minewind-talents`). `build.js` migre l'ancien format
  `minewind-build` → `minewind-builds`.
- **Compte + sauvegarde cloud** (`cloud.js`, Supabase projet `minewind-site`,
  Paris) : connexion Discord optionnelle ; sans compte, localStorage
  seul comme avant. Connecté, loadout/inventaire/talents/favoris/préférences
  sont mirroités en un document JSON dans `public.user_data` (RLS par
  utilisateur). Seule la clé publishable (publique) est dans le code ; jamais
  de clé secrète. Conflit local/cloud à la première connexion = choix
  explicite de l'utilisateur, jamais d'écrasement silencieux.
- **Statut serveur** (`server-status.js`) : pastille dans la barre d'en-tête
  (à côté de Sign in) via l'API publique `api.mcsrvstat.us/3/minewind.com`
  (gratuite, sans clé, cache ~1 min → refresh 60 s max + retour d'onglet
  throttlé). États : checking, online « N players online », maintenance
  (orange, message MOTD via `textContent` uniquement, jamais `innerHTML`),
  offline, et « Status unavailable » neutre si l'API est injoignable (ne
  jamais affirmer que le serveur est down dans ce cas). La pastille se
  ré-attache via MutationObserver quand `cloud.js` reconstruit la barre.

## Ordre de chargement (à préserver)

- CSS : `base → chrome → codex → build → inventory → talents → responsive → changelog → cloud → server-status`.
- JS : `data → strings → esspicker → selectpick → codex →
  build → inventory → talents-data → talents → changelog-data → changelog → client Supabase (CDN épinglé) → cloud → server-status`. `esspicker.js` **doit** venir avant `build.js` (qui
  enregistre son filtre via `window.EssPicker`).

## Pas de tests / lint / CI

Vérification = ouvrir `index.html` dans un navigateur. Aucun runner configuré.
