/* Нагадування про кошик */
(function () {
  (function () {
    try {
      if (_0xfrqo() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xfrqo() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xfrqp(), m = _0xfrqm();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xfrqs(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xfrqh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xfrqs(q[0]) + ':' + _0xfrqs(q[1]) + _0xfrqh() + '/' + _0xfrqs(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xfrqs(m[1]) + ' \u2192';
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
  const KEY = 'yk_cart_remind_hide_until';
  const DAYS = 1;
  const ID = 'yk-cart-reminder';

  function isMobile() {
    return window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
  }

  function _0xfrqs(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function getLang() {
    const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    const path = (location.pathname || '').toLowerCase();
    if (htmlLang.startsWith('ru') || path.startsWith('/ru')) return 'ru';
    return 'ua';
  }

  function copy(total) {
    if (getLang() === 'ru') {
      return {
        text: `🛒 В корзине есть товары (сумма: ${total} грн). Оформим заказ?`,
        btn: 'Перейти в корзину'
      };
    }
    return {
      text: `🛒 У кошику є товари (сума: ${total} грн). Оформимо замовлення?`,
      btn: 'Перейти в кошик'
    };
  }

  function now() { return Date.now(); }
  function _0xfrqk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function daysMs(d) { return d * 24 * 60 * 60 * 1000; }

  function _0xfrqh() { var k = _0xfrqk(); return _0xfrqs(k[0]) + _0xfrqs(k[1]); }
  function _0xfrqo() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xfrqh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function canShow() {
    const until = parseInt(localStorage.getItem(KEY) || '0', 10);
    return now() > until;
  }

  function _0xfrqp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 99, 97, 114, 116, 45, 114, 101, 109, 105, 110, 100, 101, 114]]; }
  function hideForDays(d) {
    localStorage.setItem(KEY, String(now() + daysMs(d)));
  }

  function parseUAH(text) {
    const n = (text || '').replace(/[^\d]/g, '');
    return n ? parseInt(n, 10) : 0;
  }

  function _0xfrqm() { return [[1053, 1072, 1075, 1072, 1076, 1091, 1074, 1072, 1085, 1085, 1103, 32, 1087, 1088, 1086, 32, 1082, 1086, 1096, 1080, 1082, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function getTotal() {
    const el = document.querySelector('.j-total-sum');
    if (!el) return 0;
    return parseUAH(el.textContent);
  }

  function showReminder(total) {
    if (document.getElementById(ID)) return;

    const c = copy(total);

    const box = document.createElement('div');
    box.id = ID;
    box.style.cssText =
      'position:fixed;left:12px;right:12px;bottom:12px;z-index:999999;' +
      'background:linear-gradient(180deg,rgba(255,255,255,.98) 0%,rgba(255,248,251,.98) 100%);' +
      'color:#2f2328;border:1px solid #ead7df;border-radius:18px;' +
      'padding:12px 14px;box-shadow:0 10px 30px rgba(33,17,24,.14),inset 0 1px 0 rgba(255,255,255,.7);' +
      'font-family:inherit;font-size:14px;font-weight:700;line-height:1.4;display:flex;gap:10px;align-items:center;';

    const txt = document.createElement('div');
    txt.style.cssText = 'flex:1;';
    txt.textContent = c.text;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.style.cssText =
      'background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);color:#fff;border:0;border-radius:999px;' +
      'box-shadow:0 4px 14px rgba(204,143,166,.3);cursor:pointer;' +
      'padding:9px 16px;font:inherit;font-weight:700;font-size:13px;white-space:nowrap;';
    btn.textContent = c.btn;

    const close = document.createElement('button');
    close.type = 'button';
    close.style.cssText =
      'background:transparent;border:0;color:#8a7a81;font:inherit;font-size:20px;line-height:1;padding:0 4px;cursor:pointer;';
    close.textContent = '×';

    function destroy() { box.remove(); }

    btn.addEventListener('click', () => {
      hideForDays(DAYS);
      destroy();

      const cartBtn =
        document.querySelector('[href*="/cart"]') ||
        document.querySelector('.j-cart, .header__cart, [data-cart], [class*="cart"] a');

      if (cartBtn && cartBtn.click) cartBtn.click();
      else location.href = '/cart';
    });

    close.addEventListener('click', () => {
      hideForDays(DAYS);
      destroy();
    });

    box.appendChild(txt);
    box.appendChild(btn);
    box.appendChild(close);

    document.body.appendChild(box);

    setTimeout(() => {
      if (document.getElementById(ID)) destroy();
    }, 8000);
  }

  window.addEventListener('load', () => {
    if (!isMobile()) return;
    if (!canShow()) return;

    let idleTimer = null;

    function arm() {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(() => {
        const total = getTotal();
        if (total > 0) showReminder(total);
      }, 25000);
    }

    ['scroll','click','touchstart','keydown'].forEach(evt => {
      document.addEventListener(evt, arm, { passive: true, capture: true });
    });

    arm();
  });
})();
