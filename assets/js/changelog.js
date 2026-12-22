/* changelog.js — Changelog tab: renders window.__CHANGELOG__ (changelog-data.js),
   newest first, with keyword search. Entries under 7 days old get a New badge. */
(function () {
  'use strict';
  var root = document.getElementById('changelog-inner');
  if (!root) return;
  var data = window.__CHANGELOG__ || { source: 'https://minewind.com/changelog/', entries: [] };
  var entries = (data.entries || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : 0;
  });

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function fmtDate(iso) {
    var d = new Date(iso + 'T12:00:00');
    if (isNaN(d)) return iso;
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function isNew(iso) {
    var d = new Date(iso + 'T12:00:00');
    return !isNaN(d) && (Date.now() - d.getTime()) < 7 * 24 * 3600 * 1000 && d.getTime() <= Date.now() + 24 * 3600 * 1000;
  }

  root.innerHTML =
    '<div class="view-head"><div class="view-head-main">' +
      '<h1 class="view-title">Changelog</h1>' +
      '<p class="view-intro">Minewind updates and balance changes, summarized from the official changelog. ' +
      'Newest first — check here after a patch to see what got buffed or nerfed.</p>' +
    '</div><div class="view-head-aside">' +
      '<a class="cl-source" href="' + esc(data.source) + '" target="_blank" rel="noopener">Official changelog</a>' +
    '</div></div>' +
    '<div class="search-shell cl-search"><div class="search-frame">' +
      '<span class="search-glyph"><svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></span>' +
      '<input type="search" id="cl-search-input" placeholder="Eye of Zeus, exp, cooldown…" aria-label="Search the changelog" autocomplete="off" spellcheck="false" enterkeyhint="search">' +
      '<span class="search-count" id="cl-search-count" aria-live="polite"></span>' +
    '</div></div>' +
    '<div id="cl-list"></div>';

  var list = root.querySelector('#cl-list');
  var input = root.querySelector('#cl-search-input');
  var count = root.querySelector('#cl-search-count');

  function render(query) {
    var q = (query || '').trim().toLowerCase();
    var shown = entries.filter(function (e) {
      if (!q) return true;
      var hay = (e.date + ' ' + e.title + ' ' + (e.summary || '') + ' ' + (e.points || []).join(' ')).toLowerCase();
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    });
    count.textContent = shown.length + (shown.length === 1 ? ' entry' : ' entries');
    if (!shown.length) {
      list.innerHTML = '<div class="cl-empty"><p>No changelog entry matches “' + esc(query) + '”.</p>' +
        '<button type="button" class="cl-clear" id="cl-clear">Clear search</button></div>';
      var clear = list.querySelector('#cl-clear');
      if (clear) clear.addEventListener('click', function () { input.value = ''; render(''); input.focus(); });
      return;
    }
    list.innerHTML = shown.map(function (e, idx) {
      var points = (e.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('');
      var link = e.url
        ? ' <a class="cl-entry-link" href="' + esc(e.url) + '" target="_blank" rel="noopener">Official page</a>'
        : '';
      return '<details class="cl-entry" data-id="' + esc(e.id) + '"' + ((q||idx<3)?' open':'') + '><summary class="cl-summary-head">' +
        '<div class="cl-entry-head">' +
          '<time class="cl-date" datetime="' + esc(e.date) + '">' + esc(fmtDate(e.date)) + '</time>' +
          (isNew(e.date) ? '<span class="cl-new">New</span>' : '') +
        '</div>' +
        '<h3 class="cl-title">' + esc(e.title) + '</h3></summary>' +
        (e.summary ? '<p class="cl-summary">' + esc(e.summary) + link + '</p>' : '') +
        (points ? '<ul class="cl-points">' + points + '</ul>' : '') +
      '</details>';
    }).join('');
  }

  input.addEventListener('input', function () { render(input.value); });
  render('');
})();
