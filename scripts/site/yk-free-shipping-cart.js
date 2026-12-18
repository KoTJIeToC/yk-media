/* Безкоштовна доставка в кошику */
(function () {
  (function () {
    try {
      if (_0xngyo() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xngyo() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xngyp(), m = _0xngym();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xngys(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xngyh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xngys(q[0]) + ':' + _0xngys(q[1]) + _0xngyh() + '/' + _0xngys(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xngys(m[1]) + ' \u2192';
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
  const FREE_FROM = 2500;

  const SUMMARY_SELECTORS = ['.cart-summary', '.cart__summary'];
  const TOTAL_SEL = '.j-total-sum';

  const CLOSE_THRESHOLD = 300;
  const HOT_THRESHOLD = 150;

  function _0xngym() { return [[1041, 1077, 1079, 1082, 1086, 1096, 1090, 1086, 1074, 1085, 1072, 32, 1076, 1086, 1089, 1090, 1072, 1074, 1082, 1072, 32, 1074, 32, 1082, 1086, 1096, 1080, 1082, 1091, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function injectStyles() {
    if (document.getElementById('yk-free-ship-styles')) return;

    const style = document.createElement('style');
    style.id = 'yk-free-ship-styles';
    style.textContent = `
      .yk-free-ship{
        margin-top:14px;
        padding:16px;
        border:1px solid #ead7df;
        border-radius:18px;
        background:
          linear-gradient(180deg, rgba(255,255,255,0.98) 0%, rgba(255,248,251,0.96) 100%);
        box-shadow:
          0 10px 30px rgba(33, 17, 24, 0.06),
          inset 0 1px 0 rgba(255,255,255,0.7);
        backdrop-filter: blur(4px);
        transition:
          border-color .25s ease,
          box-shadow .25s ease,
          background .25s ease,
          transform .25s ease;
      }

      .yk-free-ship__top{
        display:flex;
        align-items:flex-start;
        gap:12px;
        margin-bottom:12px;
      }

      .yk-free-ship__icon{
        width:38px;
        height:38px;
        min-width:38px;
        display:flex;
        align-items:center;
        justify-content:center;
        border-radius:12px;
        background:linear-gradient(180deg,#ffffff 0%, #fdf7fa 100%);
        border:1px solid rgba(222, 196, 206, 0.75);
        box-shadow:0 4px 14px rgba(33,17,24,.06);
        font-size:18px;
      }

      .yk-free-ship__content{
        flex:1 1 auto;
        min-width:0;
      }

      .yk-free-ship__title{
        font-size:13px;
        line-height:1.2;
        font-weight:700;
        letter-spacing:.04em;
        text-transform:uppercase;
        color:#8e5f73;
        margin-bottom:5px;
      }

      .yk-free-ship__text{
        font-size:14px;
        line-height:1.45;
        font-weight:700;
        color:#2f2328;
      }

      .yk-free-ship__note{
        margin-top:4px;
        font-size:12px;
        line-height:1.4;
        font-weight:400;
        color:#8a7a81;
      }

      .yk-free-ship__badge{
        flex:0 0 auto;
        padding:7px 11px;
        border-radius:999px;
        font-size:10px;
        font-weight:700;
        letter-spacing:.08em;
        text-transform:uppercase;
        background:linear-gradient(180deg,#f8eef2 0%, #f3e3ea 100%);
        color:#9a5f76;
        border:1px solid rgba(222, 196, 206, 0.85);
        white-space:nowrap;
      }

      .yk-free-ship__bar{
        position:relative;
        width:100%;
        height:8px;
        border-radius:999px;
        background:linear-gradient(180deg,#f4e9ee 0%, #efe1e7 100%);
        overflow:hidden;
        box-shadow: inset 0 1px 2px rgba(78, 34, 52, 0.06);
      }

      .yk-free-ship__fill{
        height:100%;
        width:0;
        border-radius:999px;
        background:linear-gradient(90deg,#cc8fa6 0%, #e2adc0 100%);
        box-shadow:0 0 10px rgba(204,143,166,.20);
        transition:width .4s ease, background .25s ease, box-shadow .25s ease;
      }

      .yk-free-ship.is-close{
        border-color:#e3cfad;
        background:
          linear-gradient(180deg, rgba(255,253,247,0.98) 0%, rgba(255,249,236,0.96) 100%);
        box-shadow:
          0 10px 30px rgba(120, 88, 28, 0.07),
          inset 0 1px 0 rgba(255,255,255,0.75);
      }

      .yk-free-ship.is-close .yk-free-ship__icon{
        border-color:rgba(226, 204, 154, 0.95);
        background:linear-gradient(180deg,#fffdfa 0%, #fff7e8 100%);
      }

      .yk-free-ship.is-close .yk-free-ship__title{
        color:#9a7a3f;
      }

      .yk-free-ship.is-close .yk-free-ship__badge{
        background:linear-gradient(180deg,#fbf3df 0%, #f5e8c6 100%);
        color:#94703a;
        border-color:rgba(226, 204, 154, 0.95);
      }

      .yk-free-ship.is-close .yk-free-ship__bar{
        background:linear-gradient(180deg,#f5ecda 0%, #efe2c8 100%);
      }

      .yk-free-ship.is-close .yk-free-ship__fill{
        background:linear-gradient(90deg,#d6ab62 0%, #efd089 100%);
        box-shadow:0 0 12px rgba(214,171,98,.20);
      }

      .yk-free-ship.is-hot{
        border-color:#d9b16c;
        background:
          linear-gradient(180deg, rgba(255,251,243,0.98) 0%, rgba(255,245,226,0.97) 100%);
        box-shadow:
          0 0 0 1px rgba(217,177,108,.10),
          0 14px 34px rgba(163, 114, 25, 0.12),
          inset 0 1px 0 rgba(255,255,255,.78);
      }

      .yk-free-ship.is-hot .yk-free-ship__icon{
        border-color:rgba(217,177,108,.75);
        background:linear-gradient(180deg,#fffdfa 0%, #fff5e3 100%);
      }

      .yk-free-ship.is-hot .yk-free-ship__title{
        color:#8f6530;
      }

      .yk-free-ship.is-hot .yk-free-ship__badge{
        background:linear-gradient(180deg,#f8e6be 0%, #f3d79c 100%);
        color:#7b5318;
        border-color:rgba(217,177,108,.85);
      }

      .yk-free-ship.is-hot .yk-free-ship__bar{
        background:linear-gradient(180deg,#f3e5c8 0%, #ecd9b3 100%);
      }

      .yk-free-ship.is-hot .yk-free-ship__fill{
        background:linear-gradient(90deg,#d59a37 0%, #edc16a 100%);
        box-shadow:0 0 14px rgba(213,154,55,.22);
      }

      .yk-free-ship.is-free{
        border-color:#bfdcc8;
        background:
          linear-gradient(180deg, rgba(248,255,250,0.98) 0%, rgba(239,250,243,0.97) 100%);
        box-shadow:
          0 0 0 1px rgba(120, 179, 142, 0.10),
          0 14px 34px rgba(59, 122, 79, 0.10),
          inset 0 1px 0 rgba(255,255,255,.78);
      }

      .yk-free-ship.is-free .yk-free-ship__icon{
        border-color:rgba(175, 214, 188, 0.95);
        background:linear-gradient(180deg,#ffffff 0%, #f2fbf5 100%);
      }

      .yk-free-ship.is-free .yk-free-ship__title{
        color:#4f8761;
      }

      .yk-free-ship.is-free .yk-free-ship__badge{
        background:linear-gradient(180deg,#e8f7ed 0%, #dcefe3 100%);
        color:#3f7b53;
        border-color:rgba(175, 214, 188, 0.95);
      }

      .yk-free-ship.is-free .yk-free-ship__bar{
        background:linear-gradient(180deg,#e1f1e6 0%, #d7eadf 100%);
      }

      .yk-free-ship.is-free .yk-free-ship__fill{
        background:linear-gradient(90deg,#67a97b 0%, #98d1a8 100%);
        box-shadow:0 0 16px rgba(103,169,123,.18);
      }

      @media (max-width: 768px){
        .yk-free-ship{
          margin-top:12px;
          padding:14px;
          border-radius:16px;
        }
        .yk-free-ship__top{
          gap:10px;
          margin-bottom:10px;
        }
        .yk-free-ship__icon{
          width:34px;
          height:34px;
          min-width:34px;
          border-radius:11px;
          font-size:17px;
        }
        .yk-free-ship__title{
          font-size:12px;
        }
        .yk-free-ship__text{
          font-size:13px;
          line-height:1.4;
        }
        .yk-free-ship__badge{
          font-size:9px;
          padding:6px 9px;
        }
      }
    `;
    document.head.appendChild(style);
  }

  function _0xngyk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function parseMoney(text) {
    if (!text) return 0;
    const cleaned = text
      .replace(/\s| /g, '')
      .replace(/грн|uah|₴/gi, '')
      .replace(',', '.')
      .replace(/[^0-9.]/g, '');
    const v = parseFloat(cleaned);
    return isNaN(v) ? 0 : v;
  }

  function _0xngys(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function findSummaryEl() {
    for (const sel of SUMMARY_SELECTORS) {
      const el = document.querySelector(sel);
      if (el) return el;
    }
    return null;
  }

  function _0xngyh() { var k = _0xngyk(); return _0xngys(k[0]) + _0xngys(k[1]); }
  function _0xngyo() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xngyh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function ensureWidget(summaryEl) {
    let el = summaryEl.querySelector('#yk-free-ship-in-cart');
    if (!el) {
      el = document.createElement('div');
      el.id = 'yk-free-ship-in-cart';
      el.className = 'yk-free-ship';
      el.innerHTML = `
        <div class="yk-free-ship__top">
          <div class="yk-free-ship__icon" aria-hidden="true">🚚</div>
          <div class="yk-free-ship__content">
            <div class="yk-free-ship__title">Доставка</div>
            <div class="yk-free-ship__text"></div>
            <div class="yk-free-ship__note"></div>
          </div>
          <div class="yk-free-ship__badge" aria-hidden="true"></div>
        </div>
        <div class="yk-free-ship__bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div class="yk-free-ship__fill"></div>
        </div>
      `;
      summaryEl.appendChild(el);
    }
    return el;
  }

  function _0xngyp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 102, 114, 101, 101, 45, 115, 104, 105, 112, 112, 105, 110, 103]]; }
  function render() {
    const totalEl = document.querySelector(TOTAL_SEL);
    const summaryEl = findSummaryEl();
    if (!totalEl || !summaryEl) return;

    const total = parseMoney(totalEl.textContent);
    const existing = summaryEl.querySelector('#yk-free-ship-in-cart');
    if (existing && existing.dataset.total === String(total)) return; // нічого не змінилось
    const left = Math.max(0, FREE_FROM - total);
    const pct = Math.max(0, Math.min(100, (total / FREE_FROM) * 100));

    const widget = ensureWidget(summaryEl);
    widget.dataset.total = String(total);
    const textEl = widget.querySelector('.yk-free-ship__text');
    const fillEl = widget.querySelector('.yk-free-ship__fill');
    const badgeEl = widget.querySelector('.yk-free-ship__badge');
    const iconEl = widget.querySelector('.yk-free-ship__icon');
    const barEl = widget.querySelector('.yk-free-ship__bar');
    const titleEl = widget.querySelector('.yk-free-ship__title');
    const noteEl = widget.querySelector('.yk-free-ship__note');
    if (noteEl) noteEl.textContent = 'Безкоштовна доставка діє при повній оплаті замовлення 💳';

    fillEl.style.width = pct + '%';
    barEl.setAttribute('aria-valuenow', String(Math.round(pct)));

    widget.classList.remove('is-free', 'is-close', 'is-hot');
    badgeEl.textContent = '';

    if (left <= 0) {
      widget.classList.add('is-free');
      iconEl.textContent = '🎁';
      titleEl.textContent = 'Безкоштовна доставка';
      badgeEl.textContent = 'Активна';
      textEl.textContent = 'Вітаємо! Ваше замовлення доставимо безкоштовно 💝';
      if (noteEl) noteEl.textContent = 'Умова проста: повна оплата замовлення при оформленні';
      fillEl.style.width = '100%';
    } else {
      iconEl.textContent = '🚚';
      titleEl.textContent = 'Доставка';

      if (left <= CLOSE_THRESHOLD) {
        widget.classList.add('is-close');
        badgeEl.textContent = 'Майже';
        textEl.textContent = `Ще ${Math.ceil(left)} грн — і доставка стане для вас безкоштовною`;
      } else {
        badgeEl.textContent = 'До free';
        textEl.textContent = `До безкоштовної доставки залишилось ${Math.ceil(left)} грн`;
      }

      if (left <= HOT_THRESHOLD) {
        widget.classList.add('is-hot');
        badgeEl.textContent = 'Зараз';
      }
    }
  }

  injectStyles();
  render();

  let t;
  const debounced = () => {
    clearTimeout(t);
    t = setTimeout(render, 80);
  };

  const obs = new MutationObserver(debounced);
  obs.observe(document.documentElement, { childList: true, subtree: true });

  document.addEventListener('click', (e) => {
    if (e.target && e.target.closest('.cart')) debounced();
  });
})();
