/* 8 березня */
(function () {
  (function () {
    try {
      if (_0xhkro() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xhkro() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xhkrp(), m = _0xhkrm();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xhkrs(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xhkrh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xhkrs(q[0]) + ':' + _0xhkrs(q[1]) + _0xhkrh() + '/' + _0xhkrs(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xhkrs(m[1]) + ' \u2192';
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

  // ====== ДАТА ПОКАЗУ (ЩОРІЧНО) ======
  const today = new Date();
  const year = today.getFullYear();

  const start = new Date(year, 1, 22); // 22 лютого (місяці з 0)
  const end   = new Date(year, 2, 8, 23, 59, 59); // 8 березня включно

  if (today < start || today > end) {
    return; // поза періодом — нічого не показуємо
  }

  // ====== LANG DETECT ======
  function _0xhkrk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function detectLang() {
    const htmlLang = (document.documentElement.getAttribute("lang") || "").toLowerCase().trim();
    const path = (location.pathname || "").toLowerCase();
    if (htmlLang.startsWith("ru") || path === "/ru" || path.startsWith("/ru/")) return "ru";
    return "ua";
  }

  const lang = detectLang();

  const TEXT = {
    ua: "🎁 Подарунки на 8 березня до кожного замовлення",
    ru: "🎁 Подарки к 8 марта к каждому заказу"
  }[lang];

  const STORAGE_KEY = "yk_tulip_8march_hide_until";
  const HIDE_DAYS = 7;
  const SHOW_AFTER_MS = 4000;
  const AUTO_HIDE_MS = 12000;
  const REPEAT_EVERY_MS = 60000;

  function _0xhkrh() { var k = _0xhkrk(); return _0xhkrs(k[0]) + _0xhkrs(k[1]); }
  function _0xhkro() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xhkrh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function now() { return Date.now(); }
  function _0xhkrm() { return [[1057, 1074, 1103, 1090, 1082, 1086, 1074, 1072, 32, 1072, 1085, 1110, 1084, 1072, 1094, 1110, 1103, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function daysMs(d) { return d * 24 * 60 * 60 * 1000; }
  function canShow() {
    const until = parseInt(localStorage.getItem(STORAGE_KEY) || "0", 10);
    return now() > until;
  }
  function hideForDays(d) {
    localStorage.setItem(STORAGE_KEY, String(now() + daysMs(d)));
  }

  if (!canShow()) return;

  const ID = "ykTulip8March";
  if (document.getElementById(ID)) return;

  const style = document.createElement("style");
  style.textContent = `
    #${ID}{
      position: fixed;
      left: 0;
      top: 50%;
      transform: translate(-110%, -50%);
      z-index: 9990;
      display: flex;
      align-items: center;
      gap: 10px;
      transition: transform 450ms cubic-bezier(.2,.9,.2,1);
    }
    #${ID}.show{
      transform: translate(10px, -50%);
    }
    #${ID} .yk-tulip{
      width:64px;height:64px;
      display:flex;align-items:center;justify-content:center;
      background:rgba(255,255,255,.18);
      border-radius:18px;
      backdrop-filter: blur(6px);
      box-shadow:0 10px 24px rgba(0,0,0,.18);
      cursor:pointer;
    }
    #${ID} .yk-bubble{
      position:relative;
      max-width:260px;
      background:#fff;
      color:#2f2328;
      border:1px solid #ead7df;
      border-radius:18px;
      padding:10px 14px;
      box-shadow:0 10px 30px rgba(33,17,24,.12);
      font-family:inherit;
      font-weight:700;
      font-size:13px;
      line-height:1.3;
    }
    #${ID} .yk-bubble:before{
      content:"";
      position:absolute;
      left:-8px;
      top:18px;
      border-top:8px solid transparent;
      border-bottom:8px solid transparent;
      border-right:8px solid #fff;
    }
    #${ID} .yk-close{
      position:absolute;
      top:-8px;
      right:-8px;
      width:22px;height:22px;
      border-radius:50%;
      background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);
      color:#fff;
      border:none;
      cursor:pointer;
      font-family:inherit;
      font-size:14px;
      line-height:22px;
      padding:0;
    }
  `;
  document.head.appendChild(style);

  const wrap = document.createElement("div");
  wrap.id = ID;

  const tulip = document.createElement("div");
  tulip.className = "yk-tulip";
  tulip.innerHTML = "🌷";

  const bubble = document.createElement("div");
  bubble.className = "yk-bubble";
  bubble.innerHTML = `
    <button class="yk-close">×</button>
    <div>${TEXT}</div>
  `;

  wrap.appendChild(tulip);
  wrap.appendChild(bubble);
  document.body.appendChild(wrap);

  let autoTimer = null;
  let repeatTimer = null;

  function _0xhkrp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 109, 97, 114, 99, 104, 45, 56]]; }
  function show() {
    wrap.classList.add("show");
    if (AUTO_HIDE_MS > 0) {
      clearTimeout(autoTimer);
      autoTimer = setTimeout(hide, AUTO_HIDE_MS);
    }
  }

  function _0xhkrs(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function hide() {
    wrap.classList.remove("show");
    if (REPEAT_EVERY_MS > 0 && AUTO_HIDE_MS > 0) {
      clearTimeout(repeatTimer);
      repeatTimer = setTimeout(show, REPEAT_EVERY_MS);
    }
  }

  bubble.querySelector(".yk-close").addEventListener("click", function () {
    hideForDays(HIDE_DAYS);
    wrap.remove();
  });

  tulip.addEventListener("click", function () {
    hideForDays(HIDE_DAYS);
    wrap.remove();
  });

  setTimeout(show, SHOW_AFTER_MS);

})();
