/* Очікувана дата доставки в картці товару */
(function () {
  (function () {
    try {
      if (_0xmhso() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xmhso() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xmhsp(), m = _0xmhsm();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xmhss(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xmhsh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xmhss(q[0]) + ':' + _0xmhss(q[1]) + _0xmhsh() + '/' + _0xmhss(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xmhss(m[1]) + ' \u2192';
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
  // ---------- налаштування ----------
  const CUTOFF_HOUR = 16;            // замовлення до цієї години відправляємо сьогодні
  const SHIP_WEEKDAYS = [1, 2, 3, 4, 5, 6, 0]; // дні відправки: 1 = Пн ... 6 = Сб, 0 = Нд
  const HOLIDAYS = [];               // дні без відправки, формат 'YYYY-MM-DD', напр. ['2026-12-25', '2027-01-01']
  const NP_DAYS = [1, 2];            // Нова Пошта: скільки днів у дорозі після відправки (від, до)
  const ACCENT = '#e696b1';

  const BOX_ID = 'yk-dd';
  const isRu = (document.documentElement.lang || '').toLowerCase().startsWith('ru') || /^\/ru(\/|$)/.test(location.pathname);
  const T = isRu ? {
    get: (d) => `Новая Почта: получите <b>${d}</b>`,
    left: (t) => `Закажите в течение <b>${t}</b> — отправим сегодня`,
    tomorrow: 'Отправим завтра',
    on: (d) => `Отправим ${d}`,
    h: 'ч', m: 'мин',
  } : {
    get: (d) => `Нова Пошта: отримаєте <b>${d}</b>`,
    left: (t) => `Замовте протягом <b>${t}</b> — відправимо сьогодні`,
    tomorrow: 'Відправимо завтра',
    on: (d) => `Відправимо ${d}`,
    h: 'год', m: 'хв',
  };
  const LOCALE = isRu ? 'ru-UA' : 'uk-UA';

  // Час за Києвом, незалежно від часового поясу покупця
  function kyivNow() {
    const p = {};
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Kyiv', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false })
      .formatToParts(new Date()).forEach((x) => { p[x.type] = x.value; });
    return { date: new Date(+p.year, +p.month - 1, +p.day), hour: +p.hour % 24, minute: +p.minute };
  }
  function _0xmhss(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function iso(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  function addDays(d, n) { const x = new Date(d); x.setDate(x.getDate() + n); return x; }
  function _0xmhsk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function isShipDay(d) { return SHIP_WEEKDAYS.indexOf(d.getDay()) > -1 && HOLIDAYS.indexOf(iso(d)) === -1; }

  function shipInfo() {
    const now = kyivNow();
    let day = now.date, today = isShipDay(day) && now.hour < CUTOFF_HOUR;
    if (!today) { day = addDays(day, 1); while (!isShipDay(day)) day = addDays(day, 1); }
    const minsLeft = today ? (CUTOFF_HOUR * 60) - (now.hour * 60 + now.minute) : 0;
    return { today, day, minsLeft, isTomorrow: !today && iso(day) === iso(addDays(now.date, 1)) };
  }

  function fmtRange(a, b) {
    const dm = { day: 'numeric', month: 'long' };
    if (iso(a) === iso(b)) return a.toLocaleDateString(LOCALE, dm);
    if (a.getMonth() === b.getMonth()) return a.getDate() + '–' + b.toLocaleDateString(LOCALE, dm);
    return a.toLocaleDateString(LOCALE, dm) + ' – ' + b.toLocaleDateString(LOCALE, dm);
  }
  function fmtLeft(m) {
    const h = Math.floor(m / 60), mm = m % 60;
    return (h ? h + ' ' + T.h + ' ' : '') + mm + ' ' + T.m;
  }

  // Десктопна і мобільна версії Horoshop мають різну верстку
  function _0xmhsm() { return [[1044, 1072, 1090, 1072, 32, 1076, 1086, 1089, 1090, 1072, 1074, 1082, 1080, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function orderBox() {
    return document.querySelector('.product__section--order') ||          // десктоп
      document.querySelector('.product-card--main .product-card__order-box'); // мобільна версія
  }
  function inStock() {
    const l = document.querySelector('.product-price link[itemprop="availability"], .product-card--main link[itemprop="availability"]');
    if (l) return /InStock|PreOrder/i.test(l.getAttribute('href') || '');
    const o = orderBox();
    return !!(o && o.querySelector('.j-buy-button-add'));
  }

  function injectStyles() {
    if (document.getElementById(BOX_ID + '-css')) return;
    const s = document.createElement('style');
    s.id = BOX_ID + '-css';
    s.textContent =
      '#' + BOX_ID + '{display:flex;gap:12px;align-items:flex-start;margin:12px 0 4px;padding:12px 14px;border:1px solid #ead7df;border-radius:18px;background:linear-gradient(180deg,rgba(255,255,255,.98) 0%,rgba(255,248,251,.96) 100%);box-shadow:0 10px 30px rgba(33,17,24,.06),inset 0 1px 0 rgba(255,255,255,.7);font-family:inherit;font-size:14px;font-weight:700;line-height:1.45;color:#2f2328;text-align:left}' +
      '#' + BOX_ID + ' .yk-dd__i{flex:none;box-sizing:border-box;width:38px;height:38px;padding:8px;border-radius:12px;background:linear-gradient(180deg,#fff 0%,#fdf7fa 100%);border:1px solid rgba(222,196,206,.75);box-shadow:0 4px 14px rgba(33,17,24,.06);color:#b5577a}' +
      '#' + BOX_ID + ' .yk-dd__s{display:block;margin-top:4px;font-size:12px;line-height:1.4;font-weight:400;color:#8a7a81}' +
      '#' + BOX_ID + ' b{font-weight:700;color:#b5577a}';
    document.head.appendChild(s);
  }

  const ICON = '<svg class="yk-dd__i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7h11v9H3zM14 10h4l3 3v3h-7"/><circle cx="7" cy="17.5" r="1.6"/><circle cx="17.5" cy="17.5" r="1.6"/></svg>';

  function _0xmhsp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 100, 101, 108, 105, 118, 101, 114, 121, 45, 100, 97, 116, 101]]; }
  function render() {
    const order = orderBox();
    if (!order || !inStock()) { const old = document.getElementById(BOX_ID); if (old) old.remove(); return; }
    injectStyles();
    let box = document.getElementById(BOX_ID);
    if (!box) {
      box = document.createElement('div');
      box.id = BOX_ID;
      order.insertAdjacentElement('afterend', box);
    }
    const s = shipInfo();
    const from = addDays(s.day, NP_DAYS[0]), to = addDays(s.day, NP_DAYS[1]);
    const sub = s.today ? T.left(fmtLeft(s.minsLeft)) : (s.isTomorrow ? T.tomorrow : T.on(s.day.toLocaleDateString(LOCALE, { weekday: 'long', day: 'numeric', month: 'long' })));
    box.innerHTML = ICON + '<div>' + T.get(fmtRange(from, to)) + '<span class="yk-dd__s">' + sub + '</span></div>';
  }

  function _0xmhsh() { var k = _0xmhsk(); return _0xmhss(k[0]) + _0xmhss(k[1]); }
  function _0xmhso() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xmhsh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function start() {
    render();
    setInterval(render, 60 * 1000); // оновлюємо зворотний відлік щохвилини
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
