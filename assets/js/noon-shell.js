(function () {
  "use strict";



function resolveAssetUrl(relativePath) {
  try {
    const scriptTag = Array.from(document.scripts).find((script) => /noon-shell\.js(?:\?.*)?$/.test(script.src));
    if (scriptTag && scriptTag.src) {
      return new URL(relativePath, scriptTag.src).toString();
    }
  } catch (error) {
    console.warn("Unable to resolve asset URL", error);
  }
  return relativePath;
}

function ensureSkeletonAssets() {
  if (document.getElementById("boda-skeleton-css")) return;

  const cssUrl = resolveAssetUrl("../css/skeleton.css?v=20260701");
  const cssLink = document.createElement("link");
  cssLink.id = "boda-skeleton-css";
  cssLink.rel = "stylesheet";
  cssLink.href = cssUrl;
  document.head.appendChild(cssLink);
}

function ensureSiteIdentity() {
  // JSON-LD structured data for Google Site Name
  if (document.getElementById("boda-schema")) return;
  var schema = document.createElement("script");
  schema.id = "boda-schema";
  schema.type = "application/ld+json";
  schema.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": "BudoQ",
    "alternateName": "BudoQ",
    "url": "https://budoq.com/",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://budoq.com/pages/search.html?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  });
  document.head.appendChild(schema);
}

function ensureAnalyticsAssets() {
  // Insert GA4 gtag directly in <head> for Google detection
  if (!document.getElementById("boda-gtag")) {
    var gtagScript = document.createElement("script");
    gtagScript.id = "boda-gtag";
    gtagScript.async = true;
    gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=G-PRZGJW879Z";
    document.head.insertBefore(gtagScript, document.head.firstChild);

    var gtagInit = document.createElement("script");
    gtagInit.innerHTML = "window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-PRZGJW879Z');";
    document.head.insertBefore(gtagInit, document.head.firstChild);
  }

  // Load analytics-manager.js for enhanced e-commerce events
  if (document.getElementById("boda-analytics-script")) return;
  const jsUrl = resolveAssetUrl("../js/seo/analytics-manager.js?v=20261223a");
  const script = document.createElement("script");
  script.id = "boda-analytics-script";
  script.src = jsUrl;
  document.body.appendChild(script);
}

ensureSkeletonAssets();
ensureAnalyticsAssets();

function ensureHeaderCSS() {
  if (document.getElementById("boda-header-css")) return;

  var nightCssId = "boda-night-css";
  if (!document.getElementById(nightCssId)) {
    var nightUrl = resolveAssetUrl("../css/noon.css?v=20260914a");
    var nightLink = document.createElement("link");
    nightLink.id = nightCssId;
    nightLink.rel = "stylesheet";
    nightLink.href = nightUrl;
    document.head.appendChild(nightLink);
  }

  var exists = Array.from(document.querySelectorAll('link[rel="stylesheet"]')).some(function (link) { return link.href && link.href.indexOf('home.css') !== -1; });
  if (exists) return;
  var cssUrl = resolveAssetUrl("../css/home.css?v=20260711a");
  var cssLink = document.createElement("link");
  cssLink.id = "boda-header-css";
  cssLink.rel = "stylesheet";
  cssLink.href = cssUrl;
  document.head.appendChild(cssLink);
}

function getNoonHeaderHTML() {
  return [
    '<div class="buda-header__inner">',
    '  <a href="home.html" class="buda-header__brand" id="budaHeaderBrand">',
    '    <picture><source srcset="../assets/images/logo-140.webp" type="image/webp" /><img class="buda-header__logo-img" src="../assets/images/logo-140.png" alt="BudoQ" /></picture>',
    '    <span class="buda-header__brand-name">BudoQ</span>',
    '  </a>',
    '  <div class="buda-header__search-inline" id="budaHeaderSearch">',
    '    <div class="buda-search-box" id="budaSearchDropdown">',
    '      <span class="buda-search-icon">',
    '        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>',
    '      </span>',
    '      <input id="buda-header-search-input" class="buda-search-box__input" type="text" data-search-target="search.html" placeholder="ابحث..." autocomplete="off" />',
    '    </div>',
    '  </div>',
    '  <div class="buda-header__nav-group">',
    '    <a href="wishlist.html" class="buda-header__wishlist" data-nav="wishlist" aria-label="المفضلة" title="المفضلة">',
    '      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>',
    '    </a>',
    '    <button class="buda-header__notif buda-header__support" type="button" aria-label="الدعم" title="الدعم">',
    '      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    '      <span class="buda-header__badge" id="budaCartBadge">0</span>',
    '    </button>',
    '      <button class="buda-header__desktop-link buda-desktop-account-btn" id="budaDesktopAccountBtn">',
    '        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> <span id="budaDesktopAccountLabel">الحساب</span>',
    '      </button>',
    '    <a href="my-orders.html" class="buda-header__desktop-link"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg> الطلبيات</a>',
    '    <a href="wishlist.html" class="buda-header__desktop-link"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg> المفضلة</a>',
    '    <a href="empty-cart.html" class="buda-header__desktop-link">' +
    '      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg> عربة التسوق' +
    '      <span id="nav-cart-count-desk" class="nav-cart-count-desk nav-cart-0">0</span>' +
    '    </a>',
    '    <div class="buda-desktop-account" id="budaDesktopAccount">',

    '      <div class="buda-desktop-account-dropdown" id="budaDesktopAccountDropdown"></div>',
    '    </div>',
    '    <button id="menu-toggle" class="buda-header__menu-btn" type="button" aria-label="القائمة">',
    '      <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="4" x2="20" y1="12" y2="12"/><line x1="4" x2="20" y1="6" y2="6"/><line x1="4" x2="20" y1="18" y2="18"/></svg>',
    '    </button>',
    '    <div class="buda-country-select" id="budaCountrySelect">',
    '      <button type="button" class="buda-country-trigger" aria-label="تغيير الدولة">',
    '        <span class="buda-country-flag" id="budaCountryFlag">🌍</span>',
    '        <span class="buda-country-name" id="budaCountryName">الدولة</span>',
    '        <svg class="buda-country-caret" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>',
    '      </button>',
    '    </div>',
    '  </div>',
    '</div>'
  ].join('\n');
}

function injectLegacyHiddenElements() {
  var isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  var accountItems = isLoggedIn
    ? '<a href="ahsab.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> حسابي</a><a href="my-orders.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg> طلباتي</a><a href="returns.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg> الإرجاعات</a><a href="addresses.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg> العناوين</a><a href="wishlist.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg> المفضلة</a><a href="#" id="budaSupportBtn"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg> الدعم</a><a href="edit-account.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> تعديل الحساب</a><a href="edit-account.html?tab=password"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> تغيير كلمة المرور</a><div class="buda-header__account-divider"></div><a href="#" id="budaLogoutBtn"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg> تسجيل الخروج</a>'
    : '<a href="ahsab.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg> تسجيل الدخول</a>';
  var legacyHTML =
    '<div id="budaLocationTrigger" class="buda-v2-hidden"></div>' +
    '<strong id="deliver-to-text" class="buda-v2-hidden"></strong>' +
    '<button id="budaLangTrigger" class="buda-v2-hidden"></button>' +
    '<div id="budaAccountTrigger" class="buda-v2-hidden"><div class="buda-header__account-dropdown" id="budaAccountDropdown">' + accountItems + '</div></div>';
  if (!document.getElementById('buda-legacy-container')) {
    var c = document.createElement('div');
    c.id = 'buda-legacy-container';
    c.style.display = 'none';
    c.innerHTML = legacyHTML;
    document.body.appendChild(c);
  }
}

function ensureSidebar() {
  if (!document.getElementById('sidebar')) {
    var overlay = document.createElement('div');
    overlay.className = 'sidebar-overlay';
    overlay.id = 'sidebar-overlay';
    document.body.appendChild(overlay);
    var sidebar = document.createElement('aside');
    sidebar.className = 'sidebar';
    sidebar.id = 'sidebar';
    var isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    var userName = localStorage.getItem('userFullName') || localStorage.getItem('userEmail') || '';
    sidebar.innerHTML =
      '<div class="sidebar-head"><strong>BudoQ</strong><button id="sidebar-close" class="menu-btn" type="button" aria-label="إغلاق"><span class="menu-icon"></span></button></div>' +
      '<nav class="sidebar-nav">' +
      (isLoggedIn && userName ? '<a href="ahsab.html" class="sidebar-link"><span class="material-icons-outlined">person</span> ' + escapeHtml(userName) + '</a>' : '<a href="ahsab.html" class="sidebar-link"><span class="material-icons-outlined">login</span> تسجيل الدخول</a>') +
      '<a href="home.html" class="sidebar-link"><span class="material-icons-outlined">home</span> الرئيسية</a>' +
      '<a href="sections.html" class="sidebar-link"><span class="material-icons-outlined">category</span> الأقسام</a>' +
      '<a href="my-orders.html" class="sidebar-link"><span class="material-icons-outlined">inventory_2</span> الطلبات</a>' +
      '<a href="wishlist.html" class="sidebar-link"><span class="material-icons-outlined">favorite</span> المفضلة</a>' +
      '<a href="ahsab.html" class="sidebar-link"><span class="material-icons-outlined">settings</span> الإعدادات</a>' +
      '<div class="sidebar-footer">' +
      '<a href="about.html" class="sidebar-link"><span class="material-icons-outlined">info</span> من نحن</a>' +
      '<a href="contact.html" class="sidebar-link"><span class="material-icons-outlined">support</span> اتصل بنا</a>' +
      '</div></nav>';
    document.body.appendChild(sidebar);
  }
}

function ensureModals() {
  ensureSidebar();
  if (!document.getElementById('budaLocationModal')) {
    var modal = document.createElement('div');
    modal.className = 'buda-modal-overlay';
    modal.id = 'budaLocationModal';
    modal.innerHTML =
      '<div class="buda-modal">' +
      '<div class="buda-modal-header"><h2>عنوان التوصيل</h2><button class="buda-modal-close" id="budaLocationClose" type="button"><span class="material-icons-outlined">close</span></button></div>' +
      '<div class="buda-address-list" id="budaAddressList"><div class="buda-address-empty"><span class="material-icons-outlined">location_off</span><p>لا توجد عناوين محفوظة</p><span>أضف عنوانك الأول لبدء التسوق</span></div></div>' +
      '</div>';
    document.body.appendChild(modal);
  }
  if (!document.getElementById('support-drawer')) {
    var drawer = document.createElement('div');
    drawer.className = 'support-drawer hidden';
    drawer.id = 'support-drawer';
    drawer.innerHTML =
      '<div class="support-backdrop" id="support-backdrop"></div>' +
      '<div class="support-drawer-inner">' +
      '<div class="support-drawer-header"><h3>الدعم</h3><button class="support-close" id="support-close" type="button"><span class="material-icons-outlined">close</span></button></div>' +
      '<p style="color:#666;font-size:0.85rem;text-align:center;padding:20px 0;">للتواصل معنا عبر البريد الإلكتروني: support@budoq.com</p>' +
      '</div>';
    document.body.appendChild(drawer);
  }
}

function injectDesktopElements() {
  var header = document.querySelector('.app-header');
  if (!header) return;
  if (header.querySelector('.buda-header__inner')) return;
  ensureHeaderCSS();
  header.innerHTML = getNoonHeaderHTML();
  header.classList.add('buda-header');
  ensureModals();
}

// Category bar (Jumia-style mega menu). It used to live inside the hidden
// #buda-legacy-container, so it never appeared in the desktop header.
function ensureCategoryNav() {
  if (document.getElementById('budaHeaderNav')) return;
  var header = document.querySelector('.app-header');
  if (!header) return;
  var nav = document.createElement('nav');
  nav.className = 'buda-header__nav';
  nav.id = 'budaHeaderNav';
  nav.setAttribute('role', 'navigation');
  nav.setAttribute('aria-label', 'التصنيفات الرئيسية');
  header.appendChild(nav);
}

function injectFloatingSearch() {
  if (document.getElementById('buda-search-float')) return;
  var header = document.querySelector('.app-header');
  if (!header) return;
  var isHome = document.getElementById('hm-content') !== null;
  var wrap = document.createElement('div');
  wrap.id = 'buda-search-float';
  wrap.innerHTML =
    '<div class="buda-search-box" id="budaSearchDropdownFloat">' +
    '  <span class="buda-search-icon">' +
    '    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>' +
    '  </span>' +
    '  <input id="search-input" class="buda-search-box__input" type="text" data-search-target="search.html" placeholder="ابحث عن منتجاتك المفضلة..." autocomplete="off" />' +
    (isHome
      ? '  <button type="button" class="buda-search-box__btn buda-search-camera" aria-label="فتح الكاميرا">' +
        '    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>' +
        '  </button>'
      : '') +
    '</div>';
  var inner = header.querySelector('.buda-header__inner');
    (inner || header).appendChild(wrap);
  if (isHome) {
    var cameraBtn = wrap.querySelector('.buda-search-camera');
    if (cameraBtn) {
      cameraBtn.addEventListener('click', function () {
        window.location.href = 'search.html';
      });
    }
  }
}

function injectStandardBottomNav() {
  var nav = document.querySelector('.bottom-nav');
  if (!nav) return;
  nav.innerHTML =
    '<a href="home.html" data-nav="home">' +
    '  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/><path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>' +
    '  <small>الرئيسية</small>' +
    '</a>' +
    '<a href="sections.html" data-nav="sections">' +
    '  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="7" height="7" x="3" y="3" rx="1"/><rect width="7" height="7" x="14" y="3" rx="1"/><rect width="7" height="7" x="3" y="14" rx="1"/><rect width="7" height="7" x="14" y="14" rx="1"/></svg>' +
    '  <small>الأقسام</small>' +
    '</a>' +
    '<a href="empty-cart.html" data-nav="cart">' +
    '  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>' +
    '  <small>عربة التسوق</small>' +
    '  <span class="nav-cart-count nav-cart-0" id="nav-cart-count">0</span>' +
    '</a>' +
    '<a href="wishlist.html" data-nav="wishlist">' +
    '  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>' +
    '  <small>المفضلة</small>' +
    '</a>' +
    '<a href="ahsab.html" data-nav="account">' +
    '  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
    '  <small>حسابي</small>' +
    '</a>';
  nav.style.opacity = '1';
  // ensure nav-home-btn exists in DOM (for legacy JS)
  if (!document.getElementById('nav-home-btn')) {
    var legacy = document.createElement('button');
    legacy.id = 'nav-home-btn';
    legacy.className = 'buda-v2-hidden';
    legacy.type = 'button';
    document.body.appendChild(legacy);
  }
}

function initNoonHeaderUI() {
  if (window._noonHeaderInited) return;
  window._noonHeaderInited = true;

  // Location modal
  var locTrigger = document.getElementById('budaLocationTrigger');
  var locModal = document.getElementById('budaLocationModal');
  var locClose = document.getElementById('budaLocationClose');
  if (locModal) {
    function openLocationModal() {
      locModal.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (typeof renderSavedAddresses === 'function') renderSavedAddresses();
    }
    function closeLocationModal() { locModal.classList.remove('open'); document.body.style.overflow = ''; }
    if (locTrigger) locTrigger.addEventListener('click', openLocationModal);
    if (locClose) locClose.addEventListener('click', closeLocationModal);
    locModal.addEventListener('click', function (e) { if (e.target === locModal) closeLocationModal(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && locModal.classList.contains('open')) closeLocationModal(); });
  }

  // Account dropdown
  var accTrigger = document.getElementById('budaAccountTrigger');
  if (accTrigger) {
    accTrigger.addEventListener('click', function (e) { e.stopPropagation(); accTrigger.classList.toggle('open'); });
    document.addEventListener('click', function (e) { if (!accTrigger.contains(e.target) && accTrigger.classList.contains('open')) accTrigger.classList.remove('open'); });
  }

  // Search
  var searchInput = document.querySelector('#search-input:not([style*="display: none"]), #buda-header-search-input:not([style*="display: none"]), #home-search:not([style*="display: none"])') || document.getElementById('search-input') || document.getElementById('buda-header-search-input') || document.getElementById('home-search');
  if (searchInput) {
    searchInput.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        if (window.location.pathname.toLowerCase().indexOf('/search.html') !== -1) return;
        var q = searchInput.value.trim();
        if (q) {
          try {
            var recent = JSON.parse(localStorage.getItem('budaRecentSearches') || '[]');
            recent = recent.filter(function (s) { return s !== q; });
            recent.unshift(q);
            if (recent.length > 10) recent = recent.slice(0, 10);
            localStorage.setItem('budaRecentSearches', JSON.stringify(recent));
          } catch {}
          window.location.href = 'search.html?q=' + encodeURIComponent(q);
        }
      }
    });
  }

  if (searchInput) {
    var searchWrap = searchInput.closest('.buda-search-box');
    searchInput.addEventListener('input', function () {
      var val = searchInput.value.trim();
      if (val) { searchWrap && searchWrap.classList.add('has-text'); } else { searchWrap && searchWrap.classList.remove('has-text'); }
    });
  }

  var clearRecent = document.getElementById('budaClearRecent');
  if (clearRecent) {
    clearRecent.addEventListener('click', function () {
      try { localStorage.setItem('budaRecentSearches', '[]'); } catch {}
      var recentEl = document.getElementById('budaSearchRecentItems');
      if (recentEl) recentEl.innerHTML = '';
    });
  }

  // Mega menu bar - populate if not already rendered by page-specific JS
  if (!window._megaMenuRendered) {
    var megaBar = document.getElementById('budaHeaderNav');
    if (megaBar && !megaBar.hasChildNodes()) {
      renderMegaMenu(megaBar);
    }
  }

  // Support drawer
  var supportBtn = document.getElementById('budaSupportBtn');
  var supportDrawer = document.getElementById('support-drawer');
  if (supportBtn && supportDrawer) {
    var isChatDrawer = supportDrawer.querySelector('.support-panel, .support-messages, .support-input') !== null;
    supportBtn.addEventListener('click', function (e) {
      e.preventDefault();
      if (isChatDrawer) {
        supportDrawer.style.display = '';
        supportDrawer.classList.add('open-drawer');
        document.body.style.overflow = 'hidden';
      } else {
        supportDrawer.classList.remove('hidden');
        setTimeout(function() { supportDrawer.classList.add('open'); }, 10);
      }
    });
    var supportBackdrop = document.getElementById('support-backdrop');
    var supportClose = document.getElementById('support-close');
    function closeSupport() {
      if (isChatDrawer) {
        supportDrawer.classList.remove('open-drawer');
        supportDrawer.style.display = 'none';
        document.body.style.overflow = '';
      } else {
        supportDrawer.classList.remove('open');
        setTimeout(function() { supportDrawer.classList.add('hidden'); }, 300);
      }
    }
    if (supportBackdrop) supportBackdrop.addEventListener('click', closeSupport);
    if (supportClose) supportClose.addEventListener('click', closeSupport);
  }

  // Language toggle
  var langTrigger = document.getElementById('budaLangTrigger');
  if (langTrigger) {
    langTrigger.addEventListener('click', function () {
      var current = document.documentElement.lang;
      if (current === 'ar') window.location.href = window.location.pathname.replace('/ar/', '/en/') + window.location.search;
      else window.location.href = window.location.pathname.replace('/en/', '/ar/') + window.location.search;
    });
  }

}
function initDesktopLoginLabel() {
  var dropdown = document.getElementById('budaDesktopAccountDropdown');
  var label = document.getElementById('budaDesktopAccountLabel');
  if (!dropdown) return;

  var rawUser = localStorage.getItem('currentUser');
  var validUser = false;
  var displayName = '';
  try {
    var parsed = JSON.parse(rawUser);
    if (parsed && parsed.email && parsed.id) {
      validUser = true;
      displayName = parsed.name || parsed.email.split('@')[0] || 'حسابي';
    }
  } catch(e) {}

  if (validUser) {
    if (label) label.textContent = displayName.length > 10 ? displayName.substring(0, 10) + '..' : displayName;
    dropdown.innerHTML =
      '<a href="ahsab.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> حسابي</a>' +
      '<a href="sections.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> الأقسام</a>' +
      '<a href="my-orders.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z"/><path d="M8 7h8"/><path d="M8 11h8"/><path d="M8 15h5"/></svg> الطلبيات</a>' +
      '<a href="returns.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13"/></svg> الإرجاعات</a>' +
      '<a href="ahsab.html#support" id="budaDesktopSupportBtn"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg> الدعم</a>' +
      '<div class="buda-divider"></div>' +
      '<button id="budaDesktopLogout" class="buda-logout"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg> تسجيل الخروج</button>';
    var logoutBtn = document.getElementById('budaDesktopLogout');
    if (logoutBtn) {
      logoutBtn.addEventListener('click', function() {
        window.location.href = 'logout-confirmation.html';
      });
    }
  } else {
    // Clean up stale login state
    if (localStorage.getItem('isLoggedIn') === 'true') {
      localStorage.removeItem('isLoggedIn');
    }
    if (label) label.textContent = 'حسابي';
    dropdown.innerHTML =
      '<a href="ahsab.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" y1="12" x2="3" y2="12"/></svg> تسجيل الدخول</a>' +
      '<a href="sections.html"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg> الأقسام</a>';
  }

  // Toggle on click
  var btn = document.getElementById('budaDesktopAccountBtn');
  var wrap = document.getElementById('budaDesktopAccount');
  if (btn && wrap) {
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      e.preventDefault();
      wrap.classList.toggle('open');
    });
    document.addEventListener('click', function(e) {
      if (!wrap.contains(e.target) && wrap.classList.contains('open')) {
        wrap.classList.remove('open');
      }
    });
  }
}
function injectDesktopFooter() {
  if (window.innerWidth < 1200) return;

  var grid = document.querySelector(".footer-grid");
  if (!grid || grid.querySelectorAll(".footer-col").length > 2) return;
  var extras = document.createElement("div");
  extras.className = "footer-col desktop-only";
  extras.innerHTML = '<h4 data-i18n="روابط سريعة">روابط سريعة</h4><a href="about.html" data-i18n="من نحن">من نحن</a><a href="contact.html" data-i18n="خدمة العملاء">خدمة العملاء</a><a href="privacy.html" data-i18n="سياسة الخصوصية">سياسة الخصوصية</a><a href="products.html" data-i18n="جميع المنتجات">جميع المنتجات</a>';
  grid.insertBefore(extras, grid.querySelector(".footer-download"));
  var accountCol = document.createElement("div");
  accountCol.className = "footer-col desktop-only";
  accountCol.innerHTML = '<h4 data-i18n="حسابي">حسابي</h4><a href="ahsab.html" data-i18n="الطلبات">الطلبات</a><a href="wishlist.html" data-i18n="المفضلة">المفضلة</a><a href="my-orders.html" data-i18n="تتبع الطلبات">تتبع الطلبات</a><a href="empty-cart.html" data-i18n="العربة">العربة</a>';
  grid.insertBefore(accountCol, grid.querySelector(".footer-download"));
  var payCol = document.createElement("div");
  payCol.className = "footer-col desktop-only";
  payCol.innerHTML = '<h4 data-i18n="طرق الدفع">طرق الدفع</h4><span style="display:flex;align-items:center;gap:6px;font-size:0.82rem;opacity:0.75;"><span class="material-icons-outlined" style="font-size:18px;">credit_card</span> Visa</span><span style="display:flex;align-items:center;gap:6px;font-size:0.82rem;opacity:0.75;"><span class="material-icons-outlined" style="font-size:18px;">payments</span> Mastercard</span><span style="display:flex;align-items:center;gap:6px;font-size:0.82rem;opacity:0.75;"><span class="material-icons-outlined" style="font-size:18px;">account_balance</span> تحويل بنكي</span><span style="display:flex;align-items:center;gap:6px;font-size:0.82rem;opacity:0.75;"><span class="material-icons-outlined" style="font-size:18px;">paypal</span> باي بال</span>';
  grid.insertBefore(payCol, grid.querySelector(".footer-download"));
}

