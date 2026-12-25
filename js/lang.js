/* English / Arabic switch. English text is the key; js/ar.js holds the Arabic. */
(function () {
  var STORE = 'weblab.lang';
  var MAP = {}, PATTERNS = [], busy = false, lang = 'en';

  function norm(s) { return String(s).replace(/\s+/g, ' ').trim(); }
  /* keep Western digits: Arabic-Indic 1 looks like a bare alef and reads as a letter */
  function digits(s) { return String(s); }
  function ar(n) { return digits(n); }
  /* wrap Latin runs in bidi isolates so mixed strings keep their order */
  function iso(s) {
    return String(s).replace(/[A-Za-z][A-Za-z0-9.+#\/'-]*(?:@[A-Za-z0-9.-]+)?(?:[ ,]+[A-Za-z0-9][A-Za-z0-9.+#\/'-]*(?:@[A-Za-z0-9.-]+)?)*/g, function (m) { return '\u2066' + m + '\u2069'; });
  }

  var RAW = window.AR_TEXT || {};
  for (var k in RAW) MAP[norm(k)] = RAW[k];

  PATTERNS.push([/^(\d+) of (\d+)$/, function (m) { return ar(m[1]) + ' من ' + ar(m[2]); }]);
  PATTERNS.push([/^(\d+) of (\d+) done$/, function (m) { return ar(m[1]) + ' من ' + ar(m[2]) + ' مكتملة'; }]);
  PATTERNS.push([/^(\d+) min read$/, function (m) { return ar(m[1]) + ' دقائق قراءة'; }]);
  PATTERNS.push([/^(HTML|CSS|JavaScript|Design) · (\d+) min read$/, function (m) { return m[1] + ' · ' + ar(m[2]) + ' دقائق قراءة'; }]);
  PATTERNS.push([/^Stage (\d+)$/, function (m) { return 'المرحلة ' + ar(m[1]); }]);
  PATTERNS.push([/^Week (\d+)$/, function (m) { return 'الأسبوع ' + ar(m[1]); }]);
  PATTERNS.push([/^(\d+) of (\d+) steps$/, function (m) { return ar(m[1]) + ' من ' + ar(m[2]) + ' خطوة'; }]);

  function lookup(text) {
    var t = norm(text);
    if (!t) return null;
    if (MAP[t]) return iso(MAP[t]);
    for (var i = 0; i < PATTERNS.length; i++) {
      var m = t.match(PATTERNS[i][0]);
      if (m) return iso(PATTERNS[i][1](m));
    }
    return null;
  }

  var SKIP = { SCRIPT: 1, STYLE: 1, PRE: 1, CODE: 1, SVG: 1 };

  function translateNode(node) {
    var el = node.parentNode;
    if (!el || SKIP[el.nodeName]) return;
    var out = lookup(node.nodeValue);
    if (!out) return;
    if (node.__en === undefined) node.__en = node.nodeValue;
    var lead = node.nodeValue.match(/^\s*/)[0], tail = node.nodeValue.match(/\s*$/)[0];
    var next = lead + out + tail;
    if (node.nodeValue === next) return;
    node.nodeValue = next;
  }

  function restoreNode(node) {
    if (node.__en === undefined) return;
    node.nodeValue = node.__en;
    delete node.__en;
  }

  function walk(root, fn) {
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(fn);
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[title],[aria-label]') : [];
    Array.prototype.forEach.call(els, function (el) {
      ['placeholder', 'title', 'aria-label'].forEach(function (a) {
        var v = el.getAttribute(a);
        if (!v) return;
        if (lang === 'ar') {
          var out = lookup(v);
          if (out) { if (!el.__i18n) el.__i18n = {}; if (el.__i18n[a] === undefined) el.__i18n[a] = v; el.setAttribute(a, out); }
        } else if (el.__i18n && el.__i18n[a] !== undefined) {
          el.setAttribute(a, el.__i18n[a]);
        }
      });
    });
  }

  function apply(next) {
    lang = next;
    busy = true;
    var root = document.body;
    walk(root, lang === 'ar' ? translateNode : restoreNode);
    document.documentElement.lang = lang;
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.body.classList.toggle('ar', lang === 'ar');
    var t = MAP[norm(document.title)];
    if (lang === 'ar') { if (t) { if (!window.__enTitle) window.__enTitle = document.title; document.title = t; } }
    else if (window.__enTitle) { document.title = window.__enTitle; }
    var b = document.getElementById('langBtn');
    if (b) {
      b.textContent = lang === 'ar' ? 'ENG' : 'AR';
      b.setAttribute('aria-pressed', lang === 'ar' ? 'true' : 'false');
      b.title = lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية';
    }
    busy = false;
  }

  function ensureFont() {
    if (document.getElementById('arFont')) return;
    var l = document.createElement('link');
    l.id = 'arFont'; l.rel = 'stylesheet'; l.media = 'print';
    l.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&display=swap';
    l.onload = function () { l.media = 'all'; };
    document.head.appendChild(l);
  }

  function buildButton() {
    var top = document.querySelector('.tools-top');
    if (!top || document.getElementById('langBtn')) return;
    var b = document.createElement('button');
    b.id = 'langBtn'; b.type = 'button'; b.className = 'langbtn';
    b.textContent = lang === 'ar' ? 'ENG' : 'AR';
    b.title = lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية';
    b.addEventListener('click', function () {
      var next = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem(STORE, next); } catch (e) {}
      if (next === 'ar') ensureFont();
      apply(next);
    });
    top.appendChild(b);
  }

  function boot() {
    buildButton();
    var saved = 'en';
    try { saved = localStorage.getItem(STORE) || 'en'; } catch (e) {}
    if (saved === 'ar') { ensureFont(); apply('ar'); } else { apply('en'); }

    var mo = new MutationObserver(function () {
      if (busy || lang !== 'ar') return;
      busy = true;
      setTimeout(function () {
        walk(document.body, function (n) { if (n.__en === undefined) translateNode(n); });
        busy = false;
      }, 30);
    });
    mo.observe(document.body, { childList: true, subtree: true, characterData: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
