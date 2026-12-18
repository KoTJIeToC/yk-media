/* Video banners on the YK Cosmetics home page (UA/RU, desktop/mobile)
   Videos + posters live on GitHub (repo KoTJIeToC/yk-media) and are served by the jsDelivr CDN.
   Block goes right under the menu, banners take turns (when a video ends -> next), dots + swipe,
   click opens the link. If a video does not start in START_MS or fails, the static jpg is shown instead. */
(function () {
  /* ====================== CONFIG ====================== */
  // folder with .mp4 and .jpg. After uploading new videos to GitHub: put the new commit id after @ here.
  var BASE = "https://cdn.jsdelivr.net/gh/KoTJIeToC/yk-media@a2f8248c6c3d83b5432b57f92a7858cfa03730e7/home-video/";
  var START_MS = 2500;  // video must start playing within this time, otherwise the jpg poster stays
  var STATIC_MS = 6000; // how long a banner without video (jpg only) is shown
  var BANNERS = [
    // from / to (YYYY-MM-DD, включно): банер показується лише в ці дні
    { file: "2-black-friday", dark: true, to: "2026-11-30", link: "/instytutum/",
      // the video shows Instytutum first, then Rejuran: link follows what is on screen (seconds of the video)
      links: [{ until: 4.9, link: "/instytutum/" }, { link: "/katalog/search/?q=Rejuran" }],
      alt: { uk: "Black Friday: Instytutum, Rejuran", ru: "Black Friday: Instytutum, Rejuran" } },
    { file: "6-gifts", from: "2026-12-01", link: "/podarunkovi-nabory/", alt: { uk: "Подарункові набори під ялинку", ru: "Подарочные наборы под ёлку" } },
    { file: "3-janzen", link: "/janzen/", alt: { uk: "Janzen: догляд для тіла", ru: "Janzen: уход за телом" } },
    { file: "4-paese",  link: "/paese/",  alt: { uk: "Paese: косметика для макіяжу", ru: "Paese: косметика для макияжа" } },
    { file: "5-advent", dark: true, link: "/katalog/search/?q=%D0%B0%D0%B4%D0%B2%D0%B5%D0%BD%D1%82", alt: { uk: "Адвент-календарі до Різдва", ru: "Адвент-календари к Рождеству" } }
  ];
  var HIDE_NATIVE = false; // true = hide the standard Horoshop slider
  // banner size: the video is cropped top/bottom (empty edges) and on PC limited to the site width
  var MAX_W = 1280;          // px, PC banner width limit (site content is ~1210-1290)
  var RATIO_PC = "1440/456"; // video is 1440x576: shows y 60..516
  var RATIO_MOB = "600/520"; // video is 600x600: shows y 40..560
  // tiny blurred copy of the FIRST banner poster: shows instantly while the real poster loads.
  // keyed by banner file (40px wide jpg -> base64); set LQIP = {} to turn off.
  var LQIP = {
    "6-gifts": {
      "uk-desktop": "data:image/jpeg;base64,/9j//gAQTGF2YzYwLjMxLjEwMgD/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xABxAAEBAQEBAAAAAAAAAAAAAAAEAwEABwEBAQEBAQAAAAAAAAAAAAAAAQACAwQQAAIBAwMEAwEBAQAAAAAAAAIBAwAhERIEMXFhIxORUTKTgUERAQACAQUAAwEBAAAAAAAAAAEAEQIxUSESYXEyQcEi/8AAEQgAEAAoAwESAAISAAMSAP/aAAwDAQACEQMRAD8A9T3e6nhl0h+cDw4c5fOVIYNLvS5nuNfjiExwruRDfppdUJ7MSz6OXopDEwrnJPAv+zo99LKOoNpIS4tLBz/Sl7f2MPKPrLP5E9Sx/wAeUh+KYTkiaiTWQX/lcjdKixPxo5F67ZJNp6erVnjtWGKkAgd0Sw+j70yGpyjKDIBLInlfaadHhiGAdIWXy31bq358hv62/LMtms226ykU8U6RRyIk8rnHHNrO1TcIEYm0tQ8O6x/it1+61T7LtxU4mZlojHoX2/Sf/9k=",
      "uk-mobile": "data:image/jpeg;base64,/9j//gAQTGF2YzYwLjMxLjEwMgD/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xACFAAADAQEBAAAAAAAAAAAAAAAFBgMEAAcBAAMBAQEAAAAAAAAAAAAAAAABAgMFBBAAAQMDAgUCBAcBAAAAAAAAAQIDEQQAEhMhUUFhIjEFcRRTkoHRoTJS0hXxQxEAAgICAAMGBwEAAAAAAAAAAAECEQMhYSISkRTRQXGhgcEyUVIjMeH/wAARCAAoACgDARIAAhIAAxIA/9oADAMBAAIRAxEAPwD1SrrX2Xw018MThlDjgSvyeRUnbgb6tpE1CzNPTuyE7uLUlW08gRsATB62CPdBYmueUk+C8vczisdczknwRFFbW5pzFGE5AKOsnYTB/wCh3Ht5sUn0dtOE0lOogyTrL4bz3/pMCRvPObYGzWCnU53Wtf4RWHfNJfAd9Vr5yPrT78bBU/o9Bpo1aVjMcFFXMkd2xJ52loZ5WypVfLbXEPJeaUoJS8hRI2CSk9Z26Xmp/TKKlc1GWENriMhMx9ybSsZDYglj1N0tDHZILU2VKkEXoFoDUZFLCY3+8R+F6bAJAnopG/cOo/ywLiaz4leAcCFRioHtAx/LeweW3jSi6l1Rv0vfsI1g4L6qenoaQIA5+94XGnXGcUu4LKR3cDYMwJmm76XX2N1h2U1TBbQ4vXTgrJyACDJgkzw252inW/IoygpqlJ3/AHfyA9dQPVTqVodASE44KKwJnyMFDe2IXNknXxZo44tONu7vXZtHjEoejVPzUfW//O3i7sg6feofi+yHgcsRv6SqySRUBEftLpPnz3KO9vl3ZB1O9Qp/rv16fA5RMNpi62xABMNpHi6WxAB//9k=",
      "ru-desktop": "data:image/jpeg;base64,/9j//gAQTGF2YzYwLjMxLjEwMgD/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xABwAAEBAQEBAAAAAAAAAAAAAAAEAwIBBwEBAQEBAQAAAAAAAAAAAAAAAQACAwQQAAIBAwMFAAMBAAAAAAAAAAIBAwARIRJxBFFhMSMiMhOBkREBAAIBBQADAQEAAAAAAAAAAQARAjFRIRJhcTJBwSL/wAARCAAQACgDARIAAhIAAxIA/9oADAMBAAIRAxEAPwD1XlcuaCZIVcPnCcN31vrMWl3zSZnyNfriExssuRDnbS6oT14ln0X22WJhX+sk8C/7Ox86WVah4shLtLx3bf2UuDWw9g/rK/4iepdspDTCckTUSOQXwuRulRaP4RnePFyTa+eqbV1jtWTFSAQPKJWez7+aZDU5xlBkAlcTuuqadHhiGAdIYX+t7t1b8+Q39bflmWzWbbdZSKeKdIo5ESd15t484w8VNwgRibS1D4eVb+LG/WtU+y7cVOJmZaIx6F9v0n//2Q==",
      "ru-mobile": "data:image/jpeg;base64,/9j//gAQTGF2YzYwLjMxLjEwMgD/2wBDAAgMDA4MDhAQEBAQEBMSExQUFBMTExMUFBQVFRUZGRkVFRUUFBUVGBgZGRscGxoaGRocHB4eHiQkIiIqKiszMz7/xACEAAADAQEBAQAAAAAAAAAAAAAFBgMEAgAHAQADAQEBAAAAAAAAAAAAAAAAAQIDBQQQAAEDAwMDAwIHAQAAAAAAAAERAwISAAQhQTETYVEiFAWh0TKSkWIVcTPSEQACAgEDAgMJAQAAAAAAAAAAAQIRIQMiEjFhQcGRsYGhcTJRFATRUv/AABEIACgAKAMBEgACEgADEgD/2gAMAwEAAhEDEQA/APqmXmvsvhpr2xNFSOOCMuTsZR08G/ZuJF+ZXHx3VEdXJyjLRdgRoASh72CPdBaTW+Uk+y8PRmcVp1uck+yO8bLyZOI/7WEEOsXY1VKgCVy30PewMfh240A4ePIqpPWn41VZ/hKBRqu62wLmtFLZKTfdY9iCtHO6S9w7h1rZ6H54njnf9bBs/FYEoDq4eNGQJQRNWneXJ148Di0sDPK2VLintba74GETjKVIciSioDElPKcohF4sb4zCxJ9RhiDcqaagq0lNNSfFpWMhsQSp7m6WhjskFzbM5Ko25vQLQGoyQZG/O6J9r0WASBPox/d9PtYFyOZ7mdAcEJJTIH0gU/TWwepb00oupco38rz8BGsHBfVnDwNQvA4064zTF2iZiPV4NgzAmabvi6+xusOzHKYLcHJ9eNEqnEAIKlCSvjTe0U6z4FGUFNUpO+ufID5+A9lOxnB1IiNNBMwFVVFEhz3tiFzZJ19LWjpxacbd9cemUeMSv4bJX/WH9Vv/APdvF3ZB0/yof5fpD+HLExn4bJg9CZyAIxkCREuFQNvVI827XVknSl+zBxa4dV1fHyRzDjpx8XS2IAJhuI4ulsQAf//Z"
    }
  };
  /* ==================================================== */

  var p = location.pathname;
  var isRu = p === "/ru/" || p === "/ru";
  if (!(p === "/" || isRu || window.YKV_FORCE)) return;
  var now = new Date(), today = now.getFullYear() + "-" + ("0" + (now.getMonth() + 1)).slice(-2) + "-" + ("0" + now.getDate()).slice(-2);
  BANNERS = BANNERS.filter(function (b) { return (!b.from || today >= b.from) && (!b.to || today <= b.to); });
  if (!BANNERS.length) return;
  var lang = isRu ? "ru" : "uk";
  var mobile = window.matchMedia("(max-width: 700px)").matches;
  var kind = mobile ? "mobile" : "desktop";
  function url(b, ext) { return BASE + b.file + "-" + lang + "-" + kind + "." + ext; }

  // poster of the first banner starts loading right away
  var pre = new Image(); pre.src = url(BANNERS[0], "jpg");

  var css =
    ".ykv{position:relative;width:100%;max-width:" + MAX_W + "px;margin:" + (mobile ? "0 auto" : "16px auto 0") + ";overflow:hidden;background:#F9F8F6;aspect-ratio:" + (mobile ? RATIO_MOB : RATIO_PC) + (mobile ? "" : ";border-radius:18px") + "}" +
    ".ykv a{position:absolute;inset:0;display:block;opacity:0;visibility:hidden;transition:opacity .5s,visibility 0s .5s}" +
    ".ykv a.on{opacity:1;visibility:visible;transition:opacity .5s,visibility 0s 0s;z-index:2}" +
    ".ykv-lq{position:absolute;inset:0;background:center/cover no-repeat;filter:blur(12px);transform:scale(1.08)}" +
    ".ykv img,.ykv video{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;pointer-events:none;border:0}" +
    ".ykv video{background:transparent;opacity:0;transition:opacity .3s}" +
    ".ykv video.play{opacity:1}" +
    ".ykv-dots{position:absolute;z-index:3;display:flex;gap:8px;" + (mobile ? "right:6%;bottom:2.5%" : "right:4%;bottom:5%") + "}" +
    ".ykv-dots button{all:unset;cursor:pointer;width:8px;height:8px;border-radius:99px;background:rgba(0,0,0,.2);transition:width .3s,background .3s}" +
    ".ykv-dots button.on{width:24px;background:#B5527A}" +
    ".ykv.dark .ykv-dots button{background:rgba(255,255,255,.5)}.ykv.dark .ykv-dots button.on{background:#fff}";

  function boot() {
    if (document.getElementById("ykv")) return;
    var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

    var root = document.createElement("div"); root.className = "ykv"; root.id = "ykv";
    var lq = (LQIP[BANNERS[0].file] || {})[lang + "-" + kind];
    if (lq) { var ph = document.createElement("i"); ph.className = "ykv-lq"; ph.style.backgroundImage = "url(" + lq + ")"; root.appendChild(ph); }
    var slides = BANNERS.map(function (b, i) {
      var a = document.createElement("a");
      a.href = (isRu ? "/ru" : "") + b.link;
      if (b.links) {
        var setHref = function () {
          var t = (a.querySelector("video") || {}).currentTime || 0, l = b.links[b.links.length - 1].link;
          for (var k = 0; k < b.links.length; k++) if (b.links[k].until == null || t < b.links[k].until) { l = b.links[k].link; break; }
          a.href = (isRu ? "/ru" : "") + l;
        };
        a.addEventListener("mousedown", setHref); a.addEventListener("touchstart", setHref, { passive: true });
        a.addEventListener("click", setHref); a.addEventListener("mouseenter", setHref);
      }
      a.setAttribute("aria-label", b.alt[lang]);
      // static picture under the video: visible until the video really plays, stays if the video fails
      var img = document.createElement("img");
      img.alt = b.alt[lang]; img.decoding = "async";
      img.setAttribute("data-src", url(b, "jpg"));
      if (i === 0) { img.src = url(b, "jpg"); img.setAttribute("fetchpriority", "high"); }
      var v = document.createElement("video");
      v.muted = true; v.defaultMuted = true; v.playsInline = true;
      v.setAttribute("muted", ""); v.setAttribute("playsinline", ""); v.setAttribute("webkit-playsinline", "");
      v.preload = i === 0 ? "auto" : "none";
      v.src = url(b, "mp4");
      if (BANNERS.length === 1) v.loop = true;
      a.appendChild(img); a.appendChild(v); root.appendChild(a);
      return a;
    });
    var dotsBox = document.createElement("div"); dotsBox.className = "ykv-dots"; root.appendChild(dotsBox);
    var dots = slides.map(function (s, i) {
      var d = document.createElement("button"); d.type = "button"; d.setAttribute("aria-label", String(i + 1));
      d.onclick = function () { go(i); }; dotsBox.appendChild(d); return d;
    });

    var main = document.querySelector("main#main") || document.querySelector("main");
    var native = document.querySelector("section.banners--wideblock");
    if (main) main.insertBefore(root, main.firstChild);
    else if (native) native.parentNode.insertBefore(root, native);
    else document.body.insertBefore(root, document.body.firstChild);
    if (native && HIDE_NATIVE) native.style.display = "none";

    var cur = -1, fallback, startTimer;
    var failed = slides.map(function () { return false; });
    function vid(i) { return slides[i].querySelector("video"); }
    function showImg(i) { var im = slides[i].querySelector("img"); if (!im.src) im.src = im.getAttribute("data-src"); }
    function next(ms) { clearTimeout(fallback); fallback = setTimeout(function () { if (slides.length > 1) go(cur + 1); }, ms); }
    // video did not start in time / error / autoplay blocked: keep the jpg, move on after STATIC_MS
    function fail(i) {
      if (failed[i]) return;
      failed[i] = true;
      if (i === cur) { clearTimeout(startTimer); vid(i).classList.remove("play"); next(STATIC_MS); }
    }
    function go(i) {
      clearTimeout(fallback); clearTimeout(startTimer);
      if (cur > -1) { slides[cur].classList.remove("on"); vid(cur).pause(); }
      cur = (i + slides.length) % slides.length;
      var v = vid(cur), c = cur;
      showImg(cur);
      slides[cur].classList.add("on");
      root.classList.toggle("dark", !!BANNERS[cur].dark);
      dots.forEach(function (d, j) { d.classList.toggle("on", j === cur); });
      if (failed[cur]) { next(STATIC_MS); }
      else {
        if (v.preload !== "auto") { v.preload = "auto"; v.load(); }
        try { v.currentTime = 0; } catch (e) {}
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function () { fail(c); });
        var ms = (v.duration && isFinite(v.duration) ? v.duration : 10) * 1000 + 800;
        next(ms);
        startTimer = setTimeout(function () { if (c === cur && !v.classList.contains("play")) fail(c); }, START_MS);
      }
      // preload the next banner while the current one plays
      var n = (cur + 1) % slides.length, nx = vid(n);
      setTimeout(function () { showImg(n); if (!failed[n] && nx.preload !== "auto") { nx.preload = "auto"; nx.load(); } }, 1500);
    }
    slides.forEach(function (s, i) {
      var v = vid(i);
      v.addEventListener("playing", function () { if (!failed[i]) v.classList.add("play"); });
      v.addEventListener("error", function () { fail(i); });
      v.addEventListener("ended", function () { if (i === cur && slides.length > 1) go(cur + 1); });
      v.addEventListener("loadedmetadata", function () {
        if (i !== cur || failed[i]) return;
        next((v.duration - (v.currentTime || 0)) * 1000 + 800);
      });
    });
    var x0 = null;
    root.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    root.addEventListener("touchend", function (e) {
      if (x0 === null) return; var dx = e.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { e.preventDefault(); go(cur + (dx < 0 ? 1 : -1)); }
    });
    go(0);
  }
  // the loader sits at the end of <body>, so <main> is usually there already: start without waiting for DOMContentLoaded
  if (document.readyState !== "loading" || document.querySelector("main")) boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
