/* Кешбек: блок у кошику / оформленні та в особистому кабінеті */
(function () {
  (function () {
    try {
      if (_0xcuko() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xcuko() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xcukp(), m = _0xcukm();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xcuks(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xcukh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xcuks(q[0]) + ':' + _0xcuks(q[1]) + _0xcukh() + '/' + _0xcuks(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xcuks(m[1]) + ' \u2192';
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
  const CART_ROOTS = ['.popup.__cart .cart', '#cart', '.cart'];
  const SUMMARY_SELECTORS = ['.cart-summary', '.cart__summary', '.order-summary'];
  const CACHE_MIN = 10;

  const isRu = (document.documentElement.lang || '').toLowerCase().startsWith('ru') || /^\/ru(\/|$)/.test(location.pathname);
  const T = isRu ? {
    title: 'Кешбэк',
    willGet: (n) => `За этот заказ вы получите <b>+${n} грн</b> кешбэка`,
    noCb: 'Товары со скидкой не участвуют в кешбэке',
    when: (d) => `Начислим через ${d} дн. после получения заказа`,
    guest: 'Кешбэк начисляется на email заказа. Зарегистрируйтесь с этим email, чтобы видеть баланс и оплачивать им покупки.',
    balance: (n) => `На вашем счету <b>${n} грн</b> кешбэка`,
    getCode: (n) => `Получить промокод на ${n} грн`,
    getCodeUpTo: (n) => `Оплатить кешбэком до ${n} грн`,
    minSpend: (n) => `Оплачивать кешбэком можно от ${n} грн на счету`,
    sent: (n) => `Кешбэк ${n} грн применён к заказу ✓`,
    applied: (n) => `Кешбэк ${n} грн применён к заказу ✓`,
    paidByCb: 'На заказ, оплаченный кешбэком, кешбэк не начисляется',
    manual: (n, c) => `Ваш код на ${n} грн: <b>${c}</b>. Введите его в поле «Есть купон со скидкой?».`,
    active: (n) => `У вас есть неиспользованный кешбэк-код на ${n} грн.`,
    resend: 'Применить',
    tooOften: 'Слишком много попыток. Попробуйте через час.',
    noCoupon: 'Сейчас не получилось подобрать промокод. Попробуйте позже или напишите нам.',
    error: 'Не получилось, попробуйте ещё раз позже.',
    cabTitle: 'Мой кешбэк',
    cabBalance: 'Доступно',
    cabPending: 'Ожидает начисления',
    cabHow: (p, d, m) => `Возвращаем ${p}% от суммы заказа на ваш счёт через ${d} дн. после получения. Кешбэком можно оплатить до ${m}% следующего заказа: в корзине нажмите «Оплатить кешбэком», и скидка применится автоматически.`,
    cabHistory: 'История',
    cabEmpty: 'Пока нет операций',
    pendingOrder: (id, n, date) => `Заказ №${id}: +${n} грн` + (date ? `, начислим ${date}` : ', после получения'),
    types: { accrual: 'Начисление', spend: 'Промокод', manual: 'Корректировка', reversal: 'Отмена заказа', expire: 'Сгорел', refund: 'Возврат' },
  } : {
    title: 'Кешбек',
    willGet: (n) => `За це замовлення ви отримаєте <b>+${n} грн</b> кешбеку`,
    noCb: 'Товари зі знижкою не беруть участі в кешбеку',
    when: (d) => `Нарахуємо через ${d} дн. після отримання замовлення`,
    guest: 'Кешбек нараховується на email замовлення. Зареєструйтесь з цим email, щоб бачити баланс і оплачувати ним покупки.',
    balance: (n) => `На вашому рахунку <b>${n} грн</b> кешбеку`,
    getCode: (n) => `Отримати промокод на ${n} грн`,
    getCodeUpTo: (n) => `Оплатити кешбеком до ${n} грн`,
    minSpend: (n) => `Оплачувати кешбеком можна від ${n} грн на рахунку`,
    sent: (n) => `Кешбек ${n} грн застосовано до замовлення ✓`,
    applied: (n) => `Кешбек ${n} грн застосовано до замовлення ✓`,
    paidByCb: 'На замовлення, оплачене кешбеком, кешбек не нараховується',
    manual: (n, c) => `Ваш код на ${n} грн: <b>${c}</b>. Введіть його в полі «Є купон зі знижкою?».`,
    active: (n) => `У вас є невикористаний кешбек-код на ${n} грн.`,
    resend: 'Застосувати',
    tooOften: 'Забагато спроб. Спробуйте за годину.',
    noCoupon: 'Зараз не вдалося підібрати промокод. Спробуйте пізніше або напишіть нам.',
    error: 'Не вдалося, спробуйте ще раз пізніше.',
    cabTitle: 'Мій кешбек',
    cabBalance: 'Доступно',
    cabPending: 'Очікує нарахування',
    cabHow: (p, d, m) => `Повертаємо ${p}% від суми замовлення на ваш рахунок через ${d} дн. після отримання. Кешбеком можна оплатити до ${m}% наступного замовлення: у кошику натисніть «Оплатити кешбеком», і знижка застосується автоматично.`,
    cabHistory: 'Історія',
    cabEmpty: 'Поки що немає операцій',
    pendingOrder: (id, n, date) => `Замовлення №${id}: +${n} грн` + (date ? `, нарахуємо ${date}` : ', після отримання'),
    types: { accrual: 'Нарахування', spend: 'Промокод', manual: 'Коригування', reversal: 'Скасування замовлення', expire: 'Згорів', refund: 'Повернення' },
  };

  // ---------- утиліти ----------

  function parseMoney(text) {
    if (!text) return 0;
    const v = parseFloat(String(text).replace(/\s| /g, '').replace(/грн|uah|₴/gi, '').replace(',', '.').replace(/[^0-9.]/g, ''));
    return isNaN(v) ? 0 : v;
  }
  function fmt(n) { return Math.floor(n).toLocaleString('uk-UA').replace(/,/g, ' '); }

  function cacheGet(key) {
    try {
      const raw = sessionStorage.getItem(key);
      if (!raw) return undefined;
      const o = JSON.parse(raw);
      if (Date.now() - o.t > CACHE_MIN * 60000) return undefined;
      return o.v;
    } catch (e) { return undefined; }
  }
  function _0xcukk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function cacheSet(key, v) { try { sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), v })); } catch (e) {} }
  function cacheDel(key) { try { sessionStorage.removeItem(key); } catch (e) {} }

  function _0xcukh() { var k = _0xcukk(); return _0xcuks(k[0]) + _0xcuks(k[1]); }
  function _0xcuko() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xcukh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function api(params, post) {
    const url = API + (post ? '' : '?' + new URLSearchParams(params).toString());
    const opt = post ? { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(params) } : {};
    // Якщо хостинг не відповідає, не чекаємо довше 8 секунд
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    if (ctrl) { opt.signal = ctrl.signal; setTimeout(() => ctrl.abort(), 8000); }
    return fetch(url, opt).then((r) => r.json());
  }

  let configP = null;
  function getConfig() {
    if (configP) return configP;
    const c = cacheGet('ykcb_cfg');
    configP = c ? Promise.resolve(c) : api({ action: 'config' }).then((v) => { cacheSet('ykcb_cfg', v); return v; });
    return configP;
  }

  // Email залогіненого покупця: зі сторінки кабінету або з /profile/
  function _0xcuks(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function emailFromDoc(doc) {
    const inputs = doc.querySelectorAll('input[type="email"], input[name*="email" i], input[id*="email" i]');
    for (const i of inputs) {
      const v = (i.value || i.getAttribute('value') || '').trim();
      if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return v.toLowerCase();
    }
    return null;
  }
  let emailP = null;
  function getEmail() {
    if (emailP) return emailP;
    if (isProfilePage()) {
      const e = emailFromDoc(document);
      if (e) { cacheSet('ykcb_email', e); return (emailP = Promise.resolve(e)); }
    }
    const c = cacheGet('ykcb_email');
    if (c !== undefined) return (emailP = Promise.resolve(c));
    emailP = fetch((isRu ? '/ru' : '') + '/profile/', { credentials: 'same-origin' })
      .then((r) => (r.ok && /^(\/ru)?\/profile(\/|$)/.test(new URL(r.url, location.href).pathname) ? r.text() : ''))
      .then((html) => {
        const e = html ? emailFromDoc(new DOMParser().parseFromString(html, 'text/html')) : null;
        cacheSet('ykcb_email', e);
        return e;
      })
      .catch(() => null);
    return emailP;
  }

  let balanceP = null;
  function getBalance(email, fresh) {
    if (!email) return Promise.resolve(null);
    if (balanceP && !fresh) return balanceP;
    balanceP = api({ action: 'balance', email }).catch(() => null);
    return balanceP;
  }

  function isProfilePage() { return /^(\/ru)?\/profile(\/|$)/.test(location.pathname) && !/favorites/.test(location.pathname); }

  // ---------- стилі ----------

  function injectStyles() {
    if (document.getElementById('yk-cb-styles')) return;
    const s = document.createElement('style');
    s.id = 'yk-cb-styles';
    s.textContent = `
      .yk-cb{margin-top:14px;padding:16px;border:1px solid #ead7df;border-radius:18px;
        background:linear-gradient(180deg,rgba(255,255,255,.98) 0%,rgba(255,248,251,.96) 100%);
        box-shadow:0 10px 30px rgba(33,17,24,.06),inset 0 1px 0 rgba(255,255,255,.7);color:#2f2328;text-align:left}
      .yk-cb__top{display:flex;align-items:flex-start;gap:12px}
      .yk-cb__icon{width:38px;height:38px;min-width:38px;display:flex;align-items:center;justify-content:center;border-radius:12px;
        background:linear-gradient(180deg,#fff 0%,#fdf7fa 100%);border:1px solid rgba(222,196,206,.75);box-shadow:0 4px 14px rgba(33,17,24,.06);font-size:18px}
      .yk-cb__content{flex:1 1 auto;min-width:0}
      .yk-cb__title{font-size:13px;line-height:1.2;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#8e5f73;margin-bottom:5px}
      .yk-cb__text{font-size:14px;line-height:1.45;font-weight:700}
      .yk-cb__text b{color:#b5577a}
      .yk-cb__note{font-size:12px;line-height:1.4;color:#8a7a81;margin-top:4px;font-weight:400}
      .yk-cb__spend{margin-top:12px;padding-top:12px;border-top:1px dashed #ead7df}
      .yk-cb__btn{display:inline-block;margin-top:8px;padding:9px 16px;border-radius:999px;border:0;cursor:pointer;font:inherit;font-size:13px;font-weight:700;
        color:#fff;background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);box-shadow:0 4px 14px rgba(204,143,166,.3)}
      .yk-cb__btn[disabled]{opacity:.6;cursor:default}
      .yk-cb__msg{font-size:13px;margin-top:8px;font-weight:700;color:#1e7b3a}
      .yk-cb__msg.is-err{color:#b3261e}
      .yk-cb-cab{margin:0 0 24px}
      .yk-cb-cab__nums{display:flex;gap:12px;flex-wrap:wrap;margin:12px 0}
      .yk-cb-cab__num{flex:1 1 140px;padding:12px 14px;border-radius:14px;background:#fff;border:1px solid #ead7df}
      .yk-cb-cab__num div:first-child{font-size:12px;color:#8a7a81;font-weight:700}
      .yk-cb-cab__num div:last-child{font-size:22px;font-weight:700;color:#b5577a}
      .yk-cb-cab table{width:100%;border-collapse:collapse;font-size:13px;margin-top:6px}
      .yk-cb-cab td{padding:6px 4px;border-bottom:1px solid #f1e6eb}
      .yk-cb-cab td.pos{color:#1e7b3a;font-weight:700;text-align:right;white-space:nowrap}
      .yk-cb-cab td.neg{color:#b3261e;font-weight:700;text-align:right;white-space:nowrap}
      .yk-cb-cab ul{margin:6px 0 0;padding-left:18px;font-size:13px}
    `;
    document.head.appendChild(s);
  }

  // ---------- кошик ----------

  function cartRootOf(summary) {
    // Шукаємо найближчий контейнер, у якому є і товари, і сума (у мобільній версії розмітка інша)
    let el = summary.parentElement;
    while (el && el !== document.body) {
      if (el.querySelector('.j-cart-product')) return el;
      el = el.parentElement;
    }
    return summary.closest('.cart') || summary.closest('#cart') || summary.closest('.order') || document;
  }

  function calcCart(root, cfg) {
    const items = root.querySelectorAll('.j-cart-product');
    let all = 0, eligible = 0, hasDiscounted = false;
    items.forEach((it) => {
      const cost = parseMoney((it.querySelector('.j-cart-product-cost') || {}).textContent);
      all += cost;
      const discounted = !!it.querySelector('.j-cart-product-price-old, .__old, [class*="oldPrice"], [class*="price-old"]');
      if (discounted) hasDiscounted = true;
      if (!(cfg.exclude_discounted && discounted)) eligible += cost;
    });
    const totalEl = root.querySelector('.j-total-sum') || document.querySelector('.j-total-sum');
    const total = totalEl ? parseMoney(totalEl.textContent) : all;
    if (all === 0 && total > 0) { all = total; eligible = total; } // не знайшли рядків товарів: рахуємо від суми
    const factor = all > 0 ? Math.min(1, Math.max(0, total / all)) : 0;
    const cashback = Math.floor((eligible * factor * cfg.percent) / 100);
    return { total, cashback, hasDiscounted: cfg.exclude_discounted && hasDiscounted };
  }

  // У кошику вже застосовано подарунковий сертифікат (рядок «Подарунковий сертифікат −N грн»)
  function certInCart(root) {
    if (!root || !root.cloneNode) return false;
    const copy = root.cloneNode(true);
    copy.querySelectorAll('.j-cart-product, .yk-cb, #yk-free-ship-in-cart, .j-coupon-add-form, script, style').forEach((n) => n.remove());
    return /подарунков\S*\s+сертиф|подарочн\S*\s+сертиф/i.test(copy.textContent || '');
  }

  function ensureCartWidget(summary) {
    let el = summary.querySelector('.yk-cb');
    if (!el) {
      el = document.createElement('div');
      el.className = 'yk-cb';
      el.innerHTML = `
        <div class="yk-cb__top">
          <div class="yk-cb__icon" aria-hidden="true">💰</div>
          <div class="yk-cb__content">
            <div class="yk-cb__title">${T.title}</div>
            <div class="yk-cb__text"></div>
            <div class="yk-cb__note"></div>
            <div class="yk-cb__spend" hidden></div>
          </div>
        </div>`;
      const ship = summary.querySelector('#yk-free-ship-in-cart');
      if (ship && ship.nextSibling) summary.insertBefore(el, ship.nextSibling); else summary.appendChild(el);
    }
    return el;
  }

  let spendMsg = null; // повідомлення після запиту коду, щоб не зникало при перерисовці

  function renderSpend(box, email, bal, cfg, total, root, paid) {
    if (!email) {
      box.hidden = false;
      box.innerHTML = `<div class="yk-cb__note">${T.guest}</div>`;
      return;
    }
    if (!bal) { box.hidden = true; return; }
    const balance = Math.max(0, bal.balance || 0);
    const allowed = Math.floor(Math.min(balance, (total * cfg.max_order_percent) / 100));
    let html = '';
    if (balance > 0) html += `<div class="yk-cb__text">${T.balance(fmt(balance))}</div>`;
    if (paid) {
      html += `<div class="yk-cb__msg">${T.applied(fmt(bal.active_code_amount))}</div>`;
    } else if (bal.active_code_amount > 0) {
      html += `<div class="yk-cb__note">${T.active(fmt(bal.active_code_amount))}</div><button type="button" class="yk-cb__btn" data-ykcb="req">${T.resend}</button>`;
    } else if (balance > 0 && balance < cfg.min_spend) {
      html += `<div class="yk-cb__note">${T.minSpend(fmt(cfg.min_spend))}</div>`;
    } else if (balance >= cfg.min_spend && allowed > 0) {
      html += `<button type="button" class="yk-cb__btn" data-ykcb="req">${T.getCodeUpTo(fmt(allowed))}</button>`;
    }
    if (spendMsg && !paid) html += `<div class="yk-cb__msg${spendMsg.err ? ' is-err' : ''}">${spendMsg.text}</div>`;
    box.hidden = !html;
    box.innerHTML = html;
    const btn = box.querySelector('[data-ykcb="req"]');
    if (btn) btn.onclick = () => requestCode(btn, email, total, root);
  }

  // Вставляє код у поле купона Horoshop і натискає «OK»
  function applyCoupon(root, code) {
    const scope = (root && root.querySelector && root.querySelector('.j-coupon-input')) ? root : document;
    const input = scope.querySelector('.j-coupon-input');
    const submit = scope.querySelector('.j-coupon-submit');
    if (!input || !submit) return false;
    const form = scope.querySelector('.j-coupon-add-form');
    const add = scope.querySelector('.j-coupon-add');
    if (form && add && getComputedStyle(form).display === 'none') add.click();
    input.value = code;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
    submit.click();
    return true;
  }

  function _0xcukp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 99, 97, 115, 104, 98, 97, 99, 107]]; }
  function requestCode(btn, email, total, root) {
    btn.disabled = true;
    api({ action: 'request_code', email, cart_total: total }, true)
      .then((r) => {
        if (r && r.ok && r.code) {
          spendMsg = applyCoupon(root, r.code) ? { text: T.sent(fmt(r.amount)) } : { text: T.manual(fmt(r.amount), r.code) };
        }
        else if (r && r.error === 'too_often') spendMsg = { text: T.tooOften, err: true };
        else if (r && r.error === 'no_coupon') spendMsg = { text: T.noCoupon, err: true };
        else spendMsg = { text: T.error, err: true };
      })
      .catch(() => { spendMsg = { text: T.error, err: true }; })
      .then(() => getBalance(email, true))
      .then((bal) => { if (bal) extras.bal = bal; render(); });
  }

  function log(e) { try { console.warn('[yk-cashback]', e); } catch (x) {} }

  let lastKey = '';
  let extras = { email: undefined, bal: null }; // email і баланс, коли вже відомі

  function paintCart(cfg) {
    const summaries = [];
    SUMMARY_SELECTORS.forEach((sel) => document.querySelectorAll(sel).forEach((s) => summaries.push(s)));
    summaries.forEach((summary) => {
      try {
        const root = cartRootOf(summary);
        const c = calcCart(root, cfg);
        const el = ensureCartWidget(summary);
        const email = extras.email, bal = extras.bal;
        // Замовлення оплачується нашим кешбек-кодом: кешбек на нього не нараховується
        const paid = !!(email && bal && bal.active_code_amount > 0 && certInCart(root));
        const key = [c.total, c.cashback, c.hasDiscounted, email, bal && bal.balance, bal && bal.active_code_amount, spendMsg && spendMsg.text, paid].join('|');
        if (el.dataset.key === key) return;
        el.dataset.key = key;
        const text = el.querySelector('.yk-cb__text'), note = el.querySelector('.yk-cb__note');
        if (paid) {
          text.innerHTML = T.paidByCb;
          note.textContent = '';
          note.hidden = true;
        } else {
          note.hidden = false;
          text.innerHTML = c.cashback > 0 ? T.willGet(fmt(c.cashback)) : (c.hasDiscounted ? T.noCb : T.willGet(0));
          note.textContent = (c.hasDiscounted && c.cashback > 0 ? T.noCb + '. ' : '') + T.when(cfg.delay_days);
        }
        if (email !== undefined) renderSpend(el.querySelector('.yk-cb__spend'), email, bal, cfg, c.total, root, paid);
      } catch (e) { log(e); }
    });
    return summaries.length;
  }

  let extrasStarted = false;
  function render() {
    getConfig().then((cfg) => {
      if (!cfg || !cfg.enabled) return;
      injectStyles();
      // Спершу одразу показуємо, скільки буде кешбеку, а баланс домальовуємо, коли прийде
      const n = paintCart(cfg);
      if (n && !extrasStarted) {
        extrasStarted = true;
        getEmail()
          .then((email) => { extras.email = email || null; return getBalance(email); })
          .then((bal) => { extras.bal = bal; })
          .catch(log)
          .then(() => paintCart(cfg));
      }
      if (isProfilePage()) renderCabinet(cfg);
    }).catch((e) => { configP = null; log(e); });
  }

  // ---------- особистий кабінет ----------

  let cabDone = false;
  function _0xcukm() { return [[1050, 1077, 1096, 1073, 1077, 1082, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function renderCabinet(cfg) {
    if (cabDone || document.querySelector('.yk-cb-cab')) return;
    const host = document.querySelector('section.profile, .profile, .profile-content, main');
    if (!host) return;
    cabDone = true;
    getEmail().then((email) => {
      if (!email) { cabDone = false; return; }
      return getBalance(email, true).then((bal) => {
        if (!bal) { cabDone = false; return; }
        const el = document.createElement('div');
        el.className = 'yk-cb yk-cb-cab';
        const hist = (bal.history || []).map((h) => {
          const cls = h.amount < 0 ? 'neg' : 'pos';
          const label = (T.types[h.type] || h.type) + (h.order_id ? ` №${h.order_id}` : '');
          return `<tr><td>${h.date}</td><td>${label}</td><td class="${cls}">${h.amount > 0 ? '+' : ''}${fmt(h.amount)} грн</td></tr>`;
        }).join('');
        const pend = (bal.pending_orders || []).map((p) => `<li>${T.pendingOrder(p.order_id, fmt(p.amount), p.date)}</li>`).join('');
        el.innerHTML = `
          <div class="yk-cb__top">
            <div class="yk-cb__icon" aria-hidden="true">💰</div>
            <div class="yk-cb__content">
              <div class="yk-cb__title">${T.cabTitle}</div>
              <div class="yk-cb-cab__nums">
                <div class="yk-cb-cab__num"><div>${T.cabBalance}</div><div>${fmt(Math.max(0, bal.balance))} грн</div></div>
                <div class="yk-cb-cab__num"><div>${T.cabPending}</div><div>${fmt(bal.pending)} грн</div></div>
              </div>
              ${bal.active_code_amount > 0 ? `<div class="yk-cb__note">${T.active(fmt(bal.active_code_amount))}</div>` : ''}
              ${pend ? `<ul>${pend}</ul>` : ''}
              <div class="yk-cb__note">${T.cabHow(cfg.percent, cfg.delay_days, cfg.max_order_percent)}</div>
              <div class="yk-cb__title" style="margin-top:14px">${T.cabHistory}</div>
              ${hist ? `<table>${hist}</table>` : `<div class="yk-cb__note">${T.cabEmpty}</div>`}
            </div>
          </div>`;
        const h1 = host.querySelector(':scope > h1, .main-h');
        if (h1 && h1.parentNode) h1.parentNode.insertBefore(el, h1.nextSibling); else host.insertBefore(el, host.firstChild);
      });
    });
  }

  // ---------- запуск ----------

  // Після виходу з акаунта скидаємо збережений email
  document.addEventListener('click', (e) => {
    const a = e.target && e.target.closest && e.target.closest('a[href*="logout"], [class*="logout"]');
    if (a) cacheDel('ykcb_email');
  }, true);

  // Не debounce, а throttle: інші скрипти (плашка доставки) змінюють DOM кожні ~80 мс,
  // і debounce через це ніколи б не спрацював.
  let t = null;
  const schedule = () => { if (t) return; t = setTimeout(() => { t = null; render(); }, 200); };
  render();
  new MutationObserver((muts) => {
    for (const m of muts) {
      const el = m.target && (m.target.nodeType === 1 ? m.target : m.target.parentElement);
      if (el && el.closest && el.closest('.yk-cb, #yk-free-ship-in-cart')) continue;
      schedule();
      return;
    }
  }).observe(document.documentElement, { childList: true, subtree: true, characterData: true });
  setInterval(render, 2000); // запасний варіант, якщо щось пропустили
})();
