(function(){
  const DATA = window.__MINEWIND_DATA__;
  const essences = DATA.essences;
  const tierLegend = DATA.tierLegend;
  const meta = DATA.meta;

  // ---- i18n state ----
  const I18N = window.__I18N__;
  const LANG_KEY = 'minewind-lang';
  function detectLang(){
    const saved = localStorage.getItem(LANG_KEY);
    if (saved && I18N.strings[saved]) return saved;
    const nav = (navigator.language || 'en').slice(0,2).toLowerCase();
    return I18N.strings[nav] ? nav : 'en'; // browser language, English as fallback
  }
  let lang = detectLang();
  let S = I18N.strings[lang];
  function tr(key){
    const dig = (obj) => key.split('.').reduce((o, k) => (o && o[k] != null) ? o[k] : undefined, obj);
    const v = dig(S);
    if (v != null) return v;
    const f = dig(I18N.strings.fr);
    return f != null ? f : key;
  }
  function fmt(str, vars){ return String(str).replace(/\{(\w+)\}/g, (m,k) => (vars && vars[k] != null) ? vars[k] : m); }

  const TYPE_KEYS = ['spell','weapon','armor'];
  const typeColor = {
    spell: 'var(--sigil-spell)',
    weapon: 'var(--sigil-weapon)',
    armor: 'var(--sigil-armor)'
  };
  const typeLabelKey = {
    spell: 'typeSpell',
    weapon: 'typeWeapon',
    armor: 'typeArmor'
  };

  // ---- inline SVG icons (replace the emoji glyphs) ----
  const ICONS = {
    spell: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2c.4 4.8 3.6 8 8 8-4.4.4-7.6 3.6-8 8-.4-4.4-3.6-7.6-8-8 4.4-.4 7.6-3.6 8-8z"/></svg>',
    weapon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 17.5 4 7V3h4l10.5 10.5"/><path d="m13 19 6-6"/><path d="m16 16 5 5"/><path d="m19.5 20.5 1-1"/></svg>',
    armor: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s7.5-3.5 7.5-9.5V5L12 2.5 4.5 5v7.5C4.5 18.5 12 22 12 22z"/></svg>',
    star: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2c.3 4.5 3.5 7.7 8 8-4.5.3-7.7 3.5-8 8-.3-4.5-3.5-7.7-8-8 4.5-.3 7.7-3.5 8-8z"/></svg>',
    favOn: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.3l6.5-.9z"/></svg>',
    favOff: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.6 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
    sun: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
    moon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>',
    book: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5z"/></svg>'
  };
  const typeIcon = {
    spell: ICONS.spell,
    weapon: ICONS.weapon,
    armor: ICONS.armor
  };

  const legendGrid = document.getElementById('legend-grid');

  // ---- meta line ----
  function renderMeta(){
    document.getElementById('meta-line').innerHTML =
      `${meta.totalEssences} ${escapeHtml(tr('essencesWord'))} · ${escapeHtml(tr('metaUpdated'))} ${meta.updated} · <a href="${meta.discord}" target="_blank" rel="noopener">${escapeHtml(tr('metaDiscord'))}</a>`;
  }

  // ---- legend (values are stored in French in data.js; translate the fragments) ----
  function translateLegend(value){
    if (value === 'Pas encore échangé') return tr('notTraded');
    return value.replace('ou moins', tr('orLess'));
  }

  // tier code -> observed price (from the legend), to show prices instead of tier letters
  const tierValue = {};
  tierLegend.forEach(row => { tierValue[row.tier] = row.value; });
  // how many essences are priced at each tier (on any level) — tiers nobody reaches are disabled
  const tierCount = {};
  essences.forEach(e => {
    new Set((e.prices || []).map(p => (p || '').trim()).filter(p => tierValue[p] != null))
      .forEach(t => { tierCount[t] = (tierCount[t] || 0) + 1; });
  });
  function renderLegend(){
    legendGrid.innerHTML = tierLegend.map(row => {
      const n = tierCount[row.tier] || 0;
      const label = n ? fmt(tr('tierShow'), {n: n, tier: row.tier}) : tr('tierNone');
      return `
      <button class="legend-item" type="button" data-tier="${escapeHtml(row.tier)}" title="${escapeHtml(label)}"${n ? '' : ' disabled'}>
        <span class="legend-tier">${escapeHtml(row.tier)}</span>
        <span class="legend-value">${escapeHtml(translateLegend(row.value))}</span>
      </button>`;
    }).join('');
  }

  // ---- search index: precompute searchable string per essence ----
  function norm(s){
    return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  }

  essences.forEach(e => {
    const haystack = [e.name, ...(e.aliases||[])].map(norm).join(' | ');
    e.__search = haystack;
    e.__nameNorm = norm(e.name);
  });

  const resultsEl = document.getElementById('results');
  const idlePanel = document.getElementById('idle-panel');
  const searchInput = document.getElementById('search-input');
  const searchCount = document.getElementById('search-count');

  let openCardKey = null;
  let lastRandom = null; // pool key of the last "random" pick, to show a re-roll bar

  // ---- favorites (⭐) ----
  const FAV_KEY = 'minewind-favorites';
  let favorites = new Set();
  try { const a = JSON.parse(localStorage.getItem(FAV_KEY)); if (Array.isArray(a)) favorites = new Set(a); } catch(e){}
  function saveFav(){ try { localStorage.setItem(FAV_KEY, JSON.stringify([...favorites])); } catch(e){} }

  // ---- browse filters (type / key section / favorites) ----
  const sectionLabel = s => s.replace(/\s*Key Essences$/i, '').trim(); // "Tempest Key Essences" -> "Tempest"
  // newest key first, whatever the data order (essences stay append-only:
  // build share links encode them by index, so never reorder data.js)
  const SECTION_ORDER = ['Origin','Tempest','Paradox','Dimensional','Inferno','Chaos'];
  const SECTIONS = [...new Set(essences.map(e => e.section).filter(Boolean))]
    .sort((a,b) => SECTION_ORDER.indexOf(sectionLabel(a)) - SECTION_ORDER.indexOf(sectionLabel(b)));
  const filterType = new Set();
  const filterSection = new Set();
  let favView = false;
  let filterTier = null; // price tier picked in the legend (e.g. "SS"), or null
  function typesOfE(e){ return (e.type||'').split(',').map(s => s.trim()).filter(Boolean); }
  function hasTier(e, tier){ return (e.prices || []).some(p => (p || '').trim() === tier); }
  function anyFilter(){ return filterType.size || filterSection.size || favView || filterTier; }

  function escapeHtml(s){
    return (s||'').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  }

  const levelLabels = ['I','II','III','IV','V'];

  function renderPriceRow(e){
    // Special-case the "(no ess form)" + free-text note pattern (Ghost Block, Poseidon Block, Living Wings, Jump, Speed)
    const levels = e.prices;
    const firstIsNoForm = (levels[0] || '').toLowerCase().includes('no ess form');

    if (firstIsNoForm && levels[1] && !/^[A-Z]+$|^X$|^Z$/.test(levels[1].trim())){
      // levels[1] holds an explanatory note rather than a tier
      return `<div class="price-row"><div class="price-pill note">${escapeHtml(levels[1])}</div></div>`;
    }

    const pills = levels.map((val, i) => {
      const trimmed = (val||'').trim();
      // a level without any observed price isn't shown (it's almost always a level the essence doesn't have)
      if (!trimmed) return '';
      // known tier code -> show the observed price instead of the tier letter
      const mapped = tierValue[trimmed];
      if (mapped != null){
        const match = trimmed === filterTier ? ' match' : '';
        return `<div class="price-pill filled${match}" title="${escapeHtml(trimmed)}"><span class="lvl-label">${levelLabels[i]}</span><span class="lvl-value">${escapeHtml(translateLegend(mapped))}</span></div>`;
      }
      // long free-text values (rare anomalies) get their own note styling
      if (trimmed.length > 10){
        return `<div class="price-pill note">${escapeHtml(trimmed)}</div>`;
      }
      return `<div class="price-pill filled"><span class="lvl-label">${levelLabels[i]}</span><span class="lvl-value">${escapeHtml(trimmed)}</span></div>`;
    });

    const html = pills.join('');
    return html ? `<div class="price-row">${html}</div>` : '';
  }

  function renderCard(e, idx){
    const key = e.name;
    const isOpen = openCardKey === key;
    const types = (e.type||'').split(',').map(s => s.trim()).filter(c => TYPE_KEYS.includes(c));
    const primaryType = types[0] || '';
    const color = typeColor[primaryType] || 'var(--gold)';

    const typeBadges = types.map(t => `<span class="type-badge" style="color:${typeColor[t]}" title="${escapeHtml(tr(typeLabelKey[t]))}">${typeIcon[t]||''}</span>`).join('');

    const capNote = e.cap ? `<div class="cap-note">${escapeHtml(fmt(tr('capNote'), {cap: e.cap, lvl: levelLabelFromCap(e.cap)}))}</div>` : '';

    // certaines données ont des surnoms en double (ex. « Increased Arrow Damage ») :
    // on déduplique sans tenir compte de la casse, en gardant le premier vu
    const aliasList = [];
    const aliasSeen = new Set();
    (e.aliases || []).forEach(a => {
      const k = norm(a);
      if (k && !aliasSeen.has(k)){ aliasSeen.add(k); aliasList.push(a); }
    });
    const aliasTags = aliasList.length
      ? `<div>
           <div class="detail-block-label">${escapeHtml(tr('labelAliases'))}</div>
           <div class="alias-tags">${aliasList.map(a => `<span class="alias-tag">${escapeHtml(a)}</span>`).join('')}</div>
         </div>`
      : '';

    const soulNote = e.soul
      ? `<div><div class="detail-block-label">${escapeHtml(tr('labelSoul'))}</div><div class="soul-note">${escapeHtml(e.soul)}</div></div>`
      : '';

    const levelsRangeNote = e.levelsRange
      ? `<div><div class="detail-block-label">${escapeHtml(tr('labelLevels'))}</div><div class="soul-note">${escapeHtml(tr('levelWord'))} ${escapeHtml(e.levelsRange)}</div></div>`
      : '';

    // (la catégorie de clé est déjà affichée sous le nom : pas de doublon dans les détails)
    const detailInner = `${levelsRangeNote}${soulNote}${aliasTags}`.trim();
    const hasDetail = detailInner.length > 0;
    const expanded = isOpen && hasDetail;

    // chevron : vrai bouton (clavier + lecteurs d'écran) ; un clic n'importe où sur la carte marche aussi
    const caret = hasDetail
      ? `<button class="card-caret" type="button" aria-expanded="${expanded}" aria-controls="card-detail-${idx}" aria-label="${escapeHtml(tr('flipDetails') + ' — ' + e.name)}" title="${escapeHtml(tr('flipDetails'))}"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg></button>`
      : '';

    // section de détails, dépliée en place au clic (pas de flip 3D)
    const detail = hasDetail
      ? `<div class="card-detail" id="card-detail-${idx}"><div class="detail-clip"><div class="detail-inner">${detailInner}</div></div></div>`
      : '';

    return `
      <article class="essence-card${hasDetail ? ' has-detail' : ''}${expanded ? ' open' : ''}" data-key="${escapeHtml(key)}" style="--type-color:${color}">
        <div class="card-top">
          <div>
            <div class="card-heading">
              <h3 class="card-name">${escapeHtml(e.name)}</h3>
              ${e.isNew ? `<span class="new-badge">${escapeHtml(tr('newBadge'))}</span>` : ''}
              <span class="card-types">${typeBadges}</span>
            </div>
            ${e.section ? `<div class="card-section">${escapeHtml(e.section)}</div>` : ''}
          </div>
          <div class="card-top-actions">
            ${caret}
            <button class="fav-btn${favorites.has(key)?' active':''}" type="button" data-fav="${escapeHtml(key)}" title="${escapeHtml(tr('favTitle'))}" aria-label="${escapeHtml(tr('favTitle') + ' — ' + e.name)}" aria-pressed="${favorites.has(key)}">${favorites.has(key) ? ICONS.favOn : ICONS.favOff}</button>
          </div>
        </div>
        ${e.description ? `<p class="card-desc">${escapeHtml(e.description)}</p>` : ''}
        ${renderPriceRow(e)}
        ${capNote}
        ${detail}
      </article>
    `;
  }

  function levelLabelFromCap(cap){
    const n = parseInt(cap, 10);
    if (!n) return '?';
    return levelLabels[n-1] || cap;
  }

  function runSearch(query){
    const q = norm(query);
    if (!q){
      return [];
    }
    const scored = [];
    for (const e of essences){
      let score = -1;
      if (e.__nameNorm === q) score = 100;
      else if (e.__nameNorm.startsWith(q)) score = 90;
      else if (e.__search.split(' | ').some(a => a === q)) score = 85;
      else if (e.__search.split(' | ').some(a => a.startsWith(q))) score = 75;
      else if (e.__search.includes(q)) score = 50;
      if (score > 0) scored.push([score, e]);
    }
    scored.sort((a,b) => b[0] - a[0] || a[1].name.localeCompare(b[1].name));
    return scored.map(s => s[1]);
  }

  // apply active filters/favorites on top of a base list (search results, or all essences when browsing)
  function currentList(){
    let list = searchInput.value.trim()
      ? runSearch(searchInput.value)
      : essences.slice().sort((a,b) => a.name.localeCompare(b.name));
    if (favView) list = list.filter(e => favorites.has(e.name));
    if (filterType.size) list = list.filter(e => typesOfE(e).some(t => filterType.has(t)));
    if (filterSection.size) list = list.filter(e => filterSection.has(e.section));
    if (filterTier) list = list.filter(e => hasTier(e, filterTier));
    return list;
  }

  const filterBar = document.getElementById('filter-bar');
  function renderFilters(){
    let tier = '';
    if (filterTier){
      const chip = `${fmt(tr('tierChip'), {tier: filterTier})} · ${translateLegend(tierValue[filterTier] || '')}`;
      tier = `<button class="filter-chip active tier" type="button" data-tier-clear title="${escapeHtml(tr('tierClear'))}" aria-label="${escapeHtml(tr('tierClear') + ' (' + chip + ')')}"><span>${escapeHtml(chip)}</span><span class="chip-close" aria-hidden="true">×</span></button><span class="filter-sep"></span>`;
    }
    const fav = `<button class="filter-chip fav${favView?' active':''}" type="button" data-filter="fav" aria-pressed="${favView}">${favView?ICONS.favOn:ICONS.favOff}<span>${escapeHtml(tr('favFilter'))}${favorites.size?` (${favorites.size})`:''}</span></button>`;
    const types = TYPE_KEYS.map(t =>
      `<button class="filter-chip${filterType.has(t)?' active':''}" type="button" data-type="${t}" aria-pressed="${filterType.has(t)}">${typeIcon[t]}<span>${escapeHtml(tr(typeLabelKey[t]))}</span></button>`
    ).join('');
    const sections = SECTIONS.map(sec =>
      `<button class="filter-chip${filterSection.has(sec)?' active':''}" type="button" data-section="${escapeHtml(sec)}" aria-pressed="${filterSection.has(sec)}">${escapeHtml(sectionLabel(sec))}</button>`
    ).join('');
    filterBar.innerHTML = tier + fav + '<span class="filter-sep"></span>' + types + '<span class="filter-sep"></span>' + sections;
  }

  function render(){
    renderFilters();
    const hasQ = !!searchInput.value.trim();
    const idle = !hasQ && !anyFilter();
    searchCount.classList.toggle('is-idle', idle);
    if (idle){
      idlePanel.style.display = '';
      resultsEl.innerHTML = '';
      searchCount.textContent = `${essences.length} ${tr('essencesWord')}`;
      return;
    }
    idlePanel.style.display = 'none';
    const matches = currentList();
    searchCount.textContent = matches.length === 1 ? tr('resultOne') : fmt(tr('resultMany'), {n: matches.length});

    if (matches.length === 0){
      const favEmpty = favView && favorites.size === 0;
      resultsEl.innerHTML = `
        <div class="empty-state">
          <span class="glyph">${ICONS.star}</span>
          <div class="msg">${escapeHtml(favEmpty ? tr('favEmpty') : tr('emptyMsg'))}</div>
          ${favEmpty ? '' : `<div class="hint">${escapeHtml(tr('emptyHint'))}</div>
          <button class="empty-clear" type="button" data-clear-all>${escapeHtml(tr('clearAll'))}</button>`}
        </div>`;
      return;
    }

    const capped = matches.slice(0, 120);
    const bar = lastRandom ? rerollBar() : '';
    const originNote = filterSection.has('Origin Key Essences')
      ? `<div class="section-note">${escapeHtml(tr('originNote'))} <a href="https://minewind.com/origin/" target="_blank" rel="noopener">${escapeHtml(tr('originSource'))}</a></div>`
      : '';
    resultsEl.innerHTML = bar + originNote + capped.map(renderCard).join('');
  }

  filterBar.addEventListener('click', (ev) => {
    const c = ev.target.closest('[data-filter],[data-type],[data-section],[data-tier-clear]');
    if (!c) return;
    if (c.hasAttribute('data-tier-clear')){ filterTier = null; }
    else if (c.hasAttribute('data-filter')){ favView = !favView; }
    else if (c.hasAttribute('data-type')){ const t = c.getAttribute('data-type'); filterType.has(t) ? filterType.delete(t) : filterType.add(t); }
    else if (c.hasAttribute('data-section')){ const s = c.getAttribute('data-section'); filterSection.has(s) ? filterSection.delete(s) : filterSection.add(s); }
    lastRandom = null;
    render();
  });

  // smooth scrolling, unless the visitor asked for reduced motion
  function scrollBehavior(){
    return (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) ? 'auto' : 'smooth';
  }

  // legend tile -> list the essences priced at that tier
  const searchShell = document.querySelector('.search-shell');
  legendGrid.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-tier]');
    if (!b || b.disabled) return;
    filterTier = b.getAttribute('data-tier');
    lastRandom = null;
    render();
    // on phones the legend sits below the fold: bring the search + active filter back into view
    if (searchShell && searchShell.getBoundingClientRect().top < 0){
      searchShell.scrollIntoView({ behavior: scrollBehavior(), block: 'start' });
    }
  });

  function rerollBar(){
    const btns = REROLL_BTNS.map(([key, labelKey, icon]) =>
      `<button class="reroll-btn${key===lastRandom?' current':''}" type="button" data-reroll="${key}">${icon}<span>${escapeHtml(tr(labelKey))}</span></button>`
    ).join('');
    return `<div class="reroll-bar"><span class="reroll-label">${escapeHtml(tr('rerollLabel'))}</span>${btns}</div>`;
  }

  searchInput.addEventListener('input', () => { lastRandom = null; render(); });

  resultsEl.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-clear-all]')){
      searchInput.value = ''; favView = false;
      filterType.clear(); filterSection.clear(); filterTier = null;
      lastRandom = null; render(); searchInput.focus();
      return;
    }
    const fav = ev.target.closest('[data-fav]');
    if (fav){
      const k = fav.getAttribute('data-fav');
      favorites.has(k) ? favorites.delete(k) : favorites.add(k);
      saveFav(); render(); return;
    }
    const rb = ev.target.closest('[data-reroll]');
    if (rb){ pickRandom(rb.getAttribute('data-reroll')); return; }
    const card = ev.target.closest('.essence-card');
    if (!card || !card.classList.contains('has-detail')) return;
    const key = card.getAttribute('data-key');
    const willOpen = !card.classList.contains('open');
    // mémorise l'état pour le conserver si la liste est re-rendue
    openCardKey = willOpen ? key : null;
    // pas de re-render : on bascule la classe, la hauteur s'anime en CSS (grid-rows)
    card.classList.toggle('open', willOpen);
    const caretBtn = card.querySelector('.card-caret');
    if (caretBtn) caretBtn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
  });

  const RANDOM_POOLS = {
    all: () => true,
    weapon: e => (e.type||'').includes('weapon'),
    spell: e => (e.type||'').includes('spell')
  };
  const REROLL_BTNS = [
    ['all', 'randomEssence', ICONS.star],
    ['weapon', 'randomWeapon', ICONS.weapon],
    ['spell', 'randomSpell', ICONS.spell]
  ];

  function pickRandom(key){
    const pool = essences.filter(RANDOM_POOLS[key] || RANDOM_POOLS.all);
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    lastRandom = key;
    searchInput.value = pick.name;
    openCardKey = pick.name;
    render();
    resultsEl.scrollIntoView({ behavior: scrollBehavior(), block:'start' });
  }

  document.getElementById('random-btn').addEventListener('click', () => pickRandom('all'));
  document.getElementById('surprise-btn').addEventListener('click', () => pickRandom('weapon'));
  document.getElementById('surprise-spell-btn').addEventListener('click', () => pickRandom('spell'));

  // ---- theme toggle (dark / light) ----
  const THEME_KEY = 'minewind-theme';
  const themeToggle = document.getElementById('theme-toggle');
  function detectTheme(){
    const saved = localStorage.getItem(THEME_KEY);
    return (saved === 'light' || saved === 'dark') ? saved : 'dark';
  }
  let theme = detectTheme();
  function applyTheme(){
    document.documentElement.setAttribute('data-theme', theme);
    // show the icon of the theme you'll switch TO
    themeToggle.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    const label = tr(theme === 'dark' ? 'themeToLight' : 'themeToDark');
    themeToggle.setAttribute('title', label);
    themeToggle.setAttribute('aria-label', label);
  }
  themeToggle.addEventListener('click', () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem(THEME_KEY, theme);
    applyTheme();
  });
  applyTheme();

  // ---- beginner guide ----
  const guideToggle = document.getElementById('guide-toggle');
  const guideBody = document.getElementById('guide-body');
  let guideOpen = false;
  function renderGuide(){
    const g = S.guide || I18N.strings.fr.guide;
    guideToggle.innerHTML = `${ICONS.book}<span>${escapeHtml(tr('guideTitle'))}</span><span class="guide-caret" aria-hidden="true">▾</span>`;
    const moneyRows = g.money.rows.map(r =>
      `<div class="guide-row"><span class="guide-key">${escapeHtml(r[0])}</span><span class="guide-val">${escapeHtml(r[1])}</span></div>`
    ).join('');
    guideBody.innerHTML = `
      <div class="guide-item">
        <div class="guide-item-title">${escapeHtml(g.money.title)}</div>
        <p class="guide-item-body">${escapeHtml(g.money.intro)}</p>
        <div class="guide-rows">${moneyRows}</div>
      </div>
      <div class="guide-item">
        <div class="guide-item-title">${escapeHtml(g.essence.title)}</div>
        <p class="guide-item-body">${escapeHtml(g.essence.body)}</p>
      </div>
      <div class="guide-item">
        <div class="guide-item-title">${escapeHtml(g.dura.title)}</div>
        <p class="guide-item-body">${escapeHtml(g.dura.body)}</p>
      </div>`;
  }
  guideToggle.addEventListener('click', () => {
    guideOpen = !guideOpen;
    guideBody.hidden = !guideOpen;
    guideToggle.classList.toggle('open', guideOpen);
    guideToggle.setAttribute('aria-expanded', guideOpen ? 'true' : 'false');
  });

  // ---- language switcher ----
  const langSwitch = document.getElementById('lang-switch');
  function buildLangSwitch(){
    langSwitch.innerHTML = I18N.langs.map(l =>
      `<button class="lang-btn${l.code === lang ? ' active' : ''}" type="button" data-lang="${l.code}" lang="${l.code}" title="${escapeHtml(l.name)}" aria-label="${escapeHtml(l.name)}" aria-pressed="${l.code === lang}">${escapeHtml(l.label)}</button>`
    ).join('');
  }
  function applyStatic(){
    document.documentElement.lang = lang;
    document.title = tr('docTitle');
    document.querySelectorAll('[data-i18n]').forEach(el => {
      el.textContent = fmt(tr(el.getAttribute('data-i18n')), {n: essences.length});
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      el.setAttribute('placeholder', tr(el.getAttribute('data-i18n-placeholder')));
    });
    document.querySelectorAll('[data-i18n-aria-label]').forEach(el => {
      el.setAttribute('aria-label', tr(el.getAttribute('data-i18n-aria-label')));
    });
  }
  function applyLanguage(){
    applyStatic();
    applyTheme();
    buildLangSwitch();
    renderMeta();
    renderLegend();
    renderGuide();
    render();
    document.dispatchEvent(new CustomEvent('codexlang', { detail: lang }));
  }
  langSwitch.addEventListener('click', (ev) => {
    const btn = ev.target.closest('.lang-btn');
    if (!btn) return;
    const code = btn.getAttribute('data-lang');
    if (!I18N.strings[code] || code === lang) return;
    lang = code;
    S = I18N.strings[code];
    localStorage.setItem(LANG_KEY, code);
    applyLanguage();
  });

  applyLanguage();
})();
