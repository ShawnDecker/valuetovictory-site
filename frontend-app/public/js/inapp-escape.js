/*
 * inapp-escape.js — get visitors OUT of Instagram / TikTok / Facebook in-app browsers
 * and into their real browser (signed in, saved cards, Apple Pay / Google Pay).
 * Built 2026-12-01 for valuetovictory.com/links. Reusable: drop on any page with
 *   <script src="/js/inapp-escape.js" defer></script>
 *
 * Android: automatic hand-off to the visitor's DEFAULT browser via a generic intent:// URL.
 *          LinkedIn / Snapchat / X on Android already use real browser tabs, so they're left alone.
 * iPhone:  Instagram + Threads escape AUTOMATICALLY via the apps' own extbrowser scheme
 *          (instagram://extbrowser/?url=…, barcelona://extbrowser/?url=…) — technique from the
 *          MIT-licensed LinkCliq project (github.com/ndesv21/linkcliq), v2 2026-12-01.
 *          Everyone else on iPhone gets a banner with "Open in Safari" (x-safari-https://, iOS 17+),
 *          and every button tap tries Safari first, then continues in-app if that fails.
 *          TikTok on iPhone blocks this, so it gets clear "••• → Open in browser" steps.
 * Loop guard: the escaped URL carries ib=1, so the real browser never tries again.
 * Query string (UTMs) is preserved end to end.
 */
