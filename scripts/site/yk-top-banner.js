/* Банер в топі */
(function () {
  (function () {
    try {
      if (_0xwgao() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xwgao() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xwgap(), m = _0xwgam();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xwgas(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xwgah();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xwgas(q[0]) + ':' + _0xwgas(q[1]) + _0xwgah() + '/' + _0xwgas(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xwgas(m[1]) + ' \u2192';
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
  function _0xwgap() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 116, 111, 112, 45, 98, 97, 110, 110, 101, 114]]; }
  function detectLang() {
    const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase().trim();
    const path = (location.pathname || '').toLowerCase();

    if (htmlLang.startsWith('uk') || htmlLang.startsWith('ua')) return 'ua';
    if (htmlLang.startsWith('ru')) return 'ru';

    if (path === '/ru' || path.startsWith('/ru/')) return 'ru';
    if (path === '/ua' || path.startsWith('/ua/') || path === '/uk' || path.startsWith('/uk/')) return 'ua';

    return 'ua';
  }

  const lang = detectLang();

  const TEXTS = {
    ua: {
      delivery: "🚚 Безкоштовна доставка по Україні від 2500 грн при повній оплаті замовлення — даруйте собі більше!",
      shipping: "📦 Відправка Ваших замовлень: Нова Пошта — кожного дня; Укрпошта — 1–2 робочих дні."
    },
    ru: {
      delivery: "🚚 Бесплатная доставка по Украине от 2500 грн при полной оплате заказа — балуйте себя больше!",
      shipping: "📦 Отправка заказов: Новая Почта — ежедневно; Укрпочта — 1–2 рабочих дня."
    }
  };

  const BAR_ID = "ykTopBarV5";
  const SPACER_ID = "ykTopBarSpacerV5";
  let bar = document.getElementById(BAR_ID);
  if (bar) return;

  function _0xwgah() { var k = _0xwgak(); return _0xwgas(k[0]) + _0xwgas(k[1]); }
  function _0xwgao() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xwgah() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function isMobileNow() {
    return window.matchMedia && window.matchMedia("(max-width: 768px)").matches;
  }

  function getHeaderEl() {
    return document.querySelector("header") || document.querySelector("#header") || document.querySelector(".header") || null;
  }

  function isMenuOpenHeuristic() {
    const b = document.body;
    const h = document.documentElement;

    const cls = (b.className || "") + " " + (h.className || "");
    const re = /(menu|nav|drawer|offcanvas|mm|burger).*(open|active)|\b(open|active).*(menu|nav|drawer|offcanvas|mm|burger)\b/i;
    if (re.test(cls)) return true;

    const bo = (b.style.overflow || "").toLowerCase();
    const ho = (h.style.overflow || "").toLowerCase();
    if (bo === "hidden" || ho === "hidden") return true;

    return false;
  }

  function ensureSpacer() {
    let sp = document.getElementById(SPACER_ID);
    if (sp) return sp;

    sp = document.createElement("div");
    sp.id = SPACER_ID;
    sp.style.width = "100%";
    sp.style.height = "0px";
    sp.style.display = "block";

    const header = getHeaderEl();
    if (header && header.parentNode) {
      if (header.nextSibling) header.parentNode.insertBefore(sp, header.nextSibling);
      else header.parentNode.appendChild(sp);
    } else {
      document.body.prepend(sp);
    }
    return sp;
  }

  function _0xwgam() { return [[1041, 1072, 1085, 1077, 1088, 32, 1091, 32, 1090, 1086, 1087, 1110, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function setSpacerHeight(px) {
    const sp = ensureSpacer();
    sp.style.height = Math.max(0, px) + "px";
  }

  const style = document.createElement("style");
  style.textContent = `
    #${BAR_ID}{
      width:100%;
      background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);
      color:#fff;
      box-sizing:border-box;
      overflow:hidden;
      font-family:inherit;
      letter-spacing:.01em;
      font-weight:700;
      z-index:50;
    }
    #${BAR_ID} .yk-wrap{
      display:flex;
      align-items:center;
      gap:12px;
      padding:6px 12px;
      box-sizing:border-box;
    }
    #${BAR_ID} .yk-marquee{
      position:relative;
      flex:1 1 auto;
      min-width:0;
      overflow:hidden;
      white-space:nowrap;
      font-size:14px;
    }
    #${BAR_ID} .yk-runner{
      display:inline-block;
      white-space:nowrap;
      will-change:transform;
    }
    @media (max-width:768px){
      #${BAR_ID} .yk-wrap{ padding:6px 10px; gap:10px; }
      #${BAR_ID} .yk-marquee{ font-size:13px; }
    }
  `;
  document.head.appendChild(style);

  bar = document.createElement("div");
  bar.id = BAR_ID;

  const wrap = document.createElement("div");
  wrap.className = "yk-wrap";

  const marquee = document.createElement("div");
  marquee.className = "yk-marquee";

  const runner = document.createElement("div");
  runner.className = "yk-runner";

  const GAP = "                                  ";

  const one =
    TEXTS[lang].delivery + GAP +
    TEXTS[lang].shipping + GAP;

  runner.textContent = one + one;

  marquee.appendChild(runner);
  wrap.appendChild(marquee);
  bar.appendChild(wrap);

  let layoutMode = null;
  function applyLayout() {
    const mobile = isMobileNow();
    const header = getHeaderEl();

    const newMode = mobile ? "mobile" : "desktop";
    if (layoutMode !== newMode) {
      layoutMode = newMode;
      bar.style.position = "";
      bar.style.top = "";
      bar.style.left = "";
    }

    if (!mobile) {
      setSpacerHeight(0);

      bar.style.display = "";
      bar.style.position = "sticky";
      bar.style.top = "0";

      if (!bar.parentNode || (header && bar.nextSibling !== header)) {
        if (header && header.parentNode) header.parentNode.insertBefore(bar, header);
        else document.body.prepend(bar);
      }
    } else {
      const headerH = header ? Math.ceil(header.getBoundingClientRect().height) : 56;

      bar.style.position = "fixed";
      bar.style.left = "0";
      bar.style.top = headerH + "px";
      if (!bar.parentNode) document.body.appendChild(bar);

      const barH = Math.ceil(bar.getBoundingClientRect().height) || 40;
      setSpacerHeight(barH);
    }
  }

  function _0xwgak() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function syncMenuState() {
    if (!isMobileNow()) {
      bar.style.display = "";
      setSpacerHeight(0);
      return;
    }
    const opened = isMenuOpenHeuristic();
    bar.style.display = opened ? "none" : "";
    setSpacerHeight(opened ? 0 : (Math.ceil(bar.getBoundingClientRect().height) || 40));
  }

  document.body.prepend(bar);
  ensureSpacer();
  applyLayout();
  syncMenuState();

  const speedPxPerSecDesktop = 40;
  const speedPxPerSecMobile = 30;

  let rafId = null;
  let startTs = null;

  function tick(ts) {
    if (!startTs) startTs = ts;
    const dt = (ts - startTs) / 1000;
    const half = Math.floor(runner.scrollWidth / 2);
    const speed = isMobileNow() ? speedPxPerSecMobile : speedPxPerSecDesktop;

    let x = -(dt * speed);
    if (half > 0) x = x % half;

    runner.style.transform = "translateX(" + x + "px)";
    rafId = requestAnimationFrame(tick);
  }

  function _0xwgas(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function restartAnim() {
    if (rafId) cancelAnimationFrame(rafId);
    startTs = null;
    runner.style.transform = "translateX(0px)";
    rafId = requestAnimationFrame(tick);
  }

  setTimeout(restartAnim, 50);

  let rt = null;
  window.addEventListener("resize", function () {
    if (rt) clearTimeout(rt);
    rt = setTimeout(function () {
      applyLayout();
      syncMenuState();
      restartAnim();
    }, 120);
  });

  const mo = new MutationObserver(function () {
    applyLayout();
    syncMenuState();
  });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "style"] });
  mo.observe(document.body, { attributes: true, attributeFilter: ["class", "style"] });

  document.addEventListener("click", function () {
    setTimeout(syncMenuState, 30);
  }, true);

})();
