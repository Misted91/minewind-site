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

  var LOGIC = {
    CLASSES: CLASSES, TIERS: TIERS, MAX_POINTS: MAX_POINTS,
    emptyState: emptyState, levelOf: levelOf, classPoints: classPoints,
    totalPoints: totalPoints, validate: validate, canAdd: canAdd,
    addPoint: addPoint, removePoint: removePoint, sanitize: sanitize,
    encode: encode, decode: decode, tagsOf: tagsOf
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
    // Bring the top of the planner back into view when switching from deep in a class.
    var anchor = document.getElementById('talent-summary');
    if (anchor && window.scrollY > anchor.offsetTop + 40){
      window.scrollTo({ top: Math.max(0, anchor.offsetTop - 12), behavior: 'smooth' });
    }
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
  function matches(t){
    if (activeTag && tagsOf(t).indexOf(activeTag) < 0) return false;
    if (!query) return true;
    var hay = norm(t.name + ' ' + t.description + ' ' + (t.category || ''));
    return norm(query).split(/\s+/).every(function(w){ return hay.indexOf(w) >= 0; });
  }

  function cardHtml(cls, t){
    var lvl = levelOf(state, cls, t.name);
    var spent = classPoints(state, cls);
    var locked = spent < t.requiresPoints && lvl === 0;
    var pips = '';
    for (var i = 0; i < t.maxLevel; i++) pips += '<span class="talent-pip' + (i < lvl ? ' on' : '') + '"></span>';
    var skill = t.requiresSkill
      ? '<span class="talent-skill">' + escapeHtml(fmt(tr('talents.requires'), { skill: t.requiresSkill.skill, level: t.requiresSkill.level })) + '</span>'
      : '';
    var cat = t.category ? '<div class="talent-cat">' + escapeHtml(t.category) + '</div>' : '';
    return '<article class="talent-card' + (lvl ? ' allocated' : '') + (locked ? ' locked' : '') + (lvl >= t.maxLevel ? ' maxed' : '') + '">' +
      '<div class="talent-card-head"><h4 class="talent-name">' + escapeHtml(t.name) + '</h4>' +
      '<span class="talent-lvl" title="' + escapeHtml(fmt(tr('talents.levelOf'), { n: lvl, max: t.maxLevel })) + '">' + lvl + '/' + t.maxLevel + '</span></div>' +
      cat +
      '<p class="talent-desc">' + escapeHtml(t.description) + '</p>' +
      '<div class="talent-card-foot">' + skill + '<span class="talent-pips" aria-hidden="true">' + pips + '</span>' +
      '<span class="talent-stepper">' +
      '<button type="button" class="talent-step" data-dec="' + escapeHtml(cls) + '|' + escapeHtml(t.name) + '"' + (lvl === 0 ? ' disabled' : '') +
        ' aria-label="' + escapeHtml(fmt(tr('talents.dec'), { name: t.name })) + '">−</button>' +
      '<button type="button" class="talent-step" data-inc="' + escapeHtml(cls) + '|' + escapeHtml(t.name) + '"' +
        ' aria-label="' + escapeHtml(fmt(tr('talents.inc'), { name: t.name })) + '">+</button>' +
      '</span></div></article>';
  }

  // One class at a time (picked in the sticky class menu). Search/filter apply
  // to the displayed class; matches in the other classes are offered as
  // switch buttons so nothing looks lost.
  function otherMatchesHtml(){
    if (!query && !activeTag) return '';
    var chips = CLASSES.filter(function(cls){ return cls !== activeClass; }).map(function(cls){
      var n = (DATA.classes[cls] || []).filter(matches).length;
      if (!n) return '';
      return '<button type="button" class="talent-other-chip" data-cls="' + escapeHtml(cls) + '">' +
        escapeHtml(cls) + ' · ' + n + '</button>';
    }).join('');
    if (!chips) return '';
    return '<p class="talent-other">' + escapeHtml(tr('talents.alsoIn')) + ' ' + chips + '</p>';
  }

  function classesHtml(){
    var cls = activeClass;
    var spent = classPoints(state, cls);
    var desc = (DATA.meta.classes || {})[cls] || '';
    var tiers = TIERS.map(function(p){
      var talents = (DATA.classes[cls] || []).filter(function(t){ return t.requiresPoints === p && matches(t); });
      if (!talents.length) return '';
      var locked = spent < p;
      var note = locked
        ? '<span class="talent-tier-lock">' + escapeHtml(fmt(tr('talents.tierLocked'), { p: p, cls: cls })) + '</span>'
        : '';
      return '<section class="talent-tier' + (locked ? ' locked' : '') + '">' +
        '<div class="talent-tier-head"><span class="talent-tier-label">' + escapeHtml(fmt(tr('talents.tier'), { p: p })) + '</span>' + note + '</div>' +
        '<div class="talent-grid">' + talents.map(function(t){ return cardHtml(cls, t); }).join('') + '</div></section>';
    }).join('');
    var body = tiers || '<p class="talent-empty">' + escapeHtml(tr('talents.noResults')) + '</p>';
    return '<section class="talent-class"><div class="talent-class-head">' +
      '<h3 class="talent-class-name">' + escapeHtml(cls) + '</h3>' +
      '<span class="talent-class-desc">' + escapeHtml(desc) + '</span>' +
      '<span class="talent-class-points">' + escapeHtml(fmt(tr('talents.classPoints'), { n: spent })) + '</span></div>' +
      otherMatchesHtml() + body + '</section>';
  }

  function summaryHtml(){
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
      '<span class="talent-sum-total">' + escapeHtml(tr('talents.spent')) + ' : <strong>' + total + ' / ' + MAX_POINTS + '</strong>' +
      ' <span class="talent-sum-left">(' + escapeHtml(fmt(tr('talents.remaining'), { n: MAX_POINTS - total })) + ')</span></span>' +
      '<span class="talent-sum-bar" aria-hidden="true"><span style="width:' + pct + '%"></span></span>' +
      '</div></div>' +
      (message ? '<p class="talent-message" role="status">' + escapeHtml(message) + '</p>' : '');
  }

  function renderDynamic(){
    var sum = document.getElementById('talent-summary');
    var box = document.getElementById('talent-classes');
    if (sum) sum.innerHTML = summaryHtml();
    if (box) box.innerHTML = classesHtml();
  }

  function render(){
    var inner = document.getElementById('talents-inner');
    if (!inner) return;
    var tagOptions = '<option value="">' + escapeHtml(tr('talents.allTags')) + '</option>' +
      allTags().map(function(tag){
        return '<option value="' + escapeHtml(tag) + '"' + (tag === activeTag ? ' selected' : '') + '>' + escapeHtml(tag) + '</option>';
      }).join('');
    inner.innerHTML =
      '<div class="view-head"><div class="view-head-main">' +
      '<h2 class="view-title">' + escapeHtml(tr('talents.heading')) + '</h2>' +
      '<p class="view-intro">' + escapeHtml(tr('talents.intro')) + '</p></div>' +
      '<div class="view-head-aside">' +
      '<button class="build-reset accent" type="button" id="talent-share">' + escapeHtml(tr('talents.share')) + '</button>' +
      '<button class="build-reset danger" type="button" id="talent-reset">' + escapeHtml(tr('talents.reset')) + '</button>' +
      '</div></div>' +
      '<div id="talent-summary"></div>' +
      '<div class="talent-controls">' +
      '<input type="text" id="talent-search" class="talent-search" placeholder="' + escapeHtml(tr('talents.search')) + '"' +
      ' aria-label="' + escapeHtml(tr('talents.search')) + '" autocomplete="off" spellcheck="false" value="' + escapeHtml(query) + '">' +
      '<select id="talent-tag" class="talent-tag-select" aria-label="' + escapeHtml(tr('talents.allTags')) + '">' + tagOptions + '</select>' +
      '</div>' +
      '<div id="talent-classes"></div>' +
      '<p class="talent-source">' + escapeHtml(tr('talents.source')) + '<br>' + escapeHtml(tr('talents.resetInfo')) + '</p>';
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
    if (result.reason === 'tier') return fmt(tr('talents.blockedTier'), { name: result.name, p: result.tier, cls: result.cls, n: result.spent });
    if (result.reason === 'total') return tr('talents.blockedTotal');
    if (result.reason === 'orphan') return fmt(tr('talents.blockedRemove'), { p: result.tier, cls: result.cls });
    if (result.reason === 'max') return fmt(tr('talents.blockedMax'), { name: result.name });
    return '';
  }

  var inner = document.getElementById('talents-inner');
  if (inner){
    inner.addEventListener('click', function(ev){
      var clsBtn = ev.target.closest('[data-cls]');
      if (clsBtn){ setClass(clsBtn.getAttribute('data-cls')); return; }
      var inc = ev.target.closest('[data-inc]');
      var dec = ev.target.closest('[data-dec]');
      var btn = inc || dec;
      if (!btn || btn.disabled) return;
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
