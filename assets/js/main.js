/**
 * ============================================================================
 * Zarif Technology — Core Interactive Modules (assets/js/main.js)
 * Bootstrap 5 + Modular Vanilla ES6 JavaScript (Django-ready static build)
 * ============================================================================
 */

(function () {
  'use strict';

  const DATA = window.ZT_DATA || {};

  // ---------------------------------------------------------------------------
  // Utilities
  // ---------------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getQueryParam(key) {
    try {
      return new URLSearchParams(window.location.search).get(key) || '';
    } catch (_) {
      return '';
    }
  }

  /**
   * 2-stage OEM Logo Fallback:
   * 1) Primary Clearbit / Brandfetch URL -> Google S2 Favicon 128px
   * 2) Google S2 Favicon fails -> Clean styled brand wordmark (zero broken icons)
   */
  window.handleVendorLogoError = function handleVendorLogoError(imgEl) {
    if (!imgEl) return;
    const step = imgEl.getAttribute('data-logo-step') || '0';
    const domain = imgEl.getAttribute('data-domain') || '';
    const brandName = imgEl.getAttribute('data-brand-name') || 'OEM Partner';

    if (step === '0' && domain) {
      imgEl.setAttribute('data-logo-step', '1');
      imgEl.src = `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=128`;
      return;
    }

    imgEl.onerror = null;
    const box = imgEl.parentElement;
    if (box) {
      box.innerHTML = `<span class="zt-vendor-wordmark">${escapeHtml(brandName)}</span>`;
    }
  };

  function buildVendorCardHtml(v, idx = 0, showDelay = true) {
    const delayAttr = showDelay ? `data-reveal-delay="${(idx % 4) * 60}"` : '';
    const revealClass = showDelay ? 'reveal' : '';
    return `
      <div class="col ${revealClass}" ${delayAttr}>
        <a
          href="${escapeHtml(v.url)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit ${escapeHtml(v.name)} official website"
          class="zt-card zt-vendor-card p-4"
        >
          <div class="d-flex align-items-center justify-content-between gap-2 mb-3">
            <span class="badge bg-info-subtle text-info-emphasis border border-info-subtle text-truncate" style="font-size:0.68rem; max-width:85%;">
              ${escapeHtml(v.category)}
            </span>
            <i class="bi bi-box-arrow-up-right zt-vendor-ext-icon" aria-hidden="true"></i>
          </div>

          <div class="zt-vendor-logo-box mb-3">
            <img
              src="${escapeHtml(v.logo)}"
              alt="${escapeHtml(v.name)} official logo"
              loading="lazy"
              data-logo-step="0"
              data-domain="${escapeHtml(v.domain)}"
              data-brand-name="${escapeHtml(v.name)}"
              onerror="window.handleVendorLogoError(this);"
              class="zt-vendor-logo-img"
            />
          </div>

          <h3 class="h6 fw-bold text-zt-navy mb-2">${escapeHtml(v.name)}</h3>
          <p class="text-secondary small lh-base mb-3 flex-grow-1">${escapeHtml(v.summary)}</p>

          <div class="pt-3 border-top d-flex align-items-center justify-content-between small">
            <span class="text-success fw-semibold" style="font-size:0.74rem;">
              <i class="bi bi-patch-check-fill me-1"></i>Authorized OEM
            </span>
            <span class="fw-semibold text-zt-accent" style="font-size:0.76rem;">
              ${escapeHtml(v.domain)} &rarr;
            </span>
          </div>
        </a>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Toast Notification (Bootstrap 5 Toast)
  // ---------------------------------------------------------------------------
  window.showZtToast = function showZtToast(title, message, variant = 'success') {
    const toastEl = document.getElementById('ztToast');
    if (!toastEl || !window.bootstrap) return;

    const titleEl = document.getElementById('ztToastTitle');
    const bodyEl = document.getElementById('ztToastBody');
    const iconEl = document.getElementById('ztToastIcon');

    if (titleEl) titleEl.textContent = title;
    if (bodyEl) bodyEl.textContent = message;
    if (iconEl) {
      iconEl.className =
        variant === 'info'
          ? 'bi bi-info-circle-fill text-info fs-5'
          : 'bi bi-check-circle-fill text-success fs-5';
    }

    const toast = window.bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 5000 });
    toast.show();
  };

  // ---------------------------------------------------------------------------
  // Sticky / Glassmorphic Navbar Scroll Enhancement
  // ---------------------------------------------------------------------------
  function initNavbarScroll() {
    const nav = document.getElementById('ztNavbar');
    if (!nav) return;

    function onScroll() {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    }

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  // ---------------------------------------------------------------------------
  // Scroll Reveal Animations (IntersectionObserver)
  // ---------------------------------------------------------------------------
  let revealObserver = null;

  function observeReveals(scope = document) {
    const items = scope.querySelectorAll('.reveal:not(.is-visible)');
    if (!items.length) return;

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const delay = entry.target.getAttribute('data-reveal-delay');
            if (delay) entry.target.style.transitionDelay = `${delay}ms`;
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -28px 0px' }
      );
    }

    items.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.94) {
        const delay = el.getAttribute('data-reveal-delay');
        if (delay) el.style.transitionDelay = `${delay}ms`;
        el.classList.add('is-visible');
      } else {
        revealObserver.observe(el);
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Animated Number Counters
  // ---------------------------------------------------------------------------
  function initCounters(scope = document) {
    const counters = scope.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    function runCounter(el) {
      if (el.dataset.counted === 'true') return;
      el.dataset.counted = 'true';

      const target = parseFloat(el.getAttribute('data-count-to') || '0');
      const suffix = el.getAttribute('data-suffix') || '';
      const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        el.textContent = `${target.toFixed(decimals)}${suffix}`;
        return;
      }

      const duration = 1400;
      const start = performance.now();

      function tick(now) {
        const p = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = `${(target * eased).toFixed(decimals)}${suffix}`;
        if (p < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = `${target.toFixed(decimals)}${suffix}`;
        }
      }

      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      counters.forEach(runCounter);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25 }
    );

    counters.forEach((el) => observer.observe(el));
  }

  // ---------------------------------------------------------------------------
  // Full-Viewport Hero Photo Carousel (100dvh, 5s Auto-Play, Ken Burns, Swipe/Drag)
  // ---------------------------------------------------------------------------
  function initHeroCarousel() {
    const carousel = document.getElementById('heroCarousel');
    const track = document.getElementById('heroSlidesTrack');
    const indicatorsWrap = document.getElementById('heroIndicators');
    if (!carousel || !track || !indicatorsWrap) return;

    const slides = DATA.heroSlides || [];
    if (!slides.length) return;

    const copyStage = document.getElementById('heroCopyStage');
    const badgeEl = document.getElementById('heroSlideBadge');
    const prefixEl = document.getElementById('heroTitlePrefix');
    const highlightEl = document.getElementById('heroTitleHighlight');
    const suffixEl = document.getElementById('heroTitleSuffix');
    const captionEl = document.getElementById('heroSlideCaption');
    const primaryCta = document.getElementById('heroPrimaryCta');
    const primaryCtaLabel = document.getElementById('heroPrimaryCtaLabel');
    const secondaryCta = document.getElementById('heroSecondaryCta');
    const secondaryCtaLabel = document.getElementById('heroSecondaryCtaLabel');
    const counterEl = document.getElementById('heroSlideCounter');
    const prevBtn = document.getElementById('heroPrevBtn');
    const nextBtn = document.getElementById('heroNextBtn');

    const SLIDE_INTERVAL = 5000;
    const preloaded = new Set();
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    let currentIdx = 0;
    let remainingMs = SLIDE_INTERVAL;
    let lastTick = performance.now();
    let timerId = null;
    let isDragging = false;
    let isHidden = document.hidden;
    let heroInView = true;

    // Render slide layers
    track.innerHTML = slides
      .map(
        (s, idx) => `
      <div
        data-hero-slide="${idx}"
        role="group"
        aria-roledescription="slide"
        aria-label="Slide ${idx + 1} of ${slides.length}: ${escapeHtml(s.shortLabel)}"
        aria-hidden="${idx === 0 ? 'false' : 'true'}"
        class="hero-slide-layer ${idx === 0 ? 'is-active' : ''}"
      >
        <img
          src="${escapeHtml(s.image)}"
          alt="${escapeHtml(s.alt)}"
          ${idx === 0 ? 'fetchpriority="high"' : ''}
          onerror="this.onerror=null;this.src='${escapeHtml(s.fallbackImage || 'assets/images/hero-security-suite.jpg')}';"
          class="hero-slide-img"
        />
      </div>
    `
      )
      .join('');

    // Render clickable progress-bar indicators
    indicatorsWrap.innerHTML = slides
      .map(
        (s, idx) => `
      <button
        type="button"
        role="tab"
        data-hero-indicator="${idx}"
        aria-selected="${idx === 0 ? 'true' : 'false'}"
        aria-label="Go to slide ${idx + 1}: ${escapeHtml(s.shortLabel)}"
        class="hero-indicator-btn ${idx === 0 ? 'is-active' : ''}"
      >
        <div class="d-flex align-items-center justify-content-between gap-2">
          <span class="font-monospace fw-bold" style="font-size:0.7rem; color:${idx === 0 ? '#00B4D8' : '#94A3B8'};">0${idx + 1}</span>
          <span class="d-none d-sm-inline text-truncate fw-semibold" style="font-size:0.75rem; color:${idx === 0 ? '#FFFFFF' : '#CBD5E1'};">${escapeHtml(s.shortLabel)}</span>
        </div>
        <span class="hero-indicator-track">
          <span class="hero-indicator-fill"></span>
        </span>
      </button>
    `
      )
      .join('');

    const slideLayers = track.querySelectorAll('[data-hero-slide]');
    const indicatorBtns = indicatorsWrap.querySelectorAll('[data-hero-indicator]');

    function preloadImg(src) {
      if (!src || preloaded.has(src)) return;
      preloaded.add(src);
      const img = new Image();
      img.src = src;
    }

    function preloadNext(idx) {
      const next = (idx + 1) % slides.length;
      const prev = (idx - 1 + slides.length) % slides.length;
      preloadImg(slides[next].image);
      preloadImg(slides[prev].image);
    }

    function paused() {
      return isDragging || isHidden || reducedMotionQuery.matches;
    }

    function syncPauseState() {
      carousel.classList.toggle('is-paused', paused());
    }

    function scheduleTick() {
      if (timerId) clearTimeout(timerId);
      syncPauseState();
      if (paused()) return;
      lastTick = performance.now();
      timerId = setTimeout(() => {
        goToSlide(currentIdx + 1, false);
      }, remainingMs);
    }

    function pauseTick() {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
      remainingMs = Math.max(350, remainingMs - (performance.now() - lastTick));
      syncPauseState();
    }

    function resumeTick() {
      if (paused()) {
        syncPauseState();
        return;
      }
      scheduleTick();
    }

    function updateIndicators(activeIdx) {
      indicatorBtns.forEach((btn, idx) => {
        const active = idx === activeIdx;
        btn.setAttribute('aria-selected', String(active));
        btn.classList.remove('is-active');
        void btn.offsetWidth;
        if (active) btn.classList.add('is-active');

        const spans = btn.querySelectorAll('span');
        if (spans[0]) spans[0].style.color = active ? '#00B4D8' : '#94A3B8';
        if (spans[1]) spans[1].style.color = active ? '#FFFFFF' : '#CBD5E1';
      });
    }

    function applyText(s) {
      if (badgeEl) badgeEl.textContent = s.badge;
      if (prefixEl) prefixEl.textContent = s.titlePrefix;
      if (highlightEl) highlightEl.textContent = s.titleHighlight;
      if (suffixEl) suffixEl.textContent = s.titleSuffix;
      if (captionEl) captionEl.textContent = s.caption;
      if (primaryCta) {
        if (s.primaryCtaHref) {
          primaryCta.setAttribute('href', s.primaryCtaHref);
          primaryCta.removeAttribute('data-open-consult');
        } else if (s.primaryCtaTopic) {
          primaryCta.setAttribute('href', '#contact');
          primaryCta.setAttribute('data-open-consult', '');
          primaryCta.setAttribute('data-topic', s.primaryCtaTopic);
        }
      }
      if (primaryCtaLabel) primaryCtaLabel.textContent = s.primaryCtaText;
      if (secondaryCta) {
        if (s.secondaryIsLink && s.secondaryCtaHref) {
          secondaryCta.setAttribute('href', s.secondaryCtaHref);
          secondaryCta.removeAttribute('data-open-consult');
          secondaryCta.removeAttribute('data-topic');
        } else {
          secondaryCta.setAttribute('href', s.secondaryCtaHref || '#');
          if (s.secondaryCtaTopic) {
            secondaryCta.setAttribute('data-open-consult', '');
            secondaryCta.setAttribute('data-topic', s.secondaryCtaTopic);
          }
        }
      }
      if (secondaryCtaLabel) secondaryCtaLabel.textContent = s.secondaryCtaText;
    }

    function goToSlide(nextIdx, isManual = true) {
      const total = slides.length;
      currentIdx = ((nextIdx % total) + total) % total;
      const slide = slides[currentIdx];

      track.setAttribute('aria-live', isManual ? 'polite' : 'off');

      slideLayers.forEach((layer, idx) => {
        const active = idx === currentIdx;
        layer.classList.remove('is-active');
        layer.setAttribute('aria-hidden', String(!active));
        if (active) {
          const img = layer.querySelector('.hero-slide-img');
          if (img) {
            img.style.animation = 'none';
            void img.offsetWidth;
            img.style.animation = '';
          }
          layer.classList.add('is-active');
        }
      });

      if (counterEl) {
        counterEl.textContent = `0${currentIdx + 1} / 0${total}`;
      }

      updateIndicators(currentIdx);

      if (copyStage) {
        copyStage.classList.add('is-switching');
        setTimeout(() => {
          applyText(slide);
          copyStage.classList.remove('is-switching');
        }, reducedMotionQuery.matches ? 0 : 180);
      } else {
        applyText(slide);
      }

      preloadNext(currentIdx);
      remainingMs = SLIDE_INTERVAL;
      scheduleTick();
    }

    indicatorBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-hero-indicator') || '0', 10);
        goToSlide(idx, true);
      });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => goToSlide(currentIdx - 1, true));
    if (nextBtn) nextBtn.addEventListener('click', () => goToSlide(currentIdx + 1, true));

    // Touch swipe (mobile) + Mouse drag (desktop)
    let startX = 0;
    let startY = 0;
    let pointerDown = false;

    carousel.addEventListener('pointerdown', (e) => {
      if (e.target.closest('a, button, input, select, textarea')) return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      pointerDown = true;
      isDragging = true;
      startX = e.clientX;
      startY = e.clientY;
      carousel.classList.add('is-dragging');
      pauseTick();
    });

    function endDrag(e) {
      if (!pointerDown) return;
      pointerDown = false;
      isDragging = false;
      carousel.classList.remove('is-dragging');
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy)) {
        goToSlide(dx < 0 ? currentIdx + 1 : currentIdx - 1, true);
      } else {
        resumeTick();
      }
    }

    carousel.addEventListener('pointerup', endDrag);
    carousel.addEventListener('pointercancel', endDrag);

    if ('IntersectionObserver' in window) {
      const obs = new IntersectionObserver(
        (entries) => {
          heroInView = entries[0].isIntersecting;
        },
        { threshold: 0.35 }
      );
      obs.observe(carousel);
    }

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      const activeTag = (document.activeElement && document.activeElement.tagName) || '';
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(activeTag)) return;
      const modalEl = document.getElementById('consultationModal');
      if (modalEl && modalEl.classList.contains('show')) return;
      if (!carousel.contains(document.activeElement) && !heroInView) return;

      e.preventDefault();
      goToSlide(e.key === 'ArrowLeft' ? currentIdx - 1 : currentIdx + 1, true);
    });

    document.addEventListener('visibilitychange', () => {
      isHidden = document.hidden;
      isHidden ? pauseTick() : resumeTick();
    });

    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', () => {
        if (reducedMotionQuery.matches) {
          pauseTick();
        } else {
          remainingMs = SLIDE_INTERVAL;
          resumeTick();
        }
      });
    }

    applyText(slides[0]);
    preloadNext(0);
    scheduleTick();
  }

  // ---------------------------------------------------------------------------
  // Home Page Sections Renderer (index.html)
  // ---------------------------------------------------------------------------
  function initHomeSections() {
    const metricsGrid = document.getElementById('homeMetricsGrid');
    if (metricsGrid && DATA.metrics) {
      metricsGrid.innerHTML = DATA.metrics
        .map(
          (m, idx) => `
        <div class="col-6 col-lg-3 reveal" data-reveal-delay="${idx * 70}">
          <div class="zt-card p-4 h-100">
            <div class="font-display fw-bold display-6 text-zt-navy">
              <span data-counter data-count-to="${m.value}" data-suffix="${escapeHtml(m.suffix)}">0${escapeHtml(m.suffix)}</span>
            </div>
            <div class="fw-bold text-zt-accent mt-1" style="font-size:0.9rem;">${escapeHtml(m.label)}</div>
            <p class="text-secondary small mb-0 mt-1">${escapeHtml(m.detail)}</p>
          </div>
        </div>
      `
        )
        .join('');
    }

    const servicesGrid = document.getElementById('homeServicesGrid');
    if (servicesGrid && DATA.services) {
      servicesGrid.innerHTML = DATA.services
        .map(
          (srv, idx) => `
        <div class="col-md-6 col-lg-4 reveal" data-reveal-delay="${(idx % 3) * 70}">
          <article class="zt-media-card h-100 d-flex flex-column">
            <div class="zt-media-box">
              <img
                src="${escapeHtml(srv.image)}"
                alt="${escapeHtml(srv.title)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${escapeHtml(srv.fallbackImage || 'assets/images/hero-security-suite.jpg')}';"
                class="zt-media-img"
              />
              <div class="zt-media-scrim" aria-hidden="true"></div>
              <span class="zt-media-icon-badge" aria-hidden="true">
                <i class="bi ${escapeHtml(srv.icon)}"></i>
              </span>
              <div class="zt-media-overlay">
                <span class="badge bg-info text-dark fw-bold mb-1" style="font-size:0.68rem;">${escapeHtml(srv.tag)}</span>
                <h3 class="h5 fw-bold text-white mb-0">${escapeHtml(srv.title)}</h3>
              </div>
            </div>

            <div class="p-4 d-flex flex-column flex-grow-1">
              <p class="text-secondary small lh-base mb-3 flex-grow-1">${escapeHtml(srv.description)}</p>
              <ul class="list-unstyled border-top pt-3 mb-3 small text-secondary">
                ${srv.highlights
                  .map(
                    (h) => `
                  <li class="d-flex align-items-center gap-2 mb-1">
                    <i class="bi bi-check2-circle text-zt-accent"></i>
                    <span>${escapeHtml(h)}</span>
                  </li>
                `
                  )
                  .join('')}
              </ul>
              <div class="d-flex gap-2">
                <a
                  href="${escapeHtml(srv.href || 'products.html')}"
                  class="btn btn-sm btn-zt-navy fw-semibold flex-grow-1 rounded-3"
                >
                  Explore <i class="bi bi-arrow-right ms-1"></i>
                </a>
                <button
                  type="button"
                  data-open-consult
                  data-topic="${escapeHtml(srv.title)}"
                  class="btn btn-sm btn-outline-dark fw-semibold px-3 rounded-3"
                >
                  BOQ
                </button>
              </div>
            </div>
          </article>
        </div>
      `
        )
        .join('');
    }

    const vendorsPreview = document.getElementById('homeVendorsPreview');
    if (vendorsPreview && DATA.vendors) {
      const featured = DATA.vendors.filter((v) => v.featured).slice(0, 8);
      vendorsPreview.innerHTML = featured
        .map((v, idx) => buildVendorCardHtml(v, idx, true))
        .join('');
    }

    const whyGrid = document.getElementById('homeWhyGrid');
    if (whyGrid && DATA.whyChooseUs) {
      whyGrid.innerHTML = DATA.whyChooseUs
        .map(
          (w, idx) => `
        <div class="col-md-6 col-lg-3 reveal" data-reveal-delay="${idx * 70}">
          <div class="zt-glass-card p-4 h-100 text-white">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <span class="d-inline-flex align-items-center justify-content-center rounded-3" style="width:44px;height:44px;background:rgba(0,180,216,0.14);color:#00B4D8;">
                <i class="bi ${escapeHtml(w.icon)} fs-5"></i>
              </span>
              <span class="font-monospace fw-bold text-white-50">${escapeHtml(w.number)}</span>
            </div>
            <h3 class="h6 fw-bold text-white mb-2">${escapeHtml(w.title)}</h3>
            <p class="small text-light opacity-75 mb-0 lh-base">${escapeHtml(w.text)}</p>
          </div>
        </div>
      `
        )
        .join('');
    }

    function buildIndustryCardHtml(ind, idx = 0) {
      const targetHref = `products.html?industry=${encodeURIComponent(ind.slug || '')}`;
      const chipsHtml = (ind.recommendedLabels || [])
        .map((lbl) => `<span class="zt-industry-chip">${escapeHtml(lbl)}</span>`)
        .join('');

      return `
        <div class="col-md-6 col-lg-4 reveal" data-reveal-delay="${(idx % 3) * 70}">
          <article class="zt-media-card h-100 d-flex flex-column">
            <a href="${targetHref}" class="zt-media-box text-decoration-none d-block" aria-label="Explore products for ${escapeHtml(ind.title)}">
              <img
                src="${escapeHtml(ind.image)}"
                alt="${escapeHtml(ind.title)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${escapeHtml(ind.fallbackImage || 'assets/images/hero-security-suite.jpg')}';"
                class="zt-media-img"
              />
              <div class="zt-media-scrim" aria-hidden="true"></div>
              <span class="zt-media-icon-badge" aria-hidden="true">
                <i class="bi ${escapeHtml(ind.icon)}"></i>
              </span>
              <div class="zt-media-overlay">
                <span class="badge bg-white bg-opacity-15 text-zt-accent border border-white border-opacity-25 mb-1" style="font-size:0.66rem;">
                  ${escapeHtml(ind.tag || 'Industry')}
                </span>
                <h3 class="h5 fw-bold text-white mb-0">${escapeHtml(ind.title)}</h3>
              </div>
            </a>
            <div class="p-4 flex-grow-1 d-flex flex-column justify-content-between gap-3">
              <div>
                <p class="text-secondary small mb-3 lh-base">${escapeHtml(ind.text)}</p>
                ${chipsHtml ? `<div class="d-flex flex-wrap gap-1">${chipsHtml}</div>` : ''}
              </div>
              <div class="pt-2 border-top d-flex gap-2">
                <a href="${targetHref}" class="btn btn-sm btn-zt-navy fw-semibold flex-grow-1 rounded-3">
                  Explore Solutions / Products <i class="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>
          </article>
        </div>
      `;
    }

    const industriesGrid = document.getElementById('homeIndustriesGrid');
    if (industriesGrid && DATA.industries) {
      industriesGrid.innerHTML = DATA.industries
        .map((ind, idx) => buildIndustryCardHtml(ind, idx))
        .join('');
    }

    const industriesPageGrid = document.getElementById('industriesPageGrid');
    if (industriesPageGrid && DATA.industries) {
      industriesPageGrid.innerHTML = DATA.industries
        .map((ind, idx) => buildIndustryCardHtml(ind, idx))
        .join('');
    }
  }

  // ---------------------------------------------------------------------------
  // Vendors / OEM Directory Controller (vendors.html)
  // ---------------------------------------------------------------------------
  function initVendorsDirectory() {
    const sectionsWrap = document.getElementById('vendorsDirectorySections');
    const filterWrap = document.getElementById('vendorCategoryFilters');
    const searchInput = document.getElementById('vendorSearchInput');
    const clearSearchBtn = document.getElementById('vendorClearSearch');
    const countLabel = document.getElementById('vendorResultCount');
    const emptyState = document.getElementById('vendorsEmptyState');
    const resetBtn = document.getElementById('vendorResetFiltersBtn');

    if (!sectionsWrap || !filterWrap) return;

    const categories = DATA.vendorCategories || [];
    const vendors = DATA.vendors || [];

    const initialParam = getQueryParam('category');
    const validIds = categories.map((c) => c.id);
    let activeCategory = validIds.includes(initialParam) ? initialParam : 'all';
    let searchQuery = '';

    function countForCategory(catId) {
      if (catId === 'all') return vendors.length;
      return vendors.filter((v) => v.category === catId).length;
    }

    function renderFilterPills() {
      filterWrap.innerHTML = categories
        .map((cat) => {
          const isActive = cat.id === activeCategory;
          const cnt = countForCategory(cat.id);
          return `
          <button
            type="button"
            data-vendor-cat="${escapeHtml(cat.id)}"
            aria-pressed="${isActive}"
            class="vendor-filter-pill ${isActive ? 'is-active' : ''}"
          >
            ${escapeHtml(cat.label)} <span class="opacity-75">(${cnt})</span>
          </button>
        `;
        })
        .join('');
    }

    function renderDirectory() {
      const q = searchQuery.trim().toLowerCase();

      const filtered = vendors.filter((v) => {
        const matchCat = activeCategory === 'all' || v.category === activeCategory;
        if (!matchCat) return false;
        if (!q) return true;
        return `${v.name} ${v.category} ${v.summary}`.toLowerCase().includes(q);
      });

      if (clearSearchBtn) {
        clearSearchBtn.classList.toggle('d-none', q.length === 0);
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${vendors.length} authorized OEM partners`;
      }

      if (filtered.length === 0) {
        sectionsWrap.classList.add('d-none');
        if (emptyState) emptyState.classList.remove('d-none');
        return;
      }

      sectionsWrap.classList.remove('d-none');
      if (emptyState) emptyState.classList.add('d-none');

      // Group filtered vendors by category order in DATA.vendorCategories
      const categoryOrder = categories.filter((c) => c.id !== 'all').map((c) => c.id);
      const htmlBlocks = categoryOrder
        .map((catName) => {
          const items = filtered.filter((v) => v.category === catName);
          if (!items.length) return '';

          return `
          <section class="mb-5 reveal">
            <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pb-3 mb-4 border-bottom">
              <div class="d-flex align-items-center gap-3">
                <h2 class="h4 fw-bold text-zt-navy mb-0">${escapeHtml(catName)}</h2>
                <span class="badge rounded-pill text-bg-dark">${items.length} ${items.length === 1 ? 'Partner' : 'Partners'}</span>
              </div>
              <button
                type="button"
                data-open-consult
                data-topic="OEM Solutions: ${escapeHtml(catName)}"
                class="btn btn-sm btn-outline-secondary fw-semibold"
              >
                Inquire Category <i class="bi bi-arrow-up-right ms-1"></i>
              </button>
            </div>

            <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3 row-cols-xl-4 g-4">
              ${items.map((v, idx) => buildVendorCardHtml(v, idx, false)).join('')}
            </div>
          </section>
        `;
        })
        .join('');

      sectionsWrap.innerHTML = htmlBlocks;
      observeReveals(sectionsWrap);
    }

    filterWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-vendor-cat]');
      if (!btn) return;
      activeCategory = btn.getAttribute('data-vendor-cat') || 'all';
      try {
        const url = new URL(window.location.href);
        activeCategory === 'all'
          ? url.searchParams.delete('category')
          : url.searchParams.set('category', activeCategory);
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
      renderFilterPills();
      renderDirectory();
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderDirectory();
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        renderDirectory();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        renderFilterPills();
        renderDirectory();
      });
    }

    renderFilterPills();
    renderDirectory();
  }

  // ---------------------------------------------------------------------------
  // IoT Solutions Page Controller (iot.html)
  // ---------------------------------------------------------------------------
  function initIotPage() {
    const iot = DATA.iot;
    if (!iot) return;

    const painList = document.getElementById('iotPainPointsList');
    if (painList) {
      painList.innerHTML = iot.painPoints
        .map(
          (pt) => `
        <li class="d-flex align-items-start gap-2.5 mb-3">
          <i class="bi bi-exclamation-circle-fill text-warning mt-1 flex-shrink-0"></i>
          <span class="text-secondary small lh-base">${escapeHtml(pt)}</span>
        </li>
      `
        )
        .join('');
    }

    const capGrid = document.getElementById('iotCapabilitiesGrid');
    if (capGrid) {
      capGrid.innerHTML = iot.capabilities
        .map(
          (c, idx) => `
        <div class="col-md-6 col-lg-4 reveal" data-reveal-delay="${(idx % 3) * 70}">
          <article class="zt-media-card h-100 d-flex flex-column">
            <div class="zt-media-box">
              <img
                src="${escapeHtml(c.image)}"
                alt="${escapeHtml(c.title)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${escapeHtml(c.fallbackImage || 'assets/images/hero-security-suite.jpg')}';"
                class="zt-media-img"
              />
              <div class="zt-media-scrim" aria-hidden="true"></div>
              <span class="zt-media-icon-badge" aria-hidden="true">
                <i class="bi ${escapeHtml(c.icon)}"></i>
              </span>
              <div class="zt-media-overlay">
                <span class="badge bg-info text-dark fw-bold mb-1" style="font-size:0.66rem;">${escapeHtml(c.tag || 'IoT Core')}</span>
                <h3 class="h6 fw-bold text-white mb-0">${escapeHtml(c.title)}</h3>
              </div>
            </div>
            <div class="p-4 flex-grow-1">
              <p class="text-secondary small lh-base mb-0">${escapeHtml(c.text)}</p>
            </div>
          </article>
        </div>
      `
        )
        .join('');
    }

    const stepperGrid = document.getElementById('iotStepperGrid');
    if (stepperGrid) {
      stepperGrid.innerHTML = iot.howItWorks
        .map(
          (s, idx) => `
        <div class="col-md-6 col-lg-3 iot-step-col reveal" data-reveal-delay="${idx * 80}">
          <div class="iot-step-card">
            <div class="d-flex align-items-center justify-content-between mb-3">
              <span class="iot-step-num">${escapeHtml(s.step)}</span>
              <span class="text-uppercase fw-bold text-secondary" style="font-size:0.68rem;letter-spacing:0.1em;">Step ${escapeHtml(s.step)}</span>
            </div>
            <h3 class="h6 fw-bold text-zt-navy mb-2">${escapeHtml(s.title)}</h3>
            <p class="text-secondary small lh-base mb-0">${escapeHtml(s.text)}</p>
          </div>
        </div>
      `
        )
        .join('');
    }

    const useCasesWrap = document.getElementById('iotUseCasesList');
    if (useCasesWrap) {
      useCasesWrap.innerHTML = iot.useCases
        .map(
          (u) => `
        <div class="zt-card p-3 p-lg-4 mb-3 d-flex align-items-start gap-3">
          <span class="zt-icon-box flex-shrink-0"><i class="bi ${escapeHtml(u.icon)}"></i></span>
          <div>
            <h3 class="h6 fw-bold text-zt-navy mb-1">${escapeHtml(u.title)}</h3>
            <p class="text-secondary small mb-0">${escapeHtml(u.text)}</p>
          </div>
        </div>
      `
        )
        .join('');
    }

    const deployWrap = document.getElementById('iotDeploymentModels');
    if (deployWrap) {
      deployWrap.innerHTML = iot.deploymentModels
        .map(
          (d) => `
        <div class="zt-glass-card p-4 mb-3 text-white">
          <span class="badge bg-info text-dark fw-bold mb-2">${escapeHtml(d.badge)}</span>
          <h3 class="h6 fw-bold text-white mb-1">${escapeHtml(d.title)}</h3>
          <p class="small text-light opacity-75 mb-0">${escapeHtml(d.text)}</p>
        </div>
      `
        )
        .join('');
    }

    const partnersStrip = document.getElementById('iotPartnersStrip');
    if (partnersStrip) {
      partnersStrip.innerHTML = iot.partners
        .map(
          (p) => `
        <div class="col-6 col-md-4 col-lg-2">
          <div class="zt-card p-3 text-center h-100">
            <div class="fw-bold text-zt-navy small">${escapeHtml(p.name)}</div>
            <div class="text-secondary mt-1" style="font-size:0.72rem;">${escapeHtml(p.role)}</div>
          </div>
        </div>
      `
        )
        .join('');
    }

    const indGrid = document.getElementById('iotIndustriesGrid');
    if (indGrid) {
      indGrid.innerHTML = iot.relevantIndustries
        .map(
          (ind, idx) => `
        <div class="col-sm-6 col-lg reveal" data-reveal-delay="${idx * 60}">
          <article class="zt-media-card h-100 d-flex flex-column">
            <a href="products.html?industry=${encodeURIComponent(ind.slug || '')}" class="zt-media-box zt-media-box-4x3 text-decoration-none d-block">
              <img
                src="${escapeHtml(ind.image)}"
                alt="${escapeHtml(ind.title)}"
                loading="lazy"
                onerror="this.onerror=null;this.src='${escapeHtml(ind.fallbackImage || 'assets/images/hero-security-suite.jpg')}';"
                class="zt-media-img"
              />
              <div class="zt-media-scrim" aria-hidden="true"></div>
              <span class="zt-media-icon-badge" aria-hidden="true">
                <i class="bi ${escapeHtml(ind.icon)}"></i>
              </span>
              <div class="zt-media-overlay">
                <span class="badge bg-white bg-opacity-15 text-zt-accent border border-white border-opacity-25 mb-1" style="font-size:0.64rem;">
                  ${escapeHtml(ind.tag || 'Vertical')}
                </span>
                <h3 class="h6 fw-bold text-white mb-0">${escapeHtml(ind.title)}</h3>
              </div>
            </a>
            <div class="p-3 p-lg-4 flex-grow-1 d-flex flex-column justify-content-between gap-2">
              <p class="text-secondary small mb-0 lh-base">${escapeHtml(ind.text)}</p>
              <a href="products.html?industry=${encodeURIComponent(ind.slug || '')}" class="small fw-semibold text-zt-accent text-decoration-none">
                Explore Products &rarr;
              </a>
            </div>
          </article>
        </div>
      `
        )
        .join('');
    }

    const faqWrap = document.getElementById('iotFaqAccordion');
    if (faqWrap) {
      faqWrap.innerHTML = iot.faqs
        .map(
          (f, idx) => `
        <div class="accordion-item">
          <h3 class="accordion-header" id="faqHeading${idx}">
            <button
              class="accordion-button ${idx === 0 ? '' : 'collapsed'}"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#faqCollapse${idx}"
              aria-expanded="${idx === 0 ? 'true' : 'false'}"
              aria-controls="faqCollapse${idx}"
            >
              ${escapeHtml(f.q)}
            </button>
          </h3>
          <div
            id="faqCollapse${idx}"
            class="accordion-collapse collapse ${idx === 0 ? 'show' : ''}"
            aria-labelledby="faqHeading${idx}"
            data-bs-parent="#iotFaqAccordion"
          >
            <div class="accordion-body">${escapeHtml(f.a)}</div>
          </div>
        </div>
      `
        )
        .join('');
    }
  }

  // ---------------------------------------------------------------------------
  // Consultation Modal, Contact & Newsletter Form Validation
  // ---------------------------------------------------------------------------
  function initFormsAndModal() {
    const modalEl = document.getElementById('consultationModal');
    const modalForm = document.getElementById('consultationForm');
    const topicInput = document.getElementById('consultTopic');

    if (modalEl && window.bootstrap) {
      const bsModal = window.bootstrap.Modal.getOrCreateInstance(modalEl);

      document.addEventListener('click', (e) => {
        const trigger = e.target.closest('[data-open-consult]');
        if (!trigger) return;
        e.preventDefault();
        const topic = trigger.getAttribute('data-topic') || 'Enterprise Security & IT Consultation';
        if (topicInput) topicInput.value = topic;
        if (modalForm) modalForm.classList.remove('was-validated');
        bsModal.show();
      });

      if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
          e.preventDefault();
          if (!modalForm.checkValidity()) {
            modalForm.classList.add('was-validated');
            return;
          }
          const nameVal = document.getElementById('consultName').value.trim();
          const companyVal = document.getElementById('consultCompany').value.trim();
          const topicVal = topicInput ? topicInput.value.trim() : 'Enterprise Consultation';

          modalForm.reset();
          modalForm.classList.remove('was-validated');
          bsModal.hide();

          window.showZtToast(
            'Consultation Request Received',
            `Thank you, ${nameVal} (${companyVal}). Our Dhaka engineering team will reach out regarding "${topicVal}" within 2 business hours.`
          );
        });
      }
    }

    // Homepage / Section Inquiry Form
    const inquiryForm = document.getElementById('contactInquiryForm');
    if (inquiryForm) {
      inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!inquiryForm.checkValidity()) {
          inquiryForm.classList.add('was-validated');
          return;
        }
        const nameVal = document.getElementById('inquiryName').value.trim();
        inquiryForm.reset();
        inquiryForm.classList.remove('was-validated');
        window.showZtToast(
          'Project Inquiry Submitted',
          `Thank you, ${nameVal}. A certified solutions architect will contact you shortly.`
        );
      });
    }

    // Footer Newsletter Form
    const newsletterForm = document.getElementById('footerNewsletterForm');
    if (newsletterForm) {
      newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!newsletterForm.checkValidity()) {
          newsletterForm.classList.add('was-validated');
          return;
        }
        const emailVal = document.getElementById('newsletterEmail').value.trim();
        newsletterForm.reset();
        newsletterForm.classList.remove('was-validated');
        window.showZtToast(
          'Subscribed to Security Advisories',
          `${emailVal} has been subscribed to Zarif Technology hardware and threat briefings.`,
          'info'
        );
      });
    }
  }

  // ---------------------------------------------------------------------------
  // Shared Product Card Builder (Used on index.html & products.html)
  // ---------------------------------------------------------------------------
  function buildProductCardHtml(product, idx = 0) {
    const specsHtml = (product.keySpecs || [])
      .slice(0, 3)
      .map(
        (sp) => `
        <li class="d-flex align-items-center gap-2 mb-1">
          <i class="bi bi-check2 text-zt-accent"></i>
          <span>${escapeHtml(sp)}</span>
        </li>
      `
      )
      .join('');

    const toastPills = (product.toastSpecs || product.keySpecs || [])
      .slice(0, 3)
      .map((pill) => `<span class="zt-toast-pill">${escapeHtml(pill)}</span>`)
      .join('');

    return `
      <div class="col reveal" data-reveal-delay="${(idx % 3) * 60}">
        <article class="zt-card zt-product-card h-100 d-flex flex-column overflow-hidden">
          <div class="zt-product-img-wrap" data-product-stage>
            <img
              src="${escapeHtml(product.image)}"
              alt="${escapeHtml(product.name)}"
              loading="lazy"
              onerror="this.onerror=null;this.src='${escapeHtml(product.fallbackImage || 'assets/images/hero-security-suite.jpg')}';"
              class="zt-product-img"
            />
            <span class="position-absolute top-0 start-0 m-3 badge bg-white text-zt-navy border shadow-sm fw-semibold" style="font-size:0.68rem; z-index:2; max-width:calc(100% - 2rem); overflow:hidden; text-overflow:ellipsis;">
              ${escapeHtml(product.subcategory || product.category)}
            </span>

            <!-- Frosted-Glass Floating Hover-Toast Reveal -->
            <div class="zt-product-toast" aria-label="Quick specs and actions for ${escapeHtml(product.name)}">
              <div class="d-flex flex-wrap gap-1 mb-2">
                ${toastPills}
              </div>
              <div class="d-flex flex-wrap align-items-center gap-2">
                <button
                  type="button"
                  data-quick-view="${escapeHtml(product.id)}"
                  class="btn btn-zt-primary btn-sm flex-grow-1 py-1"
                  style="font-size:0.74rem;"
                >
                  <i class="bi bi-eye me-1"></i>Quick View
                </button>
                <button
                  type="button"
                  data-open-consult
                  data-topic="${escapeHtml(product.name)} (${escapeHtml(product.sku)})"
                  class="btn btn-sm btn-zt-outline-light py-1 px-2"
                  aria-label="Get Quote for ${escapeHtml(product.name)}"
                  title="Get Quote"
                  style="font-size:0.74rem;"
                >
                  <i class="bi bi-chat-square-text me-1"></i>Get Quote
                </button>
              </div>
            </div>
          </div>

          <div class="p-4 d-flex flex-column flex-grow-1">
            <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
              <span class="font-monospace fw-bold text-zt-accent" style="font-size:0.74rem;">${escapeHtml(product.sku)}</span>
              <span class="badge bg-info-subtle text-info-emphasis border border-info-subtle" style="font-size:0.68rem;">
                ${escapeHtml(product.brand)}
              </span>
            </div>

            <h3 class="h6 fw-bold text-zt-navy mb-2">
              <a href="#" data-quick-view="${escapeHtml(product.id)}" class="text-decoration-none text-zt-navy">
                ${escapeHtml(product.name)}
              </a>
            </h3>

            <p class="text-secondary small zt-line-clamp-2 mb-3">${escapeHtml(product.shortDesc)}</p>

            <ul class="list-unstyled border-top pt-3 mb-4 small text-secondary flex-grow-1">
              ${specsHtml}
            </ul>

            <div class="d-flex gap-2 mt-auto">
              <button
                type="button"
                data-quick-view="${escapeHtml(product.id)}"
                class="btn btn-sm btn-outline-dark fw-semibold flex-grow-1"
              >
                View Details
              </button>
              <button
                type="button"
                data-open-consult
                data-topic="${escapeHtml(product.name)} (${escapeHtml(product.sku)})"
                class="btn btn-sm btn-zt-primary px-3"
              >
                Request Quote
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  // ---------------------------------------------------------------------------
  // Touch & Keyboard Support for Product Hover-Toast
  // ---------------------------------------------------------------------------
  function initProductToastTouch() {
    let lastPointerType = 'mouse';

    document.addEventListener(
      'pointerdown',
      (e) => {
        lastPointerType = e.pointerType || 'mouse';
      },
      { passive: true }
    );

    document.addEventListener('click', (e) => {
      // Ignore clicks on explicit action buttons/links inside the toast or card footer
      if (e.target.closest('button, a')) return;

      const stage = e.target.closest('[data-product-stage]');
      if (!stage) {
        document.querySelectorAll('.zt-product-card.is-toast-open').forEach((c) => {
          c.classList.remove('is-toast-open');
        });
        return;
      }

      const card = stage.closest('.zt-product-card');
      if (!card) return;

      const isTouch = lastPointerType === 'touch' || window.matchMedia('(hover: none)').matches;
      if (isTouch) {
        const wasOpen = card.classList.contains('is-toast-open');
        document.querySelectorAll('.zt-product-card.is-toast-open').forEach((c) => {
          c.classList.remove('is-toast-open');
        });
        if (!wasOpen) {
          card.classList.add('is-toast-open');
        } else {
          // Second tap on open stage opens Quick View cleanly
          const qvBtn = card.querySelector('[data-quick-view]');
          if (qvBtn) qvBtn.click();
        }
      } else {
        // Desktop click on product image opens Quick View directly
        const qvBtn = card.querySelector('[data-quick-view]');
        if (qvBtn) qvBtn.click();
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Homepage Featured Products Controller (index.html)
  // ---------------------------------------------------------------------------
  function initHomeFeaturedProducts() {
    const tabsWrap = document.getElementById('homeProductFilterTabs');
    const grid = document.getElementById('homeFeaturedProductsGrid');
    if (!tabsWrap || !grid) return;

    const categories = DATA.productCategories || [];
    const products = DATA.products || [];
    let activeCat = 'all';

    function renderTabs() {
      tabsWrap.innerHTML = categories
        .map((cat) => {
          const active = cat.id === activeCat;
          return `
          <button
            type="button"
            data-home-prod-cat="${escapeHtml(cat.id)}"
            aria-pressed="${active}"
            class="vendor-filter-pill ${active ? 'is-active' : ''}"
          >
            ${escapeHtml(cat.label)}
          </button>
        `;
        })
        .join('');
    }

    function renderGrid() {
      let list =
        activeCat === 'all'
          ? products.filter((p) => p.featured)
          : products.filter((p) => p.category === activeCat);

      // Show up to 6 clean featured items on homepage
      list = list.slice(0, 6);
      grid.innerHTML = list.map((p, idx) => buildProductCardHtml(p, idx)).join('');
      observeReveals(grid);
    }

    tabsWrap.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-home-prod-cat]');
      if (!btn) return;
      activeCat = btn.getAttribute('data-home-prod-cat') || 'all';
      renderTabs();
      renderGrid();
    });

    renderTabs();
    renderGrid();
  }

  // ---------------------------------------------------------------------------
  // Dedicated Products Catalog Page Controller (products.html)
  // Supports ?category=..., ?sub=..., ?industry=..., ?brand=..., ?product=...
  // ---------------------------------------------------------------------------
  function initProductsCatalogPage() {
    const grid = document.getElementById('catalogProductsGrid');
    if (!grid) return;

    const sidebarCats = document.getElementById('catalogCategoryFilters');
    const mobileCats = document.getElementById('catalogMobileCategoryFilters');
    const subcatBar = document.getElementById('catalogSubcategoryFilters');
    const industryBanner = document.getElementById('catalogIndustryBanner');
    const brandSelect = document.getElementById('catalogBrandFilter');
    const sortSelect = document.getElementById('catalogSortSelect');
    const searchInput = document.getElementById('catalogSearchInput');
    const clearBtn = document.getElementById('catalogClearSearch');
    const countLabel = document.getElementById('catalogResultCount');
    const activeHeading = document.getElementById('catalogActiveHeading');
    const emptyState = document.getElementById('catalogEmptyState');
    const resetBtn = document.getElementById('catalogResetFiltersBtn');

    const categories = DATA.productCategories || [];
    const products = DATA.products || [];
    const industries = DATA.industries || [];

    const initialCat = getQueryParam('category');
    const initialSub = getQueryParam('sub');
    const initialIndustry = getQueryParam('industry');
    const initialBrand = getQueryParam('brand');
    const initialProductId = getQueryParam('product');

    const validCatIds = categories.map((c) => c.id);

    let activeIndustry = industries.find((ind) => ind.slug === initialIndustry) || null;
    let activeCategory = validCatIds.includes(initialCat) ? initialCat : 'all';
    let activeSubcategory = initialSub || 'all';
    let activeBrand = initialBrand || 'all';
    let searchQuery = '';
    let sortMode = 'featured';

    // Validate initial subcategory belongs to active category
    if (activeCategory !== 'all' && activeSubcategory !== 'all') {
      const catObj = categories.find((c) => c.id === activeCategory);
      const validSubs = (catObj && catObj.subcategories ? catObj.subcategories : []).map((s) => s.id);
      if (!validSubs.includes(activeSubcategory)) {
        activeSubcategory = 'all';
      }
    } else if (activeCategory === 'all') {
      activeSubcategory = 'all';
    }

    // Populate unique Brand/Vendor dropdown dynamically from products
    if (brandSelect) {
      const brands = Array.from(new Set(products.map((p) => p.brand))).sort();
      brands.forEach((b) => {
        const opt = document.createElement('option');
        opt.value = b;
        opt.textContent = b;
        brandSelect.appendChild(opt);
      });
      if (brands.includes(activeBrand)) {
        brandSelect.value = activeBrand;
      } else {
        activeBrand = 'all';
      }
    }

    function syncUrlParams() {
      try {
        const url = new URL(window.location.href);
        activeCategory === 'all' ? url.searchParams.delete('category') : url.searchParams.set('category', activeCategory);
        activeSubcategory === 'all' ? url.searchParams.delete('sub') : url.searchParams.set('sub', activeSubcategory);
        activeIndustry ? url.searchParams.set('industry', activeIndustry.slug) : url.searchParams.delete('industry');
        url.searchParams.delete('product');
        window.history.replaceState({}, '', url.toString());
      } catch (_) {}
    }

    function countByCat(catId) {
      const base = activeIndustry
        ? products.filter((p) => (activeIndustry.recommendedCategories || []).includes(p.category))
        : products;
      if (catId === 'all') return base.length;
      return base.filter((p) => p.category === catId).length;
    }

    function renderIndustryBanner() {
      if (!industryBanner) return;
      if (!activeIndustry) {
        industryBanner.classList.add('d-none');
        industryBanner.innerHTML = '';
        return;
      }
      industryBanner.classList.remove('d-none');
      industryBanner.innerHTML = `
        <div class="alert border border-info-subtle bg-white shadow-sm rounded-4 p-3 p-md-4 mb-4 d-flex flex-wrap align-items-center justify-content-between gap-3">
          <div class="d-flex align-items-center gap-3">
            <span class="zt-icon-box flex-shrink-0"><i class="bi ${escapeHtml(activeIndustry.icon)}"></i></span>
            <div>
              <div class="text-uppercase fw-bold text-zt-accent" style="font-size:0.68rem;letter-spacing:0.12em;">Industry Solution Collection</div>
              <h3 class="h6 fw-bold text-zt-navy mb-0">${escapeHtml(activeIndustry.title)} &mdash; Recommended Security &amp; AV Hardware</h3>
            </div>
          </div>
          <button type="button" id="clearIndustryFilterBtn" class="btn btn-sm btn-outline-dark fw-semibold">
            View Full 7-Category Catalog <i class="bi bi-x-lg ms-1"></i>
          </button>
        </div>
      `;
      const clearIndBtn = document.getElementById('clearIndustryFilterBtn');
      if (clearIndBtn) {
        clearIndBtn.addEventListener('click', () => {
          activeIndustry = null;
          activeCategory = 'all';
          activeSubcategory = 'all';
          syncUrlParams();
          renderIndustryBanner();
          renderCategoryControls();
          renderSubcategoryControls();
          renderCatalog();
        });
      }
    }

    function renderCategoryControls() {
      const visibleCategories = activeIndustry
        ? categories.filter((c) => c.id === 'all' || (activeIndustry.recommendedCategories || []).includes(c.id))
        : categories;

      if (sidebarCats) {
        sidebarCats.innerHTML = visibleCategories
          .map((cat) => {
            const active = cat.id === activeCategory;
            return `
            <button
              type="button"
              data-catalog-cat="${escapeHtml(cat.id)}"
              class="zt-sidebar-cat-btn ${active ? 'is-active' : ''}"
            >
              <span>${escapeHtml(cat.label)}</span>
              <span class="zt-cat-count">${countByCat(cat.id)}</span>
            </button>
          `;
          })
          .join('');
      }

      if (mobileCats) {
        mobileCats.innerHTML = visibleCategories
          .map((cat) => {
            const active = cat.id === activeCategory;
            return `
            <button
              type="button"
              data-catalog-cat="${escapeHtml(cat.id)}"
              class="vendor-filter-pill ${active ? 'is-active' : ''}"
            >
              ${escapeHtml(cat.label)} (${countByCat(cat.id)})
            </button>
          `;
          })
          .join('');
      }
    }

    function renderSubcategoryControls() {
      if (!subcatBar) return;
      if (activeCategory === 'all') {
        subcatBar.classList.add('d-none');
        subcatBar.innerHTML = '';
        return;
      }

      const catObj = categories.find((c) => c.id === activeCategory);
      const subs = (catObj && catObj.subcategories) || [];
      if (!subs.length) {
        subcatBar.classList.add('d-none');
        subcatBar.innerHTML = '';
        return;
      }

      const allCount = products.filter((p) => p.category === activeCategory).length;
      subcatBar.classList.remove('d-none');
      subcatBar.innerHTML = `
        <button type="button" data-catalog-sub="all" class="zt-subcat-pill ${activeSubcategory === 'all' ? 'is-active' : ''}">
          All ${escapeHtml(catObj.label)} (${allCount})
        </button>
        ${subs
          .map((s) => {
            const cnt = products.filter((p) => p.category === activeCategory && p.subcategory === s.id).length;
            const active = activeSubcategory === s.id;
            return `
            <button type="button" data-catalog-sub="${escapeHtml(s.id)}" class="zt-subcat-pill ${active ? 'is-active' : ''}">
              ${escapeHtml(s.label)} (${cnt})
            </button>
          `;
          })
          .join('')}
      `;
    }

    function renderCatalog() {
      const q = searchQuery.trim().toLowerCase();

      let filtered = products.filter((p) => {
        if (activeIndustry && !(activeIndustry.recommendedCategories || []).includes(p.category)) return false;
        if (activeCategory !== 'all' && p.category !== activeCategory) return false;
        if (activeSubcategory !== 'all' && p.subcategory !== activeSubcategory) return false;
        if (activeBrand !== 'all' && p.brand !== activeBrand) return false;
        if (!q) return true;
        const haystack = [
          p.name,
          p.sku,
          p.brand,
          p.category,
          p.subcategory || '',
          p.shortDesc,
          ...(p.keySpecs || []),
          ...(p.features || []),
          ...(p.specs || []).map((s) => `${s.label} ${s.value}`)
        ]
          .join(' ')
          .toLowerCase();
        return haystack.includes(q);
      });

      if (sortMode === 'name-asc') {
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
      } else if (sortMode === 'brand') {
        filtered = [...filtered].sort((a, b) => a.brand.localeCompare(b.brand));
      } else {
        filtered = [...filtered].sort((a, b) => Number(b.featured) - Number(a.featured));
      }

      if (activeHeading) {
        const catObj = categories.find((c) => c.id === activeCategory);
        if (activeSubcategory !== 'all') {
          activeHeading.textContent = `${catObj ? catObj.label : activeCategory} — ${activeSubcategory}`;
        } else if (catObj && catObj.id !== 'all') {
          activeHeading.textContent = catObj.label;
        } else if (activeIndustry) {
          activeHeading.textContent = `${activeIndustry.title} Hardware Collection`;
        } else {
          activeHeading.textContent = 'All Security, LED & Automation Products';
        }
      }

      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${products.length} enterprise models`;
      }

      if (clearBtn) {
        clearBtn.classList.toggle('d-none', q.length === 0);
      }

      if (filtered.length === 0) {
        grid.classList.add('d-none');
        if (emptyState) emptyState.classList.remove('d-none');
      } else {
        grid.classList.remove('d-none');
        if (emptyState) emptyState.classList.add('d-none');
        grid.innerHTML = filtered.map((p, idx) => buildProductCardHtml(p, idx)).join('');
        observeReveals(grid);
      }
    }

    document.addEventListener('click', (e) => {
      const catBtn = e.target.closest('[data-catalog-cat]');
      if (catBtn) {
        activeCategory = catBtn.getAttribute('data-catalog-cat') || 'all';
        activeSubcategory = 'all';
        syncUrlParams();
        renderCategoryControls();
        renderSubcategoryControls();
        renderCatalog();
        return;
      }

      const subBtn = e.target.closest('[data-catalog-sub]');
      if (subBtn) {
        activeSubcategory = subBtn.getAttribute('data-catalog-sub') || 'all';
        syncUrlParams();
        renderSubcategoryControls();
        renderCatalog();
      }
    });

    if (brandSelect) {
      brandSelect.addEventListener('change', (e) => {
        activeBrand = e.target.value;
        renderCatalog();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', (e) => {
        sortMode = e.target.value;
        renderCatalog();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderCatalog();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        renderCatalog();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeIndustry = null;
        activeCategory = 'all';
        activeSubcategory = 'all';
        activeBrand = 'all';
        searchQuery = '';
        sortMode = 'featured';
        if (brandSelect) brandSelect.value = 'all';
        if (sortSelect) sortSelect.value = 'featured';
        if (searchInput) searchInput.value = '';
        syncUrlParams();
        renderIndustryBanner();
        renderCategoryControls();
        renderSubcategoryControls();
        renderCatalog();
      });
    }

    renderIndustryBanner();
    renderCategoryControls();
    renderSubcategoryControls();
    renderCatalog();

    // Auto-open Quick View when arriving directly from 3-Column Mega-Menu product card (?product=id)
    if (initialProductId) {
      setTimeout(() => {
        const trigger = document.querySelector(`[data-quick-view="${CSS.escape(initialProductId)}"]`);
        if (trigger) {
          trigger.click();
        }
      }, 120);
    }
  }

  // ---------------------------------------------------------------------------
  // Dedicated Accessories Catalog Page Controller (accessories.html)
  // ---------------------------------------------------------------------------
  function initAccessoriesPage() {
    const grid = document.getElementById('accessoriesProductsGrid');
    if (!grid) return;

    const filterWrap = document.getElementById('accessoriesCategoryFilters');
    const searchInput = document.getElementById('accessoriesSearchInput');
    const clearBtn = document.getElementById('accessoriesClearSearch');
    const countLabel = document.getElementById('accessoriesResultCount');
    const emptyState = document.getElementById('accessoriesEmptyState');
    const resetBtn = document.getElementById('accessoriesResetFiltersBtn');

    const categories = DATA.accessoryCategories || [];
    const accessories = DATA.accessories || [];

    const initialCat = getQueryParam('category');
    const validIds = categories.map((c) => c.id);
    let activeCat = validIds.includes(initialCat) ? initialCat : 'all';
    let searchQuery = '';

    function countCat(catId) {
      if (catId === 'all') return accessories.length;
      return accessories.filter((a) => a.category === catId).length;
    }

    function renderFilters() {
      if (!filterWrap) return;
      filterWrap.innerHTML = categories
        .map((c) => {
          const active = c.id === activeCat;
          return `
          <button
            type="button"
            data-acc-cat="${escapeHtml(c.id)}"
            aria-pressed="${active}"
            class="vendor-filter-pill ${active ? 'is-active' : ''}"
          >
            ${escapeHtml(c.label)} <span class="opacity-75">(${countCat(c.id)})</span>
          </button>
        `;
        })
        .join('');
    }

    function renderGrid() {
      const q = searchQuery.trim().toLowerCase();
      const filtered = accessories.filter((a) => {
        if (activeCat !== 'all' && a.category !== activeCat) return false;
        if (!q) return true;
        return `${a.name} ${a.sku} ${a.brand} ${a.category} ${a.shortDesc} ${(a.keySpecs || []).join(' ')}`
          .toLowerCase()
          .includes(q);
      });

      if (clearBtn) clearBtn.classList.toggle('d-none', q.length === 0);
      if (countLabel) {
        countLabel.textContent = `Showing ${filtered.length} of ${accessories.length} hardware & cabling accessories`;
      }

      if (!filtered.length) {
        grid.classList.add('d-none');
        if (emptyState) emptyState.classList.remove('d-none');
      } else {
        grid.classList.remove('d-none');
        if (emptyState) emptyState.classList.add('d-none');
        grid.innerHTML = filtered.map((item, idx) => buildProductCardHtml(item, idx)).join('');
        observeReveals(grid);
      }
    }

    if (filterWrap) {
      filterWrap.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-acc-cat]');
        if (!btn) return;
        activeCat = btn.getAttribute('data-acc-cat') || 'all';
        renderFilters();
        renderGrid();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderGrid();
      });
    }

    if (clearBtn && searchInput) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        searchQuery = '';
        renderGrid();
        searchInput.focus();
      });
    }

    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCat = 'all';
        searchQuery = '';
        if (searchInput) searchInput.value = '';
        renderFilters();
        renderGrid();
      });
    }

    renderFilters();
    renderGrid();
  }

  // ---------------------------------------------------------------------------
  // Product Quick-View Bootstrap 5 Modal Controller (index.html & products.html)
  // ---------------------------------------------------------------------------
  function initProductQuickViewModal() {
    const modalEl = document.getElementById('productQuickViewModal');
    if (!modalEl || !window.bootstrap) return;

    const bsQuickView = window.bootstrap.Modal.getOrCreateInstance(modalEl);
    const catalogPool = [...(DATA.products || []), ...(DATA.accessories || [])];

    const imgEl = document.getElementById('qvProductImage');
    const catEl = document.getElementById('qvProductCategory');
    const brandEl = document.getElementById('qvProductBrand');
    const skuEl = document.getElementById('qvProductSku');
    const titleEl = document.getElementById('qvProductTitle');
    const descEl = document.getElementById('qvProductDesc');
    const featuresEl = document.getElementById('qvProductFeatures');
    const specsBody = document.getElementById('qvProductSpecsBody');
    const inquireBtn = document.getElementById('qvInquireBtn');
    const datasheetBtn = document.getElementById('qvDatasheetBtn');

    let currentProduct = null;

    function openQuickView(productId) {
      const product = catalogPool.find((p) => p.id === productId);
      if (!product) return;
      currentProduct = product;

      if (imgEl) {
        imgEl.onerror = () => {
          imgEl.onerror = null;
          imgEl.src = product.fallbackImage || 'assets/images/hero-security-suite.jpg';
        };
        imgEl.src = product.image;
        imgEl.alt = product.name;
      }
      if (catEl) catEl.textContent = product.subcategory ? `${product.category} › ${product.subcategory}` : product.category;
      if (brandEl) brandEl.textContent = product.brand;
      if (skuEl) skuEl.textContent = `SKU: ${product.sku}`;
      if (titleEl) titleEl.textContent = product.name;
      if (descEl) descEl.textContent = product.shortDesc;

      if (featuresEl) {
        featuresEl.innerHTML = (product.features || [])
          .map(
            (f) => `
            <li class="d-flex align-items-start gap-2 mb-2">
              <i class="bi bi-check-circle-fill text-zt-accent mt-1 flex-shrink-0"></i>
              <span>${escapeHtml(f)}</span>
            </li>
          `
          )
          .join('');
      }

      if (specsBody) {
        specsBody.innerHTML = (product.specs || [])
          .map(
            (s) => `
            <tr>
              <th scope="row" class="text-secondary text-uppercase small fw-semibold bg-light" style="width:38%;font-size:0.74rem;">
                ${escapeHtml(s.label)}
              </th>
              <td class="small fw-semibold text-zt-navy">${escapeHtml(s.value)}</td>
            </tr>
          `
          )
          .join('');
      }

      bsQuickView.show();
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-quick-view]');
      if (!trigger) return;
      e.preventDefault();
      openQuickView(trigger.getAttribute('data-quick-view'));
    });

    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      const trigger = e.target.closest('[data-quick-view][role="button"]');
      if (!trigger) return;
      e.preventDefault();
      openQuickView(trigger.getAttribute('data-quick-view'));
    });

    // Smoothly transition from Quick-View modal into Consultation modal pre-filled
    if (inquireBtn) {
      inquireBtn.addEventListener('click', () => {
        if (!currentProduct) return;
        const topic = `${currentProduct.name} (${currentProduct.sku})`;
        const consultEl = document.getElementById('consultationModal');
        const topicInput = document.getElementById('consultTopic');
        const modalForm = document.getElementById('consultationForm');

        modalEl.addEventListener(
          'hidden.bs.modal',
          () => {
            if (topicInput) topicInput.value = topic;
            if (modalForm) modalForm.classList.remove('was-validated');
            if (consultEl) {
              window.bootstrap.Modal.getOrCreateInstance(consultEl).show();
            }
          },
          { once: true }
        );
        bsQuickView.hide();
      });
    }

    if (datasheetBtn) {
      datasheetBtn.addEventListener('click', () => {
        if (!currentProduct) return;
        window.showZtToast(
          'Datasheet Ready',
          `Technical specification sheet for ${currentProduct.name} (${currentProduct.sku}) prepared for download.`,
          'info'
        );
      });
    }
  }

  // ---------------------------------------------------------------------------
  // 3-Column Products & Split-Panel Solutions Hover-Toast Mega-Menus
  // ---------------------------------------------------------------------------
  function initMegaMenus() {
    const dropdowns = document.querySelectorAll('.zt-mega-dropdown[data-mega-menu]');
    if (!dropdowns.length) return;

    const desktopMedia = window.matchMedia('(min-width: 992px)');

    dropdowns.forEach((dropdown) => {
      const key = dropdown.getAttribute('data-mega-menu');
      const container = dropdown.querySelector('.zt-mega-menu');
      const topToggle = dropdown.querySelector('.nav-link.dropdown-toggle');
      if (!container) return;

      let closeTimer = null;

      function attachOpenCloseLifecycle(onReset) {
        function openMega() {
          if (!desktopMedia.matches) return;
          if (closeTimer) {
            clearTimeout(closeTimer);
            closeTimer = null;
          }
          dropdowns.forEach((other) => {
            if (other !== dropdown) other.classList.remove('is-mega-open');
          });
          if (!dropdown.classList.contains('is-mega-open') && typeof onReset === 'function') {
            onReset();
          }
          dropdown.classList.add('is-mega-open');
        }

        function scheduleCloseMega() {
          if (closeTimer) clearTimeout(closeTimer);
          closeTimer = setTimeout(() => {
            dropdown.classList.remove('is-mega-open');
          }, 160);
        }

        dropdown.addEventListener('mouseenter', openMega);
        dropdown.addEventListener('mouseleave', scheduleCloseMega);
        dropdown.addEventListener('focusin', openMega);
        dropdown.addEventListener('focusout', (e) => {
          if (!dropdown.contains(e.relatedTarget)) {
            scheduleCloseMega();
          }
        });

        if (topToggle) {
          topToggle.addEventListener('click', (e) => {
            if (desktopMedia.matches) {
              const href = topToggle.getAttribute('href');
              dropdown.classList.remove('is-mega-open');
              if (href && href !== '#') {
                e.preventDefault();
                e.stopPropagation();
                window.location.href = href;
              }
            }
          });
        }
      }

      // -----------------------------------------------------------------------
      // MODE A: 3-Column Interactive Products Mega-Menu Toast
      // -----------------------------------------------------------------------
      if (key === 'products') {
        const categories = (DATA.productCategories || []).filter((c) => c.id !== 'all');
        const allProducts = DATA.products || [];
        if (!categories.length) return;

        let activeCatIdx = 0;
        let activeSubIdx = 0;

        container.innerHTML = `
          <div class="row g-3 align-items-stretch">
            <!-- Column 1: Main Categories (7) -->
            <div class="col-lg-3 min-w-0 zt-mega-col-divider d-flex flex-column">
              <div class="zt-mega-col-heading">Main Categories</div>
              <div class="d-grid gap-1 flex-grow-1 min-w-0" data-mega-col1>
                ${categories
                  .map(
                    (cat, idx) => `
                  <a
                    href="products.html?category=${encodeURIComponent(cat.id)}"
                    data-mega-cat-idx="${idx}"
                    class="zt-mega-list-btn ${idx === 0 ? 'is-active' : ''}"
                  >
                    <span class="d-flex align-items-center gap-2 min-w-0">
                      <i class="bi ${escapeHtml(cat.icon)} zt-mega-item-icon"></i>
                      <span class="text-truncate">${escapeHtml(cat.label)}</span>
                    </span>
                    <i class="bi bi-chevron-right zt-mega-arrow"></i>
                  </a>
                `
                  )
                  .join('')}
              </div>
              <div class="mt-2 pt-2 border-top border-white border-opacity-10 px-1">
                <a href="products.html" class="text-decoration-none small fw-bold text-zt-accent d-inline-flex align-items-center gap-1">
                  <span>All ${allProducts.length}+ Products</span>
                  <i class="bi bi-arrow-right"></i>
                </a>
              </div>
            </div>

            <!-- Column 2: Active Category Subcategories -->
            <div class="col-lg-4 min-w-0 zt-mega-col-divider d-flex flex-column">
              <div class="zt-mega-col-heading text-truncate" data-mega-sub-heading>Subcategories</div>
              <div class="d-grid gap-1 align-content-start flex-grow-1 min-w-0" data-mega-col2></div>
            </div>

            <!-- Column 3: Live Featured Product Overview (2-3 Toast Cards) -->
            <div class="col-lg-5 min-w-0 d-flex flex-column">
              <div class="d-flex align-items-center justify-content-between gap-2 mb-2 px-1 min-w-0">
                <span class="zt-mega-col-heading mb-0 px-0 text-truncate" data-mega-prod-heading>Featured Hardware</span>
                <span class="badge bg-info bg-opacity-15 text-zt-accent border border-info border-opacity-25 flex-shrink-0" style="font-size:0.62rem;" data-mega-sub-count></span>
              </div>
              <div class="d-grid gap-2 flex-grow-1 align-content-start min-w-0" data-mega-col3></div>
              <div class="mt-3 pt-2 border-top border-white border-opacity-10">
                <a href="products.html" class="btn btn-zt-primary btn-sm w-100 py-2" data-mega-view-sub-cta>
                  <span data-mega-view-sub-label>View All Products</span>
                  <i class="bi bi-arrow-right ms-1"></i>
                </a>
              </div>
            </div>
          </div>
        `;

        const catBtns = container.querySelectorAll('[data-mega-cat-idx]');
        const subHeadingEl = container.querySelector('[data-mega-sub-heading]');
        const col2 = container.querySelector('[data-mega-col2]');
        const prodHeadingEl = container.querySelector('[data-mega-prod-heading]');
        const subCountEl = container.querySelector('[data-mega-sub-count]');
        const col3 = container.querySelector('[data-mega-col3]');
        const viewSubCta = container.querySelector('[data-mega-view-sub-cta]');
        const viewSubLabel = container.querySelector('[data-mega-view-sub-label]');

        function renderCol3() {
          const cat = categories[activeCatIdx] || categories[0];
          const subs = cat.subcategories || [];
          const sub = subs[activeSubIdx] || subs[0];
          if (!col3) return;

          if (!sub) {
            col3.innerHTML = '';
            return;
          }

          const matches = allProducts.filter((p) => p.category === cat.id && p.subcategory === sub.id);
          const toastList = matches.filter((p) => p.toastOverview);
          const previewItems = (toastList.length >= 2 ? toastList : matches).slice(0, 3);

          if (prodHeadingEl) prodHeadingEl.textContent = sub.label;
          if (subCountEl) subCountEl.textContent = `${matches.length} Models`;

          col3.innerHTML = previewItems
            .map(
              (prod) => `
            <a
              href="products.html?category=${encodeURIComponent(cat.id)}&sub=${encodeURIComponent(sub.id)}&product=${encodeURIComponent(prod.id)}"
              class="zt-mega-prod-card"
            >
              <div class="zt-mega-prod-thumb">
                <img
                  src="${escapeHtml(prod.image)}"
                  alt="${escapeHtml(prod.name)}"
                  onerror="this.onerror=null;this.src='${escapeHtml(prod.fallbackImage || 'assets/images/hero-security-suite.jpg')}';"
                />
              </div>
              <div class="min-w-0 flex-grow-1">
                <div class="d-flex align-items-center justify-content-between gap-2">
                  <span class="font-monospace text-zt-accent fw-semibold" style="font-size:0.65rem;">${escapeHtml(prod.sku)}</span>
                  <span class="text-white-50" style="font-size:0.65rem;">${escapeHtml(prod.brand)}</span>
                </div>
                <div class="zt-mega-prod-title text-truncate">${escapeHtml(prod.name)}</div>
                <div class="zt-mega-prod-sub">${escapeHtml(prod.shortDesc)}</div>
              </div>
            </a>
          `
            )
            .join('');

          if (viewSubCta) {
            viewSubCta.setAttribute(
              'href',
              `products.html?category=${encodeURIComponent(cat.id)}&sub=${encodeURIComponent(sub.id)}`
            );
          }
          if (viewSubLabel) {
            viewSubLabel.textContent = `View All ${sub.label}`;
          }
        }

        function renderCol2() {
          const cat = categories[activeCatIdx] || categories[0];
          const subs = cat.subcategories || [];
          catBtns.forEach((b, i) => b.classList.toggle('is-active', i === activeCatIdx));
          if (subHeadingEl) subHeadingEl.textContent = `${cat.label} Lines`;

          if (col2) {
            col2.innerHTML = subs
              .map((sub, idx) => {
                const cnt = allProducts.filter((p) => p.category === cat.id && p.subcategory === sub.id).length;
                return `
                <a
                  href="products.html?category=${encodeURIComponent(cat.id)}&sub=${encodeURIComponent(sub.id)}"
                  data-mega-sub-idx="${idx}"
                  class="zt-mega-sub-btn ${idx === activeSubIdx ? 'is-active' : ''}"
                >
                  <span class="text-truncate">${escapeHtml(sub.label)}</span>
                  <span class="d-flex align-items-center gap-1 flex-shrink-0">
                    <span class="badge bg-white bg-opacity-10 text-light" style="font-size:0.64rem;">${cnt}</span>
                    <i class="bi bi-chevron-right zt-mega-arrow"></i>
                  </span>
                </a>
              `;
              })
              .join('');

            const subBtns = col2.querySelectorAll('[data-mega-sub-idx]');
            subBtns.forEach((btn) => {
              const sIdx = parseInt(btn.getAttribute('data-mega-sub-idx') || '0', 10);
              const activateSub = () => {
                if (sIdx !== activeSubIdx) {
                  activeSubIdx = sIdx;
                  subBtns.forEach((b, i) => b.classList.toggle('is-active', i === activeSubIdx));
                  renderCol3();
                }
              };
              btn.addEventListener('mouseenter', activateSub);
              btn.addEventListener('focus', activateSub);
            });
          }

          renderCol3();
        }

        catBtns.forEach((btn) => {
          const cIdx = parseInt(btn.getAttribute('data-mega-cat-idx') || '0', 10);
          const activateCat = () => {
            if (cIdx !== activeCatIdx) {
              activeCatIdx = cIdx;
              activeSubIdx = 0;
              renderCol2();
            }
          };
          btn.addEventListener('mouseenter', activateCat);
          btn.addEventListener('focus', activateCat);
        });

        attachOpenCloseLifecycle(() => {
          activeCatIdx = 0;
          activeSubIdx = 0;
          renderCol2();
        });

        renderCol2();
        return;
      }

      // -----------------------------------------------------------------------
      // MODE B: Split-Panel Solutions Mega-Menu
      // -----------------------------------------------------------------------
      const items = DATA.solutionsMegaMenu || [];
      if (!items.length) return;

      container.innerHTML = `
        <div class="row g-3 align-items-stretch">
          <div class="col-lg-5 d-flex flex-column">
            <div class="text-uppercase fw-bold text-white-50 px-2 mb-2" style="font-size:0.68rem;letter-spacing:0.14em;">
              Core Solutions
            </div>
            <div class="d-grid gap-1 flex-grow-1" data-mega-list>
              ${items
                .map(
                  (item, idx) => `
                <a
                  href="${escapeHtml(item.ctaHref)}"
                  data-mega-idx="${idx}"
                  class="zt-mega-list-btn ${idx === 0 ? 'is-active' : ''}"
                >
                  <span class="d-flex align-items-center gap-2 min-w-0">
                    <i class="bi ${escapeHtml(item.icon)} zt-mega-item-icon"></i>
                    <span class="text-truncate">${escapeHtml(item.label)}</span>
                  </span>
                  <i class="bi bi-chevron-right zt-mega-arrow"></i>
                </a>
              `
                )
                .join('')}
            </div>
            <div class="mt-3 pt-2 border-top border-white border-opacity-10 px-2">
              <a href="index.html#services" class="text-decoration-none small fw-bold text-zt-accent d-inline-flex align-items-center gap-1">
                <span>Explore All Enterprise Solutions</span>
                <i class="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>

          <div class="col-lg-7">
            <div class="zt-mega-preview-panel" data-mega-preview>
              <div class="zt-mega-thumb-wrap mb-3">
                <img src="" alt="" class="zt-mega-thumb-img" data-mega-thumb />
              </div>
              <div class="d-flex align-items-center justify-content-between gap-2 mb-2">
                <span class="badge bg-info text-dark fw-bold" style="font-size:0.68rem;" data-mega-tagline></span>
              </div>
              <h4 class="h6 fw-bold text-white mb-2" data-mega-title></h4>
              <p class="small text-light opacity-75 lh-base mb-3 flex-grow-1" data-mega-overview></p>
              <div class="d-flex flex-wrap gap-1 mb-3" data-mega-highlights></div>
              <div class="d-flex align-items-center justify-content-between pt-2 border-top border-white border-opacity-10">
                <a href="#" class="btn btn-zt-primary btn-sm px-3" data-mega-cta>
                  <span data-mega-cta-label>Explore Category</span>
                  <i class="bi bi-arrow-right ms-1"></i>
                </a>
                <button
                  type="button"
                  data-open-consult
                  data-topic="Enterprise Solution Inquiry"
                  data-mega-consult
                  class="btn btn-sm btn-link text-light text-decoration-none small opacity-75"
                >
                  Request Quote &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      const listBtns = container.querySelectorAll('[data-mega-idx]');
      const previewPanel = container.querySelector('[data-mega-preview]');
      const thumbEl = container.querySelector('[data-mega-thumb]');
      const taglineEl = container.querySelector('[data-mega-tagline]');
      const titleEl = container.querySelector('[data-mega-title]');
      const overviewEl = container.querySelector('[data-mega-overview]');
      const highlightsEl = container.querySelector('[data-mega-highlights]');
      const ctaEl = container.querySelector('[data-mega-cta]');
      const ctaLabelEl = container.querySelector('[data-mega-cta-label]');
      const consultBtn = container.querySelector('[data-mega-consult]');

      let activeIdx = 0;
      let switchTimer = null;

      function applyPreview(idx, animate = true) {
        const item = items[idx] || items[0];
        activeIdx = idx;
        listBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));

        const updateDom = () => {
          if (thumbEl) {
            thumbEl.onerror = () => {
              thumbEl.onerror = null;
              thumbEl.src = item.fallbackImage || 'assets/images/hero-security-suite.jpg';
            };
            thumbEl.src = item.image;
            thumbEl.alt = item.label;
          }
          if (taglineEl) taglineEl.textContent = item.tagline;
          if (titleEl) titleEl.textContent = item.label;
          if (overviewEl) overviewEl.textContent = item.overview;
          if (highlightsEl) {
            highlightsEl.innerHTML = (item.highlights || [])
              .slice(0, 3)
              .map(
                (h) => `
                <span class="zt-mega-highlight-pill">
                  <i class="bi bi-check2 text-zt-accent"></i>${escapeHtml(h)}
                </span>
              `
              )
              .join('');
          }
          if (ctaEl) ctaEl.setAttribute('href', item.ctaHref);
          if (ctaLabelEl) ctaLabelEl.textContent = item.ctaLabel || 'Explore Category';
          if (consultBtn) consultBtn.setAttribute('data-topic', item.label);
        };

        if (previewPanel && animate) {
          if (switchTimer) clearTimeout(switchTimer);
          previewPanel.classList.add('is-switching');
          switchTimer = setTimeout(() => {
            updateDom();
            previewPanel.classList.remove('is-switching');
          }, 80);
        } else {
          updateDom();
        }
      }

      listBtns.forEach((btn) => {
        const idx = parseInt(btn.getAttribute('data-mega-idx') || '0', 10);
        btn.addEventListener('mouseenter', () => {
          if (idx !== activeIdx) applyPreview(idx, true);
        });
        btn.addEventListener('focus', () => {
          if (idx !== activeIdx) applyPreview(idx, true);
        });
      });

      attachOpenCloseLifecycle(() => applyPreview(0, false));
      applyPreview(0, false);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        dropdowns.forEach((d) => d.classList.remove('is-mega-open'));
      }
    });
  }

  // ---------------------------------------------------------------------------
  // Boot Application
  // ---------------------------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    if (window.ZT_LAYOUT && typeof window.ZT_LAYOUT.mount === 'function') {
      window.ZT_LAYOUT.mount();
    }
    initNavbarScroll();
    initMegaMenus();
    initHeroCarousel();
    initHomeSections();
    initHomeFeaturedProducts();
    initProductsCatalogPage();
    initAccessoriesPage();
    initProductQuickViewModal();
    initProductToastTouch();
    initVendorsDirectory();
    initIotPage();
    initFormsAndModal();
    initCounters(document);
    observeReveals(document);
  });
})();
