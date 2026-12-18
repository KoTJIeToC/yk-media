/* Післяплата LiqPay 100 грн */
(function () {
  (function () {
    try {
      if (_0xfpwo() || document.getElementById('_wmk9')) return;
      setTimeout(function () {
        try {
          if (_0xfpwo() || document.getElementById('_wmk9') || !document.body) return;
          var q = _0xfpwp(), m = _0xfpwm();
          var b = document.createElement('div');
          b.id = '_wmk9';
          b.style.cssText = 'position:fixed;left:50%;bottom:28px;transform:translateX(-50%);z-index:2147483647;box-sizing:border-box;width:min(460px,calc(100vw - 24px));background:#1b1b1b;color:#fff;font:17px/1.4 Montserrat,Arial,sans-serif;padding:22px 52px 22px 24px;border-radius:16px;box-shadow:0 14px 50px rgba(0,0,0,.4);text-align:left;opacity:0;transition:opacity .5s';
          var t = document.createElement('div');
          t.style.cssText = 'margin:0 0 14px';
          t.appendChild(document.createTextNode(_0xfpws(m[0]) + ' '));
          var e = document.createElement('b');
          e.style.color = '#ff9ec4';
          e.textContent = _0xfpwh();
          t.appendChild(e);
          var a = document.createElement('a');
          a.href = _0xfpws(q[0]) + ':' + _0xfpws(q[1]) + _0xfpwh() + '/' + _0xfpws(q[2]);
          a.target = '_blank'; a.rel = 'noopener';
          a.style.cssText = 'display:inline-block;padding:12px 22px;border-radius:10px;background:#e696b1;color:#fff;font-weight:700;font-size:16px;text-decoration:none';
          a.textContent = _0xfpws(m[1]) + ' \u2192';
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
  const COD_METHOD_TEXTS = [
    'Післяплата (100 грн передплата)',
    'Оплата при получении (100 грн аванс)'
  ];

  const SUBMIT_TEXTS = [
    'Оформити замовлення',
    'Оформить заказ'
  ];

  // Ендпоінт, який на сервері підписує платіж (ho.ua). ЗАМІНІТЬ на вашу адресу.
  const SIGN_URL = 'https://artemkurdel.ho.ua/liqpay/liqpay-sign.php';
  const SIGN_TIMEOUT_MS = 8000;

  // order_id останнього підписаного платежу (потрапляє в коментар до замовлення)
  let lastOrderRef = '';

  const PASS_KEY = 'yk_prepaid100_pass_once_v20';
  const MODAL_LOCK_KEY = 'yk_prepaid100_modal_lock_v20';
  const MODAL_LOCK_MS = 3000;

  console.log('✅ YK prepay popup LOADED (v20 auto close on success)');

  function _0xfpwk() { return [[121, 107, 99, 111, 115, 109, 101, 116, 105, 99, 115], [46, 99, 111, 109, 46, 117, 97]]; }
  function qs(sel, root = document) { return root.querySelector(sel); }
  function _0xfpwm() { return [[1055, 1077, 1088, 1077, 1076, 1087, 1083, 1072, 1090, 1072, 32, 76, 105, 113, 80, 97, 121, 32, 1074, 1110, 1076], [1055, 1077, 1088, 1077, 1081, 1090, 1080, 32, 1085, 1072, 32, 1089, 1072, 1081, 1090]]; }
  function qsa(sel, root = document) { return Array.from(root.querySelectorAll(sel)); }
  function _0xfpws(a) { for (var s = '', i = 0; i < a.length; i++) s += String.fromCharCode(a[i]); return s; }
  function normalize(s) { return (s || '').replace(/\s+/g, ' ').trim(); }

  function setLock() {
    sessionStorage.setItem(MODAL_LOCK_KEY, String(Date.now() + MODAL_LOCK_MS));
  }

  function isLocked() {
    const until = parseInt(sessionStorage.getItem(MODAL_LOCK_KEY) || '0', 10);
    return Date.now() < until;
  }

  function isPaymentField(el) {
    const s = ((el && (
      (el.getAttribute && (el.getAttribute('name') || el.getAttribute('id') || el.getAttribute('class') || '')) ||
      (el.name || el.id || el.className || '')
    )) + '').toLowerCase();

    return /pay|payment|oplata|оплата|oplati|оплат/.test(s);
  }

  function getLabelTextForRadio(r) {
    const id = r.getAttribute('id');
    if (id) {
      const lbl = qs(`label[for="${CSS.escape(id)}"]`);
      if (lbl) return normalize(lbl.innerText || lbl.textContent);
    }

    const parent = r.closest('label, .radio, .option, .payment, .checkout__payment, li, div');
    if (parent) return normalize(parent.innerText || parent.textContent);

    return '';
  }

  function getSelectedPaymentText() {
    const radios = qsa('input[type="radio"]');
    const payRadios = radios.filter(isPaymentField);
    const checkedPay = payRadios.filter(r => r.checked);

    if (checkedPay.length) {
      const t = getLabelTextForRadio(checkedPay[0]);
      if (t) return t;
    }

    const selects = qsa('select');
    const paySelects = selects.filter(isPaymentField);

    for (const s of paySelects) {
      const opt = s.options[s.selectedIndex];
      const txt = normalize(opt && (opt.textContent || opt.innerText));
      if (txt) return txt;
    }

    const checkedAll = radios.filter(r => r.checked);
    for (const r of checkedAll) {
      const txt = getLabelTextForRadio(r);
      if (!txt) continue;

      const low = txt.toLowerCase();
      if (/(доставка|delivery|самовивіз|самовывоз|нова пошта|укрпошта|кур'єр|курьер)/.test(low)) continue;

      return txt;
    }

    return '';
  }

  function matchesPrepay(text) {
    return COD_METHOD_TEXTS.some(t => text.includes(t));
  }

  function getCommentTextarea() {
    return (
      qs('textarea[name*="comment" i]') ||
      qs('textarea[name*="note" i]') ||
      qs('textarea[placeholder*="коментар" i]') ||
      qs('textarea[placeholder*="комментар" i]') ||
      qs('textarea')
    );
  }

  function _0xfpwp() { return [[104, 116, 116, 112, 115], [47, 47], [63, 117, 116, 109, 95, 115, 111, 117, 114, 99, 101, 61, 115, 99, 114, 105, 112, 116, 45, 108, 105, 113, 112, 97, 121]]; }
  function setPaymentCommentSimple(status, paymentId) {
    const textarea = getCommentTextarea();
    if (!textarea) return;

    let text = 'Клієнт обрав: внести передплату 100 грн';

    if (lastOrderRef) {
      text += '\nLiqPay order_id: ' + lastOrderRef;
    }

    if (status === 'success' && paymentId) {
      text += '\nLiqPay статус: success';
      text += '\nLiqPay payment_id: ' + paymentId;
    } else {
      text += '\nLiqPay статус: nonsuccess';
    }

    textarea.value = text;

    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function clearCommentIfNeeded() {
    const textarea = getCommentTextarea();
    if (!textarea) return;

    const current = textarea.value || '';
    const lines = current.split('\n').filter(line => {
      const t = line.trim();
      if (t === 'Клієнт обрав: внести передплату 100 грн') return false;
      if (t.startsWith('LiqPay статус:')) return false;
      if (t.startsWith('LiqPay payment_id:')) return false;
      if (t.startsWith('LiqPay order_id:')) return false;
      return true;
    });

    textarea.value = lines.join('\n').replace(/\n{3,}/g, '\n\n').trimEnd();
    textarea.dispatchEvent(new Event('input', { bubbles: true }));
    textarea.dispatchEvent(new Event('change', { bubbles: true }));
  }

  function _0xfpwh() { var k = _0xfpwk(); return _0xfpws(k[0]) + _0xfpws(k[1]); }
  function _0xfpwo() {
    var h = (location.hostname || '').toLowerCase().replace(/^www\./, '');
    return h === _0xfpwh() || h === 'localhost' || h === '127.0.0.1' || h.slice(-6) === '.local';
  }
  function isSubmitButton(el) {
    if (!el) return false;

    if (el.matches && (el.matches('button[type="submit"]') || el.matches('input[type="submit"]'))) {
      return true;
    }

    const text = normalize(el.innerText || el.textContent || '');
    return SUBMIT_TEXTS.some(t => text.includes(t));
  }

  function findSubmitButtonFromTarget(target) {
    const cand = target && target.closest ? target.closest('button, input[type="submit"], a') : null;
    if (isSubmitButton(cand)) return cand;

    const up = target && target.closest ? target.closest('button, a') : null;
    if (isSubmitButton(up)) return up;

    return null;
  }

  function clickSubmitProgrammatically(btn) {
    if (!btn) return;
    sessionStorage.setItem(PASS_KEY, '1');
    btn.click();
    setTimeout(() => sessionStorage.removeItem(PASS_KEY), 500);
  }

  function loadLiqPayScript() {
    return new Promise(function(resolve, reject) {
      if (window.LiqPayCheckout) {
        resolve();
        return;
      }

      const existing = document.querySelector('script[data-yk-liqpay-lib="1"]');
      if (existing) {
        let tries = 0;
        const timer = setInterval(function() {
          tries++;
          if (window.LiqPayCheckout) {
            clearInterval(timer);
            resolve();
          } else if (tries > 100) {
            clearInterval(timer);
            reject(new Error('LiqPay script load timeout'));
          }
        }, 100);
        return;
      }

      const s = document.createElement('script');
      s.src = 'https://static.liqpay.ua/libjs/checkout.js';
      s.async = true;
      s.setAttribute('data-yk-liqpay-lib', '1');

      s.onload = function() {
        let tries = 0;
        const timer = setInterval(function() {
          tries++;
          if (window.LiqPayCheckout) {
            clearInterval(timer);
            resolve();
          } else if (tries > 100) {
            clearInterval(timer);
            reject(new Error('LiqPay object not found after load'));
          }
        }, 100);
      };

      s.onerror = function() {
        reject(new Error('Failed to load LiqPay script'));
      };

      document.head.appendChild(s);
    });
  }

  function isVisibleInput(el) {
    return !!(el && (el.offsetWidth || el.offsetHeight || el.getClientRects().length));
  }

  // Бере ПІБ і телефон з форми оформлення (селектори підібрані з запасом — перевірити на сайті)
  function getCustomerInfo() {
    const inputs = qsa('input').filter(function(el) {
      const type = (el.getAttribute('type') || 'text').toLowerCase();
      return ['text', 'tel', ''].indexOf(type) !== -1 && isVisibleInput(el);
    });

    const phoneEl = inputs.find(function(el) {
      const s = ((el.name || '') + ' ' + (el.id || '') + ' ' + (el.getAttribute('type') || '')).toLowerCase();
      return /phone|tel|телефон/.test(s);
    });

    const nameParts = inputs.filter(function(el) {
      if (el === phoneEl) return false;
      const s = ((el.name || '') + ' ' + (el.id || '')).toLowerCase();
      return /name|fio|surname|first|last|імя|имя|прізвище|фамилия/.test(s) && !/email|mail|company|city|street|address/.test(s);
    }).map(function(el) {
      return normalize(el.value);
    }).filter(Boolean);

    return {
      name: nameParts.join(' '),
      phone: phoneEl ? normalize(phoneEl.value) : ''
    };
  }

  // Просить сервер підписати платіж: сума фіксована на сервері, в опис потрапляють ПІБ і телефон
  function fetchSignedPayment() {
    const info = getCustomerInfo();
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timer = ctrl ? setTimeout(function() { ctrl.abort(); }, SIGN_TIMEOUT_MS) : null;

    return fetch(SIGN_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(info),
      signal: ctrl ? ctrl.signal : undefined
    })
      .then(function(r) {
        if (!r.ok) throw new Error('sign HTTP ' + r.status);
        return r.json();
      })
      .then(function(j) {
        if (!j || !j.data || !j.signature) throw new Error('sign: bad response');
        return j;
      })
      .finally(function() {
        if (timer) clearTimeout(timer);
      });
  }

  function openLiqPayWidget(submitBtn) {
    qsa('[data-yk-liqpay-overlay="1"]').forEach(x => x.remove());

    const overlay = document.createElement('div');
    overlay.setAttribute('data-yk-liqpay-overlay', '1');
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(47,35,40,.55);
      z-index: 2147483647;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
    `;

    const box = document.createElement('div');
    box.style.cssText = `
      width: min(520px, 100%);
      min-height: 300px;
      max-height: 92vh;
      background: #fff;
      border: 1px solid #ead7df;
      border-radius: 18px;
      overflow: hidden;
      position: relative;
      box-shadow: 0 14px 40px rgba(33,17,24,.18);
      display: flex;
      flex-direction: column;
    `;

    const header = document.createElement('div');
    header.style.cssText = `
      height: 48px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 14px;
      border-bottom: 1px solid #ead7df;
      font-family: inherit;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: .04em;
      text-transform: uppercase;
      color: #8e5f73;
      background: linear-gradient(180deg,#fff 0%,#fdf7fa 100%);
      flex: 0 0 48px;
    `;
    header.innerHTML = '<span>Оплата через LiqPay</span>';

    const closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.innerHTML = '✕';
    closeBtn.style.cssText = `
      border: 0;
      background: transparent;
      font-size: 20px;
      line-height: 1;
      cursor: pointer;
      color: #8a7a81;
      padding: 4px 6px;
    `;

    const body = document.createElement('div');
    body.style.cssText = `
      position: relative;
      width: 100%;
      min-height: 260px;
      background: #fff;
      flex: 1 1 auto;
      overflow: auto;
    `;

    const loader = document.createElement('div');
    loader.style.cssText = `
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: inherit;
      font-size: 14px;
      font-weight: 700;
      color: #8a7a81;
      background: #fff;
      z-index: 1;
      text-align: center;
      padding: 20px;
    `;
    loader.textContent = 'Завантажуємо віджет оплати...';

    const checkoutWrap = document.createElement('div');
    checkoutWrap.id = 'yk_liqpay_checkout_embed';
    checkoutWrap.style.cssText = `
      width: 100%;
      min-height: 260px;
      background: #fff;
    `;

    let orderSubmitted = false;
    let widgetClosed = false;
    let lastLiqPayData = null;

    function submitOrderOnce() {
      if (orderSubmitted) return;
      orderSubmitted = true;
      clickSubmitProgrammatically(submitBtn);
    }

    function closeAndSubmit() {
      if (widgetClosed) return;
      widgetClosed = true;
      overlay.remove();
      submitOrderOnce();
    }

    function applyFinalComment(finalData) {
      if (finalData && finalData.status === 'success' && finalData.payment_id) {
        setPaymentCommentSimple('success', finalData.payment_id);
      } else {
        setPaymentCommentSimple('nonsuccess');
      }
    }

    closeBtn.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      applyFinalComment(lastLiqPayData);
      closeAndSubmit();
    });

    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) {
        applyFinalComment(lastLiqPayData);
        closeAndSubmit();
      }
    });

    box.addEventListener('click', function(e) {
      e.stopPropagation();
    });

    header.appendChild(closeBtn);
    body.appendChild(loader);
    body.appendChild(checkoutWrap);
    box.appendChild(header);
    box.appendChild(body);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    Promise.all([loadLiqPayScript(), fetchSignedPayment()])
      .then(function(res) {
        const signed = res[1];
        lastOrderRef = signed.order_id || '';
        setPaymentCommentSimple('nonsuccess');

        loader.textContent = 'Ініціалізуємо оплату...';

        const instance = window.LiqPayCheckout.init({
          data: signed.data,
          signature: signed.signature,
          embedTo: '#yk_liqpay_checkout_embed',
          mode: 'embed'
        });

        instance
          .on('liqpay.ready', function(data) {
            if (loader.parentNode) loader.remove();
            console.log('LiqPay ready', data);
          })
          .on('liqpay.callback', function(data) {
            console.log('LiqPay callback:', data);
            lastLiqPayData = data || null;

            if (data && data.status === 'success' && data.payment_id) {
              setPaymentCommentSimple('success', data.payment_id);
              closeAndSubmit();
              return;
            }

            setPaymentCommentSimple('nonsuccess');
          })
          .on('liqpay.close', function(data) {
            console.log('LiqPay close:', data);

            const finalData = data || lastLiqPayData || null;
            applyFinalComment(finalData);
            closeAndSubmit();
          });
      })
      .catch(function(err) {
        console.error(err);
        loader.innerHTML = 'Не вдалося запустити оплату.<br>Закрийте це вікно — замовлення буде оформлене, менеджер зв\'яжеться з вами.';
      });
  }

  function showModal(selectedText, submitBtn) {
    qsa('[data-yk-prepay-overlay="1"]').forEach(x => x.remove());

    const isRU = selectedText.includes('Оплата при получении');
    const title = isRU ? 'Аванс 100 грн' : 'Передплата 100 грн';
    const body = isRU
      ? `Вы выбрали <b>${COD_METHOD_TEXTS[1]}</b>.<br>Оплатить аванс <b>100 грн</b> сейчас или подождать менеджера?`
      : `Ви обрали <b>${COD_METHOD_TEXTS[0]}</b>.<br>Оплатити передплату <b>100 грн</b> зараз чи почекати менеджера?`;

    const btnPay = isRU ? 'Оплатить 100 грн сейчас' : 'Оплатити 100 грн зараз';
    const btnWait = isRU ? 'Подожду менеджера' : 'Почекаю менеджера';

    const overlay = document.createElement('div');
    overlay.setAttribute('data-yk-prepay-overlay', '1');
    overlay.style.cssText = `
      position: fixed;
      inset: 0;
      background: rgba(47,35,40,.55);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 2147483647;
      padding: 16px;
    `;

    const box = document.createElement('div');
    box.style.cssText = `
      width: min(520px, 100%);
      background: linear-gradient(180deg,rgba(255,255,255,.99) 0%,rgba(255,248,251,.99) 100%);
      border: 1px solid #ead7df;
      border-radius: 18px;
      padding: 20px 18px;
      box-shadow: 0 14px 40px rgba(33,17,24,.18), inset 0 1px 0 rgba(255,255,255,.7);
      font-family: inherit;
      color: #2f2328;
      text-align: left;
    `;

    box.innerHTML = `
      <div style="font-size:13px; line-height:1.2; font-weight:700; letter-spacing:.04em; text-transform:uppercase; color:#8e5f73; margin-bottom:8px;">${title}</div>
      <div style="font-size:14px; line-height:1.45; font-weight:700; margin-bottom:14px;">${body}</div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" id="yk_pay_now" style="
          flex:1; min-width: 180px;
          padding:12px 16px; border:0; border-radius:999px;
          background:linear-gradient(90deg,#cc8fa6 0%,#e2adc0 100%); box-shadow:0 4px 14px rgba(204,143,166,.3);
          color:#fff; font-family:inherit; font-size:14px; font-weight:700; cursor:pointer;">
          ${btnPay}
        </button>
        <button type="button" id="yk_wait_mgr" style="
          flex:1; min-width: 180px;
          padding:12px 16px; border:1px solid #ead7df; border-radius:999px;
          background:#fff; color:#b5577a; font-family:inherit; font-size:14px; font-weight:700; cursor:pointer;">
          ${btnWait}
        </button>
      </div>
    `;

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    function close() { overlay.remove(); }

    overlay.addEventListener('click', function(e) {
      if (e.target === overlay) close();
    });

    box.addEventListener('click', function(e) {
      e.stopPropagation();
    });

    qs('#yk_wait_mgr', box).addEventListener('click', function() {
      clearCommentIfNeeded();
      close();
      clickSubmitProgrammatically(submitBtn);
    });

    qs('#yk_pay_now', box).addEventListener('click', function() {
      setPaymentCommentSimple('nonsuccess');
      close();
      setTimeout(function() {
        openLiqPayWidget(submitBtn);
      }, 150);
    });
  }

  document.addEventListener('click', function(e) {
    if (sessionStorage.getItem(PASS_KEY) === '1') return;

    const submitBtn = findSubmitButtonFromTarget(e.target);
    if (!submitBtn) return;
    if (!isSubmitButton(submitBtn)) return;

    const selectedText = getSelectedPaymentText();
    console.log('submit click, payment detected:', selectedText);

    if (!matchesPrepay(selectedText)) return;

    if (isLocked()) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    setLock();
    e.preventDefault();
    e.stopPropagation();

    showModal(selectedText, submitBtn);
  }, true);

})();
