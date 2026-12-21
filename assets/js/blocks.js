/* blocks.js — Blocks tab: Infinity Block catalog (blocks-data.js),
   search by name + category filter, sections per category. Names only. */
(function () {
  'use strict';
  var root = document.getElementById('blocks-inner');
  if (!root) return;
  var data = window.__BLOCKS__ || { categories: [] };
  var categories = data.categories || [];
  var total = categories.reduce(function (n, c) { return n + c.blocks.length; }, 0);

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  var options = '<option value="">All categories</option>' + categories.map(function (c) {
    return '<option value="' + esc(c.name) + '">' + esc(c.name) + ' (' + c.blocks.length + ')</option>';
  }).join('');

  root.innerHTML =
    '<div class="view-head"><div class="view-head-main">' +
      '<h2 class="view-title">Infinity Blocks</h2>' +
      '<p class="view-intro">Every block the Malphas Key can give, opened at ' +
      '<code>/warp auction-house</code>. Community catalog — names only, no prices yet. ' +
      'Catalog transcribed from <a href="' + esc(data.source || 'https://swrd.io/guides/infinity-blocks/') +
      '" target="_blank" rel="noopener">swrd.io</a>.</p>' +
    '</div></div>' +
    '<div class="blocks-controls">' +
      '<div class="search-shell blocks-search"><div class="search-frame">' +
        '<span class="search-glyph"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></span>' +
        '<input type="search" id="blocks-search-input" placeholder="Oak planks, quartz, coral…" aria-label="Search infinity blocks" autocomplete="off" spellcheck="false" enterkeyhint="search">' +
        '<span class="search-count" id="blocks-count" aria-live="polite"></span>' +
      '</div></div>' +
      '<select class="blocks-cat-select" id="blocks-cat" aria-label="Filter by category">' + options + '</select>' +
    '</div>' +
    '<div id="blocks-list"></div>';

  var list = root.querySelector('#blocks-list');
  var input = root.querySelector('#blocks-search-input');
  var select = root.querySelector('#blocks-cat');
  var count = root.querySelector('#blocks-count');

  function render() {
    var q = (input.value || '').trim().toLowerCase();
    var words = q ? q.split(/\s+/) : [];
    var cat = select.value;
    var shown = 0;
    var html = categories.map(function (c) {
      if (cat && c.name !== cat) return '';
      var blocks = c.blocks.filter(function (b) {
        if (!words.length) return true;
        var hay = (b + ' ' + c.name).toLowerCase();
        return words.every(function (w) { return hay.indexOf(w) !== -1; });
      });
      if (!blocks.length) return '';
      shown += blocks.length;
      return '<section class="blocks-section" aria-label="' + esc(c.name) + '">' +
        '<h3 class="blocks-cat-title">' + esc(c.name) +
        ' <span class="blocks-cat-count">' + blocks.length + '</span></h3>' +
        '<div class="blocks-grid">' + blocks.map(function (b) {
          return '<div class="block-tile">' + esc(b) + '</div>';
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
        render();
        input.focus();
      });
      return;
    }
    list.innerHTML = html;
  }

  input.addEventListener('input', render);
  select.addEventListener('change', render);
  render();
})();
