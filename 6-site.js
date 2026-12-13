/* زعرب — منطق الموقع (سلة + طلب واتساب) */
(function () {
  var Z = window.ZAARAB;
  var CART_KEY = 'zaarab-cart-v1';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  function money(n) { return n + ' ج'; }
  function itemBySlug(slug) {
    for (var i = 0; i < Z.items.length; i++) if (Z.items[i].slug === slug) return Z.items[i];
    return null;
  }
  function minPrice(it) {
    var m = Infinity;
    for (var k in it.prices) if (it.prices[k] < m) m = it.prices[k];
    return m;
  }
  function sizesOf(it) {
    return Z.sizeOrder.filter(function (s) { return it.prices[s] != null; });
  }

  /* ---------- السلة ---------- */
  function readCart() {
    try {
      var raw = localStorage.getItem(CART_KEY);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr.filter(function (l) { return itemBySlug(l.slug) && l.qty > 0; }) : [];
    } catch (e) { return []; }
  }
  function writeCart(lines) {
    try { localStorage.setItem(CART_KEY, JSON.stringify(lines)); } catch (e) {}
    paintCount();
  }
  function addLine(slug, size, qty) {
    var lines = readCart();
    var found = null;
    for (var i = 0; i < lines.length; i++) if (lines[i].slug === slug && lines[i].size === size) found = lines[i];
    if (found) found.qty += (qty || 1);
    else lines.push({ slug: slug, size: size, qty: qty || 1 });
    writeCart(lines);
  }
  function setQty(idx, qty) {
    var lines = readCart();
    if (!lines[idx]) return;
    if (qty <= 0) lines.splice(idx, 1); else lines[idx].qty = qty;
    writeCart(lines);
  }
  function cartCount() {
    return readCart().reduce(function (a, l) { return a + l.qty; }, 0);
  }
  function cartTotal() {
    return readCart().reduce(function (a, l) {
      var it = itemBySlug(l.slug);
      return a + (it ? it.prices[l.size] * l.qty : 0);
    }, 0);
  }
  function paintCount() {
    $$('[data-cart-count]').forEach(function (el) {
      var n = cartCount();
      el.textContent = n;
      el.hidden = n === 0;
    });
  }

  /* ---------- قائمة المنيو في الهوم ---------- */
  function renderMenuList() {
    var host = $('[data-menu-list]');
    if (!host) return;
    host.innerHTML = Z.items.map(function (it) {
      return '<li><a href="items.html#' + it.slug + '">' +
        '<span class="nm">' + it.name + '</span>' +
        '<span class="dots" aria-hidden="true"></span>' +
        '<span class="pr"><small>من</small>' + minPrice(it) + ' ج</span>' +
        '</a></li>';
    }).join('');
  }

  /* ---------- صفحة الأصناف ---------- */
  function renderItems() {
    var grid = $('[data-grid]');
    if (!grid) return;
    grid.innerHTML = Z.items.map(function (it) {
      var sizes = sizesOf(it);
      var media = it.img
        ? '<img src="' + it.img + '" alt="' + (it.alt || it.name) + '" loading="lazy" width="800" height="600">'
        : '<div class="tile"><div><b class="mono" aria-hidden="true">ز</b><span>صور قريب</span></div></div>';
      var chips = sizes.map(function (s, i) {
        return '<button class="size" type="button" data-size="' + s + '" data-price="' + it.prices[s] + '"' +
          (i === 0 ? ' aria-pressed="true"' : ' aria-pressed="false"') + '>' +
          '<span>' + Z.sizes[s].short + '</span><small>' + it.prices[s] + ' ج</small></button>';
      }).join('');
      return '<article class="item reveal" id="' + it.slug + '" data-slug="' + it.slug + '" data-cat="' + it.cat + '">' +
        '<figure>' + media + '</figure>' +
        '<div class="item-body">' +
          '<h3>' + it.name + '</h3>' +
          '<p class="item-desc">' + it.desc + '</p>' +
          '<div class="sizes" role="group" aria-label="اختار المقاس">' + chips + '</div>' +
          '<div class="item-foot">' +
            '<span class="from"><small>من</small> ' + minPrice(it) + ' ج</span>' +
            '<button class="btn-add" type="button" data-add>أضف للطلب</button>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');

    grid.addEventListener('click', function (e) {
      var sizeBtn = e.target.closest('.size');
      if (sizeBtn) {
        $$('.size', sizeBtn.parentNode).forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        sizeBtn.setAttribute('aria-pressed', 'true');
        return;
      }
      var addBtn = e.target.closest('[data-add]');
      if (addBtn) {
        var card = addBtn.closest('.item');
        var picked = $('.size[aria-pressed="true"]', card) || $('.size', card);
        addLine(card.getAttribute('data-slug'), picked.getAttribute('data-size'), 1);
        addBtn.textContent = 'اتضاف ✓';
        addBtn.classList.add('added');
        setTimeout(function () { addBtn.textContent = 'أضف للطلب'; addBtn.classList.remove('added'); }, 1400);
      }
    });

    var chipsHost = $('[data-filters]');
    if (chipsHost) {
      chipsHost.addEventListener('click', function (e) {
        var b = e.target.closest('.chip');
        if (!b) return;
        $$('.chip', chipsHost).forEach(function (c) { c.setAttribute('aria-pressed', 'false'); });
        b.setAttribute('aria-pressed', 'true');
        var cat = b.getAttribute('data-cat');
        $$('.item', grid).forEach(function (card) {
          var show = cat === 'all' || card.getAttribute('data-cat') === cat;
          card.style.display = show ? '' : 'none';
        });
      });
    }
    paintCount();
  }

  /* ---------- صفحة الطلب ---------- */
  function renderCart() {
    var host = $('[data-cart]');
    if (!host) return;
    var lines = readCart();
    if (!lines.length) {
      host.innerHTML = '<div class="cart-empty">السلة لسه فاضية.<br><a href="items.html">اختار من الأصناف</a> وأضفهم هنا.</div>' +
        '<div class="total"><span>الإجمالي</span><b>' + money(0) + '</b></div>';
    } else {
      host.innerHTML = lines.map(function (l, i) {
        var it = itemBySlug(l.slug);
        return '<div class="cart-line">' +
          '<div><div class="nm">' + it.name + '</div><div class="sz">' + Z.sizes[l.size].label + '</div></div>' +
          '<div class="ln">' + money(it.prices[l.size] * l.qty) + '</div>' +
          '<div class="qty">' +
            '<button type="button" data-q="-" data-i="' + i + '" aria-label="قلل">−</button>' +
            '<span class="n">' + l.qty + '</span>' +
            '<button type="button" data-q="+" data-i="' + i + '" aria-label="زود">+</button>' +
            '<button type="button" class="rm" data-rm data-i="' + i + '">امسح</button>' +
          '</div>' +
        '</div>';
      }).join('') +
      '<div class="total"><span>الإجمالي</span><b>' + money(cartTotal()) + '</b></div>';
    }
    var tot = $('[data-total]');
    if (tot) tot.textContent = money(cartTotal());
    paintCount();
  }

  function wireCart() {
    var host = $('[data-cart]');
    if (!host) return;
    host.addEventListener('click', function (e) {
      var q = e.target.closest('[data-q]');
      if (q) {
        var i = +q.getAttribute('data-i');
        var lines = readCart();
        var cur = lines[i] ? lines[i].qty : 0;
        setQty(i, cur + (q.getAttribute('data-q') === '+' ? 1 : -1));
        renderCart();
        return;
      }
      var rm = e.target.closest('[data-rm]');
      if (rm) { setQty(+rm.getAttribute('data-i'), 0); renderCart(); }
    });
  }

  function wireOrder() {
    var form = $('[data-order-form]');
    if (!form) return;
    var modeInputs = $$('input[name="mode"]', form);
    function mode() {
      var m = 'delivery';
      modeInputs.forEach(function (i) { if (i.checked) m = i.value; });
      return m;
    }
    function syncAddress() {
      var addrField = $('[data-addr-field]', form);
      if (!addrField) return;
      var isPickup = mode() === 'pickup';
      addrField.style.display = isPickup ? 'none' : '';
      $('input', addrField).required = !isPickup;
    }
    modeInputs.forEach(function (i) { i.addEventListener('change', syncAddress); });
    syncAddress();

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var lines = readCart();
      var ok = true;
      if (!lines.length) {
        var note = $('[data-empty-note]');
        if (note) note.classList.add('show');
        ok = false;
      }
      function check(sel, test) {
        var field = $(sel, form);
        var input = $('input,textarea', field);
        var good = test(input.value.trim());
        field.classList.toggle('bad', !good);
        return good;
      }
      var nameOk = check('[data-f-name]', function (v) { return v.length >= 2; });
      var phoneOk = check('[data-f-phone]', function (v) { return /^01[0125][0-9]{8}$/.test(v.replace(/\s|-/g, '')); });
      var addrOk = true;
      if (mode() === 'delivery') addrOk = check('[data-f-addr]', function (v) { return v.length >= 6; });
      if (!nameOk || !phoneOk || !addrOk || !lines.length) {
        var firstBad = $('.field.bad input, .field.bad textarea', form);
        if (firstBad) firstBad.focus();
        return;
      }

      var name = $('input', $('[data-f-name]', form)).value.trim();
      var phone = $('input', $('[data-f-phone]', form)).value.trim();
      var addr = $('input', $('[data-f-addr]', form));
      var addrVal = addr ? addr.value.trim() : '';
      var notes = $('textarea', $('[data-f-notes]', form)).value.trim();

      var msg = 'طلب جديد من موقع زعرب\n\n';
      lines.forEach(function (l, i) {
        var it = itemBySlug(l.slug);
        msg += (i + 1) + ') ' + it.name + ' — ' + Z.sizes[l.size].label + ' × ' + l.qty +
          ' = ' + money(it.prices[l.size] * l.qty) + '\n';
      });
      msg += '\nالإجمالي: ' + money(cartTotal()) + '\n';
      msg += '\nالاسم: ' + name;
      msg += '\nالموبايل: ' + phone;
      msg += '\nالاستلام: ' + (mode() === 'pickup' ? 'استلام من الفرع' : 'توصيل');
      if (mode() === 'delivery' && addrVal) msg += '\nالعنوان: ' + addrVal;
      if (notes) msg += '\nملاحظات: ' + notes;

      var url = 'https://wa.me/' + Z.phoneIntl + '?text=' + encodeURIComponent(msg);
      window.open(url, '_blank', 'noopener');
      var okMsg = $('[data-ok]');
      if (okMsg) okMsg.classList.add('show');
    });
  }

  /* ---------- الهوم: زرار عايم + بارالاكس ---------- */
  function wireHome() {
    var fab = $('[data-fab]');
    var panel = $('.menu-panel');
    if (fab && panel && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { fab.classList.toggle('show', en.isIntersecting); });
      }, { rootMargin: '0px 0px -55% 0px' }).observe(panel);
    } else if (fab) {
      fab.classList.add('show');
    }
    var disc = $('.disc-stage');
    if (disc && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var ticking = false;
      window.addEventListener('scroll', function () {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(function () {
          var y = window.scrollY || 0;
          var f = Math.min(y / 520, 1);
          disc.style.transform = 'translateY(' + (f * -26) + 'px) scale(' + (1 - f * 0.12) + ')';
          disc.style.opacity = String(1 - f * 0.55);
          ticking = false;
        });
      }, { passive: true });
    }
  }

  function wireReveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderMenuList();
    renderItems();
    wireCart();
    renderCart();
    wireOrder();
    wireHome();
    wireReveal();
    paintCount();
  });
})();
