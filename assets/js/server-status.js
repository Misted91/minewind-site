/* ==========================================================================
   server-status.js — live Minewind server status pill in the header.

   The browser cannot ping a Minecraft server directly (raw TCP), so the
   public mcsrvstat.us API does the handshake and returns JSON. It is free,
   needs no key, allows CORS and caches answers for about a minute, so we
   refresh at most every 60 s (plus once when the tab becomes visible
   again, throttled). No personal data is sent: just a GET for the public
   server address.

   States: checking / online ("N players online") / maintenance (orange,
   message taken from the MOTD) / offline (red) / unavailable (neutral —
   the status API itself could not be reached, which says nothing about
   the game server, so we never claim it is down in that case).

   External text (the MOTD) is only ever written with textContent.
   ========================================================================== */
(function () {
  'use strict';

  var API_URL = 'https://api.mcsrvstat.us/3/minewind.com';
  var REFRESH_MS = 60000;      // API cache is ~1 min: never poll faster
  var MIN_GAP_MS = 20000;      // throttle visibility-triggered refreshes
  var TIMEOUT_MS = 8000;

  var pill = null;             // outer element (dot + text)
  var textEl = null;           // aria-live text span
  var currentText = '';
  var inFlight = false;
  var lastAttempt = 0;

  function setState(state, text, suffix) {
    if (!pill) return;
    pill.dataset.state = state;
    var full = text + (suffix || '');
    // Only touch the live region when the wording actually changes, so
    // screen readers are not spammed by identical refreshes. The suffix
    // (" players online") is its own span so CSS can drop the words on
    // narrow desktops and keep just the count; title keeps the full text.
    if (full !== currentText) {
      currentText = full;
      textEl.textContent = '';
      textEl.appendChild(document.createTextNode(text));
      if (suffix) {
        var s = document.createElement('span');
        s.className = 'server-status-suffix';
        s.textContent = suffix;
        textEl.appendChild(s);
      }
      pill.title = 'Minewind server status (minewind.com) — ' + full;
    }
  }

  // MOTD lines minus the bare "MINEWIND" title line, joined for display.
  function motdMessage(data) {
    var lines = (data.motd && Array.isArray(data.motd.clean)) ? data.motd.clean : [];
    var kept = [];
    lines.forEach(function (line) {
      var clean = String(line || '').trim();
      if (clean && !/^minewind$/i.test(clean)) kept.push(clean);
    });
    return kept.join(' ');
  }

  function applyData(data) {
    if (!data || typeof data.online !== 'boolean') {
      setState('unavailable', 'Status unavailable');
      return;
    }
    if (!data.online) {
      setState('offline', 'Server offline');
      return;
    }
    var players = (data.players && typeof data.players.online === 'number')
      ? data.players.online : null;
    var message = motdMessage(data);
    // Maintenance: the MOTD says so, or nobody is on and the MOTD carries
    // an explicit notice (the real one read "Maintenance in progress.
    // Back soon!" with 0 players on 2026-12-19).
    var maintenance = /maintenance/i.test(message) ||
      (players === 0 && /back soon|restart|updat|closed|offline/i.test(message));
    if (maintenance) {
      setState('maintenance', message || 'Maintenance in progress');
      return;
    }
    if (players === null) {
      setState('unavailable', 'Status unavailable');
      return;
    }
    setState('online', String(players), players === 1 ? ' player online' : ' players online');
  }

  function refresh(force) {
    var now = Date.now();
    if (inFlight) return;
    if (!force && now - lastAttempt < MIN_GAP_MS) return;
    lastAttempt = now;
    inFlight = true;

    var controller = ('AbortController' in window) ? new AbortController() : null;
    var timer = controller
      ? setTimeout(function () { controller.abort(); }, TIMEOUT_MS)
      : null;

    fetch(API_URL, controller ? { signal: controller.signal } : undefined)
      .then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then(applyData)
      .catch(function () {
        // The status API is unreachable: that is not proof the game
        // server is down, so show the neutral state.
        setState('unavailable', 'Status unavailable');
      })
      .then(function () {
        if (timer) clearTimeout(timer);
        inFlight = false;
      });
  }

  function buildPill() {
    pill = document.createElement('span');
    pill.className = 'server-status';
    pill.dataset.state = 'checking';
    pill.title = 'Minewind server status (minewind.com)';

    var dot = document.createElement('span');
    dot.className = 'server-status-dot';
    dot.setAttribute('aria-hidden', 'true');
    pill.appendChild(dot);

    textEl = document.createElement('span');
    textEl.className = 'server-status-text';
    textEl.setAttribute('aria-live', 'polite');
    textEl.textContent = 'Checking server…';
    currentText = textEl.textContent;
    pill.appendChild(textEl);
    return pill;
  }

  function boot() {
    buildPill();
    var bar = document.querySelector('.cloud-bar');
    if (bar) {
      // Sit left of the cloud status / Sign in button. cloud.js rebuilds
      // the bar's contents on sign-in/out (innerHTML = ''), so re-attach
      // the pill whenever it gets wiped.
      bar.insertBefore(pill, bar.firstChild);
      new MutationObserver(function () {
        if (!bar.contains(pill)) bar.insertBefore(pill, bar.firstChild);
      }).observe(bar, { childList: true });
    } else {
      // Cloud bar missing (should not happen): fall back to the top.
      var wrap = document.querySelector('.wrap');
      if (wrap) wrap.insertBefore(pill, wrap.firstChild);
    }

    refresh(true);
    setInterval(function () {
      if (!document.hidden) refresh(true);
    }, REFRESH_MS);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) refresh(false);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
