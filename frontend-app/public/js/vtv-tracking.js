/* vtv-tracking.js — Meta Pixel + Google Analytics 4 + first-party ad attribution.
 *
 * - Third-party trackers (Meta Pixel, GA4) load ONLY after the visitor accepts cookies
 *   (vtv_cookie_consent === 'accepted', set by /cookie-consent.js). Declined = nothing loads.
 * - Calls made before consent are queued by stubs and flushed if/when the visitor accepts.
 * - First-touch ad attribution (utm_*, fbclid, gclid, landing page, referrer) is kept in
 *   localStorage and sent to our own /api/track when a lead or purchase happens. No cookies.
 * - Lead      = successful POST /api/assessment or /api/free-book-signup (and the other LEAD_ENDPOINTS)
 *   Purchase  = checkout-success page (window.vtvTrack.purchase called there). Stripe Payment Link
 *               sales and subscription renewals never reach that page: the Stripe webhook sends those
 *               to GA server-side (lib/ga-mp.js), and buy.stripe.com links carry the GA client id in
 *               client_reference_id so those sales keep their traffic source.
 * - Shop funnel: vtvTrack.viewItemList / viewItem / addToCart / beginCheckout (GA4 ecommerce + Meta),
 *   plus automatic begin_checkout on any buy.stripe.com click and amazon_click on any Amazon link.
 * - Your own visits: open any page once with ?vtv_internal=1 (undo: ?vtv_internal=0). That browser is
 *   then tagged traffic_type=internal and GA's "Internal Traffic" filter drops it.
 * - Conversions API: the server sends the same Lead/Purchase to Meta. Same-origin lead POSTs carry
 *   X-VTV-Event-Id (and X-VTV-Consent once accepted) so browser + server events share one event id
 *   and Meta counts them once. Purchase uses the Stripe session id on both sides.
 *
 * - Microsoft Clarity (heatmaps + session recordings, project "Value to Victory" on valuetovictory@):
 *   same consent gate, Strict masking set in the Clarity project, never on data-pixel="off"
 *   (member + report) pages, never for your own ?vtv_internal=1 browser.
 *
 * An empty ID disables that tracker.
 */
