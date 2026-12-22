/* blocks.js — Blocks tab: Infinity Block catalog (blocks-data.js),
   search by name + category/tier filters, sections per category.
   Prices are community tiers (DjX & Patchika spreadsheet) with a
   generic slab/stairs/wall fallback; unpriced blocks show no price. */
(function () {
  'use strict';
  var root = document.getElementById('blocks-inner');
  if (!root) return;
  var data = window.__BLOCKS__ || { categories: [] };
  var categories = data.categories || [];
  var legend = data.tierLegend || [];
  var tierValue = {};
  legend.forEach(function (r) { tierValue[r.tier] = r.value; });
  var total = categories.reduce(function (n, c) { return n + c.blocks.length; }, 0);

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function nameOf(b) { return typeof b === 'string' ? b : b.name; }

  var catOptions = '<option value="">All categories</option>' + categories.map(function (c) {
    return '<option value="' + esc(c.name) + '">' + esc(c.name) + ' (' + c.blocks.length + ')</option>';
  }).join('');
  var tierOptions = '<option value="">All tiers</option>' + legend.map(function (r) {
    return '<option value="' + esc(r.tier) + '">' + esc(r.tier) + ' — ' + esc(r.value) + '</option>';
  }).join('') + '<option value="generic">Slabs / stairs / walls</option>' +
    '<option value="none">No price yet</option>';

  var legendHtml = legend.map(function (r) {
    return '<span class="blocks-legend-item" style="--tier:var(--tier-'+r.tier.toLowerCase()+')"><span class="blocks-tier">' + esc(r.tier) +
      '</span> ' + esc(r.value) + '</span>';
  }).join('') +
    '<span class="blocks-legend-item">Slabs &amp; stairs 20–32 dragon eggs</span>' +
    '<span class="blocks-legend-item">Walls 25–32 dragon eggs</span>';

  root.innerHTML =
    '<div class="view-head"><div class="view-head-main">' +
      '<h1 class="view-title">Infinity Blocks</h1>' +
      '<p class="view-intro">Every block the Malphas Key can give, opened at ' +
      '<code>/warp auction-house</code>. Blocks marked <span class="new-badge">New</span> ' +
      'are the 150 added on 19 December 2026. Catalog transcribed from <a href="' +
      esc(data.source || 'https://swrd.io/guides/infinity-blocks/') +
      '" target="_blank" rel="noopener">swrd.io</a>; prices are indicative community ' +
      'tiers from the <a href="' + esc(data.priceSource || '#') +
      '" target="_blank" rel="noopener">Infinity Block price chart by DjX and Patchika</a> ' +
      '(1s = 1 stack = 64 dragon eggs).</p>' +
    '</div></div>' +
    '<div class="blocks-controls">' +
      '<div class="search-shell blocks-search"><div class="search-frame">' +
        '<span class="search-glyph"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></span>' +
        '<input type="search" id="blocks-search-input" placeholder="Oak planks, quartz, coral…" aria-label="Search infinity blocks" autocomplete="off" spellcheck="false" enterkeyhint="search">' +
        '<span class="search-count" id="blocks-count" aria-live="polite"></span>' +
      '</div></div>' +
      '<select class="blocks-cat-select" id="blocks-cat" aria-label="Filter by category">' + catOptions + '</select>' +
      '<select class="blocks-cat-select blocks-tier-select" id="blocks-tier" aria-label="Filter by price tier">' + tierOptions + '</select>' +
    '</div>' +
    '<div class="blocks-legend" aria-label="Price tier legend">' + legendHtml + '</div>' +
    '<div id="blocks-list"></div>';

  var list = root.querySelector('#blocks-list');
  var input = root.querySelector('#blocks-search-input');
  var select = root.querySelector('#blocks-cat');
  var tierSelect = root.querySelector('#blocks-tier');
  var count = root.querySelector('#blocks-count');

  function priceHtml(b) {
    if (b.tier) {
      return '<span class="block-price" style="--tier:var(--tier-'+b.tier.toLowerCase()+')"><span class="blocks-tier">' + esc(b.tier) +
        '</span> <span class="block-price-value">' + esc(tierValue[b.tier] || '') + '</span></span>';
    }
    if (b.genericPrice) {
      return '<span class="block-price block-price-generic">' + esc(b.genericPrice) + '</span>';
    }
    return '<span class="block-price block-price-none" aria-label="No price yet">—</span>';
  }

  function matchesTier(b, tier) {
    if (!tier) return true;
    if (tier === 'generic') return !!b.genericPrice;
    if (tier === 'none') return !b.tier && !b.genericPrice;
    return b.tier === tier;
  }

  var limit=180;
  function render() {
    var q = (input.value || '').trim().toLowerCase();
    var words = q ? q.split(/\s+/) : [];
    var cat = select.value;
    var tier = tierSelect.value;
    var shown = 0; var rendered = 0;
    var html = categories.map(function (c) {
      if (cat && c.name !== cat) return '';
      var blocks = c.blocks.filter(function (b) {
        if (!matchesTier(b, tier)) return false;
        if (!words.length) return true;
        var hay = (nameOf(b) + ' ' + c.name).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      });
      if (!blocks.length) return '';
      shown += blocks.length; var visible = blocks.slice(0, Math.max(0, limit-rendered)); rendered += visible.length; if(!visible.length) return '';
      return '<section class="blocks-section" aria-label="' + esc(c.name) + '">' +
        '<h3 class="blocks-cat-title">' + esc(c.name) +
        ' <span class="blocks-cat-count">' + blocks.length + '</span></h3>' +
        '<div class="blocks-grid">' + visible.map(function (b) {
          return '<div class="block-tile"><span class="block-name">' + esc(nameOf(b)) +
            (b.isNew ? ' <span class="new-badge">New</span>' : '') +
            '</span>' + priceHtml(b) + '</div>';
        }).join('') + '</div></section>';
    }).join('');
    count.textContent = shown === total
      ? total + ' blocks'
      : shown + ' / ' + total + ' blocks';
    if (!shown) {
      list.innerHTML = '<div class="blocks-empty"><p>No infinity block matches your search.</p>' +
        '<button type="button" class="blocks-clear" id="blocks-clear">Clear search</button></div>';
      var clear = list.querySelector('#blocks-clear');
      if (clear) clear.addEventListener('click', function () {
        input.value = '';
        select.value = '';
        tierSelect.value = '';
        render();
        input.focus();
      });
      return;
    }
    list.innerHTML = html + (rendered<shown ? '<div class="show-all-row"><p>'+rendered+' of '+shown+' shown</p><button type="button" class="show-all-btn" id="blocks-more">Show more</button></div>' : ''); var more=list.querySelector('#blocks-more'); if(more) more.addEventListener('click',function(){limit+=240;render();});
  }

  input.addEventListener('input', function(){limit=180;render();});
  select.addEventListener('change', function(){limit=180;render();});
  tierSelect.addEventListener('change', function(){limit=180;render();});
  render();
})();
