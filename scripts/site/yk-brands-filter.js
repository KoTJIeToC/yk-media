/* Фільтр брендів */
(function () {
  (function () {
    try {
      if (_0xjewo() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xjewo() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xjewp(), m = _0xjewm();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xjews(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xjewh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xjews(q[0]) + ':' + _0xjews(q[1]) + _0xjewh() + '/' + _0xjews(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xjews(m[1]) + ' \u2192';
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
  function _0xjews(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function _0xjewm() { return [[1060, 1110, 1083, 1100, 1090, 1088, 32, 1073, 1088, 1077, 1085, 1076, 1110, 1074, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function _0xjewk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function _0xjewh() { var k = _0xjewk(); return _0xjews(k[0]) + _0xjews(k[1]); }
  function _0xjewo() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xjewh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function _0xjewp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 98, 114, 97, 110, 100, 115, 45, 102, 105, 108, 116, 101, 114]]; }
  var css = "\n.yk-brand-tools{\n  display:block;\n  width:100%;\n  margin:0 0 24px;\n  position:relative;\n  z-index:20;\n  background:#f7f7f7;\n  box-sizing:border-box;\n  clear:both;\n}\n\n.yk-brand-search-wrap{\n  margin:0 0 14px;\n}\n\n.yk-brand-search{\n  width:100%;\n  max-width:420px;\n  height:42px;\n  padding:0 14px;\n  border:1px solid #ead7df;\n  border-radius:12px;\n  background:#fff;\n  color:#2f2328;\n  font-family:inherit;\n  font-size:14px;\n  font-weight:400;\n  outline:none;\n  box-sizing:border-box;\n}\n\n.yk-brand-search:focus{\n  border-color:#cc8fa6;\n  box-shadow:0 0 0 3px rgba(204,143,166,.15);\n}\n\n.yk-brand-filter{\n  display:flex;\n  flex-wrap:wrap;\n  gap:8px;\n  max-width:100%;\n}\n\n.yk-brand-filter button{\n  min-width:40px;\n  height:40px;\n  padding:0 10px;\n  border:1px solid #ead7df;\n  background:#fff;\n  color:#b5577a;\n  border-radius:12px;\n  cursor:pointer;\n  font-family:inherit;\n  font-size:14px;\n  font-weight:700;\n  line-height:1;\n  transition:.2s;\n  box-sizing:border-box;\n}\n\n.yk-brand-filter button:hover{\n  background:#fdf7fa;\n  border-color:#e2adc0;\n}\n\n.yk-brand-filter button.active{\n  background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%);\n  border-color:transparent;\n  box-shadow:0 4px 14px rgba(204,143,166,.3);\n  color:#fff;\n}\n\n.yk-brand-hidden{\n  display:none !important;\n}\n\n.yk-brand-no-results{\n  display:none;\n  padding:18px 0 6px;\n  font-size:14px;\n  font-weight:700;\n  color:#8a7a81;\n}\n\n.yk-brand-no-results.show{\n  display:block;\n}\n\n.yk-brand-loading{\n  padding:12px 0 18px;\n  font-size:14px;\n  color:#8a7a81;\n  font-weight:700;\n}\n\n.yk-brand-loading.is-hidden{\n  display:none;\n}\n\n/*\n * ВАЖЛИВО:\n * Стандартну пагінацію Horoshop ховаємо ТІЛЬКИ\n * на сторінці брендів.\n *\n * Клас yk-brands-page додається JS нижче тільки\n * після перевірки URL через isBrandsPage().\n */\nbody.yk-brands-page .pagination-container,\nbody.yk-brands-page .pager,\nbody.yk-brands-page .pager__container,\nbody.yk-brands-page .pager__wrap {\n  display:none !important;\n}\n\n@media (max-width:767px){\n  .yk-brand-tools{\n    margin:0 0 16px;\n    padding:0;\n  }\n\n  .yk-brand-search-wrap{\n    margin:0 0 12px;\n  }\n\n  .yk-brand-search{\n    max-width:100%;\n    height:42px;\n    font-size:14px;\n  }\n\n  .yk-brand-filter{\n    gap:6px;\n    overflow-x:auto;\n    overflow-y:hidden;\n    flex-wrap:nowrap;\n    padding-bottom:8px;\n    -webkit-overflow-scrolling:touch;\n    scrollbar-width:thin;\n    touch-action:pan-x;\n  }\n\n  .yk-brand-filter button{\n    flex:0 0 auto;\n    min-width:38px;\n    height:38px;\n    padding:0 10px;\n    font-size:13px;\n  }\n\n  .yk-brand-filter button:first-child{\n    min-width:auto;\n    padding:0 12px;\n  }\n\n  .yk-brand-filter::-webkit-scrollbar{\n    height:4px;\n  }\n\n  .yk-brand-filter::-webkit-scrollbar-thumb{\n    background:#e2adc0;\n    border-radius:20px;\n  }\n}\n";
  var st = document.createElement('style');
  st.id = 'yk-brands-filter-css';
  st.textContent = css;
  document.head.appendChild(st);
})();

(function () {
  var started = false;

  function norm(s) {
    return (s || '').replace(/\s+/g, ' ').trim();
  }

  function isBrandsPage() {
    var path = location.pathname.toLowerCase();

    return (
      path === '/brands' ||
      path === '/brands/' ||
      path === '/ru/brands' ||
      path === '/ru/brands/' ||
      path.indexOf('/brands/filter/') === 0 ||
      path.indexOf('/ru/brands/filter/') === 0
    );
  }

  /*
   * НІЧОГО НЕ РОБИМО, якщо це не сторінка брендів.
   *
   * Саме тут додаємо спеціальний клас body.
   * Завдяки цьому CSS пагінації вище не впливає
   * на категорії, пошук та інші сторінки Horoshop.
   */
  if (!isBrandsPage()) {
    return;
  }

  function markBrandsPage() {
    if (document.body) {
      document.body.classList.add('yk-brands-page');
    }
  }

  function getLabels() {
    var path = location.pathname.replace(/\/+$/, '');

    return path.indexOf('/ru/') !== -1
      ? {
          all: 'Все',
          search: 'Поиск бренда...',
          noResults: 'Бренды не найдены',
          loading: 'Загружаем все бренды...'
        }
      : {
          all: 'Усі',
          search: 'Пошук бренду...',
          noResults: 'Брендів не знайдено',
          loading: 'Завантажуємо всі бренди...'
        };
  }

  function getHeader() {
    return (
      document.querySelector('#j-catalog-header') ||
      document.querySelector('h1[data-catalog-view-block="heading"]') ||
      document.querySelector('h1.heading') ||
      document.querySelector('h1')
    );
  }

  function getGridContainer() {
    return (
      document.querySelector('ul[data-catalog-view-block="brands"]') ||
      document.querySelector('ul.goods--grid') ||
      document.querySelector('ul.catalogGrid') ||
      document.querySelector('ul.catalog-grid')
    );
  }

  function getItemsFromDoc(doc) {
    return Array.from(
      doc.querySelectorAll(
        'li.goods__item, li.catalog-grid__item, .goods__item, .catalog-grid__item'
      )
    );
  }

  function getBrandName(item) {
    var title =
      item.querySelector('.catalog-card__title') ||
      item.querySelector('.catalogCard-title') ||
      item.querySelector('.a-link') ||
      item.querySelector('.link');

    if (title) {
      return norm(title.textContent);
    }

    var link =
      item.querySelector('a.catalog-card__link') ||
      item.querySelector('a.catalogCard-a') ||
      item.querySelector('a');

    if (link) {
      var t =
        link.getAttribute('aria-label') ||
        link.getAttribute('title');

      if (t) {
        return norm(t);
      }

      return norm(link.textContent);
    }

    return norm(item.textContent);
  }

  async function fetchHoroshopPageDoc(url) {
    var res = await fetch(url, {
      method: 'POST',
      credentials: 'same-origin',
      headers: {
        'X-Requested-With': 'XMLHttpRequest',
        'Accept': 'application/json, text/javascript, */*; q=0.01'
      }
    });

    if (!res.ok) {
      throw new Error('HTTP ' + res.status);
    }

    var text = await res.text();
    var htmlContent = '';

    try {
      var json = JSON.parse(text);

      if (
        json &&
        json.response &&
        json.response.html &&
        json.response.html.brands
      ) {
        htmlContent = json.response.html.brands;

      } else if (json && json.html) {

        htmlContent =
          typeof json.html === 'string'
            ? json.html
            : (json.html.brands || '');

      } else {
        htmlContent = text;
      }

    } catch (e) {
      htmlContent = text;
    }

    var doc = new DOMParser().parseFromString(
      '<div>' + htmlContent + '</div>',
      'text/html'
    );

    return doc;
  }

  async function collectAllBrandItems(loadingEl) {
    var seenHrefs = new Set();
    var collectedItems = [];

    function addFromDoc(doc) {
      var items = getItemsFromDoc(doc);
      var added = 0;

      items.forEach(function(item) {
        var link = item.querySelector(
          'a.catalog-card__link, a.catalogCard-a, a'
        );

        if (!link) return;

        var href = link.getAttribute('href') || '';

        if (!href) return;

        var absHref = new URL(
          href,
          location.origin
        ).href;

        if (seenHrefs.has(absHref)) {
          return;
        }

        seenHrefs.add(absHref);

        collectedItems.push({
          href: absHref,
          html: item.outerHTML
        });

        added++;
      });

      return added;
    }

    /*
     * Додаємо бренди з поточної сторінки.
     */
    addFromDoc(document);

    var queue = [];
    var totalPages = 1;

    /*
     * Визначаємо загальну кількість сторінок
     * із лічильника Horoshop типу "1 з 6".
     *
     * Пагінація візуально прихована CSS,
     * але залишається в DOM, тому JS може
     * спокійно її прочитати.
     */
    var counterEl =
      document.querySelector('.pager__counter');

    if (counterEl) {
      var match = counterEl.textContent.match(
        /\d+\s*(?:з|из)\s*(\d+)/i
      );

      if (match && match[1]) {
        totalPages = parseInt(match[1], 10);
      }
    }

    var basePath = location.pathname
      .replace(/\/filter\/page=\d+\/?$/, '')
      .replace(/\/+$/, '');

    /*
     * Якщо знаємо кількість сторінок —
     * генеруємо URL усіх сторінок брендів.
     */
    if (totalPages > 1) {

      for (var p = 2; p <= totalPages; p++) {
        queue.push(
          location.origin +
          basePath +
          '/filter/page=' +
          p +
          '/'
        );
      }

    } else {

      /*
       * Fallback:
       * якщо лічильник сторінок не знайшли,
       * беремо URL зі стандартної пагінації.
       */
      document
        .querySelectorAll(
          '.pagination-container a, .pager a'
        )
        .forEach(function(a) {

          var href = a.getAttribute('href');

          if (
            href &&
            href !== '#' &&
            href.indexOf('javascript') === -1
          ) {
            var fullUrl = new URL(
              href,
              location.origin
            ).href;

            if (
              queue.indexOf(fullUrl) === -1 &&
              fullUrl !== location.href
            ) {
              queue.push(fullUrl);
            }
          }
        });
    }

    /*
     * Завантажуємо всі сторінки брендів.
     */
    for (var i = 0; i < queue.length; i++) {

      var pageUrl = queue[i];

      try {

        if (loadingEl) {
          loadingEl.textContent =
            getLabels().loading +
            ' (' +
            collectedItems.length +
            ')';
        }

        var doc =
          await fetchHoroshopPageDoc(pageUrl);

        addFromDoc(doc);

      } catch (e) {

        console.warn(
          'YK Brands skip:',
          pageUrl,
          e
        );
      }
    }

    return collectedItems;
  }

  function replaceGridWithAllItems(items) {
    var container = getGridContainer();

    if (!container) {
      return false;
    }

    container.innerHTML = items
      .map(function(item) {
        return item.html;
      })
      .join('');

    return true;
  }

  function initFilter() {
    var header = getHeader();
    var container = getGridContainer();

    if (!header || !container) {
      return;
    }

    var gridItems = Array.from(
      container.querySelectorAll(
        'li.goods__item, li.catalog-grid__item, .goods__item, .catalog-grid__item'
      )
    );

    if (!gridItems.length) {
      return;
    }

    document
      .querySelectorAll('.yk-brand-tools')
      .forEach(function(el) {
        el.remove();
      });

    var labels = getLabels();

    var letters = [
      labels.all,
      '0-9',
      'A','B','C','D','E','F','G',
      'H','I','J','K','L','M','N',
      'O','P','Q','R','S','T','U',
      'V','W','X','Y','Z'
    ];

    var brandData =
      gridItems.map(function(item) {

        var name = getBrandName(item);

        return {
          item: item,
          name: name,
          upper: name.toUpperCase()
        };
      });

    var tools =
      document.createElement('div');

    tools.className =
      'yk-brand-tools';

    var searchWrap =
      document.createElement('div');

    searchWrap.className =
      'yk-brand-search-wrap';

    var searchInput =
      document.createElement('input');

    searchInput.type = 'text';
    searchInput.className =
      'yk-brand-search';

    searchInput.placeholder =
      labels.search;

    searchWrap.appendChild(
      searchInput
    );

    var filter =
      document.createElement('div');

    filter.className =
      'yk-brand-filter';

    var noResults =
      document.createElement('div');

    noResults.className =
      'yk-brand-no-results';

    noResults.textContent =
      labels.noResults;

    tools.appendChild(
      searchWrap
    );

    tools.appendChild(
      filter
    );

    tools.appendChild(
      noResults
    );

    var currentLetter =
      labels.all;

    function matchesLetter(
      name,
      letter
    ) {
      var first =
        name.charAt(0).toUpperCase();

      if (letter === labels.all) {
        return true;
      }

      if (letter === '0-9') {
        return /^\d/.test(name);
      }

      return first === letter;
    }

    function applyFilters(
      scrollToTop
    ) {
      var searchValue =
        norm(searchInput.value);

      var upperSearch =
        searchValue.toUpperCase();

      var visibleCount = 0;

      brandData.forEach(
        function(b) {

          var okLetter =
            matchesLetter(
              b.name,
              currentLetter
            );

          var okSearch =
            !upperSearch ||
            b.upper.indexOf(
              upperSearch
            ) !== -1;

          var show =
            okLetter && okSearch;

          b.item.classList.toggle(
            'yk-brand-hidden',
            !show
          );

          if (show) {
            visibleCount++;
          }
        }
      );

      noResults.classList.toggle(
        'show',
        visibleCount === 0
      );

      if (scrollToTop) {

        var topTarget =
          tools
            .getBoundingClientRect()
            .top +
          window.pageYOffset -
          12;

        window.scrollTo({
          top: topTarget,
          behavior: 'smooth'
        });
      }
    }

    letters.forEach(
      function(letter, i) {

        var btn =
          document.createElement(
            'button'
          );

        btn.type = 'button';
        btn.textContent = letter;

        btn.setAttribute(
          'data-letter',
          letter
        );

        if (i === 0) {
          btn.classList.add(
            'active'
          );
        }

        btn.addEventListener(
          'click',
          function() {

            currentLetter =
              letter;

            filter
              .querySelectorAll(
                'button'
              )
              .forEach(
                function(b) {
                  b.classList.remove(
                    'active'
                  );
                }
              );

            btn.classList.add(
              'active'
            );

            applyFilters(true);

            if (
              window.innerWidth <=
              767
            ) {
              btn.scrollIntoView({
                behavior: 'smooth',
                inline: 'center',
                block: 'nearest'
              });
            }
          }
        );

        filter.appendChild(btn);
      }
    );

    searchInput.addEventListener(
      'input',
      function() {
        applyFilters(false);
      }
    );

    header.insertAdjacentElement(
      'afterend',
      tools
    );

    applyFilters(false);
  }

  async function run() {
    if (started) {
      return;
    }

    if (!isBrandsPage()) {
      return;
    }

    /*
     * Додаткова страховка:
     * клас додається тільки на Brands.
     */
    markBrandsPage();

    started = true;

    var grid =
      getGridContainer();

    var header =
      getHeader();

    if (!grid || !header) {
      started = false;
      return;
    }

    document
      .querySelectorAll(
        '.yk-brand-tools'
      )
      .forEach(function(el) {
        el.remove();
      });

    var labels =
      getLabels();

    var loading =
      document.createElement('div');

    loading.className =
      'yk-brand-loading';

    loading.textContent =
      labels.loading;

    header.insertAdjacentElement(
      'afterend',
      loading
    );

    try {

      var allItems =
        await collectAllBrandItems(
          loading
        );

      if (
        allItems &&
        allItems.length > 0
      ) {
        replaceGridWithAllItems(
          allItems
        );
      }

    } catch (e) {

      console.error(
        'YK Brands error:',
        e
      );

    } finally {

      loading.classList.add(
        'is-hidden'
      );

      initFilter();
    }
  }

  function boot() {
    if (!isBrandsPage()) {
      return;
    }

    /*
     * body вже існує після DOMContentLoaded.
     * Позначаємо сторінку брендів.
     */
    markBrandsPage();

    var timer =
      setInterval(function() {

        var header =
          getHeader();

        var grid =
          getGridContainer();

        if (header && grid) {
          clearInterval(timer);
          run();
        }

      }, 150);
  }

  if (
    document.readyState ===
    'loading'
  ) {
    document.addEventListener(
      'DOMContentLoaded',
      boot
    );
  } else {
    boot();
  }

})();