function hideBottomNavOnDesktop() {
  if (window.innerWidth >= 1200) {
    var nav = document.querySelector(".bottom-nav");
    if (nav) nav.style.display = "none";
  }
}

  function enforceArabicRtl() {
    document.documentElement.lang = "ar";
    document.documentElement.dir = "rtl";
    document.documentElement.classList.remove("dark");
    document.body.classList.remove("dark");
  }

  function markActiveNav() {
    const path = (window.location.pathname || "").toLowerCase();
    const links = document.querySelectorAll(".bottom-nav a[data-nav]");
    links.forEach((link) => {
      const nav = (link.getAttribute("data-nav") || "").toLowerCase();
      let active = false;

      if (
        nav === "home" &&
        (path.includes("/home.html") ||
          path.includes("/about.html") ||
          path.includes("/contact.html") ||
          path.includes("/privacy.html"))
      ) {
        active = true;
      }
      if (
        nav === "products" &&
        (path.includes("/products.html") ||
          path.includes("/product.html") ||
          path.includes("/product-reviews.html"))
      ) {
        active = true;
      }
      if (nav === "account" && (path.includes("/ahsab.html") || path.includes("/my-orders.html"))) active = true;
      if (nav === "cart" && (path.includes("/empty-cart.html") || path.includes("/checkout.html"))) active = true;
      if (nav === "wishlist" && (path.includes("/wishlist.html"))) active = true;

      link.classList.toggle("is-active", active);
    });
  }

  function parseStoredUser(raw) {
    if (!raw) return null;
    try {
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return null;

      const email = String(parsed.email || "").trim().toLowerCase();
      const id = String(parsed.id || "").trim();
      if (!email || !id) return null;

      return {
        ...parsed,
        email,
        id,
        name: String(parsed.name || "").trim(),
      };
    } catch {
      return null;
    }
  }

  function hydrateAuthSession() {
    const rawCurrentUser = localStorage.getItem("currentUser");
    const parsedCurrentUser = parseStoredUser(rawCurrentUser);
    const loginFlag = localStorage.getItem("isLoggedIn");
    const email = String(localStorage.getItem("userEmail") || "").trim().toLowerCase();
    const fullName = String(localStorage.getItem("userFullName") || "").trim();

    if (parsedCurrentUser) {
      if (loginFlag !== "true") localStorage.setItem("isLoggedIn", "true");
      if (!email || email !== parsedCurrentUser.email) {
        localStorage.setItem("userEmail", parsedCurrentUser.email);
      }
      if (!fullName && parsedCurrentUser.name) {
        localStorage.setItem("userFullName", parsedCurrentUser.name);
      }
      return;
    }

    if (loginFlag === "true" && email) {
      const restored = {
        id: "restored_" + email,
        email,
        name: fullName || email.split("@")[0] || "User",
        restoredAt: new Date().toISOString(),
      };
      localStorage.setItem("currentUser", JSON.stringify(restored));
      if (!fullName && restored.name) {
        localStorage.setItem("userFullName", restored.name);
      }
    }
  }

  function initSearchRedirect() {
    document.querySelectorAll("[data-search-target]").forEach((input) => {
      const target = input.getAttribute("data-search-target") || "search.html";
      const redirect = () => {
        if (window.location.pathname.toLowerCase().includes("/search.html")) return;
        window.location.href = target;
      };
      input.addEventListener("click", redirect);
      input.addEventListener("focus", redirect);
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          e.preventDefault();
          var query = encodeURIComponent(input.value.trim());
          var url = query ? target + "?q=" + query : target;
          if (window.location.pathname.toLowerCase().includes("/search.html")) return;
          window.location.href = url;
        }
      });
      var searchWrap = input.closest('.buda-search-box, .buda-header__search-inline, .app-search, .buda-header__search');
      if (searchWrap) {
        searchWrap.addEventListener("click", function (e) {
          if (e.target === input || input.contains(e.target)) return;
          if (e.target.closest('.buda-search-clear, .buda-search-camera, #clear-button, #search-button')) return;
          redirect();
        });
      }
    });
  }

  // ===== Desktop search panel (Noon-style inline dropdown) =====
  function initDesktopSearchPanel() {
    if (!window.matchMedia("(min-width: 1200px)").matches) return;
    var input = document.getElementById("buda-header-search-input");
    if (!input || !input.hasAttribute("data-desktop-search")) return;
    var wrap = input.closest(".buda-header__search-inline");
    if (!wrap) return;

    var RECENT_KEY = "buda_recent_searches";
    var MAX_RECENT = 5;
    var activeIdx = -1;

    var panel = document.createElement("div");
    panel.className = "buda-search-panel";
    panel.hidden = true;
    panel.innerHTML =
      '<div class="buda-search-panel__sec" data-sec="recent">' +
      '  <div class="buda-search-panel__title">عمليات البحث الأخيرة</div>' +
      '  <div class="buda-search-panel__chips" data-recent></div>' +
      '</div>' +
      '<div class="buda-search-panel__sec" data-sec="results" hidden>' +
      '  <div class="buda-search-panel__title">منتجات مقترحة</div>' +
      '  <div class="buda-search-panel__results" data-results></div>' +
      '</div>' +
      '<div class="buda-search-panel__all" data-all hidden></div>';
    wrap.appendChild(panel);

    var recentSec = panel.querySelector('[data-sec="recent"]');
    var resultsSec = panel.querySelector('[data-sec="results"]');
    var chipsEl = panel.querySelector("[data-recent]");
    var resultsEl = panel.querySelector("[data-results]");
    var allEl = panel.querySelector("[data-all]");

    function getRecentList() {
      try {
        var list = JSON.parse(localStorage.getItem(RECENT_KEY) || "[]");
        return Array.isArray(list) ? list : [];
      } catch (_e) { return []; }
    }

    function saveRecent(term) {
      var t = String(term || "").trim();
      if (!t) return;
      var list = getRecentList().filter(function (q) { return q.toLowerCase() !== t.toLowerCase(); });
      list.unshift(t);
      if (list.length > MAX_RECENT) list.length = MAX_RECENT;
      try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)); } catch (_e) {}
    }

    function getProducts() {
      if (window.BudaStore && typeof window.BudaStore.getAllProducts === "function") {
        try {
          var all = window.BudaStore.getAllProducts();
          return Object.keys(all).map(function (k) { return all[k]; }).filter(function (p) { return p && p.id != null; });
        } catch (_e) { return []; }
      }
      return [];
    }

    function openPanel(term) {
      panel.hidden = false;
      render(term);
    }

    function closePanel() {
      panel.hidden = true;
      activeIdx = -1;
    }

    function render(term) {
      var t = String(term || "").trim();
      activeIdx = -1;

      if (!t) {
        var list = getRecentList();
        if (list.length) {
          chipsEl.innerHTML = list.map(function (q) {
            return '<button type="button" class="buda-search-chip" data-q="' + escapeHtml(q) + '">' +
              '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>' +
              escapeHtml(q) + '</button>';
          }).join("");
        } else {
          chipsEl.innerHTML = '<div class="buda-search-panel__hint">اكتب اسم منتج للبحث عنه...</div>';
        }
        recentSec.hidden = false;
        resultsSec.hidden = true;
        allEl.hidden = true;
        return;
      }

      recentSec.hidden = true;
      var re = null;
      try { re = new RegExp(t.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"); } catch (_e) {}
      var matched = [];
      if (re) {
        matched = getProducts().filter(function (p) {
          return re.test(String(p.name || ""));
        }).slice(0, 7);
      }

      if (!matched.length) {
        resultsEl.innerHTML = '<div class="buda-search-panel__hint">لا توجد نتائج مطابقة لـ "' + escapeHtml(t) + '"</div>';
      } else {
        resultsEl.innerHTML = matched.map(function (p) {
          var img = p.image || "";
          try {
            var imgs = window.BudaStore.getProductImages ? window.BudaStore.getProductImages(p) : null;
            if (imgs && imgs.length) img = imgs[0];
            if (window.BudaStore.getImagePath) img = window.BudaStore.getImagePath(img);
          } catch (_e2) {}
          var priceHtml = "";
          try {
            var pi = window.BudaStore.resolveProductPrice ? window.BudaStore.resolveProductPrice(p) : null;
            var curPrice = pi ? Number(pi.currentPrice || pi.price) : 0;
            if (pi && curPrice > 0 && window.BudaStore.applyPricing) curPrice = window.BudaStore.applyPricing(p, curPrice);
            if (curPrice > 0) {
              var fmt = function (v) {
                return window.BudaStore.formatMoney ? window.BudaStore.formatMoney(v, { plain: true }) : String(v);
              };
              priceHtml = '<span class="buda-search-result__price">' + fmt(curPrice) + '</span>';
              var oldPrice = pi ? Number(pi.originalPrice) : 0;
              if (oldPrice > curPrice) {
                priceHtml += '<span class="buda-search-result__old">' + fmt(oldPrice) + '</span>';
              }
            }
          } catch (_e3) {}
          return '<div class="buda-search-result" data-id="' + escapeHtml(String(p.id)) + '" role="button" tabindex="-1">' +
            '<img class="buda-search-result__img" src="' + escapeHtml(img) + '" alt="" loading="lazy" />' +
            '<div class="buda-search-result__body">' +
            '  <div class="buda-search-result__name">' + escapeHtml(String(p.name || "")) + '</div>' +
            '  <div class="buda-search-result__meta">' + priceHtml + '</div>' +
            '</div></div>';
        }).join("");
      }
      resultsSec.hidden = false;
      allEl.hidden = false;
      allEl.innerHTML = '<a href="search.html?q=' + encodeURIComponent(t) + '">عرض كل النتائج عن "' + escapeHtml(t) + '" <span aria-hidden="true">←</span></a>';
    }

    input.addEventListener("focus", function () { openPanel(input.value); });
    input.addEventListener("click", function () { openPanel(input.value); });
    input.addEventListener("input", function () { openPanel(input.value); });

    input.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closePanel();
        input.blur();
        return;
      }
      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        var items = resultsSec.hidden ? [] : Array.prototype.slice.call(resultsEl.querySelectorAll(".buda-search-result"));
        if (!items.length) return;
        e.preventDefault();
        activeIdx = e.key === "ArrowDown"
          ? (activeIdx + 1) % items.length
          : (activeIdx <= 0 ? items.length - 1 : activeIdx - 1);
        items.forEach(function (it, i) { it.classList.toggle("is-active", i === activeIdx); });
        items[activeIdx].scrollIntoView({ block: "nearest" });
        return;
      }
      if (e.key === "Enter") {
        var items2 = resultsSec.hidden ? [] : Array.prototype.slice.call(resultsEl.querySelectorAll(".buda-search-result"));
        var picked = activeIdx >= 0 && items2[activeIdx] ? items2[activeIdx] : null;
        e.preventDefault();
        e.stopImmediatePropagation();
        if (picked) {
          picked.click();
          return;
        }
        saveRecent(input.value);
        var q = encodeURIComponent(input.value.trim());
        window.location.href = q ? "search.html?q=" + q : "search.html";
      }
    });

    chipsEl.addEventListener("click", function (e) {
      var chip = e.target.closest(".buda-search-chip");
      if (!chip) return;
      input.value = chip.getAttribute("data-q") || "";
      openPanel(input.value);
      input.focus();
    });

    resultsEl.addEventListener("click", function (e) {
      var row = e.target.closest(".buda-search-result");
      if (!row) return;
      var pid = row.getAttribute("data-id");
      if (!pid) return;
      var nameEl = row.querySelector(".buda-search-result__name");
      saveRecent(input.value.trim() || (nameEl ? nameEl.textContent : ""));
      window.location.href = "product.html?id=" + encodeURIComponent(pid);
    });

    document.addEventListener("click", function (e) {
      if (!panel.hidden && !wrap.contains(e.target)) closePanel();
    });
  }

  function syncCartBadge() {
    try {
      if (window.BudaStore && typeof window.BudaStore.updateCartCount === "function") {
        window.BudaStore.updateCartCount();
      }
    } catch (error) {
      console.warn("cart badge sync failed", error);
    }
  }

  function ensureToastRoot() {
    let root = document.getElementById("boda-toast-root");
    if (root) return root;

    root = document.createElement("div");
    root.id = "boda-toast-root";
    root.className = "boda-toast-root";
    root.setAttribute("aria-live", "polite");
    root.setAttribute("aria-atomic", "true");
    document.body.appendChild(root);
    return root;
  }

  function resolveTarget(target) {
    if (!target) return null;
    if (typeof target === "string") return document.querySelector(target);
    return target instanceof HTMLElement ? target : null;
  }

  function showInlineMessage(target, message, type, duration) {
    const targetEl = resolveTarget(target);
    if (!targetEl) return false;

    const tone = type === "success" ? "success" : type === "error" ? "error" : "info";
    targetEl.textContent = String(message || "");
    targetEl.classList.remove("hidden", "success", "error", "info");
    targetEl.classList.add("status-note", tone);

    if (duration > 0) {
      window.clearTimeout(targetEl._bodaHideTimer);
      targetEl._bodaHideTimer = window.setTimeout(() => {
        targetEl.classList.add("hidden");
      }, duration);
    }

    return true;
  }

  function notify(message, options = {}) {
    var raw = String(message || "").trim();
    if (!raw) return;
    var text = raw;

    const type = options.type || "info";
    const duration = Number.isFinite(options.duration) ? Number(options.duration) : 3200;

    if (showInlineMessage(options.target, text, type, duration)) {
      return;
    }

    const root = ensureToastRoot();
    const toast = document.createElement("div");
    toast.className = "boda-toast boda-" + type;
    toast.setAttribute("role", "status");
    toast.textContent = text;

    root.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));

    const timeout = duration > 0 ? duration : 3200;
    window.setTimeout(() => {
      toast.classList.remove("show");
      window.setTimeout(() => toast.remove(), 240);
    }, timeout);
  }

  function confirm(message, options = {}) {
    return new Promise((resolve) => {
      const backdrop = document.createElement("div");
      backdrop.className = "boda-confirm-backdrop";

      const card = document.createElement("div");
      card.className = "boda-confirm-card";
      card.innerHTML =
        "<h3>" + (options.title || "تأكيد") + "</h3>" +
        "<p>" + String(message || "") + "</p>" +
        '<div class="boda-confirm-actions">' +
        '<button type="button" class="btn-secondary" data-confirm-cancel>' + (options.cancelText || "إلغاء") + '</button>' +
        '<button type="button" class="btn-primary" data-confirm-ok>' + (options.confirmText || "تأكيد") + '</button>' +
        "</div>";

      backdrop.appendChild(card);
      document.body.appendChild(backdrop);

      const close = (value) => {
        document.removeEventListener("keydown", escHandler);
        backdrop.remove();
        resolve(Boolean(value));
      };

      backdrop.addEventListener("click", (event) => {
        if (event.target === backdrop) close(false);
      });

      card.querySelector("[data-confirm-cancel]")?.addEventListener("click", () => close(false));
      card.querySelector("[data-confirm-ok]")?.addEventListener("click", () => close(true));

      const escHandler = (event) => {
        if (event.key !== "Escape") return;
        close(false);
      };
      document.addEventListener("keydown", escHandler);
    });
  }

  function renderCountryStrip() {
    var strip = document.getElementById("country-strip");
    if (!strip) return;

    if (!window.TaagerIntegration) {
      strip.classList.add("hidden");
      return;
    }

    var countries = window.TaagerIntegration.getAvailableCountries();
    var selected = window.TaagerIntegration.getSelectedCountry();
    strip.classList.remove("hidden");
    strip.innerHTML =
      '<div class="country-strip-inner">' +
      countries
        .map(function (country) {
          var active =
            selected && selected.code === country.code ? " is-active" : "";
          return (
            '<button type="button" class="country-chip' +
            active +
            '" data-country-code="' +
            country.code +
            '">' +
            '<span class="country-flag">' +
            country.flag +
            "</span> " +
            country.name +
            "</button>"
          );
        })
        .join("") +
      "</div>";

    strip.querySelectorAll("[data-country-code]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var code = chip.getAttribute("data-country-code");
        var target = null;
        for (var i = 0; i < countries.length; i++) {
          if (countries[i].code === code) {
            target = countries[i];
            break;
          }
        }
        if (target) {
          window.TaagerIntegration.setSelectedCountry(target);
          renderCountryStrip();
          document.dispatchEvent(
            new CustomEvent("boda:country-changed", { detail: target })
          );
        }
      });
    });
  }

  function initCountryStrip() {
    renderCountryStrip();
    document.addEventListener("boda:country-changed", function () {
      renderCountryStrip();
    });
  }

  function getCountryFlagEmoji(country) {
    if (!country || !country.flag) return "";
    var flag = String(country.flag);
    if (/[^\x00-\x7F]/.test(flag)) return flag;
    if (/^[A-Za-z]{2}$/.test(flag)) {
      var c = flag.toUpperCase();
      return String.fromCodePoint(
        0x1f1e6 + c.charCodeAt(0) - 65,
        0x1f1e6 + c.charCodeAt(1) - 65
      );
    }
    return "";
  }

  function initCountrySelector() {
    var wrap = document.getElementById("budaCountrySelect");
    if (!wrap) return;

    var modal = null;
    var optionsEl = null;
    var countries = [];

    if (window.TaagerIntegration && window.TaagerIntegration.getAvailableCountries) {
      countries = window.TaagerIntegration.getAvailableCountries();
    }

    function closeModal() {
      if (!modal || !modal.classList.contains("show")) return;
      modal.classList.remove("show");
      document.body.style.overflow = "";
    }

    function openModal() {
      if (!modal) return;
      if (!optionsEl || !optionsEl.childElementCount || !window.TaagerIntegration) return;
      var selected = window.TaagerIntegration.getSelectedCountry();
      var selCode = selected && selected.code ? selected.code : "";
      Array.prototype.forEach.call(optionsEl.children, function (opt) {
        if (opt.getAttribute("data-country-code") === selCode) opt.classList.add("is-active");
        else opt.classList.remove("is-active");
      });
      modal.classList.add("show");
      document.body.style.overflow = "hidden";
    }

    function buildModal() {
      modal = document.createElement("div");
      modal.className = "modal-backdrop";
      modal.id = "budaCountryModal";
      modal.innerHTML =
        '<div class="modal-card" style="max-width:320px;text-align:center;">' +
        '<h3 style="margin:0 0 16px;">اختر الدولة</h3>' +
        '<div id="budaCountryOptions" style="display:flex;flex-direction:column;gap:8px;"></div>' +
        '<div class="inline-actions" style="margin-top:16px;justify-content:center;">' +
        '<button id="budaCountryCancel" class="btn-danger" type="button">إلغاء</button>' +
        "</div></div>";
      document.body.appendChild(modal);
      optionsEl = modal.querySelector("#budaCountryOptions");

      if (!window.TaagerIntegration || !countries.length) return;
      optionsEl.innerHTML = countries
        .map(function (country) {
          var flag = getCountryFlagEmoji(country);
          return (
            '<button type="button" class="country-chip" data-country-code="' +
            country.code +
            '" style="width:100%;justify-content:center;padding:10px;font-size:0.9rem;">' +
            (flag ? '<span class="country-flag">' + flag + "</span> " : "") +
            country.name +
            "</button>"
          );
        })
        .join("");

      optionsEl.querySelectorAll("[data-country-code]").forEach(function (opt) {
        opt.addEventListener("click", function () {
          var code = opt.getAttribute("data-country-code");
          var target = null;
          for (var i = 0; i < countries.length; i++) {
            if (countries[i].code === code) {
              target = countries[i];
              break;
            }
          }
          if (!target || !window.TaagerIntegration) return;
          var oldCode = window.TaagerIntegration.getSelectedCountry();
          if (oldCode && oldCode.code === code) {
            closeModal();
            return;
          }
          window.TaagerIntegration.setSelectedCountry(target);
          try {
            localStorage.setItem("userCountry", code);
          } catch (_e) {}
          closeModal();
          window.location.href = "home.html";
        });
      });

      var cancelBtn = modal.querySelector("#budaCountryCancel");
      if (cancelBtn) cancelBtn.addEventListener("click", closeModal);
      modal.addEventListener("click", function (e) {
        if (e.target === modal) closeModal();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeModal();
      });
    }

    function renderLabel() {
      var flagEl = document.getElementById("budaCountryFlag");
      var nameEl = document.getElementById("budaCountryName");
      if (!flagEl || !nameEl) return;
      var selected =
        window.TaagerIntegration && window.TaagerIntegration.getSelectedCountry
          ? window.TaagerIntegration.getSelectedCountry()
          : null;
      if (selected) {
        flagEl.textContent = getCountryFlagEmoji(selected) || selected.code || "🇪🇬";
        nameEl.textContent = selected.name || selected.code || "مصر";
      } else {
        flagEl.textContent = "🇪🇬";
        nameEl.textContent = "مصر";
      }
    }

    var trigger = wrap.querySelector(".buda-country-trigger");
    if (trigger) {
      trigger.addEventListener("click", function (e) {
        e.stopPropagation();
        if (!modal) buildModal();
        openModal();
      });
    }

    document.addEventListener("boda:country-changed", function () {
      renderLabel();
    });

    renderLabel();
  }

  function escapeHtml(value) {
    if (value == null) return '';
    return String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;');
  }

  function getShellCountryCode() {
    var cc = '';
    if (window.TaagerIntegration && window.TaagerIntegration.getSelectedCountry) {
      try {
        var sel = window.TaagerIntegration.getSelectedCountry();
        if (sel && sel.code) cc = String(sel.code);
      } catch (e) {}
    }
    if (!cc) cc = String(localStorage.getItem('userCountry') || 'EG');
    return cc;
  }

  function shellAddrKey(email, country) {
    return email ? 'buda_saved_addresses_' + email + '_' + country : 'buda_saved_addresses_' + country;
  }

  function shellSelKey(email, country) {
    return email ? 'buda_selected_address_' + email + '_' + country : 'buda_selected_address_' + country;
  }

  function readShellAddresses(email, country) {
    var addrKey = shellAddrKey(email, country);
    var savedJson = localStorage.getItem(addrKey);
    if (!savedJson && email) {
      var oldKey = 'buda_saved_addresses_' + email;
      var oldData = localStorage.getItem(oldKey);
      if (oldData) {
        try { localStorage.setItem(addrKey, oldData); } catch (e) {}
        savedJson = oldData;
      }
    }
    try { return savedJson ? JSON.parse(savedJson) : []; } catch (e) { return []; }
  }

  function syncHeaderAddressesFromServer(email, country, cb) {
    var client = (typeof window.getSupabaseClient === 'function') ? window.getSupabaseClient() : null;
    if (!client || !email) { if (cb) cb(null); return; }
    client
      .from('user_addresses')
      .select('*')
      .eq('email', email)
      .order('created_at', { ascending: true })
      .then(function (res) {
        if (!res || res.error) { if (cb) cb(null); return; }
        var rows = (res.data || []).map(function (r) {
          return {
            id: r.id, email: r.email, type: r.type, name: r.name,
            fullAddress: r.full_address, phone: r.phone, lat: r.lat, lng: r.lng,
            street: r.street, building: r.building, area: r.area, floor: r.floor,
            isDefault: r.is_default, country: r.country || 'EG', createdAt: r.created_at
          };
        });
        try { localStorage.setItem(shellAddrKey(email, country), JSON.stringify(rows)); } catch (e) {}
        if (cb) cb(rows);
      })
      .catch(function () { if (cb) cb(null); });
  }

  function renderSavedAddresses() {
    var list = document.getElementById('budaAddressList');
    if (!list) return;
    var userEmail = String(localStorage.getItem('userEmail') || sessionStorage.getItem('user_email') || '').trim();
    var userCountry = getShellCountryCode();
    var addresses = readShellAddresses(userEmail, userCountry);

    if (!addresses.length && userEmail && typeof window.getSupabaseClient === 'function') {
      syncHeaderAddressesFromServer(userEmail, userCountry, function (serverRows) {
        if (serverRows && serverRows.length) {
          renderAddressList(list, serverRows, userEmail, userCountry);
        } else {
          renderEmptyAddressList(list, userEmail);
        }
      });
      return;
    }
    if (addresses.length) {
      renderAddressList(list, addresses, userEmail, userCountry);
    } else {
      renderEmptyAddressList(list, userEmail);
    }
  }

  function renderEmptyAddressList(list, userEmail) {
    var loginCta = userEmail ? '' :
      '<button class="buda-add-address-btn" id="budaLoginCta" type="button"><span class="material-icons-outlined">login</span> تسجيل الدخول</button>';
    list.innerHTML =
      '<div class="buda-address-empty">' +
      '<span class="material-icons-outlined">location_off</span>' +
      '<p>' + (userEmail ? 'لا توجد عناوين محفوظة' : 'سجل الدخول أولاً') + '</p>' +
      '<span>' + (userEmail ? 'أضف عنوانك الأول لبدء التسوق' : 'قم بتسجيل الدخول لعرض عناوينك أو أضف عنوانًا') + '</span>' +
      loginCta +
      '<button class="buda-add-address-btn" id="budaAddAddressBtn2" type="button"><span class="material-icons-outlined">add</span> إضافة عنوان جديد</button>' +
      '</div>';
    var loginBtn = document.getElementById('budaLoginCta');
    if (loginBtn) loginBtn.addEventListener('click', function () { window.location.href = 'signin/login.html'; });
    var addBtn2 = document.getElementById('budaAddAddressBtn2');
    if (addBtn2) addBtn2.addEventListener('click', function () { window.location.href = 'addresses.html'; });
  }

  function renderAddressList(list, addresses, userEmail, userCountry) {
    var selectedId = localStorage.getItem(shellSelKey(userEmail, userCountry)) || '';
    try { selectedId = JSON.parse(selectedId); } catch {}
    list.innerHTML = addresses.map(function (addr, i) {
      var isActive = String(addr.id) === String(selectedId) || (i === 0 && !selectedId);
      var label = addr.label || addr.name || addr.area || 'عنوان ' + (i + 1);
      var detail = addr.fullAddress || addr.address || [addr.building, addr.street, addr.area].filter(Boolean).join(', ') || '';
      return '<div class="buda-address-card' + (isActive ? ' active' : '') + '" data-addr-index="' + i + '">' +
        '<div class="buda-address-info">' +
        '<div class="buda-address-name">' + escapeHtml(label) + '</div>' +
        (detail ? '<div class="buda-address-detail">' + escapeHtml(detail) + '</div>' : '') +
        '</div>' +
        '<div class="buda-address-actions">' +
        '<button class="buda-address-action edit" data-addr-edit="' + i + '" title="تعديل"><span class="material-icons-outlined">edit</span></button>' +
        '<button class="buda-address-action delete" data-addr-delete="' + i + '" title="حذف"><span class="material-icons-outlined">delete</span></button>' +
        '</div></div>';
    }).join('') +
      '<button class="buda-add-address-btn" id="budaAddAddressBtn2" type="button">' +
      '<span class="material-icons-outlined">add</span> إضافة عنوان جديد</button>';

    list.querySelectorAll('.buda-address-card').forEach(function (card) {
      card.addEventListener('click', function () {
        var idx = parseInt(card.getAttribute('data-addr-index'), 10);
        if (isNaN(idx)) return;
        var addr = addresses[idx];
        if (addr) {
          localStorage.setItem(shellSelKey(userEmail, userCountry), JSON.stringify(addr.id));
          var dt = document.getElementById('deliver-to-text');
          if (dt) dt.textContent = (addr.label || addr.name || addr.area || 'عنوان ' + (idx + 1));
        }
        list.querySelectorAll('.buda-address-card').forEach(function (c) { c.classList.remove('active'); });
        card.classList.add('active');
      });
    });
    list.querySelectorAll('[data-addr-delete]').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        var idx = parseInt(btn.getAttribute('data-addr-delete'), 10);
        if (isNaN(idx)) return;
        addresses.splice(idx, 1);
        try { localStorage.setItem(shellAddrKey(userEmail, userCountry), JSON.stringify(addresses)); } catch {}
        renderSavedAddresses();
      });
    });
    list.querySelectorAll('[data-addr-edit]').forEach(function (btn) {
      btn.addEventListener('click', function (e) { e.stopPropagation(); window.location.href = 'addresses.html'; });
    });
    var addBtn2 = document.getElementById('budaAddAddressBtn2');
    if (addBtn2) addBtn2.addEventListener('click', function () { window.location.href = 'addresses.html'; });
    var addBtn1 = document.getElementById('budaAddAddressBtn');
    if (addBtn1) addBtn1.addEventListener('click', function () { window.location.href = 'addresses.html'; });
  }
  window.renderSavedAddresses = renderSavedAddresses;

  function loadUserCountryOnStartup() {
    var isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    var userEmail = (localStorage.getItem("userEmail") || "").trim().toLowerCase();
    if (!isLoggedIn || !userEmail) return;

    // If country already set in localStorage via TaagerIntegration, skip.
    // NOTE: getSelectedCountry() now ALWAYS returns a country (Egypt fallback),
    // so check the raw key here, otherwise a Saudi profile would never be restored.
    if (localStorage.getItem("boda_selected_country")) return;

    // Check if we saved userCountry separately
    var savedCountry = localStorage.getItem("userCountry");
    if (savedCountry && window.TaagerIntegration) {
      var countries = window.TaagerIntegration.getAvailableCountries();
      for (var ci = 0; ci < countries.length; ci++) {
        if (countries[ci].code === savedCountry) {
          window.TaagerIntegration.setSelectedCountry(countries[ci]);
          return;
        }
      }
    }

    // Fallback: fetch from Supabase profile
    if (typeof getSupabaseClient !== "function") return;
    try {
      var client = getSupabaseClient();
      client.from("profiles").select("country_code").eq("email", userEmail).limit(1).then(function (result) {
        if (result.error) return;
        if (Array.isArray(result.data) && result.data.length && result.data[0].country_code) {
          var code = result.data[0].country_code;
          // Only set from profile if it's a non-default country (SA was deliberately chosen)
          if (code !== "EG") {
            localStorage.setItem("userCountry", code);
            if (window.TaagerIntegration) {
              var countries = window.TaagerIntegration.getAvailableCountries();
              for (var ci = 0; ci < countries.length; ci++) {
                if (countries[ci].code === code) {
                  window.TaagerIntegration.setSelectedCountry(countries[ci]);
                  break;
                }
              }
            }
          }
        }
      });
    } catch (_e) {}
  }

  // First-time visitors have no stored country, so resolve it from the request
  // IP before the shell renders its label. Resolves immediately when the
  // visitor already chose or a profile supplied a country.
  function bootstrapCountry() {
    if (!window.TaagerIntegration || typeof window.TaagerIntegration.detectCountry !== "function") return;
    var rendered = false;
    Promise.resolve(window.TaagerIntegration.detectCountry()).then(function (country) {
      if (!country || !country.code || rendered) return;
      rendered = true;
      renderCountryStrip();
      var flagEl = document.getElementById("budaCountryFlag");
      var nameEl = document.getElementById("budaCountryName");
      if (flagEl) flagEl.textContent = getCountryFlagEmoji(country) || country.flag || "";
      if (nameEl) nameEl.textContent = country.name || country.code;
    }).catch(function () {});
  }

  function init() {
    hydrateAuthSession();
    enforceArabicRtl();
    markActiveNav();
    initSearchRedirect();
    syncCartBadge();
    loadUserCountryOnStartup();
    bootstrapCountry();
    initCountryStrip();
  }



  function initSidebar() {
    var toggle = document.getElementById("menu-toggle");
    var sidebar = document.getElementById("sidebar");
    var overlay = document.getElementById("sidebar-overlay");
    var closeBtn = document.getElementById("sidebar-close");
    if (!toggle || !sidebar || !overlay) return;

    function open() {
      sidebar.classList.add("is-open");
      overlay.classList.add("is-open");
      document.body.style.overflow = "hidden";
    }

    function close() {
      sidebar.classList.remove("is-open");
      overlay.classList.remove("is-open");
      document.body.style.overflow = "";
    }

    toggle.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", close);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && sidebar.classList.contains("is-open")) close();
    });
  }

  function initNavHomeBtn() {
    var btn = document.getElementById("nav-home-btn");
    if (!btn) return;
    btn.addEventListener("click", function () {
      window.location.href = "home.html";
    });
  }

  function initBrandBadge() {
    var badges = document.querySelectorAll(".brand-badge, .buda-logo");
    badges.forEach(function (el) {
      if (el.tagName === 'A') return;
      el.style.cursor = "pointer";
      el.addEventListener("click", function () {
        window.location.href = "home.html";
      });
    });
  }

  // Subscribe to support messages globally so the bell badge works on every page
  function initSupportBadge() {
    var supportBtn = document.querySelector('.buda-header__support');
    if (!supportBtn || getComputedStyle(supportBtn).display === 'none') return;
    // Retry finding badge if header not injected yet
    var badge = document.getElementById('budaCartBadge');
    if (!badge) { setTimeout(initSupportBadge, 200); return; }
    badge.classList.add('hidden');

    // Clicking the bell opens the support chat
    var bellBtn = document.querySelector('.buda-header__notif');
    if (bellBtn) {
      bellBtn.addEventListener('click', function () {
        if (window.location.pathname.indexOf('ahsab.html') !== -1) {
          if (typeof window.supportDrawer !== 'undefined' && window.supportDrawer.open) {
            window.supportDrawer.open();
          } else {
            window.location.hash = '#support';
          }
          return;
        }
        var prefix = window.location.pathname.includes('/pages/') ? '' : 'pages/';
        window.location.href = prefix + 'ahsab.html#support';
      });
    }

    // Poll localStorage every 3s for badge updates (set by ahsab.html)
    function readSupportCount() {
      try {
        var wn = parseInt(window.name.match(/_su=(\d+)/)?.[1] || "");
        if (!isNaN(wn) && wn > 0) return wn;
      } catch(e) {}
      try {
        var v = parseInt(localStorage.getItem("_supportUnread") || "");
        if (!isNaN(v)) return v;
      } catch(e) {}
      try {
        var m = document.cookie.match(/(?:^|;\s*)_supportUnread=(\d+)/);
        if (m) return parseInt(m[1]);
      } catch(e) {}
      return 0;
    }
    function saveSupportCount(n) {
      try { localStorage.setItem("_supportUnread", String(n)); } catch(e) {}
      try { document.cookie = "_supportUnread=" + n + "; path=/"; } catch(e) {}
      try {
        var parts = window.name.split(';').filter(function(p) { return p.indexOf('_su=') !== 0; });
        parts.push('_su=' + n);
        window.name = parts.join(';');
      } catch(e) {}
    }
    function pollFromStorage() {
      try {
        var saved = readSupportCount();
        var cur = parseInt(badge.textContent || "0");
        if (saved > 0 && saved !== cur) {
          badge.textContent = saved > 99 ? "99+" : saved;
          badge.classList.remove("hidden");
        } else if (saved === 0 && cur > 0) {
          badge.classList.add("hidden");
        }
      } catch (e) {}
    }
    pollFromStorage();
    setInterval(pollFromStorage, 3000);

    var isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
    if (!isLoggedIn) return;

    // If this page has the full chat drawer (ahsab.html), skip subscription
    var drawer = document.getElementById('support-drawer');
    if (drawer && drawer.querySelector('.support-panel, .support-messages')) return;

    var raw = localStorage.getItem("currentUser");
    var userId = null;
    var userEmail = null;
    if (raw) {
      try {
        var p = JSON.parse(raw);
        userId = p && p.id != null ? String(p.id) : null;
        userEmail = p && p.email ? p.email : null;
      } catch (e) {}
    }
    if (!userId) userEmail = localStorage.getItem("userEmail") || null;
    if (!userId && !userEmail) return;

    function doSubscribe() {
      var client = null;
      try { client = typeof getSupabaseClient === 'function' ? getSupabaseClient() : null; } catch (e) {
        setTimeout(doSubscribe, 1500);
        return;
      }
      if (!client) { setTimeout(doSubscribe, 1500); return; }

      try {
        var query = client.from("support_conversations").select("id,unread_user_count");
        if (userId) query = query.eq("user_id", String(userId));
        else query = query.eq("user_email", userEmail);
        query.order("created_at", { ascending: false }).limit(1).then(function (r) {
          if (r.error || !r.data || !r.data.length) return;
          var conv = r.data[0];

          if (conv.unread_user_count > 0) {
            var c = conv.unread_user_count;
            badge.textContent = c > 99 ? "99+" : c;
            badge.classList.remove("hidden");
            saveSupportCount(c);
          }

          client.channel("support-badge-global")
            .on("postgres_changes", {
              event: "INSERT", schema: "public", table: "support_messages"
            }, function (pl) {
              var m = pl.new;
              if (m.conversation_id === conv.id && m.sender_type === "admin") {
                var cur = parseInt(badge.textContent || "0");
                var n = cur + 1;
                badge.textContent = n > 99 ? "99+" : n;
                badge.classList.remove("hidden");
                saveSupportCount(n);
              }
            })
            .subscribe();
        });
      } catch (e) {
        setTimeout(doSubscribe, 1500);
      }
    }
    doSubscribe();
  }

  // Rotating search placeholder like big marketplaces (vertical slide-up carousel)
  function initRotatingPlaceholder() {
    var phrases = [
      "موبايلات حديثة",
      "سماعات بلوتوث",
      "عطور فاخرة",
      "ساعات ذكية",
      "إلكترونيات منزلية",
      "ألعاب أطفال",
      "حقائب نسائية",
      "ملابس رياضية",
      "عناية بالبشرة"
    ];
    // Pick the search box that is actually visible (floating one on mobile, header one on desktop)
    var candidates = [
      document.getElementById("buda-header-search-input"),
      document.getElementById("search-input"),
      document.getElementById("home-search")
    ];
    var input = null;
    for (var ci = 0; ci < candidates.length; ci++) {
      var c = candidates[ci];
      if (!c) continue;
      if (c.offsetParent === null) continue;
      if (c.getBoundingClientRect().width === 0) continue;
      input = c;
      break;
    }
    if (!input || input.dataset.rotating) {
      setTimeout(initRotatingPlaceholder, 400);
      return;
    }
    input.dataset.rotating = "1";
    var box = input.closest(".buda-search-box");
    if (!box) return;
    if (box.querySelector(".buda-search-rotator")) return;

    var rotator = document.createElement("div");
    rotator.className = "buda-search-rotator";
    rotator.setAttribute("aria-hidden", "true");
    input.setAttribute("placeholder", "");
    input.setAttribute("aria-label", "ابحث عن منتجاتك المفضلة");
    var track = document.createElement("div");
    track.className = "buda-search-rotator-track";
    var list = phrases.concat(phrases);
    list.forEach(function (p) {
      var span = document.createElement("span");
      span.textContent = p;
      track.appendChild(span);
    });
    rotator.appendChild(track);
    box.appendChild(rotator);

    var lineH = 26;
    var idx = 0;
    var timer = null;
    function animate() {
      idx = (idx + 1) % phrases.length;
      if (idx === 0) {
        track.style.transition = "none";
        track.style.transform = "translateY(0px)";
        void track.offsetHeight;
        track.style.transition = "";
        track.style.transform = "translateY(-" + (idx * lineH) + "px)";
      } else {
        track.style.transform = "translateY(-" + (idx * lineH) + "px)";
      }
    }
    function syncVisibility() {
      var hasText = input.value && input.value.trim();
      rotator.style.visibility = hasText ? "hidden" : "visible";
    }
    timer = setInterval(animate, 2800);
    input.addEventListener("input", syncVisibility);
    document.addEventListener("focusin", function (e) {
      if (e.target === input) syncVisibility();
    });
    syncVisibility();
  }

  document.addEventListener("DOMContentLoaded", function () {
    injectDesktopElements();
    ensureCategoryNav();
    injectFloatingSearch();
    injectLegacyHiddenElements();
    ensureSidebar();
    injectDesktopFooter();
    injectStandardBottomNav();
    hideBottomNavOnDesktop();
    initDesktopLoginLabel();
    initSidebar();
    initNavHomeBtn();
    initSearchRedirect();
    initDesktopSearchPanel();
    initBrandBadge();
    initNoonHeaderUI();
    initSupportBadge();
    initCountrySelector();
    initRotatingPlaceholder();
    if (window.BudaUI && window.BudaUI.refreshShell) window.BudaUI.refreshShell();
  });
  window.addEventListener("resize", function () {
    hideBottomNavOnDesktop();
  });

  // ===== Mega Menu (global on all pages) =====
  function ensureMegaMenuCSS() {
    if (document.getElementById("boda-mega-css")) return;
    var css = document.createElement("style");
    css.id = "boda-mega-css";
    css.textContent =
      '.app-header > .buda-header__nav{display:none;align-items:stretch;background:#fff;border-bottom:1px solid #eaeaea;overflow:visible;position:relative;z-index:var(--z-header,1000);width:100%;max-width:none;margin:0;padding:0 10px;box-sizing:border-box}' +
      '@media(min-width:768px){.app-header > .buda-header__nav{display:flex}}' +
      '.noon-catnav{display:flex;align-items:center;width:100%;max-width:1440px;margin:0 auto;position:relative;min-width:0;gap:2px}' +
      '.noon-catnav-arrow{flex:0 0 34px;width:34px;height:34px;align-self:center;border:1px solid #e6e6e6;border-radius:999px;background:#fff;color:#555;cursor:pointer;display:none;align-items:center;justify-content:center;padding:0;transition:color .15s,border-color .15s,box-shadow .15s,background-color .15s;box-shadow:0 1px 2px rgba(0,0,0,.04)}' +
      '@media(min-width:768px){.noon-catnav-arrow.is-visible{display:inline-flex}}' +
      '.noon-catnav-arrow:hover{color:#6D28D9;border-color:#d8c9fb;background:#faf7ff;box-shadow:0 2px 6px rgba(109,40,217,.10)}' +
      '.noon-catnav-arrow svg{width:18px;height:18px;display:block;pointer-events:none}' +
      '.noon-catnav-scroll{display:flex;align-items:stretch;gap:2px;overflow-x:auto;overflow-y:hidden;scroll-behavior:smooth;-webkit-overflow-scrolling:touch;flex:1;min-width:0;scrollbar-width:none;direction:rtl;padding:0 4px}' +
      '.noon-catnav-scroll::-webkit-scrollbar{display:none}' +
      '.noon-catnav-item{position:static;flex:0 0 auto;display:flex;align-items:stretch}' +
      '.noon-catnav-link{display:inline-flex;align-items:center;gap:5px;padding:13px 12px;margin:0 2px;font-size:13px;font-weight:600;color:#374151;text-decoration:none;white-space:nowrap;border-bottom:2px solid transparent;transition:color .18s,border-color .18s;line-height:1;letter-spacing:0;position:relative}' +
      '.noon-catnav-link:hover,.noon-catnav-link:focus-visible{color:#6D28D9;border-bottom-color:#6D28D9;outline:none}' +
      '.noon-catnav-item.is-open .noon-catnav-link{color:#6D28D9;border-bottom-color:#6D28D9}' +
      '.noon-catnav-caret{width:13px;height:13px;display:inline-block;flex:0 0 auto;opacity:.5;transition:transform .18s,opacity .18s;margin-top:1px}' +
      '.noon-catnav-item.is-open .noon-catnav-caret{transform:rotate(180deg);opacity:1}' +
      /* Mega panel */
      '.noon-mega{position:absolute;top:calc(100% + 1px);right:0;left:0;background:#fff;border:1px solid #e8e8e8;border-top:0;border-radius:0 0 14px 14px;box-shadow:0 14px 36px rgba(15,23,42,.10);display:none;z-index:1200}' +
      '.noon-catnav-item.is-open .noon-mega{display:block;animation:noonMegaIn .16s ease-out}' +
      '@keyframes noonMegaIn{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:translateY(0)}}' +
      '.noon-mega-inner{max-width:1440px;margin:0 auto;padding:24px 24px 28px;display:grid;grid-template-columns:minmax(0,1.9fr) minmax(220px,1fr) minmax(240px,1fr);gap:28px;align-items:start}' +
      '.noon-mega-cols{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px 28px;min-width:0}' +
      '.noon-mega-group{min-width:0}' +
      '.noon-mega-title{display:block;font-size:13px;font-weight:800;color:#111827;text-decoration:none;margin-bottom:10px;line-height:1.4}' +
      '.noon-mega-title:hover{color:#6D28D9}' +
      '.noon-mega-links{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:8px}' +
      '.noon-mega-links a{font-size:12px;color:#5b6472;text-decoration:none;line-height:1.6;display:block;transition:color .15s}' +
      '.noon-mega-links a:hover{color:#6D28D9}' +
      '.noon-mega-media{min-width:0}' +
      '.noon-mega-media a{display:block;border-radius:12px;overflow:hidden;background:#f6f7f9;border:1px solid #eee}' +
      '.noon-mega-media img{width:100%;height:100%;max-height:320px;object-fit:cover;display:block;transition:transform .25s ease}' +
      '.noon-mega-media a:hover img{transform:scale(1.02)}' +
      '.noon-mega-brands{min-width:0}' +
      '.noon-mega-brands-title{font-size:13px;font-weight:800;color:#111827;margin:0 0 12px}' +
      '.noon-mega-brand-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}' +
      '.noon-mega-brand{display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #ececec;border-radius:10px;min-height:64px;padding:10px;text-decoration:none;overflow:hidden;transition:border-color .15s,box-shadow .15s}' +
      '.noon-mega-brand:hover{border-color:#d9d9d9;box-shadow:0 3px 10px rgba(15,23,42,.06)}' +
      '.noon-mega-brand img{max-width:100%;max-height:42px;width:auto;height:auto;object-fit:contain;display:block}' +
      '.noon-mega-brand span{font-size:12px;font-weight:700;color:#374151;text-align:center}' +
      /* mobile: clean scroll strip, no mega panel */
      '@media(max-width:767px){.buda-header__nav{padding:0 4px}.noon-catnav{gap:0}.noon-catnav-scroll{gap:0;padding:0}.noon-catnav-link{padding:11px 10px;font-size:12px;margin:0}.noon-catnav-caret{display:none}.noon-mega{display:none!important}.noon-catnav-arrow{display:none!important}}' +
      '@media(min-width:768px) and (max-width:1199px){.noon-mega-inner{grid-template-columns:minmax(0,1.6fr) minmax(180px,.9fr);gap:20px;padding:20px}.noon-mega-brands{grid-column:1/-1}.noon-mega-brand-grid{grid-template-columns:repeat(5,minmax(0,1fr))}.noon-mega-cols{grid-template-columns:repeat(2,minmax(0,1fr))}}' +
      '@media(min-width:1200px){.noon-catnav-link{padding:14px 14px;font-size:13.5px}}';
    document.head.appendChild(css);
  }

  // Category data uses REAL slugs that match the site's category system (home/category-landing).
  // Top-level click goes to category-landing.html?slug=<slug> for accurate category results.
  var MEGA_MENU_DATA = [
    {name:"الإلكترونيات",slug:"electronics",image:"https://f.nooncdn.com/mpcms/EN0003/assets/9013ab00-3c0c-4b8e-a68a-80006daa5fb8.jpg?width=480",imageAlt:"إلكترونيات",groups:[
      {title:"الموبايلات والاكسسوارات",href:"category-landing.html?slug=phones",links:[["كل الموبايلات","category-landing.html?slug=phones"],["ساعات ذكية","category-landing.html?slug=watches"],["سماعات","category-landing.html?slug=headphones"],["آيفون","product-listing.html?search=iphone"],["سامسونج","product-listing.html?search=samsung"],["شاومي","product-listing.html?search=xiaomi"]]},
      {title:"أجهزة إلكترونية",href:"category-landing.html?slug=electronics",links:[["كل الإلكترونيات","category-landing.html?slug=electronics"],["كاميرات","category-landing.html?slug=cameras"],["لابتوب","product-listing.html?search=laptop"],["أجهزة منزلية","category-landing.html?slug=home"]]},
      {title:"إكسسوارات",href:"category-landing.html?slug=electronics",links:[["سماعات رأس","category-landing.html?slug=headphones"],["ساعات ذكية","category-landing.html?slug=watches"],["كاميرات مراقبة","category-landing.html?slug=cameras"]]}
    ],brands:[
      {name:"Apple",img:"https://f.nooncdn.com/mpcms/EN0003/assets/67100069-6745-4f80-8dea-84e3a3798bc2.png?width=140",href:"product-listing.html?search=apple"},
      {name:"Samsung",img:"https://f.nooncdn.com/mpcms/EN0003/assets/c84206ef-69d4-4da6-b6c3-de64a0b9b034.png?width=140",href:"product-listing.html?search=samsung"},
      {name:"Xiaomi",img:"https://f.nooncdn.com/mpcms/EN0003/assets/3121a4dd-c59b-4d6e-9482-e1af54905ef1.png?width=140",href:"product-listing.html?search=xiaomi"},
      {name:"Oppo",img:"https://f.nooncdn.com/mpcms/EN0003/assets/8d74895d-adb6-4d6d-9a53-0309ef429c95.png?width=140",href:"product-listing.html?search=oppo"}
    ]},
    {name:"موبايلات",slug:"phones",image:"https://f.nooncdn.com/mpcms/EN0003/assets/9013ab00-3c0c-4b8e-a68a-80006daa5fb8.jpg?width=480",imageAlt:"موبايلات",groups:[
      {title:"الموبايلات",href:"category-landing.html?slug=phones",links:[["كل الموبايلات","category-landing.html?slug=phones"],["آيفون","product-listing.html?search=iphone"],["سامسونج","product-listing.html?search=samsung"],["شاومي","product-listing.html?search=xiaomi"]]},
      {title:"الاكسسوارات",href:"category-landing.html?slug=headphones",links:[["سماعات","category-landing.html?slug=headphones"],["ساعات ذكية","category-landing.html?slug=watches"],["شواحن","product-listing.html?search=charger"],["باور بانك","product-listing.html?search=power+bank"]]}
    ],brands:[
      {name:"Apple",img:"https://f.nooncdn.com/mpcms/EN0003/assets/67100069-6745-4f80-8dea-84e3a3798bc2.png?width=140",href:"product-listing.html?search=apple"},
      {name:"Samsung",img:"https://f.nooncdn.com/mpcms/EN0003/assets/c84206ef-69d4-4da6-b6c3-de64a0b9b034.png?width=140",href:"product-listing.html?search=samsung"},
      {name:"Xiaomi",img:"https://f.nooncdn.com/mpcms/EN0003/assets/3121a4dd-c59b-4d6e-9482-e1af54905ef1.png?width=140",href:"product-listing.html?search=xiaomi"}
    ]},
    {name:"ملابس نسائية",slug:"women-fashion",targetSlug:"clothes",image:"https://f.nooncdn.com/mpcms/EN0003/assets/ea4f00b3-cc71-4576-ad52-5822fd6a8581.png?width=480",imageAlt:"أزياء النساء",groups:[
      {title:"ملابس",href:"category-landing.html?slug=clothes",links:[["كل الملابس","category-landing.html?slug=clothes"],["فساتين","product-listing.html?search=فساتين"],["توبات","product-listing.html?search=توب"],["بنطلونات","product-listing.html?search=بنطلون"],["عبايات وطرح","product-listing.html?search=عباية"]]},
      {title:"أحذية وإكسسوارات",href:"category-landing.html?slug=clothes",links:[["ساعات","category-landing.html?slug=watches"],["إكسسوارات","category-landing.html?slug=jewelry"],["شنط","product-listing.html?search=شنطة"]]},
      {title:"الجمال",href:"category-landing.html?slug=beauty-and-care",links:[["جمال وعناية","category-landing.html?slug=beauty-and-care"],["عطور","category-landing.html?slug=perfume"]]}
    ],brands:[
      {name:"Defacto",img:"https://f.nooncdn.com/mpcms/EN0003/assets/696f3ff3-0dca-499a-8e1a-b09bf22e2053.png?width=140",href:"product-listing.html?search=defacto"},
      {name:"Adidas",img:"https://f.nooncdn.com/mpcms/EN0003/assets/3706366d-09f0-46c3-b082-359d6537bb7d.png?width=140",href:"product-listing.html?search=adidas"},
      {name:"LC Waikiki",img:"https://f.nooncdn.com/mpcms/EN0003/assets/3bcd1527-8082-47a8-8949-f9513f7bfb57.png?width=140",href:"product-listing.html?search=lc+waikiki"},
      {name:"Trendyol",img:"https://f.nooncdn.com/mpcms/EN0003/assets/ed6b40bc-868d-4985-bc67-643e5cfac109.png?width=140",href:"product-listing.html?search=trendyol"}
    ]},
    {name:"ملابس رجالية",slug:"men-fashion",targetSlug:"clothes",image:"https://f.nooncdn.com/mpcms/EN0003/assets/e14b5c73-eaee-4be8-8f5d-2bb68f878ada.png?width=480",imageAlt:"أزياء الرجال",groups:[
      {title:"ملابس",href:"category-landing.html?slug=clothes",links:[["كل الملابس","category-landing.html?slug=clothes"],["تيشرتات","product-listing.html?search=تيشرت"],["قمصان","product-listing.html?search=قميص"],["بنطلونات","product-listing.html?search=بنطلون"],["هوديز","product-listing.html?search=هودي"]]},
      {title:"إكسسوارات",href:"category-landing.html?slug=watches",links:[["ساعات","category-landing.html?slug=watches"],["نظارات","product-listing.html?search=نظارة"],["محافظ","product-listing.html?search=محفظة"]]}
    ],brands:[
      {name:"Adidas",img:"https://f.nooncdn.com/mpcms/EN0003/assets/3706366d-09f0-46c3-b082-359d6537bb7d.png?width=140",href:"product-listing.html?search=adidas"},
      {name:"Defacto",img:"https://f.nooncdn.com/mpcms/EN0003/assets/0f13bb2d-334e-48a0-ba18-cae4d6f2673c.png?width=140",href:"product-listing.html?search=defacto"},
      {name:"American Eagle",img:"https://f.nooncdn.com/mpcms/EN0003/assets/9b694c88-7f80-460a-954c-724c487d6a53.png?width=140",href:"product-listing.html?search=american+eagle"},
      {name:"Puma",img:"https://f.nooncdn.com/mpcms/EN0003/assets/49ace4db-4388-401f-8690-e6f044a32560.png?width=140",href:"product-listing.html?search=puma"}
    ]},
    {name:"الجمال والعناية",slug:"beauty-and-care",image:"https://f.nooncdn.com/mpcms/EN0003/assets/85fa8c54-54a9-409b-9e6c-483fab454689.png?width=480",imageAlt:"الجمال والعناية",groups:[
      {title:"العناية",href:"category-landing.html?slug=beauty-and-care",links:[["كل منتجات العناية","category-landing.html?slug=beauty-and-care"],["العناية بالبشرة","product-listing.html?search=skincare"],["العناية بالشعر","product-listing.html?search=hair"],["العناية الشخصية","product-listing.html?search=care"]]},
      {title:"مكياج وعطور",href:"category-landing.html?slug=perfume",links:[["عطور","category-landing.html?slug=perfume"],["مكياج","product-listing.html?search=makeup"],["أدوات تجميل","product-listing.html?search=beauty"]]}
    ],brands:[
      {name:"L'Oreal",img:"https://f.nooncdn.com/mpcms/EN0003/assets/2b77217f-1318-4f32-b0d4-57d42b55323e.png?width=140",href:"product-listing.html?search=loreal"},
      {name:"Braun",img:"https://f.nooncdn.com/mpcms/EN0003/assets/d90ac7a3-23de-48bf-9a0e-5b32295a109d.png?width=140",href:"product-listing.html?search=braun"},
      {name:"Philips",img:"https://f.nooncdn.com/mpcms/EN0003/assets/11169410-01b8-45fa-a27b-b001623fa487.png?width=140",href:"product-listing.html?search=philips"},
      {name:"Kiko",img:"https://f.nooncdn.com/mpcms/EN0003/assets/5c4a4d5e-ae79-417e-bfd4-62f3bf48efdf.png?width=140",href:"product-listing.html?search=kiko"}
    ]},
    {name:"المنزل",slug:"home",image:"https://f.nooncdn.com/mpcms/EN0003/assets/2e9537d1-e1b2-407d-8326-2468c5a63390.png?width=480",imageAlt:"المنزل",groups:[
      {title:"المنزل والمطبخ",href:"category-landing.html?slug=home",links:[["كل منتجات المنزل","category-landing.html?slug=home"],["المطبخ","product-listing.html?search=مطبخ"],["ديكور","product-listing.html?search=ديكور"],["تنظيم المنزل","product-listing.html?search=تنظيم"]]},
      {title:"الأثاث والمكتب",href:"category-landing.html?slug=furniture",links:[["أثاث","category-landing.html?slug=furniture"],["مكتب","category-landing.html?slug=office"],["إضاءة","product-listing.html?search=إضاءة"]]}
    ],brands:[
      {name:"Philips",img:"https://f.nooncdn.com/mpcms/EN0003/assets/c5a1123a-9cca-4343-817c-09e63346a6c1.png?width=140",href:"product-listing.html?search=philips"},
      {name:"Toshiba",img:"https://f.nooncdn.com/mpcms/EN0003/assets/70a4b8af-69e9-4194-9eb3-4bc5526eccd1.png?width=140",href:"product-listing.html?search=toshiba"},
      {name:"Black+Decker",img:"https://f.nooncdn.com/mpcms/EN0003/assets/a4a275fe-72c9-4caa-9004-ef015bf7827d.png?width=140",href:"product-listing.html?search=black+decker"}
    ]},
    {name:"الأطفال والألعاب",slug:"toys",image:"https://f.nooncdn.com/mpcms/EN0003/assets/bd3f3449-4e07-4574-9184-f4e7d7a5f303.png?width=480",imageAlt:"الألعاب",groups:[
      {title:"الألعاب",href:"category-landing.html?slug=toys",links:[["كل الألعاب","category-landing.html?slug=toys"],["ألعاب تعليمية","product-listing.html?search=ألعاب"],["ألعاب أطفال","product-listing.html?search=toy"]]},
      {title:"مستلزمات الطفل",href:"category-landing.html?slug=baby",links:[["منتجات الأطفال","category-landing.html?slug=baby"],["عناية بالطفل","product-listing.html?search=baby"]]}
    ],brands:[
      {name:"Lego",img:"https://f.nooncdn.com/mpcms/EN0003/assets/9044ec34-223a-4c97-bf56-3b28a3b6a13b.png?width=140",href:"product-listing.html?search=lego"},
      {name:"Chicco",img:"https://f.nooncdn.com/mpcms/EN0003/assets/1f3c39f3-fc11-47b1-8e18-b011212ea3f2.png?width=140",href:"product-listing.html?search=chicco"}
    ]},
    {name:"الرياضة",slug:"sports",image:"https://f.nooncdn.com/mpcms/EN0003/assets/c7224859-f00b-4a3f-bf96-932633e6bc26.png?width=480",imageAlt:"الرياضة",groups:[
      {title:"الرياضة واللياقة",href:"category-landing.html?slug=sports",links:[["كل المنتجات الرياضية","category-landing.html?slug=sports"],["ملابس رياضية","product-listing.html?search=رياضي"],["أجهزة تمارين","product-listing.html?search=تمارين"],["إكسسوارات رياضية","product-listing.html?search=رياضة"]]}
    ],brands:[
      {name:"Adidas",img:"https://f.nooncdn.com/mpcms/EN0003/assets/df55d51b-f7c9-49ff-9126-b111e5a0078f.png?width=140",href:"product-listing.html?search=adidas"}
    ]},
    {name:"عطور",slug:"perfume",image:"https://f.nooncdn.com/mpcms/EN0003/assets/85fa8c54-54a9-409b-9e6c-483fab454689.png?width=480",imageAlt:"عطور",groups:[
      {title:"العطور",href:"category-landing.html?slug=perfume",links:[["كل العطور","category-landing.html?slug=perfume"],["عطور رجالية","product-listing.html?search=عطر+رجالي"],["عطور نسائية","product-listing.html?search=عطر+نسائي"]]}
    ],brands:[]},
    {name:"ساعات",slug:"watches",image:"https://f.nooncdn.com/mpcms/EN0003/assets/9013ab00-3c0c-4b8e-a68a-80006daa5fb8.jpg?width=480",imageAlt:"ساعات",groups:[
      {title:"الساعات",href:"category-landing.html?slug=watches",links:[["كل الساعات","category-landing.html?slug=watches"],["ساعات ذكية","product-listing.html?search=smart+watch"],["ساعات كلاسيك","product-listing.html?search=ساعة"]]}
    ],brands:[]}
  ];

  function renderMegaMenu(bar) {
    if (window._megaMenuRendered) return;
    window._megaMenuRendered = true;

    var wrap = document.createElement("div");
    wrap.className = "noon-catnav";

    var scroll = document.createElement("div");
    scroll.className = "noon-catnav-scroll";

    var chevron = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="%P%"></polyline></svg>';
    var prev = document.createElement("button");
    prev.type = "button";
    prev.className = "noon-catnav-arrow noon-catnav-arrow--prev";
    prev.setAttribute("aria-label", "السابق");
    prev.innerHTML = chevron.replace('%P%','9 18 15 12 9 6');
    var next = document.createElement("button");
    next.type = "button";
    next.className = "noon-catnav-arrow noon-catnav-arrow--next";
    next.setAttribute("aria-label", "التالي");
    next.innerHTML = chevron.replace('%P%','15 18 9 12 15 6');

    function isRTL(){ return getComputedStyle(scroll).direction === 'rtl'; }
    function updateArrows(){
      var max = Math.max(0, scroll.scrollWidth - scroll.clientWidth);
      var pos = isRTL() ? Math.abs(scroll.scrollLeft) : scroll.scrollLeft;
      prev.classList.toggle('is-visible', max > 2 && pos > 2);
      next.classList.toggle('is-visible', max > 2 && pos < max - 2);
    }
    function scrollByDir(dir){
      var delta = 320 * dir * (isRTL() ? -1 : 1);
      if (scroll.scrollBy) scroll.scrollBy({left: delta, behavior:'smooth'}); else scroll.scrollLeft += delta;
    }
    prev.addEventListener('click', function(){ scrollByDir(-1); });
    next.addEventListener('click', function(){ scrollByDir(1); });
    scroll.addEventListener('scroll', updateArrows, {passive:true});
    window.addEventListener('resize', updateArrows);

    MEGA_MENU_DATA.forEach(function(item){
      var realSlug = item.targetSlug || item.slug;
      var li = document.createElement('div');
      li.className = 'noon-catnav-item';

      var a = document.createElement('a');
      a.className = 'noon-catnav-link';
      // Accurate category navigation: go to category landing by real slug
      a.href = 'category-landing.html?slug=' + encodeURIComponent(realSlug);
      a.setAttribute('data-cat-slug', realSlug);
      a.innerHTML = '<span>' + item.name + '</span>' + (item.groups && item.groups.length ? '<svg class="noon-catnav-caret" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>' : '');
      li.appendChild(a);

      if (item.groups && item.groups.length) {
        var mega = document.createElement('div');
        mega.className = 'noon-mega';
        var inner = document.createElement('div');
        inner.className = 'noon-mega-inner';

        // columns
        var cols = document.createElement('div');
        cols.className = 'noon-mega-cols';
        item.groups.forEach(function(g){
          var gEl = document.createElement('div');
          gEl.className = 'noon-mega-group';
          var title = document.createElement('a');
          title.className = 'noon-mega-title';
          title.href = g.href || ('category-landing.html?slug=' + encodeURIComponent(realSlug));
          title.textContent = g.title;
          gEl.appendChild(title);
          var ul = document.createElement('ul');
          ul.className = 'noon-mega-links';
          (g.links || []).forEach(function(pair){
            var li2 = document.createElement('li');
            var link = document.createElement('a');
            link.href = pair[1];
            link.textContent = pair[0];
            li2.appendChild(link);
            ul.appendChild(li2);
          });
          gEl.appendChild(ul);
          cols.appendChild(gEl);
        });
        inner.appendChild(cols);

        // image
        var media = document.createElement('div');
        media.className = 'noon-mega-media';
        if (item.image) {
          var mediaA = document.createElement('a');
          mediaA.href = 'category-landing.html?slug=' + encodeURIComponent(realSlug);
          var img = document.createElement('img');
          img.src = item.image;
          img.alt = item.imageAlt || item.name;
          img.loading = 'lazy';
          mediaA.appendChild(img);
          media.appendChild(mediaA);
        }
        inner.appendChild(media);

        // brands
        var brandsWrap = document.createElement('div');
        brandsWrap.className = 'noon-mega-brands';
        var bt = document.createElement('p');
        bt.className = 'noon-mega-brands-title';
        bt.textContent = 'أفضل الماركات';
        brandsWrap.appendChild(bt);
        var bgrid = document.createElement('div');
        bgrid.className = 'noon-mega-brand-grid';
        (item.brands || []).slice(0,6).forEach(function(b){
          var ba = document.createElement('a');
          ba.className = 'noon-mega-brand';
          ba.href = b.href || '#';
          if (b.img) {
            var bimg = document.createElement('img');
            bimg.src = b.img;
            bimg.alt = b.name || '';
            bimg.loading = 'lazy';
            ba.appendChild(bimg);
          } else {
            var bsp = document.createElement('span');
            bsp.textContent = b.name || '';
            ba.appendChild(bsp);
          }
          bgrid.appendChild(ba);
        });
        if ((item.brands||[]).length === 0) {
          brandsWrap.style.display = 'none';
        }
        brandsWrap.appendChild(bgrid);
        inner.appendChild(brandsWrap);

        mega.appendChild(inner);
        li.appendChild(mega);

        var openTimer = null, closeTimer = null;
        function open(){ clearTimeout(closeTimer); closeTimer=null; closeAllMega(li); li.classList.add('is-open'); }
        function scheduleClose(){ clearTimeout(openTimer); openTimer=null; clearTimeout(closeTimer); closeTimer=setTimeout(function(){ li.classList.remove('is-open'); }, 180); }
        li.addEventListener('mouseenter', function(){ if (window.innerWidth >= 768) { clearTimeout(closeTimer); openTimer=setTimeout(open, 80); } });
        li.addEventListener('mouseleave', function(){ if (window.innerWidth >= 768) { scheduleClose(); } });
        a.addEventListener('focus', function(){ if (window.innerWidth >= 768) open(); });
        li.addEventListener('keydown', function(ev){ if (ev.key === 'Escape') { li.classList.remove('is-open'); a.focus(); } });
      }

      scroll.appendChild(li);
    });

    wrap.appendChild(prev);
    wrap.appendChild(scroll);
    wrap.appendChild(next);
    bar.innerHTML = '';
    bar.appendChild(wrap);
    updateArrows();
    requestAnimationFrame(updateArrows);
  }

  function closeAllMega(except) {
    document.querySelectorAll('.noon-catnav-item.is-open').forEach(function(el){ if (el !== except) el.classList.remove('is-open'); });
  }

  document.addEventListener('click', function(e){
    var bar = document.getElementById('budaHeaderNav');
    if (bar && !bar.contains(e.target)) closeAllMega();
  });
  window.addEventListener('resize', function(){ closeAllMega(); });
  document.addEventListener('scroll', function(){ /* keep open; panel is absolute */ }, true);

  // Header scroll behavior - hide on scroll down, show on scroll up
  var lastScrollY = window.scrollY;
  var header = document.querySelector('.buda-header');
  var headerScrollThreshold = 10;

  window.addEventListener('scroll', function () {
    if (!header) return;
    var currentScrollY = window.scrollY;
    if (currentScrollY < headerScrollThreshold) {
      header.classList.remove('buda-header--scrolled-down');
      header.classList.add('buda-header--scrolled-up');
      return;
    }
    if (currentScrollY > lastScrollY && currentScrollY > headerScrollThreshold) {
      header.classList.add('buda-header--scrolled-down');
      header.classList.remove('buda-header--scrolled-up');
    } else if (currentScrollY < lastScrollY) {
      header.classList.remove('buda-header--scrolled-down');
      header.classList.add('buda-header--scrolled-up');
    }
    lastScrollY = currentScrollY;
  }, { passive: true });

  // Init mega menu on DOM ready
  ensureMegaMenuCSS();
  var megaBar = document.getElementById("budaHeaderNav");
  if (megaBar && !megaBar.hasChildNodes()) {
    renderMegaMenu(megaBar);
  }

  window.BudaUI = window.BudaUI || {};
  window.BudaUI.refreshShell = function refreshShell() {
    markActiveNav();
    syncCartBadge();
  };
  window.BudaUI.notify = notify;
  window.BudaUI.confirm = confirm;
})();