(function () {
  'use strict';
  if (window.vtvTrack) return;

  var CONFIG = {
    META_PIXEL_ID: '1853993735559855', // web pixel "Value to Victory" in portfolio Shawn E Decker (1377...232 was an app ID, never received events)
    CLARITY_ID: 'zwoi38otl4',       // Microsoft Clarity project "Value to Victory" (all 3 sites)
    GA4_ID: 'G-MJ1SXZJ399',         // the one GA4 property; pages keep only a queue stub, GA loads here after consent
    TRACK_URL: location.host === 'assessment.valuetovictory.com' ? '/api/track' : '', // first-party attribution endpoint; only the assessment site has the API
    ASSESSMENT_HOST: 'assessment.valuetovictory.com'
  };
  // <script src="/js/vtv-tracking.js" data-pixel="off"> = GA only (member + report pages never load the Meta Pixel).
  try {
    var self = document.currentScript;
    if (self && self.getAttribute('data-pixel') === 'off') { CONFIG.META_PIXEL_ID = ''; CONFIG.CLARITY_ID = ''; }
  } catch (e) {}

  var LS_ATTR = 'vtv_attribution';
  var LS_CONSENT = 'vtv_cookie_consent';
  var LS_INTERNAL = 'vtv_internal';

  function ls(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      localStorage.setItem(k, v);
    } catch (e) { return null; }
  }

  // ---------- your own visits (GA "Internal Traffic" filter) ----------
  try {
    var flag = new URLSearchParams(location.search).get('vtv_internal');
    if (flag === '1') ls(LS_INTERNAL, '1');
    if (flag === '0') { try { localStorage.removeItem(LS_INTERNAL); } catch (e) {} }
  } catch (e) {}
  function isInternal() { return ls(LS_INTERNAL) === '1'; }

  // ---------- first-touch attribution ----------
  // Address the visitor landed on, kept before the directory tags are cleaned out of the
  // address bar, so GA still reads the source when it loads after cookie consent.
  var LANDING_URL = location.href;
  function captureAttribution() {
    var p;
    try { p = new URLSearchParams(location.search); } catch (e) { return; }
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];
    var hit = {};
    var any = false;
    keys.forEach(function (k) { var v = p.get(k); if (v) { hit[k] = v.slice(0, 200); any = true; } });
    var existing = null;
    try { existing = JSON.parse(ls(LS_ATTR) || 'null'); } catch (e) {}
    if (any || !existing) {
      var rec = existing && !any ? existing : hit;
      rec.landing = (location.pathname || '/').slice(0, 200);
      var ref = document.referrer || '';
      try { if (ref && new URL(ref).host === location.host) ref = ''; } catch (e) {}
      if (ref || !rec.referrer) rec.referrer = ref.slice(0, 300);
      rec.first_seen = rec.first_seen || new Date().toISOString();
      if (any) rec.last_touch = new Date().toISOString();
      ls(LS_ATTR, JSON.stringify(rec));
    }
  }
  function attribution() {
    try { return JSON.parse(ls(LS_ATTR) || '{}') || {}; } catch (e) { return {}; }
  }

  // ---------- stubs (queue until consent) ----------
  window.dataLayer = window.dataLayer || [];
  if (!window.gtag) window.gtag = function () { window.dataLayer.push(arguments); };
  if (!window.fbq) {
    var q = function () { q.callMethod ? q.callMethod.apply(q, arguments) : q.queue.push(arguments); };
    q.push = q; q.loaded = true; q.version = '2.0'; q.queue = [];
    window.fbq = q; window._fbq = q;
  }

  var loaded = false;
  function loadScript(src) {
    var s = document.createElement('script');
    s.async = true; s.src = src;
    (document.head || document.documentElement).appendChild(s);
  }
  function loadTrackers() {
    if (loaded) return;
    loaded = true;
    // Many pages already ship their own gtag snippet; don't load or configure GA a second time there.
    var gaOnPage = !!document.querySelector('script[src*="googletagmanager.com/gtag/js"]');
    if (CONFIG.GA4_ID && !gaOnPage) {
      loadScript('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(CONFIG.GA4_ID));
      window.gtag('js', new Date());
      var gaConfig = isInternal() ? { traffic_type: 'internal' } : {};
      if (LANDING_URL !== location.href) gaConfig.page_location = LANDING_URL;
      window.gtag('config', CONFIG.GA4_ID, gaConfig);
    }
    if (CONFIG.META_PIXEL_ID) {
      loadScript('https://connect.facebook.net/en_US/fbevents.js');
      window.fbq('init', CONFIG.META_PIXEL_ID);
      window.fbq('track', 'PageView');
    }
    // Clarity: not on member/report pages (data-pixel="off") and not for your own visits.
    if (CONFIG.CLARITY_ID && !isInternal() && !window.clarity) {
      window.clarity = function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      loadScript('https://www.clarity.ms/tag/' + encodeURIComponent(CONFIG.CLARITY_ID));
      window.clarity('consent'); // the visitor accepted cookies, or this would not run
    }
  }
  function consentState() { return ls(LS_CONSENT); }

  // ---------- events ----------
  function sendFirstParty(eventType, extra) {
    if (!CONFIG.TRACK_URL) return;
    try {
      var body = JSON.stringify({
        eventType: eventType,
        contactId: (extra && extra.contactId) || null,
        metadata: Object.assign({ page: location.pathname }, attribution(), (extra && extra.meta) || {})
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(CONFIG.TRACK_URL, new Blob([body], { type: 'application/json' }));
      } else {
        fetch(CONFIG.TRACK_URL, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: body, keepalive: true });
      }
    } catch (e) {}
  }

  var sentLead = {};
  function newEventId(prefix) {
    var r = '';
    try { r = crypto.getRandomValues(new Uint32Array(2)).join('-'); } catch (e) { r = String(Math.random()).slice(2); }
    return prefix + '_' + Date.now() + '_' + r;
  }

  function lead(source, contactId, eventId) {
    if (sentLead[source]) return;
    sentLead[source] = true;
    var a = attribution();
    window.fbq('track', 'Lead', { content_name: source }, eventId ? { eventID: eventId } : undefined);
    window.gtag('event', 'generate_lead', { lead_source: source, lead_campaign: a.utm_campaign || '(none)' });
    sendFirstParty('lead', { contactId: contactId, meta: { lead_source: source } });
  }

  // ---------- shop / ecommerce ----------
  // An item is { item_id, item_name, price, quantity, item_category } (GA4 ecommerce shape).
  // item_category: book | coaching | membership | kit | other.
  function category(name) {
    var n = String(name || '').toLowerCase();
    if (/coach|consult|session/.test(n)) return 'coaching';
    if (/membership|victorypath|value builder|victory vip|\bvip\b|premium/.test(n)) return 'membership';
    if (/book|audiobook|running from miracles|lost art of value|rfm|loav/.test(n)) return 'book';
    if (/kit|white.?label|skill pack/.test(n)) return 'kit';
    return 'other';
  }
  function cleanItems(items) {
    return (items || []).filter(Boolean).map(function (it) {
      var name = String(it.item_name || it.name || it.item_id || 'Item').slice(0, 100);
      var out = {
        item_id: String(it.item_id || it.id || it.slug || name).slice(0, 100),
        item_name: name,
        price: Math.round((Number(it.price) || 0) * 100) / 100,
        quantity: Math.max(1, parseInt(it.quantity, 10) || 1),
        item_category: it.item_category || category(name)
      };
      return out;
    });
  }
  function itemsValue(items) {
    return Math.round(items.reduce(function (s, it) { return s + it.price * it.quantity; }, 0) * 100) / 100;
  }
  function metaContents(items) {
    return {
      content_type: 'product',
      content_ids: items.map(function (it) { return it.item_id; }),
      contents: items.map(function (it) { return { id: it.item_id, quantity: it.quantity, item_price: it.price }; }),
      num_items: items.reduce(function (n, it) { return n + it.quantity; }, 0)
    };
  }

  function viewItemList(listName, items) {
    items = cleanItems(items);
    if (!items.length) return;
    window.gtag('event', 'view_item_list', { item_list_name: String(listName || location.pathname).slice(0, 100), items: items });
  }
  function viewItem(items) {
    items = cleanItems([].concat(items));
    if (!items.length) return;
    window.gtag('event', 'view_item', { currency: 'USD', value: itemsValue(items), items: items });
    window.fbq('track', 'ViewContent', Object.assign({ value: itemsValue(items), currency: 'USD', content_name: items[0].item_name }, metaContents(items)));
  }
  function addToCart(items) {
    items = cleanItems([].concat(items));
    if (!items.length) return;
    window.gtag('event', 'add_to_cart', { currency: 'USD', value: itemsValue(items), items: items });
    window.fbq('track', 'AddToCart', Object.assign({ value: itemsValue(items), currency: 'USD' }, metaContents(items)));
  }
  var checkoutSent = 0;
  function beginCheckout(items) {
    if (Date.now() - checkoutSent < 3000) return; // one per click, even if two handlers see it
    checkoutSent = Date.now();
    items = cleanItems([].concat(items || []));
    var params = { currency: 'USD', value: itemsValue(items) };
    if (items.length) params.items = items;
    window.gtag('event', 'begin_checkout', params);
    window.fbq('track', 'InitiateCheckout', Object.assign({ value: params.value, currency: 'USD' }, items.length ? metaContents(items) : {}));
  }

  function purchase(opts) {
    opts = opts || {};
    var value = Number(opts.value) || 0;
    var currency = (opts.currency || 'USD').toUpperCase();
    var id = opts.transactionId || '';
    var items = cleanItems(opts.items);
    // one purchase event per Stripe session, even on page refresh
    if (id && ls('vtv_purchase_sent_' + id)) return;
    if (id) ls('vtv_purchase_sent_' + id, '1');
    window.fbq('track', 'Purchase', Object.assign({ value: value, currency: currency }, items.length ? metaContents(items) : {}), id ? { eventID: id } : undefined);
    var ga = { transaction_id: id, value: value, currency: currency };
    if (items.length) ga.items = items;
    window.gtag('event', 'purchase', ga);
    sendFirstParty('purchase', { meta: { value: value, currency: currency, transaction_id: id } });
  }

  // GA client id + session id from the _ga cookies (set only after consent). Carried to Stripe
  // Payment Links as client_reference_id ("ga_<cid>_s<sid>", the only characters Stripe allows),
  // so the webhook's server-side purchase joins the visitor's GA session and traffic source.
  function cookie(name) {
    var m = document.cookie.match(new RegExp('(?:^|; )' + name.replace(/[.$?*|{}()\[\]\\\/+^]/g, '\\$&') + '=([^;]*)'));
    return m ? decodeURIComponent(m[1]) : '';
  }
  function gaClientRef() {
    var ga = cookie('_ga').split('.');
    if (ga.length < 4) return '';
    var cid = ga[2] + '_' + ga[3];
    if (!/^\d+_\d+$/.test(cid)) return '';
    var sid = '';
    var gs = cookie('_ga_' + CONFIG.GA4_ID.replace(/^G-/, ''));
    var m = gs.match(/^GS1\.\d+\.(\d+)/) || gs.match(/^GS2\.\d+\.s(\d+)/);
    if (m) sid = '_s' + m[1];
    return 'ga_' + cid + sid;
  }

  // Name of the thing a link sells: data-vtv-item wins, else its label or text.
  function linkLabel(el) {
    return (el.getAttribute('data-vtv-item') || el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 100);
  }
  // A checkout button's text is often just "Buy now": then name it after the page it sits on.
  function productLabel(el) {
    var t = linkLabel(el);
    if (el.getAttribute('data-vtv-item')) return t;
    var plain = t.replace(/[$\u00b7\u2014\u2013|,:.\d-]+/g, ' ').replace(/\b(buy|now|get|it|the|upgrade|download|and|&|checkout|stripe|pay|order|here)\b/gi, ' ').trim();
    if (plain.length >= 4) return t;
    return (document.title || t || 'Checkout').split(/\s[|\u2014\u2013-]\s/)[0].trim().slice(0, 100);
  }
  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
    if (!el) return;
    var u;
    try { u = new URL(el.href, location.href); } catch (e) { return; }
    var host = u.hostname.replace(/^www\./, '');
    if (host === 'buy.stripe.com') {
      var label = productLabel(el);
      var price = parseFloat(el.getAttribute('data-vtv-price') || '') || 0;
      beginCheckout(label ? [{ item_id: u.pathname.slice(1, 40), item_name: label, price: price }] : []);
      var ref = consentState() === 'accepted' ? gaClientRef() : '';
      if (ref && !u.searchParams.has('client_reference_id')) {
        u.searchParams.set('client_reference_id', ref);
        el.href = u.toString();
      }
    } else if (/(^|\.)amazon\.[a-z.]+$|^amzn\.(to|com)$|^a\.co$/.test(host)) {
      window.gtag('event', 'amazon_click', { item_name: linkLabel(el) || '(unlabelled)', link_url: u.href.slice(0, 200), page_path: location.pathname });
    }
  }, true);

  // ---------- auto-detect leads from existing form submits ----------
  // A value can be a function of the JSON body, for shared routes that serve several forms.
  var LEAD_ENDPOINTS = {
    '/api/assessment': 'assessment',
    '/api/free-book-signup': 'free_book',
    '/api/webinar-register': 'webinar',
    '/api/giveaway-signup': function (body) { // e.g. source 'webinar-kit' -> 'webinar_kit'
      var src = body && typeof body.source === 'string' ? body.source.toLowerCase().replace(/[^a-z0-9]+/g, '_') : '';
      return src || 'giveaway';
    }
  };
  function leadSource(path, init) {
    var v = LEAD_ENDPOINTS[path];
    if (typeof v !== 'function') return v || null;
    var body = null;
    try { body = JSON.parse((init && init.body) || 'null'); } catch (e) {}
    return v(body);
  }
  // A follow-on request that is part of a lead already counted (the kit form's "also save my
  // webinar seat") sends X-VTV-Lead: skip, so one person is one Lead, not two.
  function skipsLead(init) {
    try { return new Headers((init && init.headers) || {}).get('X-VTV-Lead') === 'skip'; } catch (e) { return false; }
  }
  if (window.fetch) {
    var origFetch = window.fetch;
    window.fetch = function (input, init) {
      var url = typeof input === 'string' ? input : (input && input.url) || '';
      var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
      var path = '';
      try { path = new URL(url, location.href).pathname; } catch (e) {}
      var source = method === 'POST' && path && !skipsLead(init) ? leadSource(path, init) : null;
      var eventId = null;
      var args = arguments;
      // Same-origin string/URL requests only: tag them so the server's Conversions API event
      // shares this event id (never add custom headers cross-origin — that would force CORS preflight).
      if (source && typeof input === 'string' && consentState() === 'accepted') {
        var sameOrigin = false;
        try { sameOrigin = new URL(url, location.href).origin === location.origin; } catch (e) {}
        if (sameOrigin) {
          try {
            eventId = newEventId('lead_' + source);
            var h = new Headers((init && init.headers) || {});
            h.set('X-VTV-Event-Id', eventId);
            h.set('X-VTV-Consent', 'accepted');
            args = [input, Object.assign({}, init || {}, { headers: h })];
          } catch (e) { eventId = null; args = arguments; }
        }
      }
      var p = origFetch.apply(this, args);
      if (source) {
        p.then(function (res) {
          if (!res || !res.ok) return;
          res.clone().json().then(function (d) {
            lead(source, d && (d.contactId || d.contact_id || (d.contact && d.contact.id)) || null, eventId);
          }, function () { lead(source, null, eventId); });
        }, function () {});
      }
      return p;
    };
  }

  // ---------- carry ad source across to the assessment site ----------
  // localStorage isn't shared between valuetovictory.com and the assessment subdomain, so on any
  // other host, add the stored utm_* / fbclid / gclid to links that point at the assessment.
  function decorateLinks() {
    if (location.host === CONFIG.ASSESSMENT_HOST) return;
    var a = attribution();
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid'];
    if (!keys.some(function (k) { return a[k]; })) return;
    document.addEventListener('click', function (ev) {
      var el = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!el) return;
      try {
        var u = new URL(el.href, location.href);
        if (u.host !== CONFIG.ASSESSMENT_HOST) return;
        keys.forEach(function (k) { if (a[k] && !u.searchParams.has(k)) u.searchParams.set(k, a[k]); });
        el.href = u.toString();
      } catch (e) {}
    }, true);
  }

  // ---------- consent wiring ----------
  function onConsent(accepted) { if (accepted) loadTrackers(); }
  window.addEventListener('vtv:consent', function (e) { onConsent(e && e.detail && e.detail.accepted); });

  // Single-product pages: view_item on arrival (queued until consent, like every other event).
  // The main site's /books, /coaching, /memberships and /shop call vtvTrack.viewItemList from the cart code.
  var PAGE_ITEMS = {
    'assessment.valuetovictory.com/audiobook': { item_id: 'rfm-audiobook', item_name: 'Running From Miracles: Audiobook', price: 9.97, item_category: 'book' },
    'assessment.valuetovictory.com/loav-audiobook': { item_id: 'loav-audiobook', item_name: 'The Lost Art of Value: Audiobook', item_category: 'book' },
    'assessment.valuetovictory.com/white-label': { item_id: 'whitelabel-ai-starter', item_name: 'White-Label AI Starter Kit', price: 197, item_category: 'kit' }
  };
  var pageItem = PAGE_ITEMS[location.host + location.pathname.replace(/\.html$/, '').replace(/\/$/, '')];
  if (pageItem) viewItem(pageItem);

  captureAttribution();
  decorateLinks();
  // Directory listings arrive through /go/<directory> with utm_medium=directory. Once the
  // source is stored above, drop the tags from the address bar so visitors see a clean link.
  try {
    var sp = new URLSearchParams(location.search);
    if (sp.get('utm_medium') === 'directory' && window.history && history.replaceState) {
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach(function (k) { sp.delete(k); });
      var rest = sp.toString();
      history.replaceState(history.state, '', location.pathname + (rest ? '?' + rest : '') + location.hash);
    }
  } catch (e) {}
  var c = consentState();
  if (c === 'accepted') {
    loadTrackers();
  } else if (!c && !document.querySelector('script[src*="cookie-consent.js"]')) {
    // page doesn't include the banner yet — add it so the visitor can choose
    var cc = document.createElement('script');
    cc.src = '/cookie-consent.js'; cc.defer = true;
    document.addEventListener('DOMContentLoaded', function () { document.body.appendChild(cc); });
    if (document.readyState !== 'loading') document.body.appendChild(cc);
  }

  window.vtvTrack = {
    lead: lead, purchase: purchase, attribution: attribution, config: CONFIG,
    viewItemList: viewItemList, viewItem: viewItem, addToCart: addToCart, beginCheckout: beginCheckout,
    internal: isInternal
  };
})();
