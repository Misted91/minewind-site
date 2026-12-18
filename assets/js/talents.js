(function(){
  'use strict';
  var DATA = (typeof window !== 'undefined' && window.__MINEWIND_TALENTS__) || { classes: {}, meta: {} };
  var CLASSES = ['Warrior', 'Rogue', 'Wizard'];
  var TIERS = [0, 5, 10, 15, 20, 25, 30];
  var MAX_POINTS = 31; // global level 30: 1 point per level + 1

  function talentOf(cls, name){
    var list = DATA.classes[cls] || [];
    for (var i = 0; i < list.length; i++) if (list[i].name === name) return list[i];
    return null;
  }
  function emptyState(){ var s = {}; CLASSES.forEach(function(c){ s[c] = {}; }); return s; }
  function cloneState(state){
    var s = emptyState();
    CLASSES.forEach(function(c){
      var src = (state && state[c]) || {};
      Object.keys(src).forEach(function(n){ if (src[n] > 0) s[c][n] = src[n]; });
    });
    return s;
  }
  function levelOf(state, cls, name){ return ((state && state[cls]) || {})[name] || 0; }
  function classPoints(state, cls){
    var src = (state && state[cls]) || {}, n = 0;
    Object.keys(src).forEach(function(k){ n += src[k] || 0; });
    return n;
  }
  function totalPoints(state){
    return CLASSES.reduce(function(a, c){ return a + classPoints(state, c); }, 0);
  }
  // Points spent in tiers strictly below p, and in tiers p and above.
  function tierSplit(state, cls, p){
    var below = 0, atOrAbove = 0;
    (DATA.classes[cls] || []).forEach(function(t){
      var lvl = levelOf(state, cls, t.name);
      if (!lvl) return;
      if (t.requiresPoints < p) below += lvl; else atOrAbove += lvl;
    });
    return { below: below, atOrAbove: atOrAbove };
  }
  // A state is valid when: total <= 31, every level within 0..maxLevel, and any
  // point in tier p (p > 0) is backed by at least p points in lower tiers of the
  // same class (the tier had to be unlocked before its first point was spent).
  function validate(state){
    var issues = [];
    if (totalPoints(state) > MAX_POINTS) issues.push({ reason: 'total' });
    CLASSES.forEach(function(cls){
      (DATA.classes[cls] || []).forEach(function(t){
        var lvl = levelOf(state, cls, t.name);
        if (lvl < 0 || lvl > t.maxLevel) issues.push({ reason: 'level', cls: cls, name: t.name });
      });
      TIERS.forEach(function(p){
        if (!p) return;
        var split = tierSplit(state, cls, p);
        if (split.atOrAbove > 0 && split.below < p) issues.push({ reason: 'orphan', cls: cls, tier: p });
      });
    });
    return issues;
  }
  function canAdd(state, cls, name){
    var t = talentOf(cls, name);
    if (!t) return { ok: false, reason: 'unknown' };
    if (levelOf(state, cls, name) >= t.maxLevel) return { ok: false, reason: 'max', name: name };
    if (totalPoints(state) >= MAX_POINTS) return { ok: false, reason: 'total' };
    var spent = classPoints(state, cls);
    if (spent < t.requiresPoints) return { ok: false, reason: 'tier', cls: cls, tier: t.requiresPoints, spent: spent, name: name };
    return { ok: true };
  }
  function addPoint(state, cls, name){
    var check = canAdd(state, cls, name);
    if (!check.ok) return check;
    var next = cloneState(state);
    next[cls][name] = levelOf(next, cls, name) + 1;
    return { ok: true, state: next };
  }
  function removePoint(state, cls, name){
    if (levelOf(state, cls, name) <= 0) return { ok: false, reason: 'empty', name: name };
    var next = cloneState(state);
    next[cls][name] -= 1;
    if (!next[cls][name]) delete next[cls][name];
    var issues = validate(next).filter(function(i){ return i.reason === 'orphan'; });
    if (issues.length) return { ok: false, reason: 'orphan', cls: issues[0].cls, tier: issues[0].tier, name: name };
    return { ok: true, state: next };
  }
  // Repair an imported/saved state: clamp levels, then drop points from the
  // highest tiers until the allocation is legal again.
  function sanitize(state){
    var s = emptyState();
    CLASSES.forEach(function(cls){
      (DATA.classes[cls] || []).forEach(function(t){
        var lvl = Math.max(0, Math.min(t.maxLevel, Math.floor(levelOf(state, cls, t.name)) || 0));
        if (lvl) s[cls][t.name] = lvl;
      });
    });
    var guard = 0;
    while (validate(s).length && guard++ < 500){
      var dropped = false;
      for (var ti = TIERS.length - 1; ti >= 0 && !dropped; ti--){
        for (var ci = CLASSES.length - 1; ci >= 0 && !dropped; ci--){
          var list = DATA.classes[CLASSES[ci]] || [];
          for (var i = list.length - 1; i >= 0; i--){
            if (list[i].requiresPoints === TIERS[ti] && levelOf(s, CLASSES[ci], list[i].name) > 0){
              s[CLASSES[ci]][list[i].name] -= 1;
              if (!s[CLASSES[ci]][list[i].name]) delete s[CLASSES[ci]][list[i].name];
              dropped = true;
              break;
            }
          }
        }
      }
      if (!dropped) break;
    }
    return s;
  }
  // Share codec: "1.<warrior>.<rogue>.<wizard>", one digit (level) per talent in
  // data order, trailing zeros trimmed. Data order is append-only (see talents-data.js).
  function encode(state){
    var parts = CLASSES.map(function(cls){
      var digits = (DATA.classes[cls] || []).map(function(t){ return String(levelOf(state, cls, t.name)); }).join('');
      return digits.replace(/0+$/, '');
    });
    return '1.' + parts.join('.');
  }
  function decode(raw){
    var m = String(raw || '').match(/^1\.([0-9]*)\.([0-9]*)\.([0-9]*)$/);
    if (!m) return null;
    var s = emptyState();
    CLASSES.forEach(function(cls, ci){
      var digits = m[ci + 1];
      (DATA.classes[cls] || []).forEach(function(t, i){
        var lvl = i < digits.length ? parseInt(digits[i], 10) : 0;
        if (lvl) s[cls][t.name] = lvl;
      });
    });
    return sanitize(s);
  }
  function tagsOf(talent){
    return (talent.category || '').split(/-->|<--|[;,+]/).map(function(x){ return x.trim(); }).filter(Boolean);
  }

  // ---- stats aggregation (curated effects in talents-effects.js) ----
  var EFFECTS = (typeof window !== 'undefined' && window.__MINEWIND_TALENT_EFFECTS__) || { stats: {}, talents: {} };
  // Sum quantified effects at the allocated level, grouped by stat.
  // Talents with no quantified effect (or flagged special) are listed as
  // special effects instead of being given an invented total.
  function aggregateStats(state){
    var byStat = {}, special = [];
    CLASSES.forEach(function(cls){
      (DATA.classes[cls] || []).forEach(function(t){
        var lvl = levelOf(state, cls, t.name);
        if (!lvl) return;
        var entry = EFFECTS.talents[cls + '|' + t.name];
        if (entry && entry.effects && entry.effects.length){
          entry.effects.forEach(function(f){
            var value = f.values[Math.min(lvl, f.values.length) - 1];
            if (!byStat[f.stat]) byStat[f.stat] = { stat: f.stat, total: 0, sources: [] };
            byStat[f.stat].total += value;
            byStat[f.stat].sources.push({ cls: cls, name: t.name, level: lvl, value: value });
          });
          if (!entry.special) return;
        }
        special.push({ cls: cls, name: t.name, level: lvl, maxLevel: t.maxLevel });
      });
    });
    var order = Object.keys(EFFECTS.stats);
    var stats = Object.keys(byStat).map(function(k){ return byStat[k]; })
      .sort(function(a, b){ return order.indexOf(a.stat) - order.indexOf(b.stat); });
    return { stats: stats, special: special };
  }

  var LOGIC = {
    CLASSES: CLASSES, TIERS: TIERS, MAX_POINTS: MAX_POINTS,
    emptyState: emptyState, levelOf: levelOf, classPoints: classPoints,
    totalPoints: totalPoints, validate: validate, canAdd: canAdd,
    addPoint: addPoint, removePoint: removePoint, sanitize: sanitize,
    encode: encode, decode: decode, tagsOf: tagsOf, aggregateStats: aggregateStats
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = LOGIC;
  if (typeof document === 'undefined') return;

  // ---- i18n (mirrors build.js, kept in sync via the 'codexlang' event) ----
  var I18N = window.__I18N__;
  var LANG_KEY = 'minewind-lang';
  function detectLang(){
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    if (saved && I18N.strings[saved]) return saved;
    var nav = (navigator.language || 'en').slice(0, 2).toLowerCase();
    return I18N.strings[nav] ? nav : 'en';
  }
  var lang = detectLang();
  var S = I18N.strings[lang];
  function tr(key){
    var dig = function(obj){ return key.split('.').reduce(function(o, k){ return (o && o[k] != null) ? o[k] : undefined; }, obj); };
    var v = dig(S);
    if (v != null) return v;
    var f = dig(I18N.strings.fr);
    return f != null ? f : key;
  }
  function fmt(str, vars){ return String(str).replace(/\{(\w+)\}/g, function(m, k){ return (vars && vars[k] != null) ? vars[k] : m; }); }
  function escapeHtml(s){
    return (s || '').replace(/[&<>"']/g, function(c){ return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; });
  }
  function norm(s){ return (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim(); }

  // ---- state + persistence ----
  var STORE_KEY = 'minewind-talents';
  function loadState(){
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) return sanitize(JSON.parse(raw));
    } catch (e) {}
    return emptyState();
  }
  var state = loadState();
  function save(){ try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} }

  // A shared link (#t=...) replaces the saved allocation, like the build tab.
  (function importFromHash(){
    var m = (location.hash || '').match(/[#&]t=([^&]+)/);
    if (!m) return;
    var imported = decode(decodeURIComponent(m[1]));
    if (!imported) return;
    state = imported;
    save();
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
  })();

  var query = '';
  var activeTag = '';
  var message = '';
  var built = false;
  var selected = null; // {cls, name} — detail panel, click never allocates
  var CLASS_KEY = 'minewind-talents-class';
  var activeClass = 'Warrior';
  try {
    var savedClass = localStorage.getItem(CLASS_KEY);
    if (CLASSES.indexOf(savedClass) >= 0) activeClass = savedClass;
  } catch (e) {}
  function setClass(cls){
    if (CLASSES.indexOf(cls) < 0) return;
    activeClass = cls;
    try { localStorage.setItem(CLASS_KEY, cls); } catch (e) {}
    renderDynamic();
  }

  function allTags(){
    var seen = {}, out = [];
    CLASSES.forEach(function(cls){
      (DATA.classes[cls] || []).forEach(function(t){
        tagsOf(t).forEach(function(tag){ if (!seen[tag]){ seen[tag] = 1; out.push(tag); } });
      });
    });
    return out.sort();
  }
  function tierNumber(p){ return TIERS.indexOf(p) + 1; } // 0 pts = Tier 1 … 30 pts = Tier 7
  function matches(t){
    if (activeTag && tagsOf(t).indexOf(activeTag) < 0) return false;
    if (!query) return true;
    var hay = norm(t.name + ' ' + t.description + ' ' + (t.category || ''));
    return norm(query).split(/\s+/).every(function(w){ return hay.indexOf(w) >= 0; });
  }
  function filtering(){ return !!(query || activeTag); }

  function pipsHtml(lvl, max){
    var pips = '';
    for (var i = 0; i < max; i++) pips += '<span class="talent-pip' + (i < lvl ? ' on' : '') + '"></span>';
    return '<span class="talent-pips" aria-hidden="true">' + pips + '</span>';
  }

  // Compact tile: name + level only. Description lives in the detail panel.
  function tileHtml(cls, t){
    var lvl = levelOf(state, cls, t.name);
    var spent = classPoints(state, cls);
    var locked = spent < t.requiresPoints && lvl === 0;
    var isSel = selected && selected.cls === cls && selected.name === t.name;
    var dim = filtering() && !matches(t);
    return '<button type="button" class="talent-tile' + (lvl ? ' allocated' : '') + (locked ? ' locked' : '') +
      (lvl >= t.maxLevel ? ' maxed' : '') + (isSel ? ' selected' : '') + (dim ? ' dimmed' : '') + '"' +
      ' data-tile="' + escapeHtml(cls) + '|' + escapeHtml(t.name) + '" aria-pressed="' + !!isSel + '"' +
      ' title="' + escapeHtml(t.name + ' — ' + fmt(tr('talents.levelOf'), { n: lvl, max: t.maxLevel })) + '">' +
      '<span class="talent-tile-name">' + escapeHtml(t.name) + '</span>' +
      '<span class="talent-tile-foot">' + pipsHtml(lvl, t.maxLevel) +
      '<span class="talent-lvl">' + lvl + '/' + t.maxLevel + '</span></span></button>';
  }

  function otherMatchesHtml(){
    if (!filtering()) return '';
    var chips = CLASSES.filter(function(cls){ return cls !== activeClass; }).map(function(cls){
      var n = (DATA.classes[cls] || []).filter(matches).length;
      if (!n) return '';
      return '<button type="button" class="talent-other-chip" data-cls="' + escapeHtml(cls) + '">' +
        escapeHtml(cls) + ' · ' + n + '</button>';
    }).join('');
    if (!chips) return '';
    return '<p class="talent-other">' + escapeHtml(tr('talents.alsoIn')) + ' ' + chips + '</p>';
  }

  // One class, all 7 tiers as compact rows — sized to fit one screen.
  function classesHtml(){
    var cls = activeClass;
    var spent = classPoints(state, cls);
    var rows = TIERS.map(function(p, i){
      var talents = (DATA.classes[cls] || []).filter(function(t){ return t.requiresPoints === p; });
      var locked = spent < p;
      var req = p ? fmt(tr('talents.classPoints'), { n: p }) : tr('talents.tierStart');
      var progress = locked
        ? '<span class="talent-tier-progress" aria-hidden="true"><span style="width:' + Math.round(spent / p * 100) + '%"></span></span>'
        : '';
      var label = '<div class="talent-tier-label' + (locked ? ' locked' : ' unlocked') + '"' +
        (locked ? ' title="' + escapeHtml(fmt(tr('talents.tierLocked'), { tier: tierNumber(p), p: p, cls: cls })) + '"' : '') + '>' +
        '<span class="talent-tier-word">Tier</span>' +
        '<span class="talent-tier-num">' + tierNumber(p) + '</span>' +
        '<span class="talent-tier-req">' + escapeHtml(req) + '</span>' + progress + '</div>';
      return '<div class="talent-tier-row' + (locked ? ' locked' : '') + '" style="--ti:' + i + '">' + label +
        talents.map(function(t){ return tileHtml(cls, t); }).join('') + '</div>';
    }).join('');
    return otherMatchesHtml() + '<div class="talent-board" role="group" aria-label="' + escapeHtml(cls) + '">' + rows + '</div>';
  }

  function summaryBarHtml(){
    var total = totalPoints(state);
    var tabs = CLASSES.map(function(cls){
      var active = cls === activeClass;
      return '<button type="button" class="talent-class-tab' + (active ? ' active' : '') + '" data-cls="' + escapeHtml(cls) + '"' +
        ' role="tab" aria-selected="' + active + '">' +
        '<span class="talent-class-tab-name">' + escapeHtml(cls) + '</span>' +
        '<span class="talent-class-tab-pts">' + escapeHtml(fmt(tr('talents.classPoints'), { n: classPoints(state, cls) })) + '</span></button>';
    }).join('');
    var pct = Math.round(total / MAX_POINTS * 100);
    return '<div class="talent-summary">' +
      '<div class="talent-class-tabs" role="tablist" aria-label="' + escapeHtml(tr('talents.classMenu')) + '">' + tabs + '</div>' +
      '<div class="talent-sum-row">' +
      '<span class="talent-sum-total" aria-live="polite"><strong>' + total + ' / ' + MAX_POINTS + '</strong>' +
      ' <span class="talent-sum-left">(' + escapeHtml(fmt(tr('talents.remaining'), { n: MAX_POINTS - total })) + ')</span></span>' +
      '<span class="talent-sum-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></span>' +
      '</div></div>' +
      (message ? '<p class="talent-message" role="alert">' + escapeHtml(message) + '</p>' : '');
  }

  function statLabel(stat){
    var meta = EFFECTS.stats[stat] || {};
    var labels = meta.labels || {};
    return labels[lang] || labels.en || stat;
  }
  function formatValue(stat, value){
    var meta = EFFECTS.stats[stat] || {};
    var unit = meta.unit || '';
    var noPlus = /Cooldown$/.test(stat);
    var sign = value > 0 ? (noPlus ? '' : '+') : (value < 0 ? '−' : '');
    return sign + Math.abs(value) + unit;
  }

  // Full allocation recap under the board: points per class, aggregated
  // quantified stats, and special (conditional/mechanical) effects.
  function statsSummaryHtml(){
    var agg = aggregateStats(state);
    var total = totalPoints(state);
    var perClass = CLASSES.map(function(cls){
      return '<span class="talent-recap-class">' + escapeHtml(cls) + ' <strong>' + classPoints(state, cls) + '</strong></span>';
    }).join('');
    var head = '<summary class="talent-recap-head"><span class="talent-recap-title">' + escapeHtml(tr('talents.summaryTitle')) + '</span>' +
      '<span class="talent-recap-classes">' + perClass +
      '<span class="talent-recap-class total">' + escapeHtml(tr('talents.spent')) + ' <strong>' + total + ' / ' + MAX_POINTS + '</strong></span></span></summary>';
    if (!total) return '<details class="talent-recap" open>' + head +
      '<p class="talent-recap-empty">' + escapeHtml(tr('talents.noStats')) + '</p></details>';
    var stats = agg.stats.map(function(s){
      var sources = s.sources.map(function(src){ return src.name + ' ' + src.level; }).join(', ');
      return '<li class="talent-stat"><span class="talent-stat-label">' + escapeHtml(statLabel(s.stat)) + '</span>' +
        '<span class="talent-stat-value">' + escapeHtml(formatValue(s.stat, s.total)) + '</span>' +
        '<span class="talent-stat-sources">' + escapeHtml(sources) + '</span></li>';
    }).join('');
    var special = agg.special.map(function(sp){
      return '<li><button type="button" class="talent-special-chip" data-tile="' + escapeHtml(sp.cls) + '|' + escapeHtml(sp.name) + '">' +
        escapeHtml(sp.name) + ' <span class="talent-special-lvl">' + sp.level + '/' + sp.maxLevel + '</span></button></li>';
    }).join('');
    return '<details class="talent-recap" open>' + head + '<div class="talent-recap-body">' +
      '<section class="talent-recap-col"><h3>' + escapeHtml(tr('talents.statsTitle')) + '</h3>' +
      (stats ? '<ul class="talent-stats">' + stats + '</ul>' : '<p class="talent-recap-empty">' + escapeHtml(tr('talents.noneStats')) + '</p>') + '</section>' +
      '<section class="talent-recap-col"><h3>' + escapeHtml(tr('talents.specialTitle')) + '</h3>' +
      (special ? '<ul class="talent-specials">' + special + '</ul>' : '<p class="talent-recap-empty">' + escapeHtml(tr('talents.noneSpecial')) + '</p>') + '</section>' +
      '</div></details>';
  }

  function detailHtml(){
    if (!selected) return '';
    var t = talentOf(selected.cls, selected.name);
    if (!t) return '';
    var lvl = levelOf(state, selected.cls, t.name);
    var spent = classPoints(state, selected.cls);
    var locked = spent < t.requiresPoints && lvl === 0;
    var skill = t.requiresSkill
      ? '<span class="talent-skill">' + escapeHtml(fmt(tr('talents.requires'), { skill: t.requiresSkill.skill, level: t.requiresSkill.level })) + '</span>'
      : '';
    var cat = t.category ? '<div class="talent-cat">' + escapeHtml(t.category) + '</div>' : '';
    var lockNote = locked
      ? '<p class="talent-detail-lock">' + escapeHtml(fmt(tr('talents.tierLocked'), { tier: tierNumber(t.requiresPoints), p: t.requiresPoints, cls: selected.cls })) + '</p>'
      : '';
    return '<aside class="talent-detail" role="dialog" aria-label="' + escapeHtml(t.name) + '">' +
      '<button type="button" class="talent-detail-close" data-close aria-label="' + escapeHtml(tr('talents.detailClose')) + '">×</button>' +
      '<div class="talent-detail-class">' + escapeHtml(selected.cls) + ' · ' + escapeHtml(fmt(tr('talents.tier'), { tier: tierNumber(t.requiresPoints), p: t.requiresPoints })) + '</div>' +
      '<h3 class="talent-detail-name">' + escapeHtml(t.name) + '</h3>' + cat +
      '<p class="talent-desc">' + escapeHtml(t.description) + '</p>' + lockNote +
      '<div class="talent-detail-foot">' + skill + pipsHtml(lvl, t.maxLevel) +
      '<span class="talent-stepper">' +
      '<button type="button" class="talent-step" data-dec="' + escapeHtml(selected.cls) + '|' + escapeHtml(t.name) + '"' + (lvl === 0 ? ' disabled' : '') +
        ' aria-label="' + escapeHtml(fmt(tr('talents.dec'), { name: t.name })) + '">−</button>' +
      '<span class="talent-detail-lvl">' + lvl + '/' + t.maxLevel + '</span>' +
      '<button type="button" class="talent-step primary" data-inc="' + escapeHtml(selected.cls) + '|' + escapeHtml(t.name) + '"' +
        ' aria-label="' + escapeHtml(fmt(tr('talents.inc'), { name: t.name })) + '">+</button>' +
      '</span></div></aside>';
  }

  function renderDynamic(){
    var sum = document.getElementById('talent-summary');
    var box = document.getElementById('talent-classes');
    var recap = document.getElementById('talent-recap');
    var detail = document.getElementById('talent-detail');
    if (sum) sum.innerHTML = summaryBarHtml();
    if (box) box.innerHTML = classesHtml();
    if (recap) recap.innerHTML = statsSummaryHtml();
    if (detail) detail.innerHTML = detailHtml();
  }

  function render(){
    var inner = document.getElementById('talents-inner');
    if (!inner) return;
    var tagOptions = '<option value="">' + escapeHtml(tr('talents.allTags')) + '</option>' +
      allTags().map(function(tag){
        return '<option value="' + escapeHtml(tag) + '"' + (tag === activeTag ? ' selected' : '') + '>' + escapeHtml(tag) + '</option>';
      }).join('');
    inner.innerHTML =
      '<div class="view-head talent-head"><div class="view-head-main">' +
      '<h2 class="view-title">' + escapeHtml(tr('talents.heading')) + '</h2>' +
      '<p class="view-intro">' + escapeHtml(tr('talents.tapHint')) + '</p></div>' +
      '<div class="view-head-aside">' +
      '<button class="build-reset accent" type="button" id="talent-share">' + escapeHtml(tr('talents.share')) + '</button>' +
      '<button class="build-reset danger" type="button" id="talent-reset">' + escapeHtml(tr('talents.reset')) + '</button>' +
      '</div></div>' +
      '<div id="talent-summary"></div>' +
      '<div class="talent-controls">' +
      '<input type="search" id="talent-search" class="talent-search" placeholder="' + escapeHtml(tr('talents.search')) + '"' +
      ' aria-label="' + escapeHtml(tr('talents.search')) + '" autocomplete="off" spellcheck="false" enterkeyhint="search" value="' + escapeHtml(query) + '">' +
      '<select id="talent-tag" class="talent-tag-select" aria-label="' + escapeHtml(tr('talents.allTags')) + '">' + tagOptions + '</select>' +
      '</div>' +
      '<div id="talent-classes"></div>' +
      '<div id="talent-recap"></div>' +
      '<p class="talent-source">' + escapeHtml(tr('talents.source')) + '<br>' + escapeHtml(tr('talents.resetInfo')) + '</p>' +
      '<div id="talent-detail"></div>';
    built = true;
    renderDynamic();

    document.getElementById('talent-search').addEventListener('input', function(ev){
      query = ev.target.value;
      renderDynamic();
    });
    document.getElementById('talent-tag').addEventListener('change', function(ev){
      activeTag = ev.target.value;
      renderDynamic();
    });
    document.getElementById('talent-reset').addEventListener('click', function(){
      if (!confirm(tr('talents.resetConfirm'))) return;
      state = emptyState();
      message = '';
      save();
      renderDynamic();
    });
    document.getElementById('talent-share').addEventListener('click', function(ev){
      var url = location.origin + location.pathname + '#t=' + encode(state);
      var btn = ev.currentTarget;
      var done = function(){
        var orig = tr('talents.share');
        btn.textContent = tr('talents.shareCopied');
        setTimeout(function(){ btn.textContent = orig; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText){
        navigator.clipboard.writeText(url).then(done, function(){ prompt(tr('talents.shareCopied'), url); });
      } else {
        prompt(tr('talents.shareCopied'), url);
      }
    });
  }

  function explain(result){
    if (result.reason === 'tier') return fmt(tr('talents.blockedTier'), { name: result.name, tier: tierNumber(result.tier), p: result.tier, cls: result.cls, n: result.spent });
    if (result.reason === 'total') return tr('talents.blockedTotal');
    if (result.reason === 'orphan') return fmt(tr('talents.blockedRemove'), { tier: tierNumber(result.tier), p: result.tier, cls: result.cls });
    if (result.reason === 'max') return fmt(tr('talents.blockedMax'), { name: result.name });
    return '';
  }

  var inner = document.getElementById('talents-inner');
  if (inner){
    inner.addEventListener('click', function(ev){
      if (ev.target.closest('[data-close]')){ selected = null; renderDynamic(); return; }
      var clsBtn = ev.target.closest('[data-cls]');
      if (clsBtn){ setClass(clsBtn.getAttribute('data-cls')); return; }
      var inc = ev.target.closest('[data-inc]');
      var dec = ev.target.closest('[data-dec]');
      var btn = inc || dec;
      if (btn){
        if (btn.disabled) return;
        var parts = (inc ? inc.getAttribute('data-inc') : dec.getAttribute('data-dec')).split('|');
        var result = inc ? addPoint(state, parts[0], parts[1]) : removePoint(state, parts[0], parts[1]);
        if (result.ok){
          state = result.state;
          message = '';
          save();
        } else {
          message = explain(result);
        }
        renderDynamic();
        // Keep keyboard focus on the stepper after the re-render.
        var again = inner.querySelector('[' + (inc ? 'data-inc' : 'data-dec') + '="' + parts[0] + '|' + parts[1] + '"]');
        if (again && !again.disabled) again.focus();
        return;
      }
      var tile = ev.target.closest('[data-tile]');
      if (tile){
        var tp = tile.getAttribute('data-tile').split('|');
        if (selected && selected.cls === tp[0] && selected.name === tp[1]){
          selected = null;
        } else {
          selected = { cls: tp[0], name: tp[1] };
          if (tp[0] !== activeClass) setClass(tp[0]);
        }
        renderDynamic();
      }
    });
    document.addEventListener('keydown', function(ev){
      if (ev.key === 'Escape' && selected){ selected = null; renderDynamic(); }
    });
  }

  document.addEventListener('tabchange', function(ev){
    if (ev.detail === 'talents' && !built) render();
  });
  document.addEventListener('codexlang', function(ev){
    if (I18N.strings[ev.detail]){ lang = ev.detail; S = I18N.strings[lang]; }
    if (built) render();
  });
  // build.js may already have opened this tab before this script loaded (shared link / saved tab)
  if (document.documentElement.getAttribute('data-tab') === 'talents') render();
})();