(function () {
  // Opt-in: <script src="/js/inapp-escape.js" data-hijack="a.btn" defer> makes those links try
  // Safari first on iPhone. Without it (checkout/webinar pages) only the auto-escape + banner run,
  // so page buttons and checkout scripts are never intercepted.
  var me = document.currentScript;
  var hijackSel = me && me.getAttribute('data-hijack');
  var ua = navigator.userAgent || '';
  var apps = [
    ['Threads', /Barcelona|Threads/i],
    ['Instagram', /Instagram/i],
    ['Facebook', /FBAN|FBAV|FB_IAB|FBIOS|FB4A/i],
    ['TikTok', /musical_ly|BytedanceWebview|TikTok|trill/i],
    ['LinkedIn', /LinkedInApp/i],
    ['Snapchat', /Snapchat/i],
    ['Pinterest', /Pinterest/i],
    ['X', /Twitter/i]
  ];
  var app = null;
  for (var i = 0; i < apps.length; i++) if (apps[i][1].test(ua)) { app = apps[i][0]; break; }
  // Testing hook: ?iab=instagram forces the in-app experience in a normal browser.
  var params; try { params = new URLSearchParams(location.search); } catch (e) { params = null; }
  // Only the app names above count: the value comes from the URL and is written into the banner's HTML.
  var iab = ((params && params.get('iab')) || '').toLowerCase(), forced = false;
  for (var j = 0; j < apps.length; j++) if (apps[j][0].toLowerCase() === iab) { app = apps[j][0]; forced = true; }
  if (!app) return;
  if (params && params.get('ib') === '1' && !forced) return; // already escaped once

  var forcedOs = forced && params.get('os');
  var isAndroid = forcedOs ? forcedOs === 'android' : /Android/i.test(ua);
  var isIOS = !isAndroid && (/iPhone|iPad|iPod/i.test(ua) || !!forced);
  var iosBlocked = isIOS && app === 'TikTok'; // TikTok iOS swallows x-safari links
  if (isAndroid && /^(LinkedIn|Snapchat|X)$/.test(app)) return; // already a real browser tab
  var iosAuto = isIOS && (app === 'Instagram' || app === 'Threads');

  function track(action) {
    try { if (window.gtag) gtag('event', 'inapp_escape', { app: app, os: isAndroid ? 'android' : 'ios', action: action }); } catch (e) {}
    try { if (window.fbq) fbq('trackCustom', 'InAppEscape', { app: app, action: action }); } catch (e) {}
  }

  function withFlag(href) {
    try { var u = new URL(href, location.href); u.searchParams.set('ib', '1'); u.searchParams.delete('iab'); u.searchParams.delete('os'); return u.toString(); }
    catch (e) { return href; }
  }
  function intentUrl(href) {
    var u = new URL(withFlag(href));
    return 'intent://' + u.host + u.pathname + u.search +
      '#Intent;scheme=https;action=android.intent.action.VIEW;category=android.intent.category.BROWSABLE;S.browser_fallback_url=' +
      encodeURIComponent(u.toString()) + ';end';
  }
  function safariUrl(href) { return withFlag(href).replace(/^https:\/\//, 'x-safari-https://'); }
  // Best way out on iPhone for this app: Instagram/Threads' own extbrowser link, else x-safari.
  function iosOutUrl(href) {
    if (app === 'Instagram') return 'instagram://extbrowser/?url=' + encodeURIComponent(withFlag(href));
    if (app === 'Threads') return 'barcelona://extbrowser/?url=' + encodeURIComponent(withFlag(href));
    return safariUrl(href);
  }
  if (forced) window.__iab = { app: app, iosAuto: iosAuto, safariUrl: safariUrl, iosOutUrl: iosOutUrl, intentUrl: intentUrl }; // test-only

  // Try to leave; if we're still visible shortly after, run the fallback.
  function tryLeave(url, fallback) {
    var left = false;
    function onHide() { if (document.hidden) left = true; }
    document.addEventListener('visibilitychange', onHide);
    window.addEventListener('pagehide', function () { left = true; });
    location.href = url;
    setTimeout(function () { document.removeEventListener('visibilitychange', onHide); if (!left && fallback) fallback(); }, 2500);
  }

  // ---- Android: automatic hand-off on load ----
  if (isAndroid && !forced) {
    track('auto-android');
    tryLeave(intentUrl(location.href), showBanner);
    return;
  }

  // ---- iPhone Instagram/Threads: automatic hand-off on load ----
  if (iosAuto && !forced) {
    track('auto-ios');
    tryLeave(iosOutUrl(location.href), null); // banner below stays as the fallback
  }

  // ---- iPhone (or forced test): banner + per-button Safari attempt ----
  function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    showBanner();
    if (isIOS && !iosBlocked && hijackSel) {
      document.querySelectorAll(hijackSel).forEach(function (a) {
        a.addEventListener('click', function (ev) {
          var dest = a.href;
          if (!/^https:/.test(dest)) return;
          ev.preventDefault();
          track('button-' + (a.getAttribute('data-link') || 'link'));
          tryLeave(iosOutUrl(dest), function () { location.href = dest; });
        });
      });
    }
  });

  function showBanner() {
    if (document.getElementById('iab-banner')) return;
    var browser = isAndroid ? 'your browser' : 'Safari';
    var css = document.createElement('style');
    css.textContent =
      '#iab-banner{position:sticky;top:0;z-index:50;background:#0a1322;color:#fff;border-bottom:3px solid #f2b636;' +
      'padding:12px 16px calc(12px);font:500 14px/1.4 Inter,system-ui,sans-serif;box-shadow:0 6px 18px rgba(0,0,0,.25)}' +
      '#iab-banner .in{max-width:480px;margin:0 auto}' +
      '#iab-banner strong{display:block;font:800 15px/1.25 Montserrat,sans-serif;color:#f8e2ad;margin-bottom:3px}' +
      '#iab-banner p{margin:0 0 10px;color:rgba(255,255,255,.8)}' +
      '#iab-banner .row{display:flex;gap:8px;flex-wrap:wrap}' +
      '#iab-banner a,#iab-banner button{flex:1 1 auto;min-height:44px;border-radius:10px;border:0;cursor:pointer;' +
      'font:700 14px/1 Inter,system-ui,sans-serif;display:inline-flex;align-items:center;justify-content:center;text-decoration:none;padding:0 14px}' +
      '#iab-banner .go{background:linear-gradient(135deg,#f7c654,#f2b636 45%,#d99a1c);color:#0a1322}' +
      '#iab-banner .copy{background:#13233d;color:#f8e2ad;box-shadow:inset 0 0 0 1px rgba(242,182,54,.45)}' +
      '#iab-banner .x{flex:0 0 44px;background:transparent;color:rgba(255,255,255,.6);font-size:20px}' +
      '#iab-banner .iab-steps{margin:10px 0 0;font-size:13px;color:rgba(255,255,255,.72)}';
    document.head.appendChild(css);

    var b = document.createElement('div');
    b.id = 'iab-banner'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Open in your browser');
    var steps = iosBlocked || isAndroid
      ? 'Tap <b>&bull;&bull;&bull;</b> (top right) &rarr; <b>Open in browser</b>.'
      : 'If nothing happens, tap <b>&bull;&bull;&bull;</b> (top right) &rarr; <b>Open in external browser</b>.';
    b.innerHTML = '<div class="in"><strong>You’re in ' + app + '’s browser</strong>' +
      '<p>Open this page in ' + browser + ' so checkout works with your saved cards' + (isAndroid ? ' and Google Pay' : ' and Apple Pay') + '.</p>' +
      '<div class="row">' +
      (iosBlocked ? '' : '<a class="go" href="#">Open in ' + browser + '</a>') +
      '<button class="copy" type="button">Copy link</button>' +
      '<button class="x" type="button" aria-label="Dismiss">&times;</button></div>' +
      '<p class="iab-steps">' + steps + '</p></div>';
    document.body.insertBefore(b, document.body.firstChild);

    var go = b.querySelector('.go');
    if (go) go.addEventListener('click', function (ev) {
      ev.preventDefault(); track('banner-open');
      location.href = isAndroid ? intentUrl(location.href) : iosOutUrl(location.href);
    });
    b.querySelector('.copy').addEventListener('click', function () {
      var link = withFlag(location.href), btn = this;
      track('copy');
      function done() { btn.textContent = 'Copied ✓ — paste in ' + browser; }
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(link).then(done, fallbackCopy);
      else fallbackCopy();
      function fallbackCopy() {
        var t = document.createElement('textarea'); t.value = link; document.body.appendChild(t); t.select();
        try { document.execCommand('copy'); done(); } catch (e) { prompt('Copy this link:', link); }
        document.body.removeChild(t);
      }
    });
    b.querySelector('.x').addEventListener('click', function () { track('dismiss'); b.remove(); });
  }
})();
