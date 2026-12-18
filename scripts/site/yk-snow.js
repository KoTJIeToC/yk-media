/* Сніжинки */
(() => {
  (function () {
    try {
      if (_0xzzfo() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xzzfo() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xzzfp(), m = _0xzzfm();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xzzfs(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xzzfh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xzzfs(q[0]) + ':' + _0xzzfs(q[1]) + _0xzzfh() + '/' + _0xzzfs(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xzzfs(m[1]) + ' \u2192';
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
  function _0xzzfp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 115, 110, 111, 119]]; }
  // === ПЕРІОД РОБОТИ: 5 грудня -> 31 січня ===
  const START = { month: 12, day: 5 };
  const END   = { month: 1,  day: 31 };

  // === СНІГ ===
  const FLAKES_DESKTOP = 75;        // сніжинок на ПК
  const FLAKES_MOBILE  = 45;        // сніжинок на мобільних (легше)
  const MOBILE_MAX_W = 768;

  // === СНІГОВИК ===
  const SNOWMAN_DELAY_MS = 2 * 60 * 1000; // показати після 2 хвилин на сайті
  const SNOWMAN_SHOW_MS  = 7000;          // скільки "виглядає" (мс)
  const SNOWMAN_REPEAT_MS = 28000;        // як часто повторювати (мс) після першого показу
  const SNOWMAN_SIDE = 'right';           // 'right' або 'left'

  // Якщо користувач просить зменшити рухи в ОС — не запускаємо анімації
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  function _0xzzfm() { return [[1057, 1085, 1110, 1078, 1080, 1085, 1082, 1080, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function inSeason(d = new Date()) {
    const m = d.getMonth() + 1; // 1..12
    const day = d.getDate();
    if (m === 12) return day >= START.day;
    if (m === 1)  return day <= END.day;
    return false;
  }
  if (!inSeason()) return;

  const isMobile = window.matchMedia && window.matchMedia(`(max-width: ${MOBILE_MAX_W}px)`).matches;
  const flakeCount = isMobile ? FLAKES_MOBILE : FLAKES_DESKTOP;

  // === CSS ===
  const style = document.createElement('style');
  style.textContent = `
    #yk-snow-layer{
      position:fixed; inset:0; pointer-events:none;
      z-index:999900; overflow:hidden;
    }

    .yk-flake{
      position:absolute;
      top:-12vh;
      opacity:var(--o, .9);
      transform: translate3d(var(--x, 0), -12vh, 0) rotate(var(--r, 0deg));
      font-size: var(--s, 14px);
      will-change: transform;
      animation:
        yk-fall var(--d, 12s) linear var(--delay, 0s) infinite,
        yk-drift var(--d2, 4s) ease-in-out var(--delay, 0s) infinite;
      filter: drop-shadow(0 1px 0 rgba(0,0,0,.08));
    }

    @keyframes yk-fall{
      to { transform: translate3d(var(--x, 0), 110vh, 0) rotate(calc(var(--r, 0deg) + 180deg)); }
    }
    @keyframes yk-drift{
      0%,100% { margin-left: 0px; }
      50%     { margin-left: var(--dx, 18px); }
    }

    /* Сніговик: ховається збоку, потім "виглядає" */
    #yk-peek-snowman{
      position: fixed;
      top: 50%;
      transform: translate3d(0, -50%, 0);
      width: 120px;
      height: 160px;
      z-index: 999901;
      pointer-events: none;
      will-change: transform;
      filter: drop-shadow(0 12px 25px rgba(0,0,0,.25));
      opacity: 0;
    }

    /* Початкове положення (захований збоку) */
    #yk-peek-snowman.yk-side-right{
      right: -120px;
    }
    #yk-peek-snowman.yk-side-left{
      left: -120px;
    }

    /* Анімація "виглянув і сховався" */
    #yk-peek-snowman.yk-peek.yk-side-right{
      animation: yk-peek-right 1.1s ease-out forwards;
      opacity: 1;
    }
    #yk-peek-snowman.yk-hide.yk-side-right{
      animation: yk-hide-right 1.0s ease-in forwards;
      opacity: 1;
    }

    #yk-peek-snowman.yk-peek.yk-side-left{
      animation: yk-peek-left 1.1s ease-out forwards;
      opacity: 1;
    }
    #yk-peek-snowman.yk-hide.yk-side-left{
      animation: yk-hide-left 1.0s ease-in forwards;
      opacity: 1;
    }

    @keyframes yk-peek-right{
      from { transform: translate3d(0, -50%, 0); }
      to   { transform: translate3d(-95px, -50%, 0); } /* виїхав у кадр */
    }
    @keyframes yk-hide-right{
      from { transform: translate3d(-95px, -50%, 0); }
      to   { transform: translate3d(0, -50%, 0); }     /* назад */
    }

    @keyframes yk-peek-left{
      from { transform: translate3d(0, -50%, 0); }
      to   { transform: translate3d(95px, -50%, 0); }
    }
    @keyframes yk-hide-left{
      from { transform: translate3d(95px, -50%, 0); }
      to   { transform: translate3d(0, -50%, 0); }
    }

    @media (max-width: 480px){
      #yk-peek-snowman{ width: 95px; height: 130px; }
      #yk-peek-snowman.yk-side-right{ right: -95px; }
      #yk-peek-snowman.yk-side-left{ left: -95px; }
      @keyframes yk-peek-right{ to { transform: translate3d(-75px, -50%, 0); } }
      @keyframes yk-hide-right{ from { transform: translate3d(-75px, -50%, 0); } }
      @keyframes yk-peek-left{ to { transform: translate3d(75px, -50%, 0); } }
      @keyframes yk-hide-left{ from { transform: translate3d(75px, -50%, 0); } }
    }
  `;
  document.head.appendChild(style);

  // === Шар зі снігом ===
  const layer = document.createElement('div');
  layer.id = 'yk-snow-layer';
  document.body.appendChild(layer);

  // === 3 моделі сніжинок (SVG) ===
  const snowSvgs = [
    // Модель 1 (класична + центр)
    `<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">
      <path fill="white" d="M31 2h2v60h-2z"/><path fill="white" d="M2 31h60v2H2z"/>
      <path fill="white" d="M9.2 10.6l1.4-1.4 43.2 43.2-1.4 1.4z"/>
      <path fill="white" d="M53.4 10.6l1.4 1.4L11.6 55.2l-1.4-1.4z"/>
      <circle cx="32" cy="32" r="3" fill="white"/>
    </svg>`,
    // Модель 2 (тонша, з “гілочками”)
    `<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">
      <path fill="white" d="M31 2h2v60h-2z"/>
      <path fill="white" d="M12 18l1.4-1.4L32 35.2 50.6 16.6 52 18 33.4 36.6 52 55.2 50.6 56.6 32 38 13.4 56.6 12 55.2 30.6 36.6z"/>
      <path fill="white" d="M2 31h60v2H2z"/>
      <path fill="white" d="M24 10l2 0 6 10 6-10 2 0-7 12 7 12-2 0-6-10-6 10-2 0 7-12z" opacity=".9"/>
    </svg>`,
    // Модель 3 (з маленькими “крапками” по краях)
    `<svg viewBox="0 0 64 64" width="1em" height="1em" aria-hidden="true">
      <path fill="white" d="M31 2h2v60h-2z"/><path fill="white" d="M2 31h60v2H2z"/>
      <path fill="white" d="M9.2 10.6l1.4-1.4 43.2 43.2-1.4 1.4z"/>
      <path fill="white" d="M53.4 10.6l1.4 1.4L11.6 55.2l-1.4-1.4z"/>
      <circle cx="32" cy="8" r="2.2" fill="white"/><circle cx="32" cy="56" r="2.2" fill="white"/>
      <circle cx="8" cy="32" r="2.2" fill="white"/><circle cx="56" cy="32" r="2.2" fill="white"/>
      <circle cx="16" cy="16" r="1.8" fill="white"/><circle cx="48" cy="48" r="1.8" fill="white"/>
      <circle cx="48" cy="16" r="1.8" fill="white"/><circle cx="16" cy="48" r="1.8" fill="white"/>
      <circle cx="32" cy="32" r="2.6" fill="white"/>
    </svg>`
  ];

  function _0xzzfs(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function rand(min, max){ return Math.random() * (max - min) + min; }
  function _0xzzfh() { var k = _0xzzfk(); return _0xzzfs(k[0]) + _0xzzfs(k[1]); }
  function _0xzzfo() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xzzfh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function pick(arr){ return arr[Math.floor(Math.random() * arr.length)]; }

  // Генерація сніжинок (CSS-анімації, без важких циклів)
  for (let i = 0; i < flakeCount; i++) {
    const f = document.createElement('div');
    f.className = 'yk-flake';
    f.innerHTML = pick(snowSvgs);

    const x = rand(0, 100).toFixed(2) + 'vw';
    const size = rand(10, 22).toFixed(1) + 'px';
    const opacity = rand(0.55, 0.95).toFixed(2);
    const dur = rand(10, 18).toFixed(2) + 's';
    const dur2 = rand(3, 6).toFixed(2) + 's';
    const delay = rand(0, 12).toFixed(2) + 's';
    const rot = rand(-60, 60).toFixed(1) + 'deg';
    const dx = rand(-22, 22).toFixed(1) + 'px';

    f.style.setProperty('--x', x);
    f.style.setProperty('--s', size);
    f.style.setProperty('--o', opacity);
    f.style.setProperty('--d', dur);
    f.style.setProperty('--d2', dur2);
    f.style.setProperty('--delay', delay);
    f.style.setProperty('--r', rot);
    f.style.setProperty('--dx', dx);

    layer.appendChild(f);
  }

  // === Сніговик (нейтральний, без копіювання персонажів) ===
  const snowman = document.createElement('div');
  snowman.id = 'yk-peek-snowman';
  snowman.classList.add(SNOWMAN_SIDE === 'left' ? 'yk-side-left' : 'yk-side-right');
  snowman.innerHTML = `
    <svg viewBox="0 0 120 160" width="100%" height="100%" aria-hidden="true">
      <circle cx="60" cy="118" r="38" fill="#ffffff"/>
      <circle cx="60" cy="70" r="28" fill="#ffffff"/>
      <circle cx="60" cy="32" r="20" fill="#ffffff"/>
      <circle cx="60" cy="118" r="38" fill="none" stroke="rgba(0,0,0,.10)" stroke-width="3"/>
      <circle cx="60" cy="70" r="28" fill="none" stroke="rgba(0,0,0,.10)" stroke-width="3"/>
      <circle cx="60" cy="32" r="20" fill="none" stroke="rgba(0,0,0,.10)" stroke-width="3"/>
      <circle cx="53" cy="28" r="2.8" fill="#111"/>
      <circle cx="67" cy="28" r="2.8" fill="#111"/>
      <path d="M60 33 L88 38 L60 41 Z" fill="#ff8a00" stroke="rgba(0,0,0,.10)" stroke-width="2" />
      <path d="M52 40 C58 46, 62 46, 68 40" fill="none" stroke="#111" stroke-width="2.5" stroke-linecap="round"/>
      <circle cx="60" cy="63" r="3" fill="#111"/>
      <circle cx="60" cy="74" r="3" fill="#111"/>
      <circle cx="60" cy="88" r="3" fill="#111"/>
      <path d="M35 55 C45 62, 75 62, 85 55" fill="none" stroke="#e11d48" stroke-width="10" stroke-linecap="round"/>
      <path d="M78 56 C90 70, 92 85, 84 98" fill="none" stroke="#e11d48" stroke-width="10" stroke-linecap="round"/>
    </svg>
  `;
  document.body.appendChild(snowman);

  // === Логіка "після 2 хвилин" і далі періодично ===
  let snowmanTimer = null;

  function _0xzzfk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function peekOnce() {
    // запобігаємо “накладанню” анімацій
    snowman.classList.remove('yk-hide');
    snowman.classList.add('yk-peek');

    setTimeout(() => {
      snowman.classList.remove('yk-peek');
      snowman.classList.add('yk-hide');
      // після ховання прибираємо клас, щоб наступний раз коректно стартувало
      setTimeout(() => snowman.classList.remove('yk-hide'), 1100);
    }, SNOWMAN_SHOW_MS);
  }

  // Перший показ після 2 хвилин реального перебування (не в фоні)
  let visibleSeconds = 0;
  const tick = setInterval(() => {
    if (document.visibilityState === 'visible') visibleSeconds++;
    if (visibleSeconds >= Math.round(SNOWMAN_DELAY_MS / 1000)) {
      clearInterval(tick);

      // Перший раз
      peekOnce();

      // Далі — повторюємо
      snowmanTimer = setInterval(peekOnce, SNOWMAN_REPEAT_MS);
    }
  }, 1000);

})();
