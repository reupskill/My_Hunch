/* ═══════════════════════════════════════════════════════════════
   HUNCH — SHARED JAVASCRIPT  v1.0
   ═══════════════════════════════════════════════════════════════ */

(function () {
  'use strict';

  /* Enable JS-driven animations — must run before anything else */
  document.documentElement.classList.add('js');

  /* ─── NAV SCROLL ──────────────────────────────────────────── */
  const nav = document.querySelector('.nav');

  function onNavScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
  }

  if (nav) {
    window.addEventListener('scroll', onNavScroll, { passive: true });
    onNavScroll();

    // Mark active link based on current page
    const page = location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('.nav__link').forEach(function (link) {
      const href = link.getAttribute('href') || '';
      if (href && (href === page || href.endsWith('/' + page))) {
        link.classList.add('active');
      }
    });
  }

  /* ─── MOBILE MENU ─────────────────────────────────────────── */
  const hamburger = document.querySelector('.nav__hamburger');
  const overlay   = document.querySelector('.nav-overlay');
  const closeBtn  = document.querySelector('.nav-overlay__close');

  if (hamburger && overlay) {
    hamburger.addEventListener('click', function () {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });

    function closeOverlay() {
      overlay.classList.remove('open');
      document.body.style.overflow = '';
    }

    if (closeBtn) closeBtn.addEventListener('click', closeOverlay);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeOverlay();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeOverlay();
    });

    // Close on nav link click inside overlay
    overlay.querySelectorAll('.nav-overlay__link, .btn').forEach(function (el) {
      el.addEventListener('click', closeOverlay);
    });
  }

  /* ─── SCROLL REVEAL ───────────────────────────────────────── */
  var revealEls = document.querySelectorAll('.reveal');

  if (revealEls.length && 'IntersectionObserver' in window) {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;

        // Calculate stagger delay among siblings with .reveal
        var siblings = Array.from(
          (el.parentElement || document).querySelectorAll(':scope > .reveal')
        );
        var idx = siblings.indexOf(el);
        var delay = idx >= 0 ? idx * 0.08 : 0;

        el.style.transitionDelay = delay + 's';
        el.classList.add('revealed');
        revealObserver.unobserve(el);
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -40px 0px' });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // Fallback: reveal everything immediately
    revealEls.forEach(function (el) { el.classList.add('revealed'); });
  }

  /* ─── STAT COUNTERS ───────────────────────────────────────── */
  function animateCounter(el) {
    var rawTarget = el.dataset.target || '0';
    var prefix    = el.dataset.prefix || '';
    var suffix    = el.dataset.suffix || '';

    // Strip non-numeric except decimal point
    var numStr  = rawTarget.replace(/[^0-9.]/g, '');
    var target  = parseFloat(numStr) || 0;
    var isFloat = numStr.indexOf('.') !== -1;

    var duration = 1800;
    var startTime = null;

    function easeOutCubic(t) { return 1 - Math.pow(1 - t, 3); }

    function step(now) {
      if (!startTime) startTime = now;
      var progress = Math.min((now - startTime) / duration, 1);
      var eased    = easeOutCubic(progress);
      var value    = eased * target;

      var display;
      if (isFloat) {
        display = value.toFixed(2);
      } else if (target >= 1000) {
        display = Math.floor(value).toLocaleString();
      } else {
        display = Math.floor(value).toString();
      }

      el.textContent = prefix + display + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        // Final value
        var finalDisplay = isFloat
          ? target.toFixed(2)
          : (target >= 1000 ? target.toLocaleString() : target.toString());
        el.textContent = prefix + finalDisplay + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  var counterEls = document.querySelectorAll('[data-counter]');
  if (counterEls.length && 'IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    counterEls.forEach(function (el) { counterObserver.observe(el); });
  }

  /* ─── BAR FILL ANIMATIONS ─────────────────────────────────── */
  var barFills = document.querySelectorAll('.market-bar__fill, .acc-bar__fill');
  if (barFills.length && 'IntersectionObserver' in window) {
    var barObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var target = entry.target.dataset.width || '0';
        // Small delay so the animation is visible
        setTimeout(function () {
          entry.target.style.width = target + '%';
        }, 100);
        barObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    barFills.forEach(function (el) { barObserver.observe(el); });
  }

  /* ─── EARNINGS BAR ANIMATIONS ─────────────────────────────── */
  var earningsBars = document.querySelectorAll('.earnings-bar');
  if (earningsBars.length && 'IntersectionObserver' in window) {
    var earningsObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var h = entry.target.dataset.height || '0';
        setTimeout(function () {
          entry.target.style.height = h + 'px';
        }, 100);
        earningsObserver.unobserve(entry.target);
      });
    }, { threshold: 0.1 });
    earningsBars.forEach(function (el) { earningsObserver.observe(el); });
  }

  /* ─── COUNTDOWN TIMERS ────────────────────────────────────── */
  function formatCountdown(diff) {
    var days  = Math.floor(diff / 86400000);
    var hours = Math.floor((diff % 86400000) / 3600000);
    var mins  = Math.floor((diff % 3600000) / 60000);
    if (days > 0)  return days + 'd ' + hours + 'h';
    if (hours > 0) return hours + 'h ' + mins + 'm';
    return mins + 'm';
  }

  function createCountdown(el, targetDate) {
    function update() {
      var now  = Date.now();
      var diff = targetDate - now;
      if (diff <= 0) {
        el.textContent = 'Closed';
        return;
      }
      el.textContent = formatCountdown(diff);
      if (diff < 86400000) el.classList.add('urgent'); // < 1 day
    }
    update();
    setInterval(update, 60000);
  }

  document.querySelectorAll('[data-countdown]').forEach(function (el) {
    var ms = parseInt(el.dataset.countdown, 10);
    if (!isNaN(ms) && ms > 0) {
      createCountdown(el, Date.now() + ms);
    }
  });

  /* ─── FILTER TABS (Markets page) ─────────────────────────── */
  var filterTabsEl  = document.querySelector('.filter-tabs');
  var filterCards   = document.querySelectorAll('[data-category]');
  var sortSelectEl  = document.querySelector('.filter-select');
  var searchInputEl = document.querySelector('.filter-search');

  if (filterTabsEl && filterCards.length) {

    function applyFilters() {
      var activeTab      = filterTabsEl.querySelector('.filter-tab.active');
      var activeCategory = activeTab ? (activeTab.dataset.filter || 'all') : 'all';
      var sortValue      = sortSelectEl ? sortSelectEl.value : 'active';
      var searchVal      = searchInputEl ? searchInputEl.value.toLowerCase().trim() : '';

      var cards = Array.from(filterCards);

      // Show/hide
      cards.forEach(function (card) {
        var cat   = card.dataset.category || '';
        var title = (card.querySelector('.event-card__title') || {}).textContent || '';
        var catOk = activeCategory === 'all' || cat === activeCategory;
        var txtOk = !searchVal || title.toLowerCase().indexOf(searchVal) !== -1;
        card.style.display = (catOk && txtOk) ? '' : 'none';
      });

      // Sort visible cards
      var grid    = filterCards[0] && filterCards[0].parentElement;
      var visible = cards.filter(function (c) { return c.style.display !== 'none'; });

      if (grid && visible.length) {
        if (sortValue === 'closing') {
          visible.sort(function (a, b) {
            return (parseInt(a.dataset.days) || 999) - (parseInt(b.dataset.days) || 999);
          });
        } else if (sortValue === 'newest') {
          visible.sort(function (a, b) {
            return (parseInt(b.dataset.id) || 0) - (parseInt(a.dataset.id) || 0);
          });
        } else {
          // Most active: by positions
          visible.sort(function (a, b) {
            return (parseInt(b.dataset.positions) || 0) - (parseInt(a.dataset.positions) || 0);
          });
        }
        visible.forEach(function (c) { grid.appendChild(c); });
      }

      // Fade in
      visible.forEach(function (card, i) {
        card.style.opacity = '0';
        card.style.transform = 'translateY(12px)';
        card.style.transition = 'none';
        setTimeout(function () {
          card.style.transition = 'opacity 0.3s ease, transform 0.3s ease';
          card.style.transitionDelay = (i * 0.04) + 's';
          card.style.opacity = '1';
          card.style.transform = 'translateY(0)';
        }, 16);
      });

      // Re-trigger bar fills on visible cards
      var barsInVisible = [];
      visible.forEach(function (card) {
        card.querySelectorAll('.market-bar__fill').forEach(function (b) {
          barsInVisible.push(b);
        });
      });
      barsInVisible.forEach(function (b) {
        b.style.width = '0';
        setTimeout(function () {
          b.style.width = (b.dataset.width || '0') + '%';
        }, 200);
      });
    }

    filterTabsEl.querySelectorAll('.filter-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        filterTabsEl.querySelectorAll('.filter-tab').forEach(function (t) {
          t.classList.remove('active');
        });
        tab.classList.add('active');
        applyFilters();
      });
    });

    if (sortSelectEl) sortSelectEl.addEventListener('change', applyFilters);

    if (searchInputEl) {
      searchInputEl.addEventListener('input', applyFilters);
    }

    applyFilters();
  }

  /* ─── LEADERBOARD TABS ────────────────────────────────────── */
  var lbTabsEl = document.querySelector('.lb-tabs');
  if (lbTabsEl) {
    lbTabsEl.querySelectorAll('.filter-tab').forEach(function (tab) {
      tab.addEventListener('click', function () {
        lbTabsEl.querySelectorAll('.filter-tab').forEach(function (t) {
          t.classList.remove('active');
        });
        tab.classList.add('active');
      });
    });
  }

  /* ─── CTA FORM ────────────────────────────────────────────── */
  document.querySelectorAll('.cta-form').forEach(function (form) {
    var input   = form.querySelector('.cta-form__input');
    var btn     = form.querySelector('.cta-form__btn');
    var success = form.parentElement && form.parentElement.querySelector('.cta-success');

    if (!input || !btn) return;

    function submit() {
      var email = input.value.trim();
      var valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

      if (!valid) {
        input.style.outline = '2px solid #EF4444';
        input.focus();
        setTimeout(function () { input.style.outline = ''; }, 2500);
        return;
      }

      window.location.href =
        'mailto:hello@myhunch.io?subject=' +
        encodeURIComponent('Hunch Early Access Request') +
        '&body=' +
        encodeURIComponent('Hi,\n\nI want early access to Hunch.\n\nEmail: ' + email);

      form.style.display = 'none';
      if (success) success.style.display = 'block';
    }

    btn.addEventListener('click', submit);
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') submit();
    });
  });

  /* ─── FEE CALCULATOR ──────────────────────────────────────── */
  var feeSlider  = document.querySelector('.fee-calc__slider');
  var calcDeposit = document.querySelector('#calc-deposit');
  var calcFee     = document.querySelector('#calc-fee');
  var calcMarket  = document.querySelector('#calc-market');

  function updateFeeCalc() {
    if (!feeSlider) return;
    var amount = parseInt(feeSlider.value, 10);
    var fee    = Math.round(amount * 0.15);
    var total  = amount + fee;
    if (calcDeposit) calcDeposit.textContent = '\u20A6' + total.toLocaleString();
    if (calcFee)     calcFee.textContent     = '\u20A6' + fee.toLocaleString();
    if (calcMarket)  calcMarket.textContent  = '\u20A6' + amount.toLocaleString();
  }

  if (feeSlider) {
    feeSlider.addEventListener('input', updateFeeCalc);
    updateFeeCalc();
  }

  /* ─── SMOOTH ANCHOR SCROLLS ───────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href').slice(1);
      var target = document.getElementById(id);
      if (target) {
        e.preventDefault();
        var top = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({ top: top, behavior: 'smooth' });
      }
    });
  });

})();
