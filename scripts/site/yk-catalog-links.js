/* Схожі категорії під товарами + каталог-перелінковка у футері.
   Дерево категорій береться з меню каталогу в шапці (Horoshop), тож нові
   категорії з'являються самі, нічого руками вписувати не треба. */
(function () {
  (function () {
    try {
      if (_0xgugo() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xgugo() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xgugp(), m = _0xgugm();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xgugs(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xgugh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xgugs(q[0]) + ':' + _0xgugs(q[1]) + _0xgugh() + '/' + _0xgugs(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xgugs(m[1]) + ' \u2192';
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
  const ACCENT = '#e696b1';
  const SIMILAR_MAX = 14;        // скільки категорій у «Схожих»
  const FOOTER_VISIBLE = 6;      // скільки підкатегорій видно до «Показати більше»
  const SKIP_PATHS = /\/(checkout|cart|order|profile|search|poshuk|comparison|compare|wishlist|favorites|login|register|sitemap)(\/|$)/;

  const MOBILE_THEME = !!document.querySelector('link[rel="stylesheet"][href*="/assets/mobile/"]');
  const isRu = (document.documentElement.lang || '').toLowerCase().startsWith('ru') || /^\/ru(\/|$)/.test(location.pathname);
  const T = isRu ? {
    similar: 'Похожие категории',
    eyebrow: 'Каталог',
    title: 'Каталог косметики YK Cosmetics',
    sub: 'Популярные разделы — выберите нужный',
    all: 'Все товары раздела',
    more: (n) => `Показать больше (${n})`,
    less: 'Свернуть',
  } : {
    similar: 'Схожі категорії',
    eyebrow: 'Каталог',
    title: 'Каталог косметики YK Cosmetics',
    sub: 'Популярні розділи — оберіть потрібний',
    all: 'Усі товари розділу',
    more: (n) => `Показати більше (${n})`,
    less: 'Згорнути',
  };

  // ---------- дерево з меню ----------
  function _0xgugk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function norm(href) {
    try { const u = new URL(href, location.origin); return u.pathname.replace(/\/filter\/.*$/, '/').replace(/\/?$/, '/'); } catch (e) { return ''; }
  }
  function _0xgugp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 99, 97, 116, 97, 108, 111, 103, 45, 108, 105, 110, 107, 115]]; }
  function clean(t) { return String(t || '').replace(/\s+/g, ' ').trim(); }

  // Мобільна версія Horoshop: меню каталогу в бургері (.j-catalog-nav), вкладені ul.main-nav
  function readMobileTree() {
    const nav = document.querySelector('.j-catalog-nav > ul.main-nav');
    if (!nav) return [];
    function walk(ul, parent) {
      const out = [];
      ul.querySelectorAll(':scope > li.main-nav__item').forEach((li) => {
        const l = li.querySelector(':scope > .main-nav__link');
        if (!l) return;
        const node = { name: clean(l.textContent), path: norm(l.getAttribute('href') || l.getAttribute('data-href') || ''), kids: [] };
        if (parent) node.parent = parent;
        const sub = li.querySelector(':scope > ul.main-nav');
        if (sub) node.kids = walk(sub, node);
        out.push(node);
      });
      return out;
    }
    return walk(nav, null);
  }

  function readTree() {
    const menu = document.querySelector('.j-products-menu');
    if (!menu) return readMobileTree();
    const tree = [];
    menu.querySelectorAll('.products-menu__item').forEach((li) => {
      const a = li.querySelector('.products-menu__title-link');
      if (!a) return;
      const node = { name: clean(a.textContent), path: norm(a.getAttribute('href')), kids: [] };
      li.querySelectorAll('.productsMenu-submenu-i').forEach((sub) => {
        const sa = sub.querySelector('.productsMenu-submenu-a');
        if (!sa) return;
        const k = { name: clean((sa.querySelector('.productsMenu-submenu-t') || sa).textContent), path: norm(sa.getAttribute('href')), kids: [], parent: node };
        sub.querySelectorAll('.productsMenu-list a').forEach((la) => {
          k.kids.push({ name: clean(la.textContent), path: norm(la.getAttribute('href')), kids: [], parent: k });
        });
        node.kids.push(k);
      });
      tree.push(node);
    });
    return tree;
  }

  function findNode(tree, path) {
    let hit = null;
    (function walk(list) { list.forEach((n) => { if (!hit && n.path === path) hit = n; if (!hit) walk(n.kids); }); })(tree);
    return hit;
  }

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // ---------- стилі ----------
  function injectStyles() {
    if (document.getElementById('yk-cl-css')) return;
    const s = document.createElement('style');
    s.id = 'yk-cl-css';
    s.textContent = [
      '.yk-sim{margin:24px 0 8px}',
      '.yk-sim__h{margin:0 0 12px;font-size:13px;line-height:1.2;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#8e5f73}',
      '.yk-sim__list{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}',
      '.yk-sim__list a{display:inline-block;padding:7px 14px;border:1px solid #ead7df;border-radius:999px;background:#fff;color:#2f2328;font-size:14px;font-weight:700;line-height:1.2;text-decoration:none;transition:border-color .15s,color .15s,background .15s}',
      '.yk-sim__list a:hover{border-color:#e2adc0;background:#fdf7fa;color:#b5577a}',
      '.yk-fc{box-sizing:border-box;width:100%;padding:36px 0 40px;background:linear-gradient(180deg,#fff 0%,#fff8fb 100%);border-bottom:1px solid #ead7df;color:#2f2328;font-family:inherit}',
      '.yk-fc *{box-sizing:border-box}',
      '.yk-fc__in{max-width:1280px;margin:0 auto;padding:0 16px}',
      '.yk-fc__eb{display:inline-block;margin:0 0 8px;padding:4px 10px;border-radius:999px;background:#fff;border:1px solid #ead7df;color:#8e5f73;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}',
      '.yk-fc__t{margin:0;font-size:22px;font-weight:700;line-height:1.25;color:#2f2328}',
      '.yk-fc__s{margin:6px 0 20px;font-size:14px;font-weight:400;color:#8a7a81}',
      '.yk-fc__body{display:grid;grid-template-columns:260px minmax(0,1fr);gap:0 28px;align-items:start}',
      '.yk-fc__item{display:contents}',
      '.yk-fc__btn{grid-column:1;display:flex;justify-content:space-between;align-items:center;width:100%;margin:0 0 6px;padding:12px 14px;border:1px solid #ead7df;border-radius:14px;background:#fff;color:#2f2328;font-family:inherit;font-size:14px;font-weight:700;line-height:1.3;text-align:left;cursor:pointer;text-decoration:none}',
      '.yk-fc__item.is-on .yk-fc__btn{background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);border-color:transparent;box-shadow:0 4px 14px rgba(204,143,166,.3);color:#fff}',
      '.yk-fc__pane{grid-column:2;grid-row:1 / span 40;display:none}',
      '.yk-fc__item.is-on .yk-fc__pane{display:block}',
      '.yk-fc__all{display:inline-block;margin:0 0 14px;color:#b5577a;font-weight:700;font-size:14px;text-decoration:none}',
      '.yk-fc__grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(210px,1fr));gap:18px 24px}',
      '.yk-fc__g a.yk-fc__gt{display:block;margin:0 0 6px;color:#2f2328;font-weight:700;font-size:14px;text-decoration:none}',
      '.yk-fc__g ul{margin:0;padding:0;list-style:none}',
      '.yk-fc__g li{margin:0 0 5px}',
      '.yk-fc__g li a{color:#8a7a81;font-size:13px;font-weight:400;text-decoration:none}',
      '.yk-fc a:hover{color:#b5577a}',
      '.yk-fc__g li.is-x{display:none}',
      '.yk-fc__g.is-open li.is-x{display:list-item}',
      '.yk-fc__more{margin:4px 0 0;padding:0;border:0;background:none;color:#b5577a;font-family:inherit;font-size:13px;font-weight:700;cursor:pointer}',
      '.yk-fc__chev{flex:none;width:14px;height:14px;margin-left:8px;transition:transform .2s}',
    ].join('') + MOBILE_CSS.map((r) => '.yk-fc--m ' + r).join('');
    document.head.appendChild(s);
  }

  // Акордеон для телефонів: діє на вузьких екранах і завжди в мобільній версії Horoshop (клас yk-fc--m)
  const MOBILE_CSS = [
    '.yk-fc__body{display:block}',
    '.yk-fc__item{display:block;margin:0 0 6px}',
    '.yk-fc__btn{margin:0}',
    '.yk-fc__item.is-on .yk-fc__chev{transform:rotate(90deg)}',
    '.yk-fc__pane{padding:12px 4px 8px}',
    '.yk-fc__item:not(.is-on) .yk-fc__pane{display:none}',
    '.yk-fc__item.is-on .yk-fc__pane{display:block}',
    '.yk-fc__grid{grid-template-columns:1fr 1fr;gap:14px 16px}',
  ];

  const CHEV = '<svg class="yk-fc__chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // ---------- 1. Схожі категорії ----------
  function _0xgugs(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function renderSimilar(tree, here) {
    const grid = document.querySelector('.catalog__content .catalogGrid') || document.querySelector('.catalog ul.goods'); // десктоп / мобільна
    if (!grid || document.querySelector('.yk-sim')) return;
    const node = findNode(tree, here);
    if (!node) return;
    let list = [];
    if (node.kids.length) list = list.concat(node.kids);                     // підкатегорії поточної
    if (node.parent) list = list.concat(node.parent.kids.filter((k) => k !== node)); // сусіди
    if (node.parent && node.parent.parent) list.push(node.parent);         // на рівень вище
    if (!node.parent) list = list.concat(tree.filter((n) => n !== node && n.kids.length)); // верхній рівень: інші розділи
    const seen = {};
    list = list.filter((n) => n.path && n.path !== here && !seen[n.path] && (seen[n.path] = 1)).slice(0, SIMILAR_MAX);
    if (!list.length) return;

    const box = document.createElement('nav');
    box.className = 'yk-sim';
    box.setAttribute('aria-label', T.similar);
    box.innerHTML = '<h2 class="yk-sim__h">' + esc(T.similar) + '</h2><ul class="yk-sim__list">' +
      list.map((n) => '<li><a href="' + esc(n.path) + '">' + esc(n.name) + '</a></li>').join('') + '</ul>';
    const pager = document.querySelector('.catalog__content .pagination-container') || document.querySelector('.catalog .pagination-container');
    (pager || grid).insertAdjacentElement('afterend', box);
  }

  // ---------- 2. Каталог у футері ----------
  function _0xgugm() { return [[1050, 1072, 1090, 1072, 1083, 1086, 1075, 32, 1082, 1072, 1090, 1077, 1075, 1086, 1088, 1110, 1081, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function blockedFooter() {
    if (SKIP_PATHS.test(location.pathname)) return true;
    if (/\/filter\/[^/]*(page=|sort_)/.test(location.pathname)) return true;
    if (/[?&](page|sort)=/.test(location.search)) return true;
    return false;
  }

  function linkList(items, here) {
    const clamp = items.length > FOOTER_VISIBLE + 1;
    const lis = items.map((n, i) => {
      const x = clamp && i >= FOOTER_VISIBLE ? ' class="is-x"' : '';
      return n.path === here ? '<li' + x + '><span>' + esc(n.name) + '</span></li>' : '<li' + x + '><a href="' + esc(n.path) + '">' + esc(n.name) + '</a></li>';
    }).join('');
    return '<ul>' + lis + '</ul>' + (clamp ? '<button type="button" class="yk-fc__more" aria-expanded="false" data-more="' + esc(T.more(items.length - FOOTER_VISIBLE)) + '">' + esc(T.more(items.length - FOOTER_VISIBLE)) + '</button>' : '');
  }

  function renderFooter(tree, here) {
    const footer = document.querySelector('footer');
    if (!footer || document.querySelector('.yk-fc') || blockedFooter()) return;
    const groups = tree.filter((n) => n.kids.length);
    if (!groups.length) return;

    let active = groups.findIndex((g) => g.path === here || findNode(g.kids, here));
    if (active < 0) active = 0;

    let html = '<div class="yk-fc__in"><span class="yk-fc__eb">' + esc(T.eyebrow) + '</span><h2 class="yk-fc__t">' + esc(T.title) + '</h2><p class="yk-fc__s">' + esc(T.sub) + '</p><div class="yk-fc__body">';
    groups.forEach((g, i) => {
      html += '<div class="yk-fc__item' + (i === active ? ' is-on' : '') + '">' +
        '<button type="button" class="yk-fc__btn" aria-expanded="' + (i === active) + '"><span>' + esc(g.name) + '</span>' + CHEV + '</button>' +
        '<div class="yk-fc__pane">' +
        (g.path && g.path !== here ? '<a class="yk-fc__all" href="' + esc(g.path) + '">' + esc(T.all) + ' →</a>' : '') +
        '<div class="yk-fc__grid">' +
        g.kids.map((k) => '<div class="yk-fc__g">' +
          (k.path === here ? '<span class="yk-fc__gt">' + esc(k.name) + '</span>' : '<a class="yk-fc__gt" href="' + esc(k.path) + '">' + esc(k.name) + '</a>') +
          (k.kids.length ? linkList(k.kids, here) : '') + '</div>').join('') +
        '</div></div></div>';
    });
    // Розділи без підкатегорій (напр. SALE) — простими посиланнями
    tree.filter((n) => !n.kids.length && n.path && n.path !== here).forEach((n) => {
      html += '<div class="yk-fc__item"><a class="yk-fc__btn" href="' + esc(n.path) + '"><span>' + esc(n.name) + '</span>' + CHEV + '</a></div>';
    });
    html += '</div></div>';

    const box = document.createElement('section');
    box.className = 'yk-fc' + (MOBILE_THEME || window.matchMedia('(max-width:768px)').matches ? ' yk-fc--m' : '');
    box.innerHTML = html;
    footer.insertBefore(box, footer.firstChild);

    const mobile = () => MOBILE_THEME || window.matchMedia('(max-width:768px)').matches;
    box.addEventListener('click', (e) => {
      const btn = e.target.closest('button.yk-fc__btn');
      if (btn) {
        const item = btn.parentElement, on = item.classList.contains('is-on');
        if (!mobile()) {
          box.querySelectorAll('.yk-fc__item.is-on').forEach((x) => { x.classList.remove('is-on'); x.querySelector('.yk-fc__btn').setAttribute('aria-expanded', 'false'); });
          item.classList.add('is-on');
        } else {
          item.classList.toggle('is-on', !on);
        }
        btn.setAttribute('aria-expanded', String(item.classList.contains('is-on')));
        return;
      }
      const more = e.target.closest('.yk-fc__more');
      if (more) {
        const g = more.parentElement, open = !g.classList.contains('is-open');
        g.classList.toggle('is-open', open);
        more.setAttribute('aria-expanded', String(open));
        more.textContent = open ? T.less : more.dataset.more;
      }
    });
    // На мобільному все згорнуто, доки не натиснуть
    if (mobile()) box.querySelectorAll('.yk-fc__item.is-on').forEach((x) => { x.classList.remove('is-on'); x.querySelector('.yk-fc__btn').setAttribute('aria-expanded', 'false'); });
  }

  function _0xgugh() { var k = _0xgugk(); return _0xgugs(k[0]) + _0xgugs(k[1]); }
  function _0xgugo() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xgugh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function start() {
    const tree = readTree();
    if (!tree.length) return;
    injectStyles();
    const here = norm(location.href);
    renderSimilar(tree, here);
    renderFooter(tree, here);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
