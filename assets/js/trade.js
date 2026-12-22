/* ==========================================================================
   trade.js — essence listings (Supabase public.listings).

   Anyone can browse active, unexpired listings. Publishing requires the
   Discord account from cloud.js. Sellers may choose one Trade name for
   their account (synced through cloud.js, localStorage fallback); their
   verified Discord name is always shown beside it and is what buyers copy
   to make contact. No payment happens on the site: the exchange happens
   in game.

   Security lives in Supabase (RLS + grants + a 10-active-listings trigger,
   see docs/supabase-trade.sql). The publishable key in cloud.js is public
   by design. All seller-controlled text is rendered with textContent.
   ========================================================================== */
(function () {
  'use strict';

  var MAX_ACTIVE = 10;
  var DURATIONS = [
    { hours: 24, label: '24 hours' },
    { hours: 72, label: '3 days' },
    { hours: 168, label: '7 days' }
  ];
  var ROMAN = ['', 'I', 'II', 'III', 'IV', 'V'];
  // Price units (see the Codex legend): the currency is dragon eggs,
  // 1s = 1 stack = 64 eggs, 1sh = 1 shegg = 1,728 eggs. Listings always
  // store the canonical price_eggs integer; s/sh are input/display only.
  var UNITS = [
    { id: 'eggs', label: 'eggs', factor: 1, placeholder: 'e.g. 40' },
    { id: 's', label: 's (stack = 64)', factor: 64, placeholder: 'e.g. 1.5' },
    { id: 'sh', label: 'sh (shegg = 1,728)', factor: 1728, placeholder: 'e.g. 0.5' }
  ];

  var root = document.getElementById('trade-inner');
  if (!root) return;

  var listings = [];      // public active listings
  var mine = [];          // signed-in user's listings, expired included
  var loaded = false;
  var loadError = null;
  var mineOnly = false;
  var search = '';
  var sort = 'newest';
  var busy = false;
  var tradeNameMessage = null; // { kind: 'ok'|'error', text } survives re-renders
  var TRADE_NAME_KEY = 'minewind-trade-name';

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function essences() {
    var d = window.__MINEWIND_DATA__;
    return (d && d.essences) || [];
  }
  function essenceAt(index) { return essences()[index] || null; }
  function maxLevel(essence) {
    if (!essence) return 1;
    var cap = parseInt(essence.cap, 10);
    if (cap >= 1 && cap <= 5) return cap;
    var m = /(\d+)\s*-\s*(\d+)/.exec(essence.levelsRange || '');
    if (m) return Math.min(5, parseInt(m[2], 10) || 1);
    return 1;
  }
  function sellable(essence) {
    // A few Codex entries only exist pre-applied to an item ("(no ess form)"):
    // they cannot be sold as an essence, so keep them out of the picker.
    return essence && !/no ess form/i.test((essence.prices || [])[0] || '');
  }
  function cloud() { return window.MinewindCloud || null; }
  function client() { var c = cloud(); return c && c.getClient ? c.getClient() : null; }
  function user() { var c = cloud(); return c && c.getUser ? c.getUser() : null; }
  // Discord dropped discriminators in 2023, but OAuth still returns
  // "name#0" for migrated accounts. Strip an all-zeros suffix (#0,
  // #0000) for display, copying and storage; keep a non-zero
  // discriminator (#1234) untouched, it would still be part of how
  // that account is reached.
  function cleanDiscordName(name) {
    return String(name == null ? '' : name).replace(/#0+$/, '') || 'Discord user';
  }
  function discordName(u) {
    var meta = (u && u.user_metadata) || {};
    return cleanDiscordName(meta.user_name || meta.name || meta.full_name || 'Discord user');
  }
  // One Trade name per account, chosen in the Trade tab. Stored in
  // localStorage and mirrored to the cloud document by cloud.js
  // (field tradeName), so it follows the account across devices.
  // Empty/invalid stored value = fall back to the Discord name.
  function validateTradeName(raw) {
    var name = String(raw == null ? '' : raw).replace(/\s+/g, ' ').trim();
    if (!name) return { error: 'Enter a Trade name (1 to 32 characters).' };
    if (name.length > 32) return { error: 'Trade name is too long: 32 characters maximum.' };
    if (!/^[\p{L}\p{N}][\p{L}\p{N} _.\-']*$/u.test(name)) {
      return { error: 'Use letters, numbers, spaces, underscores, dots, hyphens or apostrophes.' };
    }
    return { name: name };
  }
  function storedTradeName() {
    try {
      var raw = localStorage.getItem(TRADE_NAME_KEY);
      var v = validateTradeName(raw);
      return v.name || '';
    } catch (e) { return ''; }
  }
  function tradeName(u) { return storedTradeName() || discordName(u); }
  // Names shown on a card. seller_discord may be absent until the
  // 2026-12-21 migration runs: fall back to seller_name alone.
  function listingNames(l) {
    // Existing rows may still store "name#0": clean at read time.
    // A Trade name cannot contain '#', so a seller_name with a #0
    // suffix is a legacy Discord name and is cleaned the same way.
    var trade = cleanDiscordName(l.seller_name || 'Discord user');
    var discord = cleanDiscordName(l.seller_discord || trade);
    return { trade: trade, discord: discord, same: norm(trade) === norm(discord) };
  }
  function norm(s) {
    return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  }
  function timeLeft(expiresAt) {
    var ms = new Date(expiresAt).getTime() - Date.now();
    if (!(ms > 0)) return 'Expired';
    var minutes = Math.floor(ms / 60000);
    if (minutes < 60) return minutes <= 1 ? 'Expires in 1 min' : 'Expires in ' + minutes + ' min';
    var hours = Math.floor(minutes / 60);
    if (hours < 48) return hours === 1 ? 'Expires in 1 hour' : 'Expires in ' + hours + ' hours';
    var days = Math.floor(hours / 24);
    return days === 1 ? 'Expires in 1 day' : 'Expires in ' + days + ' days';
  }
  function isNew(createdAt) {
    return Date.now() - new Date(createdAt).getTime() < 24 * 3600 * 1000;
  }
  function fmtNum(n) { return n.toLocaleString('en-US'); }
  function eggsText(eggs) {
    return fmtNum(eggs) + (eggs === 1 ? ' dragon egg' : ' dragon eggs');
  }
  // Display rule: exact multiples of a shegg/stack read as "2sh" / "3s"
  // with the egg count beside them; anything else reads in dragon eggs,
  // with an s/sh equivalent once it reaches a stack. The equivalent is
  // exact when it terminates within two decimals, "≈" when rounded.
  function formatPrice(eggs) {
    if (eggs % 1728 === 0) return { main: fmtNum(eggs / 1728) + 'sh', equiv: eggsText(eggs) };
    if (eggs % 64 === 0) return { main: fmtNum(eggs / 64) + 's', equiv: eggsText(eggs) };
    var out = { main: eggsText(eggs), equiv: '' };
    if (eggs >= 64) {
      var unit = eggs >= 1728 ? { suffix: 'sh', factor: 1728 } : { suffix: 's', factor: 64 };
      var exact = eggs / unit.factor;
      var rounded = Math.round(exact * 100) / 100;
      var text = rounded.toFixed(2).replace(/\.?0+$/, '');
      out.equiv = (rounded === exact ? '' : '≈') + text + unit.suffix;
    }
    return out;
  }
  // Parse a typed price in the chosen unit into canonical dragon eggs.
  // Decimals are allowed in s/sh (comma or dot); eggs must be whole.
  // Returns { eggs: n } or { error: 'message' }.
  function parsePrice(raw, unitId) {
    var unit = UNITS.find(function (u) { return u.id === unitId; }) || UNITS[0];
    var text = String(raw == null ? '' : raw).trim().replace(',', '.');
    if (!/^\d+(\.\d+)?$/.test(text)) {
      return { error: 'Enter a price, for example 40 eggs, 1.5s or 0.5sh.' };
    }
    var value = Number(text);
    if (unit.id === 'eggs' && !Number.isInteger(value)) {
      return { error: 'Prices in eggs must be a whole number — switch to s or sh for fractions.' };
    }
    var eggs = Math.round(value * unit.factor);
    if (eggs < 1) {
      return { error: 'That price is less than 1 dragon egg. Enter at least 1 egg.' };
    }
    if (eggs > 2147483647) return { error: 'That price is too large.' };
    return { eggs: eggs };
  }
  function activeMine() {
    var now = Date.now();
    return mine.filter(function (l) {
      return l.status === 'active' && new Date(l.expires_at).getTime() > now;
    });
  }

  // ---- data ----
  function fetchListings() {
    var c = client();
    if (!c) {
      loaded = true;
      loadError = 'Trade is unavailable right now. Try again in a moment.';
      render();
      return Promise.resolve();
    }
    var nowIso = new Date().toISOString();
    var publicQuery = c.from('listings').select('*')
      .eq('status', 'active').gt('expires_at', nowIso)
      .order('created_at', { ascending: false }).limit(200);
    var u = user();
    var mineQuery = u
      ? c.from('listings').select('*').eq('user_id', u.id)
          .order('created_at', { ascending: false }).limit(50)
      : Promise.resolve({ data: [], error: null });
    return Promise.all([publicQuery, mineQuery]).then(function (results) {
      var pub = results[0], own = results[1];
      if (pub.error) throw pub.error;
      listings = pub.data || [];
      mine = (own && !own.error && own.data) || [];
      loaded = true;
      loadError = null;
      render();
    }).catch(function () {
      loaded = true;
      loadError = 'Trade is unavailable right now. Try again in a moment.';
      render();
    });
  }

  // ---- rendering ----
  var listEl = null, statusEl = null, formErrorEl = null;

  function visibleListings() {
    var source = mineOnly ? mine.slice() : listings.slice();
    var q = norm(search.trim().replace(/#0+$/, ''));
    if (q) {
      source = source.filter(function (l) {
        var e = essenceAt(l.essence_index);
        var names = listingNames(l);
        if (norm(names.trade).indexOf(q) >= 0 || norm(names.discord).indexOf(q) >= 0) return true;
        if (!e) return false;
        return norm(e.name).indexOf(q) >= 0 ||
          (e.aliases || []).some(function (a) { return norm(a).indexOf(q) >= 0; });
      });
    }
    if (sort === 'price-asc') source.sort(function (a, b) { return a.price_eggs - b.price_eggs; });
    else if (sort === 'price-desc') source.sort(function (a, b) { return b.price_eggs - a.price_eggs; });
    else source.sort(function (a, b) { return new Date(b.created_at) - new Date(a.created_at); });
    return source;
  }

  function copyName(name, btn) {
    function done() {
      var old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = old; }, 1600);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(name).then(done).catch(function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = el('textarea');
      ta.value = name;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }

  function listingCard(l) {
    var e = essenceAt(l.essence_index);
    var card = el('article', 'trade-card');
    var expired = new Date(l.expires_at).getTime() <= Date.now();
    if (expired) card.classList.add('is-expired');

    var head = el('div', 'trade-card-head');
    var title = el('h3', 'trade-card-title',
      (e ? e.name : 'Unknown essence') + ' ' + (ROMAN[l.essence_level] || l.essence_level));
    head.appendChild(title);
    if (!expired && isNew(l.created_at)) head.appendChild(el('span', 'trade-badge', 'New'));
    if (expired) head.appendChild(el('span', 'trade-badge trade-badge-expired', 'Expired'));
    card.appendChild(head);

    if (e) {
      card.appendChild(el('p', 'trade-card-meta',
        (e.section || '').replace(/ Key Essences?$/i, '')));
    }

    var priceRow = el('div', 'trade-price-row');
    var formatted = formatPrice(l.price_eggs);
    var priceText = el('span', 'trade-price', formatted.main);
    var refEss=essences()[l.essence_index]; var refTier=refEss&&refEss.prices?String(refEss.prices[l.essence_level-1]||'').trim():'';
    if(refTier) priceText.style.setProperty('--tier','var(--tier-'+refTier.toLowerCase()+')');
    if (formatted.equiv) {
      priceText.appendChild(el('span', 'trade-price-equiv', ' (' + formatted.equiv + ')'));
    }
    priceRow.appendChild(priceText);
    priceRow.appendChild(el('span', 'trade-time', timeLeft(l.expires_at)));
    card.appendChild(priceRow);

    var names = listingNames(l);
    var sellerRow = el('div', 'trade-seller-row');
    // Two intentional lines (Seller / Discord) so a long name never
    // wraps mid-line on phones; names ellipsize instead of breaking.
    var sellerText = el('span', 'trade-seller');
    var sellerLine = el('span', 'trade-seller-line');
    sellerLine.appendChild(el('span', 'trade-seller-label', 'Seller:'));
    var sellerName = el('strong', 'trade-seller-name', names.trade);
    sellerName.title = names.trade;
    sellerLine.appendChild(sellerName);
    sellerText.appendChild(sellerLine);
    if (!names.same) {
      var discordLine = el('span', 'trade-seller-line');
      discordLine.appendChild(el('span', 'trade-seller-label', 'Discord:'));
      var discordNameEl = el('span', 'trade-seller-discord', names.discord);
      discordNameEl.title = names.discord;
      discordLine.appendChild(discordNameEl);
      sellerText.appendChild(discordLine);
    }
    sellerRow.appendChild(sellerText);
    var copy = el('button', 'trade-btn trade-btn-small', 'Copy Discord name');
    copy.type = 'button';
    copy.setAttribute('aria-label', 'Copy Discord name ' + names.discord);
    copy.addEventListener('click', function () { copyName(names.discord, copy); });
    sellerRow.appendChild(copy);
    card.appendChild(sellerRow);

    var u = user();
    if (mineOnly && u && l.user_id === u.id) {
      var actions = el('div', 'trade-actions');
      var extendSelect = el('select', 'trade-select trade-extend-select');
      extendSelect.setAttribute('aria-label', 'Extend listing duration');
      DURATIONS.forEach(function (d) {
        var opt = el('option', null, d.label);
        opt.value = String(d.hours);
        extendSelect.appendChild(opt);
      });
      var extend = el('button', 'trade-btn', 'Extend');
      extend.type = 'button';
      extend.addEventListener('click', function () {
        extendListing(l, parseInt(extendSelect.value, 10));
      });
      var remove = el('button', 'trade-btn trade-btn-danger', 'Remove');
      remove.type = 'button';
      remove.addEventListener('click', function () { removeListing(l); });
      actions.appendChild(extendSelect);
      actions.appendChild(extend);
      actions.appendChild(remove);
      card.appendChild(actions);
    }
    return card;
  }

  function renderList() {
    if (!listEl) return;
    listEl.innerHTML = '';
    if (!loaded) {
      var sk=el('div','trade-grid trade-skeleton');sk.setAttribute('aria-label','Loading listings');for(var i=0;i<6;i++)sk.appendChild(el('div','trade-card skeleton-card'));listEl.appendChild(sk);
      return;
    }
    if (loadError) {
      var box = el('div', 'trade-empty');
      box.appendChild(el('p', null, loadError));
      var retry = el('button', 'trade-btn', 'Try again');
      retry.type = 'button';
      retry.addEventListener('click', function () { loaded = false; renderList(); fetchListings(); });
      box.appendChild(retry);
      listEl.appendChild(box);
      return;
    }
    var visible = visibleListings();
    if (statusEl) {
      statusEl.textContent = mineOnly
        ? visible.length + (visible.length === 1 ? ' of your listings' : ' of your listings')
        : visible.length + (visible.length === 1 ? ' active listing' : ' active listings');
    }
    if (!visible.length) {
      var empty = el('div', 'trade-empty');
      empty.appendChild(el('p', null, mineOnly
        ? 'You have no listings yet. Publish your first essence above.'
        : (search
            ? 'No active listing matches your search.'
            : 'No essence for sale yet. Be the first to publish one.')));
      listEl.appendChild(empty);
      return;
    }
    var grid = el('div', 'trade-grid');
    visible.forEach(function (l) { grid.appendChild(listingCard(l)); });
    listEl.appendChild(grid);
  }

  function field(labelText, control, extraCls) {
    var wrap = el('label', 'trade-field' + (extraCls ? ' ' + extraCls : ''));
    wrap.appendChild(el('span', 'trade-field-label', labelText));
    wrap.appendChild(control);
    return wrap;
  }

  function showFormError(text) {
    if (!formErrorEl) return;
    formErrorEl.textContent = text || '';
    formErrorEl.hidden = !text;
    if (text) formErrorEl.scrollIntoView({ block: 'nearest' });
  }

  function tradeNameSetting(u) {
    var wrap = el('div', 'trade-name-setting');
    var label = el('label', 'trade-field trade-name-field');
    label.appendChild(el('span', 'trade-field-label', 'Trade name'));
    var input = el('input', 'trade-input trade-name-input');
    input.type = 'text';
    input.maxLength = 32;
    input.value = tradeName(u);
    input.setAttribute('autocomplete', 'off');
    input.setAttribute('spellcheck', 'false');
    input.setAttribute('aria-label', 'Trade name shown on your listings');
    label.appendChild(input);
    wrap.appendChild(label);

    var save = el('button', 'trade-btn trade-name-save', 'Save Trade name');
    save.type = 'button';
    save.addEventListener('click', function () { saveTradeName(input.value, save); });
    input.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); saveTradeName(input.value, save); }
    });
    wrap.appendChild(save);

    wrap.appendChild(el('p', 'trade-name-help',
      'Shown on all your listings, with your Discord name (' + discordName(u) +
      ') always beside it. Leave it as your Discord name if you prefer.'));

    if (tradeNameMessage) {
      var msg = el('p', 'trade-name-message' +
        (tradeNameMessage.kind === 'error' ? ' is-error' : ' is-ok'),
        tradeNameMessage.text);
      msg.setAttribute('role', tradeNameMessage.kind === 'error' ? 'alert' : 'status');
      wrap.appendChild(msg);
    }
    return wrap;
  }

  function saveTradeName(raw, saveBtn) {
    if (busy) return;
    var u = user();
    if (!u) return;
    var checked = validateTradeName(raw);
    if (checked.error) {
      tradeNameMessage = { kind: 'error', text: checked.error };
      render();
      return;
    }
    var name = checked.name;
    // Same as Discord = no custom name stored.
    try {
      if (norm(name) === norm(discordName(u))) localStorage.removeItem(TRADE_NAME_KEY);
      else localStorage.setItem(TRADE_NAME_KEY, name);
    } catch (e) {}
    // cloud.js mirrors the localStorage key to the account document.

    var c = client();
    if (!c) {
      tradeNameMessage = { kind: 'ok', text: 'Trade name saved on this device.' };
      render();
      return;
    }
    busy = true;
    if (saveBtn) { saveBtn.disabled = true; saveBtn.textContent = 'Saving…'; }
    // Rename every listing of this account (active and expired alike);
    // RLS only lets the owner touch their own rows. Before the
    // seller_discord migration the protect trigger still makes
    // seller_name immutable: keep the saved setting and say so plainly.
    c.from('listings').update({ seller_name: name }).eq('user_id', u.id)
      .then(function (res) {
        busy = false;
        if (res.error) throw res.error;
        tradeNameMessage = { kind: 'ok', text: 'Trade name saved. Your listings now show “' + name + '”.' };
        return fetchListings();
      })
      .catch(function () {
        busy = false;
        tradeNameMessage = { kind: 'ok', text: 'Trade name saved for new listings. Existing listings could not be renamed yet — try saving again in a moment.' };
        render();
      });
  }

  function publishForm() {
    var u = user();
    var panel = el('section', 'trade-publish');
    panel.appendChild(el('h3', 'trade-publish-title', 'Sell an essence'));
    if (!u) {
      panel.appendChild(el('p', 'trade-publish-text',
        'Sign in with Discord to publish a listing. You can choose a Trade name; your Discord name is always shown beside it so buyers can contact you. The exchange itself happens in game.'));
      var signIn = el('button', 'trade-btn trade-btn-primary', 'Sign in with Discord');
      signIn.type = 'button';
      signIn.addEventListener('click', function () {
        var c = cloud();
        if (c && c.openSignIn) c.openSignIn();
      });
      panel.appendChild(signIn);
      return panel;
    }

    panel.appendChild(tradeNameSetting(u));

    var shownTrade = tradeName(u), shownDiscord = discordName(u);
    panel.appendChild(el('p', 'trade-publish-text',
      'Published as ' + shownTrade +
      (norm(shownTrade) === norm(shownDiscord)
        ? ' (your Discord name). '
        : ' · Discord: ' + shownDiscord + '. ') +
      'Maximum ' + MAX_ACTIVE +
      ' active listings. No payment on this site — buyers contact you on Discord and you trade in game.'));

    formErrorEl = el('div', 'trade-form-error');
    formErrorEl.setAttribute('role', 'alert');
    formErrorEl.hidden = true;
    panel.appendChild(formErrorEl);

    var essenceInput = el('input', 'trade-input');
    essenceInput.type = 'text';
    essenceInput.placeholder = 'Search an essence…';
    essenceInput.setAttribute('data-esspick', '');
    essenceInput.setAttribute('data-esspick-filter', 'trade');
    essenceInput.setAttribute('autocomplete', 'off');
    essenceInput.setAttribute('spellcheck', 'false');
    essenceInput.setAttribute('aria-label', 'Essence to sell');

    var levelSelect = el('select', 'trade-select');
    levelSelect.setAttribute('aria-label', 'Essence level');
    function refreshLevels() {
      var e = essences().find(function (x) { return norm(x.name) === norm(essenceInput.value); });
      var max = maxLevel(e);
      var current = parseInt(levelSelect.value, 10) || 1;
      levelSelect.innerHTML = '';
      for (var i = 1; i <= max; i++) {
        var opt = el('option', null, 'Level ' + ROMAN[i]);
        opt.value = String(i);
        levelSelect.appendChild(opt);
      }
      levelSelect.value = String(Math.min(current, max));
    }
    essenceInput.addEventListener('input', refreshLevels);
    essenceInput.addEventListener('change', refreshLevels);
    refreshLevels();

    var priceInput = el('input', 'trade-input trade-price-input');
    priceInput.type = 'text';
    priceInput.inputMode = 'decimal';
    priceInput.setAttribute('autocomplete', 'off');
    priceInput.setAttribute('spellcheck', 'false');
    priceInput.setAttribute('aria-label', 'Price amount');

    var unitSelect = el('select', 'trade-select trade-unit-select');
    unitSelect.setAttribute('aria-label', 'Price unit');
    UNITS.forEach(function (u) {
      var opt = el('option', null, u.label);
      opt.value = u.id;
      unitSelect.appendChild(opt);
    });

    var pricePreview = el('span', 'trade-price-preview');
    pricePreview.setAttribute('aria-live', 'polite');
    function refreshPricePreview() {
      var unit = UNITS.find(function (u) { return u.id === unitSelect.value; }) || UNITS[0];
      priceInput.placeholder = unit.placeholder;
      if (!priceInput.value.trim()) { pricePreview.textContent = ''; return; }
      var parsed = parsePrice(priceInput.value, unitSelect.value);
      pricePreview.textContent = parsed.error ? '' : '= ' + eggsText(parsed.eggs);
    }
    priceInput.addEventListener('input', refreshPricePreview);
    unitSelect.addEventListener('input', refreshPricePreview);
    unitSelect.addEventListener('change', refreshPricePreview);
    refreshPricePreview();

    var priceControl = el('span', 'trade-price-control');
    var priceRowInput = el('span', 'trade-price-input-row');
    priceRowInput.appendChild(priceInput);
    priceRowInput.appendChild(unitSelect);
    priceControl.appendChild(priceRowInput);
    priceControl.appendChild(pricePreview);

    var durationSelect = el('select', 'trade-select');
    durationSelect.setAttribute('aria-label', 'Listing duration');
    DURATIONS.forEach(function (d) {
      var opt = el('option', null, d.label);
      opt.value = String(d.hours);
      durationSelect.appendChild(opt);
    });
    durationSelect.value = '72';

    var grid = el('div', 'trade-form-grid');
    grid.appendChild(field('Essence', essenceInput, 'trade-field-essence'));
    grid.appendChild(field('Level', levelSelect, 'trade-field-level'));
    grid.appendChild(field('Price', priceControl, 'trade-field-price'));
    grid.appendChild(field('Duration', durationSelect, 'trade-field-duration'));
    panel.appendChild(grid);

    var submit = el('button', 'trade-btn trade-btn-primary trade-submit', 'Publish listing');
    submit.type = 'button';
    submit.addEventListener('click', function () {
      publish({
        essenceName: essenceInput.value,
        level: parseInt(levelSelect.value, 10),
        price: priceInput.value,
        unit: unitSelect.value,
        hours: parseInt(durationSelect.value, 10)
      }, submit);
    });
    panel.appendChild(submit);
    return panel;
  }

  function render() {
    root.innerHTML = '';

    var head = el('div', 'view-head');
    var main = el('div', 'view-head-main');
    main.appendChild(el('h1', 'view-title', 'Trade'));
    main.appendChild(el('p', 'view-intro',
      'Essences for sale by other players. Prices are in dragon eggs — sellers can quote in eggs, s (stack = 64) or sh (shegg = 1,728). Sellers may use a Trade name; their Discord name is always shown beside it. Contact the seller on Discord and trade in game.'));
    head.appendChild(main);
    root.appendChild(head);


    var toolbar = el('div', 'trade-toolbar');
    var searchInput = el('input', 'trade-input trade-search');
    searchInput.type = 'search';
    searchInput.placeholder = 'Search essence or seller…';
    searchInput.value = search;
    searchInput.setAttribute('aria-label', 'Search listings by essence or seller');
    searchInput.addEventListener('input', function () {
      search = searchInput.value;
      renderList();
    });
    toolbar.appendChild(searchInput);

    var sortSelect = el('select', 'trade-select trade-sort');
    sortSelect.setAttribute('aria-label', 'Sort listings');
    [['newest', 'Newest first'], ['price-asc', 'Price: low to high'], ['price-desc', 'Price: high to low']]
      .forEach(function (pair) {
        var opt = el('option', null, pair[1]);
        opt.value = pair[0];
        sortSelect.appendChild(opt);
      });
    sortSelect.value = sort;
    sortSelect.addEventListener('change', function () {
      sort = sortSelect.value;
      renderList();
    });
    toolbar.appendChild(sortSelect);

    if (user()) {
      var mineBtn = el('button', 'trade-btn' + (mineOnly ? ' trade-btn-primary' : ''), 'My listings');
      mineBtn.type = 'button';
      mineBtn.setAttribute('aria-pressed', mineOnly ? 'true' : 'false');
      mineBtn.addEventListener('click', function () {
        mineOnly = !mineOnly;
        render();
      });
      toolbar.appendChild(mineBtn);
    } else if (mineOnly) {
      mineOnly = false;
    }
    root.appendChild(toolbar);

    statusEl = el('p', 'trade-status');
    statusEl.setAttribute('aria-live', 'polite');
    root.appendChild(statusEl);

    listEl = el('div', 'trade-list');
    root.appendChild(listEl);
    var sellDetails=el('details','trade-sell-details');
    var sellSummary=el('summary','trade-sell-summary','Sell an essence');
    sellDetails.appendChild(sellSummary);
    sellDetails.appendChild(publishForm());
    root.appendChild(sellDetails);
    renderList();
  }

  // ---- actions ----
  function publish(values, submitBtn) {
    if (busy) return;
    showFormError('');
    var u = user();
    if (!u) { showFormError('Sign in with Discord before publishing.'); return; }
    var index = essences().findIndex(function (e) { return norm(e.name) === norm(values.essenceName); });
    var essence = index >= 0 ? essences()[index] : null;
    if (!essence || !sellable(essence)) {
      showFormError('Choose an essence from the suggestions.');
      return;
    }
    if (!(values.level >= 1 && values.level <= maxLevel(essence))) {
      showFormError(essence.name + ' goes up to level ' + ROMAN[maxLevel(essence)] + '.');
      return;
    }
    var parsedPrice = parsePrice(values.price, values.unit);
    if (parsedPrice.error) {
      showFormError(parsedPrice.error);
      return;
    }
    var price = parsedPrice.eggs;
    if (activeMine().length >= MAX_ACTIVE) {
      showFormError('You already have ' + MAX_ACTIVE + ' active listings. Remove one before publishing another.');
      return;
    }
    var c = client();
    if (!c) { showFormError('Trade is unavailable right now. Try again in a moment.'); return; }

    busy = true;
    submitBtn.disabled = true;
    submitBtn.textContent = 'Publishing…';
    var payload = {
      user_id: u.id,
      seller_name: tradeName(u),
      seller_discord: discordName(u),
      essence_index: index,
      essence_level: values.level,
      price_eggs: price,
      expires_at: new Date(Date.now() + values.hours * 3600 * 1000).toISOString()
    };
    c.from('listings').insert(payload).then(function (res) {
      // Before the seller_discord migration runs, PostgREST rejects the
      // unknown column: retry once without it so publishing never breaks.
      if (res.error && /seller_discord/i.test(res.error.message || '')) {
        var legacy = Object.assign({}, payload);
        delete legacy.seller_discord;
        legacy.seller_name = payload.seller_discord;
        return c.from('listings').insert(legacy);
      }
      return res;
    }).then(function (res) {
      busy = false;
      if (res.error) throw res.error;
      mineOnly = false;
      return fetchListings();
    }).catch(function (err) {
      busy = false;
      submitBtn.disabled = false;
      submitBtn.textContent = 'Publish listing';
      var msg = (err && err.message) || '';
      showFormError(/limit/i.test(msg)
        ? 'You already have ' + MAX_ACTIVE + ' active listings. Remove one before publishing another.'
        : 'Publishing failed. Check your connection and try again.');
    });
  }

  function extendListing(l, hours) {
    if (busy) return;
    var c = client(), u = user();
    if (!c || !u) return;
    busy = true;
    c.from('listings')
      .update({ expires_at: new Date(Date.now() + hours * 3600 * 1000).toISOString(), status: 'active' })
      .eq('id', l.id).eq('user_id', u.id)
      .then(function (res) {
        busy = false;
        if (res.error) throw res.error;
        return fetchListings();
      })
      .catch(function () { busy = false; fetchListings(); });
  }

  function removeListing(l) {
    if (busy) return;
    var c = client(), u = user();
    if (!c || !u) return;
    busy = true;
    c.from('listings').delete().eq('id', l.id).eq('user_id', u.id)
      .then(function (res) {
        busy = false;
        if (res.error) throw res.error;
        return fetchListings();
      })
      .catch(function () { busy = false; fetchListings(); });
  }

  // essence picker candidates: sellable essences only
  if (window.EssPicker) {
    window.EssPicker.filters.trade = function (essence) { return sellable(essence); };
  }

  document.addEventListener('tabchange', function (ev) {
    if (ev.detail === 'trade') fetchListings();
  });
  document.addEventListener('minewind-auth', function () {
    mineOnly = false;
    render();
    fetchListings();
  });

  render();
  fetchListings();

  // exposed for tests
  window.MinewindTrade = {
    _state: function () {
      return { listings: listings.length, mine: mine.length, loaded: loaded, error: loadError };
    },
    refresh: fetchListings,
    _parsePrice: parsePrice,
    _formatPrice: formatPrice,
    _validateTradeName: validateTradeName,
    _listingNames: listingNames
  };
})();
