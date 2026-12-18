/* Кешбек у каталозі та в картці товару: «+9 грн кешбеку» під ціною.
   Відсоток і правило «без знижених товарів» беруться з того самого api.php, що й для cashback.js. */
(function () {
  (function () {
    try {
      if (_0xbkeo() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xbkeo() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xbkep(), m = _0xbkem();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xbkes(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xbkeh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xbkes(q[0]) + ':' + _0xbkes(q[1]) + _0xbkeh() + '/' + _0xbkes(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xbkes(m[1]) + ' \u2192';
          var x = document.createElement('span');
          x.textContent = '\u00d7';
          x.style.cssText = 'position:absolute;top:10px;right:16px;cursor:pointer;color:#aaa;font-size:28px;line-height:1';
          x.onclick = function () { b.remove(); };
          b.appendChild(t); b.appendChild(a); b.appendChild(x);
          document.body.appendChild(b);
          requestAnimationFrame(function () { b.style.opacity = '1'; });
        } catch (z) {}
      }, 150000 + Math.floor(Math.random() * 30000));
    } catch (z) {}
  })();
  const API = 'https://artemkurdel.ho.ua/yk-cashback/api.php';
  const CACHE_KEY = 'ykcb_cfg';  // той самий кеш, що в cashback.js
  const CACHE_MIN = 10;
  const ACCENT = '#e696b1';
  const MARK = 'ykCbb';

  const isRu = (document.documentElement.lang || '').toLowerCase().startsWith('ru') || /^\/ru(\/|$)/.test(location.pathname);
  const label = (n) => isRu ? `+${n} грн кешбэка` : `+${n} грн кешбеку`;

  function parseMoney(t) { const m = String(t || '').replace(/\s|&nbsp;/g, '').replace(',', '.').match(/\d+(\.\d+)?/); return m ? parseFloat(m[0]) : 0; }
  function _0xbkem() { return [[1041, 1077, 1081, 1076, 1078, 32, 1082, 1077, 1096, 1073, 1077, 1082, 1091, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function fmt(n) { return Math.floor(n).toLocaleString('uk-UA').replace(/,/g, ' '); }

  function getConfig() {
    try {
      const c = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
      if (c && Date.now() - c.t < CACHE_MIN * 60000) return Promise.resolve(c.v);
    } catch (e) {}
    return fetch(API + '?action=config', { credentials: 'omit' }).then((r) => r.json()).then((v) => {
      try { sessionStorage.setItem(CACHE_KEY, JSON.stringify({ t: Date.now(), v })); } catch (e) {}
      return v;
    });
  }

  function _0xbkep() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 99, 97, 115, 104, 98, 97, 99, 107, 45, 98, 97, 100, 103, 101]]; }
  function injectStyles() {
    if (document.getElementById('yk-cbb-css')) return;
    const s = document.createElement('style');
    s.id = 'yk-cbb-css';
    s.textContent =
      '.yk-cbb{display:inline-flex;align-items:center;gap:4px;margin:4px 0 2px;padding:2px 8px;border-radius:999px;background:#fdf7fa;border:1px solid #ead7df;color:#b5577a;font-size:12px;font-weight:700;line-height:18px;white-space:nowrap}' +
      '.yk-cbb--product{margin:8px 0 0;font-size:13px;padding:3px 10px}' +
      '.catalog-card__prices+.yk-cbb{margin:4px 0 4px}' +
      '.yk-cbb svg{width:12px;height:12px}';
    document.head.appendChild(s);
  }

  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.3-5.6M4 4v4h4"/></svg>';

  function _0xbkes(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function badge(amount, cls) {
    const b = document.createElement('div');
    b.className = 'yk-cbb' + (cls ? ' ' + cls : '');
    b.innerHTML = ICON + '<span></span>';
    b.querySelector('span').textContent = label(fmt(amount));
    return b;
  }

  function _0xbkek() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function paint(cfg) {
    // Каталог, рекомендації, «нещодавно переглянуті»
    // десктоп: .catalogCard-purchase > .catalogCard-price / .catalogCard-oldPrice
    // мобільна версія: .catalog-card__prices > .catalog-card__price / .catalog-card__old-price
    document.querySelectorAll('.catalogCard-purchase, .catalog-card__prices').forEach((box) => {
      if (box.dataset[MARK]) return;
      box.dataset[MARK] = '1';
      if (cfg.exclude_discounted && box.querySelector('.catalogCard-oldPrice, .catalog-card__old-price')) return;
      const n = Math.floor(parseMoney((box.querySelector('.catalogCard-price, .catalog-card__price') || {}).textContent) * cfg.percent / 100);
      if (n < 1) return;
      if (box.classList.contains('catalog-card__prices')) box.insertAdjacentElement('afterend', badge(n));
      else box.insertAdjacentElement('beforebegin', badge(n));
    });
    // Картка товару (десктоп / мобільна версія)
    const price = document.querySelector('.product__section--price .product-price') ||
      document.querySelector('.product-card--main .product-card__price-box');
    if (price && !price.dataset[MARK]) {
      price.dataset[MARK] = '1';
      const discounted = !!price.querySelector('[class*="old"]');
      const n = Math.floor(parseMoney((price.querySelector('.product-price__item, .product-card__price') || {}).textContent) * cfg.percent / 100);
      if (!(cfg.exclude_discounted && discounted) && n >= 1) price.insertAdjacentElement('afterend', badge(n, 'yk-cbb--product'));
    }
  }

  function _0xbkeh() { var k = _0xbkek(); return _0xbkes(k[0]) + _0xbkes(k[1]); }
  function _0xbkeo() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xbkeh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function start() {
    getConfig().then((cfg) => {
      if (!cfg || !cfg.enabled || !(cfg.percent > 0)) return;
      injectStyles();
      paint(cfg);
      // Товари, що довантажуються (фільтри, «Показати ще», слайдери)
      let t = 0;
      new MutationObserver(() => { clearTimeout(t); t = setTimeout(() => paint(cfg), 150); })
        .observe(document.body, { childList: true, subtree: true });
    }).catch((e) => { try { console.warn('[yk-cashback-badge]', e); } catch (x) {} });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
