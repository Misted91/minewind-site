(function(){
  const DATA = window.__MINEWIND_DATA__;
  const essences = DATA.essences;
  const tierLegend = DATA.tierLegend;
  const meta = DATA.meta;

  // ---- UI strings (English only) ----
  const S = window.__STRINGS__;
  function tr(key){
    const v = key.split('.').reduce((o, k) => (o && o[k] != null) ? o[k] : undefined, S);
    return v != null ? v : key;
  }
  function fmt(str, vars){ return String(str).replace(/\{(\w+)\}/g, (m,k) => (vars && vars[k] != null) ? vars[k] : m); }

  // ---- inline SVG icons (replace the emoji glyphs) ----
  const ICONS = {
    star: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2c.3 4.5 3.5 7.7 8 8-4.5.3-7.7 3.5-8 8-.3-4.5-3.5-7.7-8-8 4.5-.3 7.7-3.5 8-8z"/></svg>',
    favOn: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.3l6.5-.9z"/></svg>',
    favOff: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.9l-5.2 2.6 1-5.8-4.2-4.1 5.8-.8z"/></svg>',
    sun: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4"/></svg>',
    moon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
  };
  const legendGrid = document.getElementById('legend-grid');

  // ---- meta line ----
  function renderMeta(){
    const source = meta.priceSource
      ? ` <span class="meta-seg"><span class="meta-sep">· </span><a href="${escapeHtml(meta.priceSource)}" target="_blank" rel="noopener" title="${escapeHtml(meta.priceSourceName || '')}">${escapeHtml(tr('metaPriceSource'))}</a></span>`
      : '';
    document.getElementById('meta-line').innerHTML =
      `<span class="meta-seg">${meta.totalEssences} ${escapeHtml(tr('essencesWord'))}</span> <span class="meta-seg"><span class="meta-sep">· </span>${escapeHtml(tr('metaUpdated'))} ${meta.updated}</span>${source} <span class="meta-seg"><span class="meta-sep">· </span><a href="${meta.discord}" target="_blank" rel="noopener">${escapeHtml(tr('metaDiscord'))}</a></span>`;
  }

  // ---- legend (English values in data.js; French fragments kept as fallback) ----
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
  function tierStyle(t){return `style="--tier:var(--tier-${String(t).toLowerCase()})"`;}
  function renderLegend(){
    legendGrid.innerHTML = tierLegend.map(row => {
      const n = tierCount[row.tier] || 0;
      const label = n ? fmt(tr('tierShow'), {n: n, tier: row.tier}) : tr('tierNone');
      return `
      <button class="legend-item" type="button" ${tierStyle(row.tier)} data-tier="${escapeHtml(row.tier)}" title="${escapeHtml(label)}"${n ? '' : ' disabled'}>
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
    e.__effect = norm(e.description||'');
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

  // ---- browse filters (key section / favorites) ----
  const sectionLabel = s => s.replace(/\s*Key Essences$/i, '').trim(); // "Tempest Key Essences" -> "Tempest"
  // newest key first, whatever the data order (essences stay append-only:
  // build share links encode them by index, so never reorder data.js)
  const SECTION_ORDER = ['Origin','Tempest','Paradox','Dimensional','Inferno','Chaos'];
  const SECTIONS = [...new Set(essences.map(e => e.section).filter(Boolean))]
    .sort((a,b) => SECTION_ORDER.indexOf(sectionLabel(a)) - SECTION_ORDER.indexOf(sectionLabel(b)));
  const filterSection = new Set();
  let favView = false;
  let filterTier = null;
  let sortMode='name'; let showAll=false; // price tier picked in the legend (e.g. "SS"), or null
  function hasTier(e, tier){ return (e.prices || []).some(p => (p || '').trim() === tier); }
  function anyFilter(){ return filterSection.size || favView || filterTier; }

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
        return `<div class="price-pill filled${match}" ${tierStyle(trimmed)} data-tier="${escapeHtml(trimmed)}"><span class="lvl-label">${levelLabels[i]}</span><span class="lvl-value">${escapeHtml(trimmed)} · ${escapeHtml(translateLegend(mapped))}</span></div>`;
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
      <article class="essence-card${hasDetail ? ' has-detail' : ''}${expanded ? ' open' : ''}" data-key="${escapeHtml(key)}">
        <div class="card-top">
          <div>
            <div class="card-heading">
              <h3 class="card-name">${escapeHtml(e.name)}</h3>
              ${e.isNew ? `<span class="new-badge">${escapeHtml(tr('newBadge'))}</span>` : ''}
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
      else if (e.__effect.includes(q)) score = 30;
      if (score > 0) scored.push([score, e]);
    }
    scored.sort((a,b) => b[0] - a[0] || a[1].name.localeCompare(b[1].name));
    return scored.map(s => s[1]);
  }

  // apply active filters/favorites on top of a base list (search results, or all essences when browsing)
  const TIER_RANK={C:1,CC:2,CCC:3,B:4,BB:5,BBB:6,A:7,AA:8,AAA:9,S:10,SS:11,SSS:12,X:13,Z:14,TBD:15};
  function priceRank(e){const r=(e.prices||[]).map(p=>TIER_RANK[(p||'').trim()]).filter(Boolean);return r.length?Math.max(...r):99;}
  function currentList(){
    let list = searchInput.value.trim()
      ? runSearch(searchInput.value)
      : essences.slice().sort((a,b) => a.name.localeCompare(b.name));
    if (favView) list = list.filter(e => favorites.has(e.name));
    if (filterSection.size) list = list.filter(e => filterSection.has(e.section));
    if (filterTier) list = list.filter(e => hasTier(e, filterTier));
    if(sortMode==='price-asc') list.sort((a,b)=>priceRank(a)-priceRank(b)||a.name.localeCompare(b.name));
    else if(sortMode==='price-desc') list.sort((a,b)=>priceRank(b)-priceRank(a)||a.name.localeCompare(b.name));
    else if(!searchInput.value.trim()) list.sort((a,b)=>{const d=SECTION_ORDER.indexOf(sectionLabel(a.section||''))-SECTION_ORDER.indexOf(sectionLabel(b.section||''));return d||a.name.localeCompare(b.name);});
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
    const sections = SECTIONS.map(sec =>
      `<button class="filter-chip${filterSection.has(sec)?' active':''}" type="button" data-section="${escapeHtml(sec)}" aria-pressed="${filterSection.has(sec)}">${escapeHtml(sectionLabel(sec))}</button>`
    ).join('');
    filterBar.innerHTML = tier + fav + '<span class="filter-sep"></span>' + sections;
  }

  function render(){
    renderFilters();
    const hasQ = !!searchInput.value.trim();
    const idle = !hasQ && !anyFilter();
    searchCount.classList.toggle('is-idle', idle);
    idlePanel.style.display = idle ? '' : 'none';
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

    const capped = showAll ? matches : matches.slice(0, 120);
    const bar = lastRandom ? rerollBar() : '';
    const originNote = filterSection.has('Origin Key Essences')
      ? `<div class="section-note">${escapeHtml(tr('originNote'))} <a href="https://minewind.com/origin/" target="_blank" rel="noopener">${escapeHtml(tr('originSource'))}</a></div>`
      : '';
    const more = (!showAll && matches.length>capped.length) ? `<div class="show-all-row"><p>${capped.length} of ${matches.length} shown</p><button class="show-all-btn" type="button" data-show-all>Show all</button></div>` : '';
    resultsEl.innerHTML = bar + originNote + capped.map(renderCard).join('') + more;
  }

  filterBar.addEventListener('click', (ev) => {
    const c = ev.target.closest('[data-filter],[data-section],[data-tier-clear]');
    if (!c) return;
    if (c.hasAttribute('data-tier-clear')){ filterTier = null; }
    else if (c.hasAttribute('data-filter')){ favView = !favView; }
    else if (c.hasAttribute('data-section')){ const s = c.getAttribute('data-section'); filterSection.has(s) ? filterSection.delete(s) : filterSection.add(s); }
    lastRandom = null; showAll=false;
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

  searchInput.addEventListener('input', () => { lastRandom = null; showAll=false; render(); });

  resultsEl.addEventListener('click', (ev) => {
    if (ev.target.closest('[data-show-all]')){ showAll=true; render(); return; }
    if (ev.target.closest('[data-clear-all]')){
      searchInput.value = ''; favView = false;
      filterSection.clear(); filterTier = null;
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

  const REROLL_BTNS = [
    ['all', 'randomEssence', ICONS.star]
  ];

  function pickRandom(key){
    const pool = essences;
    if (!pool.length) return;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    lastRandom = key;
    searchInput.value = pick.name;
    openCardKey = pick.name;
    render();
    resultsEl.scrollIntoView({ behavior: scrollBehavior(), block:'start' });
  }

  document.getElementById('random-btn').addEventListener('click', () => pickRandom('all'));

  // ---- theme toggle (dark / light) ----
  const THEME_KEY = 'minewind-theme';
  const themeToggle = document.getElementById('theme-toggle');
  function detectTheme(){
    let saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch(e){}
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
    try { localStorage.setItem(THEME_KEY, theme); } catch(e){}
    applyTheme();
  });
  applyTheme();

  const sortSel=document.getElementById('codex-sort');
  if(sortSel) sortSel.addEventListener('change',()=>{sortMode=sortSel.value;showAll=false;render();});
  // Prices panel: same legend, accessible from every tab
  const pricesBtn=document.getElementById('prices-btn'), pricesPanel=document.getElementById('prices-panel'), pricesGrid=document.getElementById('prices-grid');
  function renderPrices(){ if(pricesGrid) pricesGrid.innerHTML=tierLegend.map(row=>`<button class="legend-item" type="button" ${tierStyle(row.tier)} data-price-tier="${escapeHtml(row.tier)}"><span class="legend-tier">${escapeHtml(row.tier)}</span><span class="legend-value">${escapeHtml(translateLegend(row.value))}</span></button>`).join(''); }
  function setPrices(open){ if(!pricesPanel)return; pricesPanel.hidden=!open; pricesBtn.setAttribute('aria-expanded',open?'true':'false'); if(open) document.getElementById('prices-close').focus(); else pricesBtn.focus(); }
  if(pricesBtn){ pricesBtn.addEventListener('click',()=>setPrices(pricesPanel.hidden)); document.getElementById('prices-close').addEventListener('click',()=>setPrices(false));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pricesPanel.hidden)setPrices(false);});
    pricesGrid.addEventListener('click',e=>{const b=e.target.closest('[data-price-tier]');if(!b)return;filterTier=b.getAttribute('data-price-tier');showAll=false;setPrices(false);const t=document.getElementById('tab-codex');if(t)t.click();render();}); }
  // ---- init ----
  function init(){
    // drop data saved by removed features (language switcher, Inventory tab)
    try { localStorage.removeItem('minewind-lang'); } catch (e) {}
    try { localStorage.removeItem('minewind-inventory'); } catch (e) {}
    document.title = tr('docTitle');
    const footerLine = document.getElementById('footer-line');
    if (footerLine) footerLine.textContent = fmt(tr('footer1'), {n: essences.length});
    applyTheme();
    renderMeta();
    renderLegend(); renderPrices();
    render();
  }

  init();
})();
