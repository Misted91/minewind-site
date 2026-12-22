/* ==========================================================================
   cloud.js — optional account sign-in (Discord via Supabase) and
   cloud save of loadout, talents, favorites, preferences and Trade name.

   Without an account the site behaves exactly as before (localStorage).
   Signed in, the whole local state is mirrored as one JSON document in
   public.user_data (row-level security: each user only sees their row).
   Only the publishable Supabase key lives here — it is public by design,
   protection comes from RLS. Never put a secret key in this file.
   ========================================================================== */
(function () {
  'use strict';

  var SUPABASE_URL = 'https://ydnzrrfkzavvrivzipmt.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_wM8XzMHR5v16fdaZ_ud8JA_bku0Lwcm';
  var SCHEMA_VERSION = 1;
  var META_KEY = 'minewind-cloud-meta'; // { hash, updatedAt } of last sync, device-local

  // localStorage keys mirrored to the cloud, mapped to document fields.
  var SYNCED = [
    { key: 'minewind-builds',        field: 'loadout',   json: true },
    { key: 'minewind-talents',       field: 'talents',   json: true },
    { key: 'minewind-favorites',     field: 'favorites', json: true },
    { key: 'minewind-theme',         field: 'theme',     json: false },
    { key: 'minewind-talents-class', field: 'talentsClass', json: false },
    { key: 'minewind-trade-name',    field: 'tradeName',    json: false }
  ];
  var SYNCED_KEYS = {};
  SYNCED.forEach(function (s) { SYNCED_KEYS[s.key] = true; });

  var client = null;
  var user = null;
  var ready = false;        // initial cloud reconciliation done
  var applying = false;     // writing cloud data locally: don't echo it back
  var pushTimer = null;
  var statusEl = null, barEl = null;

  function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function lsDel(k) { try { localStorage.removeItem(k); } catch (e) {} }

  // ---- local snapshot <-> cloud document ----
  function collectLocal() {
    var doc = {};
    SYNCED.forEach(function (s) {
      var raw = lsGet(s.key);
      if (raw == null) return;
      if (s.json) { try { doc[s.field] = JSON.parse(raw); } catch (e) {} }
      else doc[s.field] = raw;
    });
    return doc;
  }
  function applyCloud(doc) {
    applying = true;
    SYNCED.forEach(function (s) {
      if (doc && doc[s.field] != null) {
        lsSet(s.key, s.json ? JSON.stringify(doc[s.field]) : String(doc[s.field]));
      } else {
        lsDel(s.key);
      }
    });
    applying = false;
  }
  function canonical(doc) {
    // stable stringify for change/conflict detection
    function sort(v) {
      if (Array.isArray(v)) return v.map(sort);
      if (v && typeof v === 'object') {
        var o = {};
        Object.keys(v).sort().forEach(function (k) { o[k] = sort(v[k]); });
        return o;
      }
      return v;
    }
    return JSON.stringify(sort(doc || {}));
  }
  function isEmptyDoc(doc) {
    if (!doc) return true;
    var loadoutEmpty = true;
    var sets = doc.loadout && doc.loadout.sets;
    if (Array.isArray(sets)) {
      loadoutEmpty = sets.every(function (set) {
        var slots = (set && set.slots) || {};
        return Object.keys(slots).every(function (k) {
          var s = slots[k] || {};
          return !(s.essences && s.essences.length) && !s.soul;
        });
      });
    }
    var talentsEmpty = true;
    if (doc.talents && typeof doc.talents === 'object') {
      talentsEmpty = Object.keys(doc.talents).every(function (cls) {
        var t = doc.talents[cls];
        if (Array.isArray(t)) return t.every(function (n) { return !n; });
        if (t && typeof t === 'object') return Object.keys(t).every(function (k) { return !t[k]; });
        return !t;
      });
    }
    var favEmpty = !(Array.isArray(doc.favorites) && doc.favorites.length);
    return loadoutEmpty && talentsEmpty && favEmpty;
  }
  function readMeta() {
    try { return JSON.parse(lsGet(META_KEY)) || {}; } catch (e) { return {}; }
  }
  function writeMeta(hash, updatedAt) {
    lsSet(META_KEY, JSON.stringify({ hash: hash, updatedAt: updatedAt || null }));
  }

  // ---- status indicator ----
  function setStatus(state, text) {
    if (!statusEl) return;
    statusEl.dataset.state = state;
    statusEl.textContent = text || '';
  }

  // ---- cloud read/write ----
  function fetchRow() {
    return client.from('user_data').select('data,updated_at,schema_version')
      .eq('user_id', user.id).maybeSingle()
      .then(function (res) {
        if (res.error) throw res.error;
        return res.data; // null when no row yet
      });
  }
  function pushNow() {
    if (!user || !ready) return Promise.resolve(false);
    if (!navigator.onLine) { setStatus('error', 'Offline'); return Promise.resolve(false); }
    setStatus('syncing', 'Syncing…');
    var doc = collectLocal();
    var hash = canonical(doc);
    return client.from('user_data').upsert({
      user_id: user.id,
      data: doc,
      schema_version: SCHEMA_VERSION,
      updated_at: new Date().toISOString()
    }).select('updated_at').single()
      .then(function (res) {
        if (res.error) throw res.error;
        writeMeta(hash, res.data && res.data.updated_at);
        setStatus('saved', 'Saved');
        return true;
      })
      .catch(function () {
        // offline, paused project, …: local copy is safe, retry on next change
        setStatus('error', navigator.onLine ? 'Cloud unavailable' : 'Offline');
        return false;
      });
  }
  function schedulePush() {
    if (!user || !ready || applying) return;
    setStatus('syncing', 'Syncing…');
    clearTimeout(pushTimer);
    pushTimer = setTimeout(pushNow, 800);
  }

  // Reconcile local vs cloud after sign-in (and on tab refocus).
  function reconcile(isRefocus) {
    return fetchRow().then(function (row) {
      var local = collectLocal();
      var localHash = canonical(local);
      var meta = readMeta();
      var cloudDoc = row && row.data && Object.keys(row.data).length ? row.data : null;
      var cloudHash = cloudDoc ? canonical(cloudDoc) : null;

      // A shared link (#t=... talents, #s=... loadout) opened this session:
      // the recipient asked for that build, so it wins for its field only.
      // Merge it into the account save (the other fields stay the account's)
      // instead of the two-saves conflict modal, which could silently drop
      // the shared build. A loadout import adds one set, so merging keeps
      // the account's sets plus the shared one (made active) instead of
      // replacing the whole loadout.
      var sharedImport = null;
      try {
        sharedImport = sessionStorage.getItem('minewind-shared-import');
        if (sharedImport) sessionStorage.removeItem('minewind-shared-import');
      } catch (e) {}
      var sharedField = sharedImport === 'talents' ? 'talents'
        : (sharedImport && sharedImport.indexOf('loadout') === 0 ? 'loadout' : null);
      if (sharedField && cloudDoc && !isEmptyDoc(cloudDoc)) {
        var merged = {};
        Object.keys(cloudDoc).forEach(function (k) { merged[k] = cloudDoc[k]; });
        if (sharedField === 'talents') {
          merged.talents = local.talents;
        } else {
          var sharedId = sharedImport.split(':')[1] || null;
          var cloudSets = (cloudDoc.loadout && cloudDoc.loadout.sets) || [];
          var localSets = (local.loadout && local.loadout.sets) || [];
          var cloudIds = {};
          cloudSets.forEach(function (s) { if (s && s.id) cloudIds[s.id] = true; });
          var setHasContent = function (set) {
            var slots = (set && set.slots) || {};
            return Object.keys(slots).some(function (k) {
              var s = slots[k] || {};
              return (s.essences && s.essences.length) || s.soul;
            });
          };
          // Local sets the account doesn't have yet, minus the untouched
          // empty default a fresh device starts with.
          var extra = localSets.filter(function (s) {
            return s && (!s.id || !cloudIds[s.id]) && (s.id === sharedId || setHasContent(s));
          });
          var sets = cloudSets.concat(extra);
          var sharedPresent = sets.some(function (s) { return s && s.id === sharedId; });
          merged.loadout = {
            sets: sets,
            activeId: sharedPresent ? sharedId
              : ((cloudDoc.loadout && cloudDoc.loadout.activeId) || (sets[0] && sets[0].id))
          };
        }
        applyCloud(merged);
        ready = true;
        return pushNow().then(function (pushed) {
          // Reload only when the merge reached the account and it changed
          // what the rendered UI shows; on push failure stay put (the
          // shared build is already shown, next sync retries the push).
          if (pushed && canonical(merged) !== canonical(local)) location.reload();
        });
      }
      if (!cloudDoc || isEmptyDoc(cloudDoc)) {
        // cloud empty: import this device's data
        ready = true;
        return pushNow();
      }
      if (cloudHash === localHash) {
        writeMeta(localHash, row.updated_at);
        ready = true;
        setStatus('saved', 'Saved');
        return;
      }
      var localDirty = meta.hash && meta.hash !== localHash;
      // no sync meta = never synced on this device: differing real data on
      // both sides is a conflict to ask about, not a cloud win
      var cloudNewer = !!meta.hash && (!meta.updatedAt || (row.updated_at && row.updated_at > meta.updatedAt));
      if (isEmptyDoc(local) || (!localDirty && cloudNewer)) {
        // nothing precious locally, or only the cloud moved: take the cloud
        applyCloud(cloudDoc);
        writeMeta(cloudHash, row.updated_at);
        ready = true;
        setStatus('saved', 'Saved');
        location.reload();
        return;
      }
      if (localDirty && !cloudNewer) {
        // only this device moved since last sync: push it
        ready = true;
        return pushNow();
      }
      if (isRefocus) {
        // both moved while away: last modification wins, this device just edited
        ready = true;
        return pushNow();
      }
      // first sign-in with real data on both sides: ask, never overwrite silently
      return askConflict().then(function (keepLocal) {
        ready = true;
        if (keepLocal) return pushNow();
        applyCloud(cloudDoc);
        writeMeta(cloudHash, row.updated_at);
        setStatus('saved', 'Saved');
        location.reload();
      });
    }).catch(function () {
      ready = true; // stay usable locally; next change retries the push
      setStatus('error', navigator.onLine ? 'Cloud unavailable' : 'Offline');
    });
  }

  // ---- UI ----
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function closeModal(backdrop) { if (backdrop && backdrop.parentNode) backdrop.parentNode.removeChild(backdrop); }
  function openModal(build) {
    var backdrop = el('div', 'cloud-backdrop');
    var modal = el('div', 'cloud-modal');
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    backdrop.appendChild(modal);
    backdrop.addEventListener('click', function (e) { if (e.target === backdrop) closeModal(backdrop); });
    document.addEventListener('keydown', function onKey(e) {
      if (e.key === 'Escape') { closeModal(backdrop); document.removeEventListener('keydown', onKey); }
    });
    build(modal, function () { closeModal(backdrop); });
    document.body.appendChild(backdrop);
    var first = modal.querySelector('button');
    if (first) first.focus();
    return backdrop;
  }

  function providerErrorText(err) {
    var msg = (err && (err.message || err.error_description || err.msg)) || '';
    if (/provider.*not.*enabled|unsupported provider|validation_failed/i.test(msg)) {
      return 'Discord sign-in is not available right now. Come back soon — your data stays saved on this device meanwhile.';
    }
    return 'Sign-in failed' + (msg ? ': ' + msg : '') + '. Your data stays saved on this device.';
  }

  function openSignIn() {
    openModal(function (modal, close) {
      modal.appendChild(el('h2', null, 'Sign in'));
      modal.appendChild(el('p', null,
        'Save your loadout and talents to your account and find them on any device. Without an account, everything stays on this device as today.'));
      var errBox = el('div', 'cloud-error');
      errBox.setAttribute('role', 'alert');
      errBox.hidden = true;
      modal.appendChild(errBox);
      [['discord', 'Continue with Discord']].forEach(function (p) {
        var btn = el('button', 'cloud-provider', p[1]);
        btn.type = 'button';
        btn.addEventListener('click', function () {
          errBox.hidden = true;
          btn.disabled = true;
          client.auth.signInWithOAuth({
            provider: p[0],
            options: { redirectTo: location.origin + location.pathname }
          }).then(function (res) {
            if (res && res.error) {
              errBox.textContent = providerErrorText(res.error);
              errBox.hidden = false;
              btn.disabled = false;
            }
            // on success the browser leaves for the provider
          }).catch(function (err) {
            errBox.textContent = providerErrorText(err);
            errBox.hidden = false;
            btn.disabled = false;
          });
        });
        modal.appendChild(btn);
      });
      var cancel = el('button', 'cloud-cancel', 'Not now');
      cancel.type = 'button';
      cancel.addEventListener('click', close);
      modal.appendChild(cancel);
    });
  }

  function askConflict() {
    return new Promise(function (resolve) {
      openModal(function (modal, close) {
        modal.appendChild(el('h2', null, 'Two saves found'));
        modal.appendChild(el('p', null,
          'This device and your account both have saved data, and they differ. Which one should be kept? The other will be replaced.'));
        var keepDevice = el('button', 'cloud-choice cloud-choice-primary', 'Keep this device’s data');
        keepDevice.type = 'button';
        keepDevice.addEventListener('click', function () { close(); resolve(true); });
        modal.appendChild(keepDevice);
        var loadAccount = el('button', 'cloud-choice', 'Load my account’s data');
        loadAccount.type = 'button';
        loadAccount.addEventListener('click', function () { close(); resolve(false); });
        modal.appendChild(loadAccount);
      });
    });
  }

  function notifyAuth() {
    document.dispatchEvent(new CustomEvent('minewind-auth', {
      detail: { signedIn: !!user }
    }));
  }

  function renderBar() {
    if (!barEl) return;
    barEl.innerHTML = '';
    statusEl = el('span', 'cloud-status');
    statusEl.setAttribute('aria-live', 'polite');
    barEl.appendChild(statusEl);
    if (!user) {
      var signIn = el('button', 'cloud-btn', 'Sign in');
      signIn.type = 'button';
      signIn.addEventListener('click', openSignIn);
      barEl.appendChild(signIn);
      notifyAuth();
      return;
    }
    var meta = user.user_metadata || {};
    // Discord OAuth still returns "name#0" for migrated accounts;
    // discriminators are gone since 2023, so drop an all-zeros suffix.
    var name = (meta.full_name || meta.name || meta.user_name || user.email || 'Account')
      .replace(/#0+$/, '');
    var btn = el('button', 'cloud-btn');
    btn.type = 'button';
    btn.title = 'Signed in as ' + name + ' — click to sign out';
    btn.setAttribute('aria-label', 'Signed in as ' + name + '. Sign out');
    if (meta.avatar_url) {
      var img = el('img', 'cloud-avatar');
      img.src = meta.avatar_url;
      img.alt = '';
      btn.appendChild(img);
    }
    btn.appendChild(el('span', 'cloud-name', name));
    btn.addEventListener('click', function () {
      client.auth.signOut().then(function () {
        user = null; ready = false;
        renderBar();
      });
    });
    barEl.appendChild(btn);
    notifyAuth();
  }

  // OAuth failures come back in the URL hash (e.g. provider not enabled yet)
  function surfaceAuthError() {
    var m = (location.hash || '').match(/error_description=([^&]+)/);
    if (!m) return;
    var text = decodeURIComponent(m[1].replace(/\+/g, ' '));
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {}
    openModal(function (modal, close) {
      modal.appendChild(el('h2', null, 'Sign in'));
      var errBox = el('div', 'cloud-error', providerErrorText({ message: text }));
      errBox.setAttribute('role', 'alert');
      modal.appendChild(errBox);
      var ok = el('button', 'cloud-choice cloud-choice-primary', 'OK');
      ok.type = 'button';
      ok.addEventListener('click', close);
      modal.appendChild(ok);
    });
  }

  // ---- change detection: watch writes to synced keys ----
  var origSetItem = Storage.prototype.setItem;
  Storage.prototype.setItem = function (k, v) {
    origSetItem.call(this, k, v);
    if (this === localStorage && SYNCED_KEYS[k] && !applying) schedulePush();
  };
  var origRemoveItem = Storage.prototype.removeItem;
  Storage.prototype.removeItem = function (k) {
    origRemoveItem.call(this, k);
    if (this === localStorage && SYNCED_KEYS[k] && !applying) schedulePush();
  };

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && user && ready) reconcile(true);
  });
  window.addEventListener('online', function () { if (user && ready) pushNow(); });
  window.addEventListener('offline', function () { if (user) setStatus('error', 'Offline'); });

  // ---- boot ----
  function boot() {
    var wrap = document.querySelector('.wrap');
    if (!wrap) return;
    barEl = el('div', 'cloud-bar');
    var topbar = document.getElementById('topbar');
    if (topbar) topbar.appendChild(barEl);
    else wrap.insertBefore(barEl, wrap.firstChild);

    // test hook / graceful degradation when the CDN is unreachable
    client = window.__SUPABASE_CLIENT__ ||
      (window.supabase && window.supabase.createClient
        ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY)
        : null);
    if (!client) {
      renderBar();
      setStatus('error', 'Cloud unavailable');
      var btn = barEl.querySelector('.cloud-btn');
      if (btn) btn.disabled = true;
      return;
    }
    renderBar();
    surfaceAuthError();
    client.auth.getSession().then(function (res) {
      var session = res && res.data && res.data.session;
      if (session && session.user) {
        user = session.user;
        renderBar();
        setStatus('syncing', 'Syncing…');
        return reconcile(false);
      }
      // Signed out: a shared-link flag must not linger into a later sign-in.
      try { sessionStorage.removeItem('minewind-shared-import'); } catch (e) {}
    }).catch(function () { /* stay signed out, local mode */ });
    client.auth.onAuthStateChange(function (event, session) {
      if (event === 'SIGNED_IN' && session && session.user && (!user || user.id !== session.user.id)) {
        user = session.user;
        renderBar();
        setStatus('syncing', 'Syncing…');
        reconcile(false);
      } else if (event === 'SIGNED_OUT') {
        user = null; ready = false;
        renderBar();
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  // exposed for tests
  window.MinewindCloud = {
    getClient: function () { return client; },
    getUser: function () { return user; },
    openSignIn: function () { if (client) openSignIn(); },
    collectLocal: collectLocal,
    applyCloud: applyCloud,
    isEmptyDoc: isEmptyDoc,
    canonical: canonical,
    _state: function () { return { signedIn: !!user, ready: ready }; }
  };
})();
