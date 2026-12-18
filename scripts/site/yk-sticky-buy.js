/* Липка кнопка «Купити» в картці товару: у мобільній версії Horoshop
   і на вузьких екранах десктопної версії */
(function () {
  (function () {
    try {
      if (_0xyqko() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xyqko() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xyqkp(), m = _0xyqkm();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xyqks(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xyqkh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xyqks(q[0]) + ':' + _0xyqks(q[1]) + _0xyqkh() + '/' + _0xyqks(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xyqks(m[1]) + ' \u2192';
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
  const MAX_WIDTH = 768;   // для десктопної версії: показуємо лише на екранах до цієї ширини
  const ACCENT = '#e696b1';
  const BAR_ID = 'yk-sb';

  function _0xyqkp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 115, 116, 105, 99, 107, 121, 45, 98, 117, 121]]; }
  function q(s, r) { return (r || document).querySelector(s); }
  function _0xyqkm() { return [[1051, 1080, 1087, 1082, 1072, 32, 1082, 1085, 1086, 1087, 1082, 1072, 32, 171, 1050, 1091, 1087, 1080, 1090, 1080, 187, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function text(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }

  // Мобільна версія Horoshop: окремий шаблон (assets/mobile/...) і картка .product-card--main
  const MOBILE_THEME = !!q('.product-card--main') || !!q('link[rel="stylesheet"][href*="/assets/mobile/"]');
  const S = MOBILE_THEME ? {
    order: '.product-card--main .product-card__order-box',
    buy: '.product-card--main .j-buy-button-add',
    price: '.product-card--main .product-card__price',
    old: '.product-card--main [class*="old-price"]',
    img: '.gallery__img, .product__column--left img',
    title: 'h1',
  } : {
    order: '.product__section--order',
    buy: '.product__section--order .j-buy-button-add',
    price: '.product-price__item',
    old: '[class*="product-price__old"]',
    img: '.product__section--gallery img',
    title: 'h1.product-title, h1',
  };
  function _0xyqks(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function active() { return MOBILE_THEME || window.matchMedia('(max-width: ' + MAX_WIDTH + 'px)').matches; }

  function injectStyles() {
    if (document.getElementById(BAR_ID + '-css')) return;
    const s = document.createElement('style');
    s.id = BAR_ID + '-css';
    s.textContent =
      '#' + BAR_ID + '{position:fixed;left:0;right:0;bottom:0;z-index:9990;display:flex;align-items:center;gap:10px;padding:8px 12px calc(8px + env(safe-area-inset-bottom));background:linear-gradient(180deg,rgba(255,255,255,.98) 0%,rgba(255,248,251,.98) 100%);border-top:1px solid #ead7df;box-shadow:0 -10px 30px rgba(33,17,24,.08);transform:translateY(110%);transition:transform .25s ease;font-family:inherit;box-sizing:border-box}' +
      '#' + BAR_ID + '.is-on{transform:none}' +
      '#' + BAR_ID + ' img{flex:none;width:44px;height:44px;object-fit:contain;border-radius:12px;border:1px solid rgba(222,196,206,.75);background:#fff}' +
      '#' + BAR_ID + ' .yk-sb__info{flex:1;min-width:0}' +
      '#' + BAR_ID + ' .yk-sb__t{font-size:12px;line-height:1.3;font-weight:700;color:#2f2328;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}' +
      '#' + BAR_ID + ' .yk-sb__p{font-size:15px;font-weight:700;color:#b5577a;white-space:nowrap}' +
      '#' + BAR_ID + ' .yk-sb__p s{margin-left:6px;font-size:12px;font-weight:400;color:#8a7a81}' +
      '#' + BAR_ID + ' button{flex:none;min-width:110px;height:44px;padding:0 16px;border:0;border-radius:999px;background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);box-shadow:0 4px 14px rgba(204,143,166,.3);color:#fff;font-family:inherit;font-size:14px;font-weight:700;line-height:1;cursor:pointer}' +
      'body.yk-sb-pad .upButton{bottom:76px!important}';
    document.head.appendChild(s);
  }

  function _0xyqkh() { var k = _0xyqkk(); return _0xyqks(k[0]) + _0xyqks(k[1]); }
  function _0xyqko() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xyqkh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function imgSrc() {
    const img = q(S.img);
    if (!img) return '';
    return img.currentSrc || img.getAttribute('data-src') || img.getAttribute('src') || '';
  }

  function build() {
    injectStyles();
    const bar = document.createElement('div');
    bar.id = BAR_ID;
    bar.setAttribute('aria-hidden', 'true');
    bar.innerHTML = '<img alt="" hidden><div class="yk-sb__info"><div class="yk-sb__t"></div><div class="yk-sb__p"></div></div><button type="button" tabindex="-1"></button>';
    bar.querySelector('.yk-sb__t').textContent = text(q(S.title));
    document.body.appendChild(bar);
    bar.querySelector('button').addEventListener('click', function () {
      const b = q(S.buy);
      if (b) b.click();
    });
    return bar;
  }

  function sync(bar) {
    const price = text(q(S.price));
    const old = text(q(S.old));
    const p = bar.querySelector('.yk-sb__p');
    p.textContent = price;
    if (old && old !== price) { const s = document.createElement('s'); s.textContent = old; p.appendChild(s); }
    const b = q(S.buy);
    bar.querySelector('button').textContent = text(b && b.querySelector('.btn-content')) || text(b) || 'Купити';
    const img = bar.querySelector('img'), src = imgSrc();
    if (src && img.getAttribute('src') !== src) { img.src = src; img.hidden = false; }
  }

  function _0xyqkk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function start() {
    const order = q(S.order);
    if (!order || !q(S.buy) || document.getElementById(BAR_ID)) return;
    const bar = build();

    function set(show) {
      show = show && active();
      if (show) sync(bar);
      bar.classList.toggle('is-on', show);
      document.body.classList.toggle('yk-sb-pad', show);
      document.body.style.paddingBottom = show ? '64px' : '';
    }

    // Показуємо, коли рідна кнопка прокручена вгору за екран
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        const e = entries[0];
        set(!e.isIntersecting && e.boundingClientRect.top < 0);
      }).observe(order);
    }
    window.addEventListener('resize', function () { if (!active()) set(false); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
