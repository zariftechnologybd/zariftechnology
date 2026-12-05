/**
 * ============================================================================
 * Zarif Technology — Shared Layout Component (assets/js/layout.js)
 * Dynamically mounts Topbar, Navbar (with 3-Column Products Mega-Menu &
 * Mobile Accordion), Footer, Shared Modals, Toast & WhatsApp FAB across pages.
 * ============================================================================
 */

(function () {
  'use strict';

  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function buildMobileProductsAccordion(categories) {
    const mainCats = categories.filter((c) => c.id !== 'all');
    const itemsHtml = mainCats
      .map((cat, idx) => {
        const collapseId = `ztMobProdCat${idx}`;
        const subsHtml = (cat.subcategories || [])
          .map(
            (sub) => `
            <a
              class="zt-mob-sub-link"
              href="products.html?category=${encodeURIComponent(cat.id)}&sub=${encodeURIComponent(sub.id)}"
            >
              <span>${esc(sub.label)}</span>
              <i class="bi bi-arrow-right-short"></i>
            </a>
          `
          )
          .join('');

        return `
        <div class="accordion-item bg-transparent border-0 border-bottom border-white border-opacity-10">
          <h4 class="accordion-header">
            <button
              class="accordion-button collapsed bg-transparent text-white py-2 px-2 shadow-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#${collapseId}"
              aria-expanded="false"
              aria-controls="${collapseId}"
              style="font-size:0.84rem;"
            >
              <i class="bi ${esc(cat.icon)} text-zt-accent me-2"></i>
              <span>${esc(cat.label)}</span>
            </button>
          </h4>
          <div
            id="${collapseId}"
            class="accordion-collapse collapse"
            data-bs-parent="#ztMobileProductsAccordion"
          >
            <div class="accordion-body pt-1 pb-2 px-2">
              <div class="d-grid gap-1">
                ${subsHtml}
                <a
                  class="zt-mob-sub-link text-zt-accent fw-semibold"
                  href="products.html?category=${encodeURIComponent(cat.id)}"
                >
                  <span>All ${esc(cat.label)}</span>
                  <i class="bi bi-grid-fill"></i>
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
      })
      .join('');

    return `
      <div class="dropdown-menu d-lg-none zt-mobile-mega-dropdown p-2">
        <div class="accordion accordion-flush" id="ztMobileProductsAccordion">
          ${itemsHtml}
        </div>
        <div class="pt-2 mt-1">
          <a class="btn btn-zt-primary btn-sm w-100" href="products.html">
            <i class="bi bi-grid-3x3-gap me-1"></i> View All Products
          </a>
        </div>
      </div>
    `;
  }

  function renderHeader(activePage, headerVariant) {
    const DATA = window.ZT_DATA || {};
    const brand = DATA.brand || {};
    const categories = DATA.productCategories || [];
    const headerClass = headerVariant === 'overlay' ? 'zt-header-overlay' : 'zt-header-wrap sticky-top';
    const isActive = (key) => (activePage === key ? 'active' : '');
    const ariaCurr = (key) => (activePage === key ? 'aria-current="page"' : '');

    return `
      <!-- START: TOPBAR_AND_NAVBAR (Mounted via assets/js/layout.js) -->
      <header class="${headerClass}">
        <div class="zt-topbar d-none d-lg-block py-2">
          <div class="container d-flex align-items-center justify-content-between">
            <div class="d-flex align-items-center gap-4">
              <span><i class="bi bi-geo-alt-fill text-zt-accent me-1"></i>Uttara Sector 4, Dhaka, Bangladesh &bull; Sat&ndash;Thu: 9:00 AM &ndash; 6:00 PM</span>
              <a href="tel:+8801515261010"><i class="bi bi-telephone-fill text-zt-accent me-1"></i> ${esc(brand.phone || '+880 1515-261010')}</a>
              <a href="mailto:${esc(brand.email || 'info@ztbd.com')}"><i class="bi bi-envelope-fill text-zt-accent me-1"></i> ${esc(brand.email || 'info@ztbd.com')}</a>
            </div>
            <div class="d-flex align-items-center gap-3">
              <a href="products.html?category=Inspection">Authorized Vita Distributor</a>
              <span class="opacity-25">|</span>
              <a href="iot.html">AI &amp; IoT Platform</a>
              <span class="opacity-25">|</span>
              <a href="contact.html">24/7 Support</a>
            </div>
          </div>
        </div>

        <nav id="ztNavbar" class="navbar navbar-expand-lg navbar-dark zt-navbar py-2" aria-label="Primary Navigation">
          <div class="container">
            <a class="navbar-brand d-flex align-items-center gap-2 text-decoration-none" href="index.html">
              <span class="zt-brand-mark">
                <i class="bi bi-shield-lock-fill fs-5"></i>
              </span>
              <span class="d-flex flex-column lh-sm">
                <span class="font-display fw-bold text-white" style="font-size:1.08rem;">
                  Zarif <span class="text-zt-accent">Technology</span>
                </span>
                <span class="text-secondary" style="font-size:0.66rem; color:#94A3B8 !important;">
                  ${esc(brand.tagline || 'Security • Automation • LED • AI & IoT')}
                </span>
              </span>
            </a>

            <button
              class="navbar-toggler border-secondary"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#ztMainNav"
              aria-controls="ztMainNav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="ztMainNav">
              <ul class="navbar-nav mx-auto mb-2 mb-lg-0 align-items-lg-center">
                <!-- 1. Home -->
                <li class="nav-item">
                  <a class="nav-link ${isActive('home')}" ${ariaCurr('home')} href="index.html">Home</a>
                </li>

                <!-- 2. Products (3-Column Hover-Toast Mega-Menu + Mobile Accordion) -->
                <li class="nav-item dropdown zt-mega-dropdown" data-mega-menu="products">
                  <a class="nav-link dropdown-toggle ${isActive('products')}" ${ariaCurr('products')} href="products.html" role="button" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false">
                    Products
                  </a>
                  ${buildMobileProductsAccordion(categories)}
                  <div class="zt-mega-menu zt-mega-menu-3col d-none d-lg-block" role="region" aria-label="Products 3-Column Interactive Directory"></div>
                </li>

                <!-- 3. Solutions -->
                <li class="nav-item dropdown zt-mega-dropdown" data-mega-menu="solutions">
                  <a class="nav-link dropdown-toggle ${isActive('solutions')}" href="index.html#services" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Solutions
                  </a>
                  <ul class="dropdown-menu d-lg-none">
                    <li><a class="dropdown-item" href="products.html?category=CCTV+%26+Surveillance"><i class="bi bi-camera-video me-2 text-zt-accent"></i>CCTV &amp; AI Surveillance</a></li>
                    <li><a class="dropdown-item" href="products.html?category=Access+Control"><i class="bi bi-fingerprint me-2 text-zt-accent"></i>Access Control &amp; Biometrics</a></li>
                    <li><a class="dropdown-item" href="products.html?category=Entrance+%26+Barrier"><i class="bi bi-door-open me-2 text-zt-accent"></i>Entrance Turnstiles &amp; Barriers</a></li>
                    <li><a class="dropdown-item" href="products.html?category=Inspection"><i class="bi bi-upc-scan me-2 text-zt-accent"></i>Vita Inspection &amp; Screening</a></li>
                    <li><a class="dropdown-item" href="products.html?category=LED+Display"><i class="bi bi-display me-2 text-zt-accent"></i>LED Display &amp; Conferencing</a></li>
                    <li><a class="dropdown-item" href="products.html?category=Fire+Safety"><i class="bi bi-fire me-2 text-zt-accent"></i>Fire Safety &amp; Suppression</a></li>
                    <li><a class="dropdown-item" href="iot.html"><i class="bi bi-cpu me-2 text-zt-accent"></i>IoT Sensing &amp; Smart Buildings</a></li>
                  </ul>
                  <div class="zt-mega-menu d-none d-lg-block" role="region" aria-label="Solutions Overview"></div>
                </li>

                <!-- 4. AI & IoT -->
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle ${isActive('iot')}" ${ariaCurr('iot')} href="iot.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    AI &amp; IoT
                  </a>
                  <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="iot.html"><i class="bi bi-cpu me-2 text-zt-accent"></i>IoT Solutions Platform</a></li>
                    <li><a class="dropdown-item" href="iot.html#capabilities"><i class="bi bi-speedometer2 me-2 text-zt-accent"></i>Smart Metering &amp; Monitoring</a></li>
                    <li><a class="dropdown-item" href="iot.html#how-it-works"><i class="bi bi-diagram-3 me-2 text-zt-accent"></i>4-Step Architecture</a></li>
                    <li><a class="dropdown-item" href="iot.html#iot-faq"><i class="bi bi-question-circle me-2 text-zt-accent"></i>IoT Technical FAQ</a></li>
                  </ul>
                </li>

                <!-- 5. Accessories (Strictly between AI & IoT and Vendors) -->
                <li class="nav-item">
                  <a class="nav-link ${isActive('accessories')}" ${ariaCurr('accessories')} href="accessories.html">Accessories</a>
                </li>

                <!-- 6. Vendors -->
                <li class="nav-item dropdown">
                  <a class="nav-link dropdown-toggle ${isActive('vendors')}" ${ariaCurr('vendors')} href="vendors.html" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                    Vendors
                  </a>
                  <ul class="dropdown-menu">
                    <li><a class="dropdown-item" href="vendors.html"><i class="bi bi-grid me-2 text-zt-accent"></i>All Global OEM Partners</a></li>
                    <li><a class="dropdown-item" href="vendors.html?category=Inspection+%26+Screening"><i class="bi bi-upc-scan me-2 text-zt-accent"></i>Vita Inspection &amp; Screening</a></li>
                    <li><a class="dropdown-item" href="vendors.html?category=LED+Display+%26+Conferencing"><i class="bi bi-display me-2 text-zt-accent"></i>LED Display &amp; Conferencing</a></li>
                    <li><a class="dropdown-item" href="vendors.html?category=AV%2C+Surveillance+%26+IoT+Security"><i class="bi bi-camera me-2 text-zt-accent"></i>AV, Surveillance &amp; Biometrics</a></li>
                    <li><a class="dropdown-item" href="vendors.html?category=Detection+%26+Response"><i class="bi bi-radar me-2 text-zt-accent"></i>Cybersecurity &amp; XDR</a></li>
                    <li><a class="dropdown-item" href="vendors.html?category=AI+%26+IoT"><i class="bi bi-cpu me-2 text-zt-accent"></i>AI &amp; IoT Partners</a></li>
                  </ul>
                </li>

                <!-- 7. Industries -->
                <li class="nav-item">
                  <a class="nav-link ${isActive('industries')}" ${ariaCurr('industries')} href="industries.html">Industries</a>
                </li>

                <!-- 8. About Us -->
                <li class="nav-item">
                  <a class="nav-link ${isActive('about')}" ${ariaCurr('about')} href="about.html">About Us</a>
                </li>

                <!-- 9. Contact -->
                <li class="nav-item">
                  <a class="nav-link ${isActive('contact')}" ${ariaCurr('contact')} href="contact.html">Contact</a>
                </li>
              </ul>

              <div class="d-flex align-items-center gap-2 mt-2 mt-lg-0">
                <button
                  type="button"
                  data-open-consult
                  data-topic="Enterprise Security, LED & IoT Consultation"
                  class="btn btn-zt-primary btn-sm px-3 py-2 w-100 w-lg-auto text-nowrap"
                >
                  Request Consultation <i class="bi bi-arrow-right ms-1"></i>
                </button>
              </div>
            </div>
          </div>
        </nav>
      </header>
      <!-- END: TOPBAR_AND_NAVBAR -->
    `;
  }

  function renderFooter() {
    const DATA = window.ZT_DATA || {};
    const brand = DATA.brand || {};
    return `
      <!-- START: FOOTER (Mounted via assets/js/layout.js) -->
      <footer class="zt-footer pt-5 pb-4">
        <div class="container">
          <div class="row g-4 pb-4">
            <div class="col-lg-4">
              <a class="d-inline-flex align-items-center gap-2 text-decoration-none mb-3" href="index.html">
                <span class="zt-brand-mark"><i class="bi bi-shield-lock-fill fs-5"></i></span>
                <span class="font-display fw-bold text-white fs-5">Zarif <span class="text-zt-accent">Technology</span></span>
              </a>
              <p class="small text-secondary lh-lg mb-3" style="max-width:22rem; color:#94A3B8 !important;">
                Enterprise security, authorized Vita inspection systems, commercial LED walls, AV conferencing, OEM IT infrastructure, and connected IoT solutions across Bangladesh.
              </p>
              <div class="d-flex gap-2">
                <a href="contact.html" class="btn btn-sm btn-outline-secondary text-light" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
                <a href="contact.html" class="btn btn-sm btn-outline-secondary text-light" aria-label="Facebook"><i class="bi bi-facebook"></i></a>
                <a href="mailto:${esc(brand.salesEmail || 'info@ztbd.com')}" class="btn btn-sm btn-outline-secondary text-light" aria-label="Email"><i class="bi bi-envelope"></i></a>
              </div>
            </div>

            <div class="col-6 col-lg-2">
              <h3 class="h6 text-white text-uppercase fw-bold mb-3" style="font-size:0.75rem;letter-spacing:0.12em;">Catalog</h3>
              <ul class="list-unstyled small d-grid gap-2">
                <li><a href="products.html?category=CCTV+%26+Surveillance">CCTV &amp; Surveillance</a></li>
                <li><a href="products.html?category=Access+Control">Access Control</a></li>
                <li><a href="products.html?category=Entrance+%26+Barrier">Entrance &amp; Barrier</a></li>
                <li><a href="products.html?category=Inspection">Vita Inspection</a></li>
                <li><a href="products.html?category=Fire+Safety">Fire Safety</a></li>
                <li><a href="products.html?category=LED+Display">LED Display</a></li>
                <li><a href="products.html?category=Conference+System">Conference System</a></li>
              </ul>
            </div>

            <div class="col-6 col-lg-2">
              <h3 class="h6 text-white text-uppercase fw-bold mb-3" style="font-size:0.75rem;letter-spacing:0.12em;">Explore</h3>
              <ul class="list-unstyled small d-grid gap-2">
                <li><a href="index.html">Home</a></li>
                <li><a href="about.html">About Us</a></li>
                <li><a href="iot.html">AI &amp; IoT Solutions</a></li>
                <li><a href="accessories.html">Accessories Store</a></li>
                <li><a href="vendors.html">Vendors &amp; OEMs</a></li>
                <li><a href="industries.html">Industries Served</a></li>
                <li><a href="contact.html">Contact &amp; BOQ</a></li>
              </ul>
            </div>

            <div class="col-lg-4">
              <h3 class="h6 text-white text-uppercase fw-bold mb-3" style="font-size:0.75rem;letter-spacing:0.12em;">Security &amp; Product Advisories</h3>
              <p class="small mb-3" style="color:#94A3B8;">Subscribe for new Vita screening systems, LED releases, IoT updates, and security briefings.</p>
              <form id="footerNewsletterForm" class="needs-validation" novalidate>
                <div class="input-group">
                  <input
                    type="email"
                    id="newsletterEmail"
                    class="form-control bg-dark text-white border-secondary"
                    placeholder="work.email@company.com.bd"
                    aria-label="Corporate email address"
                    required
                  />
                  <button class="btn btn-zt-primary px-3" type="submit">Subscribe</button>
                  <div class="invalid-feedback">Please enter a valid corporate email address.</div>
                </div>
              </form>
              <div class="mt-3 small" style="color:#94A3B8;">
                <i class="bi bi-geo-alt text-zt-accent me-1"></i> Uttara Sector 4, Dhaka, Bangladesh &bull;
                <a href="tel:+8801515261010">${esc(brand.phone || '+880 1515-261010')}</a>
              </div>
            </div>
          </div>

          <div class="border-top border-white border-opacity-10 pt-4 d-flex flex-column flex-sm-row justify-content-between align-items-center gap-2 small" style="color:#64748B;">
            <div>&copy; 2026 Zarif Technology. All rights reserved.</div>
            <div>Enterprise Security &bull; Vita Inspection &bull; LED &amp; AV &bull; AI &amp; IoT</div>
          </div>
        </div>
      </footer>
      <!-- END: FOOTER -->
    `;
  }

  function renderSharedOverlays() {
    return `
      <!-- START: PRODUCT_QUICK_VIEW_MODAL -->
      <div class="modal fade" id="productQuickViewModal" tabindex="-1" aria-labelledby="qvProductTitle" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-xl">
          <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
            <div class="modal-header bg-zt-navy text-white border-0 px-4 py-3">
              <div class="d-flex flex-wrap align-items-center gap-2">
                <span id="qvProductCategory" class="badge bg-info text-dark fw-bold">Category</span>
                <span id="qvProductBrand" class="badge bg-white bg-opacity-10 text-white border border-white border-opacity-25">Brand</span>
                <span id="qvProductSku" class="font-monospace small text-zt-accent fw-semibold ms-1">SKU: --</span>
              </div>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div class="modal-body p-4 p-lg-5">
              <div class="row g-4 align-items-start">
                <div class="col-lg-5">
                  <div class="border rounded-4 bg-zt-surface p-4 d-flex align-items-center justify-content-center" style="aspect-ratio:4/3;">
                    <img id="qvProductImage" src="assets/images/prod-dome-camera.jpg" alt="Product Preview" class="img-fluid" style="max-height:100%; object-fit:contain;" />
                  </div>
                  <div class="mt-3 p-3 rounded-3 bg-light border small text-secondary d-flex align-items-center justify-content-between">
                    <span><i class="bi bi-check-circle-fill text-success me-1"></i> Authorized OEM Stock &mdash; Dhaka</span>
                    <span class="fw-semibold text-zt-navy">2-Year Warranty</span>
                  </div>
                </div>
                <div class="col-lg-7">
                  <h2 id="qvProductTitle" class="h3 fw-bold text-zt-navy mb-2">Product Name</h2>
                  <p id="qvProductDesc" class="text-secondary lh-base mb-4"></p>

                  <h3 class="h6 text-uppercase fw-bold text-zt-navy mb-2" style="font-size:0.76rem;letter-spacing:0.1em;">Key Highlights</h3>
                  <ul id="qvProductFeatures" class="list-unstyled small text-secondary mb-4"></ul>

                  <h3 class="h6 text-uppercase fw-bold text-zt-navy mb-2" style="font-size:0.76rem;letter-spacing:0.1em;">Technical Specifications</h3>
                  <div class="table-responsive border rounded-3 mb-4">
                    <table class="table table-sm table-striped mb-0">
                      <tbody id="qvProductSpecsBody"></tbody>
                    </table>
                  </div>

                  <div class="d-flex flex-wrap gap-2">
                    <button id="qvInquireBtn" type="button" class="btn btn-zt-primary px-4 py-2 flex-grow-1 flex-sm-grow-0">
                      <i class="bi bi-chat-square-text me-2"></i>Inquire About This Product
                    </button>
                    <button id="qvDatasheetBtn" type="button" class="btn btn-outline-dark fw-semibold px-4 py-2">
                      <i class="bi bi-file-earmark-arrow-down me-2 text-zt-accent"></i>Download Datasheet
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <!-- END: PRODUCT_QUICK_VIEW_MODAL -->

      <!-- START: CONSULTATION_MODAL -->
      <div class="modal fade" id="consultationModal" tabindex="-1" aria-labelledby="consultationModalLabel" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered modal-lg">
          <div class="modal-content border-0 shadow-lg rounded-4 overflow-hidden">
            <div class="modal-header bg-zt-navy text-white border-0 p-4">
              <div>
                <span class="text-zt-accent text-uppercase fw-bold" style="font-size:0.7rem;letter-spacing:0.14em;">B2B Engineering Desk</span>
                <h2 class="modal-title h5 fw-bold mb-0 mt-1" id="consultationModalLabel">Request a Technical Consultation / Quote</h2>
              </div>
              <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <form id="consultationForm" class="needs-validation" novalidate>
              <div class="modal-body p-4">
                <div class="row g-3">
                  <div class="col-md-6">
                    <label for="consultName" class="form-label small fw-semibold">Full Name *</label>
                    <input type="text" class="form-control" id="consultName" placeholder="e.g., Rafiqul Islam" required minlength="2" />
                    <div class="invalid-feedback">Please enter your full name.</div>
                  </div>
                  <div class="col-md-6">
                    <label for="consultCompany" class="form-label small fw-semibold">Company Name *</label>
                    <input type="text" class="form-control" id="consultCompany" placeholder="e.g., Bengal Knitwear Ltd." required minlength="2" />
                    <div class="invalid-feedback">Please enter your company name.</div>
                  </div>
                  <div class="col-md-6">
                    <label for="consultPhone" class="form-label small fw-semibold">Phone / WhatsApp *</label>
                    <input type="tel" class="form-control" id="consultPhone" placeholder="+880 1515-261010" required minlength="8" />
                    <div class="invalid-feedback">Please enter a valid phone number.</div>
                  </div>
                  <div class="col-md-6">
                    <label for="consultTopic" class="form-label small fw-semibold">Solution / Model Interest *</label>
                    <input type="text" class="form-control" id="consultTopic" required />
                    <div class="invalid-feedback">Please specify a solution, model, or vendor.</div>
                  </div>
                  <div class="col-12">
                    <label for="consultMessage" class="form-label small fw-semibold">Requirements &amp; Site Location *</label>
                    <textarea class="form-control" id="consultMessage" rows="3" placeholder="Share deployment quantity, city (Dhaka/Gazipur/Chattogram), or target timeline..." required minlength="6"></textarea>
                    <div class="invalid-feedback">Please share brief project requirements.</div>
                  </div>
                </div>
              </div>
              <div class="modal-footer bg-light border-0 px-4 py-3">
                <button type="button" class="btn btn-outline-secondary" data-bs-dismiss="modal">Cancel</button>
                <button type="submit" class="btn btn-zt-primary px-4">Submit Request <i class="bi bi-check2 ms-1"></i></button>
              </div>
            </form>
          </div>
        </div>
      </div>
      <!-- END: CONSULTATION_MODAL -->

      <!-- START: TOAST -->
      <div class="toast-container position-fixed bottom-0 start-0 p-3" style="z-index: 1090;">
        <div id="ztToast" class="toast border-0 shadow-lg rounded-3" role="status" aria-live="polite" aria-atomic="true">
          <div class="toast-header bg-white border-bottom">
            <i id="ztToastIcon" class="bi bi-check-circle-fill text-success fs-5 me-2"></i>
            <strong id="ztToastTitle" class="me-auto text-zt-navy">Notification</strong>
            <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
          </div>
          <div id="ztToastBody" class="toast-body bg-white text-secondary small"></div>
        </div>
      </div>
      <!-- END: TOAST -->

      <!-- START: WHATSAPP_FAB -->
      <a
        href="https://wa.me/8801515261010"
        target="_blank"
        rel="noopener noreferrer"
        class="zt-whatsapp-fab"
        aria-label="Chat on WhatsApp"
      >
        <i class="bi bi-whatsapp fs-5"></i>
        <span class="d-none d-sm-inline">WhatsApp Sales</span>
      </a>
      <!-- END: WHATSAPP_FAB -->
    `;
  }

  let mounted = false;

  function mountLayout() {
    if (mounted) return;
    mounted = true;

    const activePage = document.body.getAttribute('data-page') || 'home';
    const headerVariant = document.body.getAttribute('data-header-variant') || (activePage === 'home' ? 'overlay' : 'sticky');

    const headerSlot = document.getElementById('zt-site-header');
    if (headerSlot) {
      headerSlot.outerHTML = renderHeader(activePage, headerVariant);
    }

    const footerSlot = document.getElementById('zt-site-footer');
    if (footerSlot) {
      footerSlot.outerHTML = renderFooter();
    }

    const overlaysSlot = document.getElementById('zt-shared-overlays');
    if (overlaysSlot) {
      overlaysSlot.outerHTML = renderSharedOverlays();
    }

    // Prevent Bootstrap parent dropdown from closing when toggling mobile accordion panels
    const mobileAcc = document.getElementById('ztMobileProductsAccordion');
    if (mobileAcc) {
      mobileAcc.addEventListener('click', (e) => {
        if (e.target.closest('.accordion-button')) {
          e.stopPropagation();
        }
      });
    }
  }

  window.ZT_LAYOUT = { mount: mountLayout };

  if (document.readyState !== 'loading') {
    mountLayout();
  } else {
    document.addEventListener('DOMContentLoaded', mountLayout);
  }
})();
