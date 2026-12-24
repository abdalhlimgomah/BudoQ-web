function getSearchHistory() {
  try {
    const parsed = JSON.parse(localStorage.getItem("searchHistory") || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function normalizeTerm(value) {
  return String(value || "").trim();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function saveSearchHistory(term) {
  const normalized = normalizeTerm(term);
  if (!normalized) return;

  const history = getSearchHistory();
  const existing = history.indexOf(normalized);
  if (existing !== -1) history.splice(existing, 1);
  history.unshift(normalized);

  if (history.length > 10) {
    history.length = 10;
  }

  localStorage.setItem("searchHistory", JSON.stringify(history));
}

function setHistoryVisibility(visible) {
  const historyEl = document.getElementById("search-history");
  if (!historyEl) return;
  const hasHistory = getSearchHistory().length > 0;
  historyEl.classList.toggle("hidden", !visible || !hasHistory);
}

function hideSuggestions() {
  const suggestionsEl = document.getElementById("suggestions");
  if (!suggestionsEl) return;
  suggestionsEl.classList.add("hidden");
}

function clearResults() {
  const resultsEl = document.getElementById("search-results");
  if (!resultsEl) return;
  resultsEl.innerHTML = "";
}

function renderSearchHistory() {
  const historyEl = document.getElementById("search-history");
  const inputEl = document.getElementById("search-input");
  if (!historyEl || !inputEl) return;

  const history = getSearchHistory();
  if (!history.length) {
    historyEl.innerHTML = "";
    return;
  }

  historyEl.innerHTML = history
    .map(
      (term) => `
        <li class="search-row">
          <button type="button" class="search-item-btn" data-term="${escapeHtml(term)}">
            <span class="material-icons-outlined">history</span>
            <span>${escapeHtml(term)}</span>
          </button>
        </li>
      `
    )
    .join("");

  historyEl.querySelectorAll("[data-term]").forEach((item) => {
    item.addEventListener("click", () => {
      const term = item.getAttribute("data-term") || "";
      inputEl.value = term;
      performSearch(term);
    });
  });
}

const CATEGORY_SYNONYMS = {
  "ساعات": ["ساعه", "ساعات", "watch", "watches", "ساعا", "كاسيو", "casio", "ساعة"],
  "موبايلات وملحقاتها": ["موبايل", "موبيل", "جوال", "تليفون", "هاتف", "فون", "phone", "phones", "جراب", "شاحن", "سماعه", "سماعات", "ايربودز", "airpods", "وصله", "سلك", "راس شاحن", "باوربانك", "باور بانك"],
  "إلكترونيات": ["الكترونيات", "كمبيوتر", "لاب", "لابتوب", "شاشه", "شاشات", "كيبورد", "ماوس", "تلفزيون", "راديو", "كشاف", "وصلة", "سلك", "مشترك"],
  "ملابس وأحذية": ["ملابس", "هدوم", "قميص", "بنطلون", "تيشرت", "تي شيرت", "فستان", "جاكيت", "حذاء", "كوتشي", "شورت", "شراب", "جزمة", "جزمه", "ترينج", "بلوزه", "طرحه"],
  "منتجات تجميل وعناية": ["تجميل", "عنايه", "كريم", "مكياج", "بشره", "شعر", "صابون", "شامبو", "مرطب", "روج", "مسك", "سيروم", "زيت", "غسول", "معجون"],
  "عطور": ["عطر", "عطور", "برفان", "ريحه", "perfume", "عود", "بخور", "برفيوم", "معطر"],
  "منتجات رياضية": ["رياضه", "جيم", "تمارين", "تمرين", "كوره", "ملعب", "دمبل", "اوزان", "مقاومه", "عقله", "حبل"],
  "منزل ومطبخ": ["مطبخ", "منزل", "بيت", "ديكور", "وساده", "مخده", "كوب", "طبق", "معلقه", "سكينه", "خلاط", "ميكرويف", "مج", "مفرش", "سجاده", "اضاءه", "لمبه"],
  "ألعاب": ["العاب", "لعبه", "العاب اطفال", "بلاستيشن", "ليجو", "عروسه", "بازل", "كوتشينه", "مسدس"],
  "حيوانات أليفة": ["قطط", "كلاب", "حيوان", "طعام قطط", "كلب", "قطه", "دراي فود"],
  "مكتب ودراسة": ["مكتب", "دراسه", "قلم", "دفتر", "كشكول", "شنطه مدرسه", "مبراة", "مسطره"],
  "سيارات": ["سيارات", "سياره", "عربيه", "عربيات", "فواحه سياره", "منظف عربيه", "شاحن سياره"]
};

function getShortTitle(fullName) {
  if (!fullName) return "";
  const words = fullName.trim().split(/\s+/).filter(Boolean);
  // Return first 3 words
  return words.slice(0, 3).join(" ");
}

let _extractedKeywords = new Set();

function extractKeywordsFromProducts() {
  _extractedKeywords.clear();

  // Add categories
  const categoriesList = [
    "ساعات", "موبايلات وملحقاتها", "إلكترونيات", "ملابس وأحذية", 
    "منتجات تجميل وعناية", "عطور", "منتجات رياضية", "منزل ومطبخ", 
    "ألعاب", "حيوانات أليفة", "مكتب ودراسة", "كتب ومجلات", "سيارات", "مجوهرات وإكسسوارات"
  ];
  categoriesList.forEach(c => _extractedKeywords.add(c));

  if (!_currentSearchResults || !_currentSearchResults.length) return;

  _currentSearchResults.forEach(p => {
    // Add brands
    if (p.brand) {
      _extractedKeywords.add(p.brand.trim());
    }
    if (p.category) {
      _extractedKeywords.add(p.category.trim());
    }

    const name = p.name || p.title || "";
    if (!name) return;

    // Extract meaningful phrases
    const words = name.split(/\s+/).filter(w => w.length > 2);
    
    if (words.length >= 2) {
      _extractedKeywords.add(words.slice(0, 2).join(" "));
    }
    if (words.length >= 3) {
      _extractedKeywords.add(words.slice(0, 3).join(" "));
    }
    if (p.brand && p.category) {
      _extractedKeywords.add(`${p.brand} ${p.category}`);
    }
  });
}

async function fetchSuggestions(term) {
  if (!term) return [];
  const suggestions = new Set();
  const normTerm = normalizeArabicText(term);

  // 1. Suggest exact category / synonym matches
  for (const [catName, synonyms] of Object.entries(CATEGORY_SYNONYMS)) {
    if (normalizeArabicText(catName).includes(normTerm)) {
      suggestions.add(catName);
    }
    for (const syn of synonyms) {
      if (normalizeArabicText(syn).includes(normTerm)) {
        suggestions.add(syn);
      }
    }
  }

  // 2. Suggest matching phrases/words from extracted keywords
  const keywordList = Array.from(_extractedKeywords);
  for (const kw of keywordList) {
    if (suggestions.size >= 8) break;
    const normKw = normalizeArabicText(kw);
    // Prefer words starting with term
    if (normKw.startsWith(normTerm) || normKw.includes(" " + normTerm)) {
      suggestions.add(kw);
    }
  }

  // Fallback keyword scanning
  if (suggestions.size < 6) {
    for (const kw of keywordList) {
      if (suggestions.size >= 8) break;
      const normKw = normalizeArabicText(kw);
      if (normKw.includes(normTerm)) {
        suggestions.add(kw);
      }
    }
  }

  // Return max 6 unique suggestions
  return Array.from(suggestions).filter(val => val && val.length > 1).slice(0, 6);
}

// Flag to suppress suggestions after Enter/search is triggered
let _suppressSuggestions = false;

async function renderSuggestions(term) {
  const suggestionsEl = document.getElementById("suggestions");
  const inputEl = document.getElementById("search-input");
  if (!suggestionsEl || !inputEl) return;

  if (!term) {
    suggestionsEl.innerHTML = "";
    suggestionsEl.classList.add("hidden");
    return;
  }

  const suggestions = await fetchSuggestions(term);

  // If Enter was pressed while we were fetching, don't show the dropdown
  if (_suppressSuggestions) return;

  if (!suggestions.length) {
    suggestionsEl.innerHTML = "";
    suggestionsEl.classList.add("hidden");
    return;
  }

  suggestionsEl.innerHTML = suggestions
    .map(
      (name) => `
        <li class="search-row">
          <button type="button" class="search-item-btn" data-value="${escapeHtml(name)}">
            <span class="material-icons-outlined">search</span>
            <span>${escapeHtml(name)}</span>
          </button>
        </li>
      `
    )
    .join("");

  suggestionsEl.classList.remove("hidden");

  suggestionsEl.querySelectorAll("[data-value]").forEach((item) => {
    item.addEventListener("click", () => {
      const value = item.getAttribute("data-value") || "";
      inputEl.value = value;
      suggestionsEl.classList.add("hidden");
      performSearch(value);
    });
  });
}

// Variables for search results, filters and pagination
let _currentSearchResults = [];
let _filteredSearchResults = [];
let _currentPage = 1;
const _PRODUCTS_PER_PAGE = 24;
let _currentCategoryFilter = "الكل";

// State for new sidebar filters
let _activeCategoryFilter = "الكل";
let _activeBrandFilter = "الكل";
let _activePriceFilter = null;

function renderSidebarFilters() {
  const catContainer = document.getElementById("category-filters");
  const brandContainer = document.getElementById("brand-filters");
  const priceSlider = document.getElementById('price-range-slider');
  const priceMaxDisplay = document.getElementById('price-max-display');

  if (!catContainer || !brandContainer || !priceSlider) return;

  const categories = { "الكل": _currentSearchResults.length };
  const brands = { "الكل": _currentSearchResults.length };
  let maxPrice = 0;

  _currentSearchResults.forEach(p => {
    const cat = p.category ? String(p.category).trim() : "أخرى";
    if (cat) categories[cat] = (categories[cat] || 0) + 1;

    const brand = p.brand ? String(p.brand).trim() : "";
    if (brand) brands[brand] = (brands[brand] || 0) + 1;

    const price = p.price || 0;
    if (price > maxPrice) maxPrice = price;
  });

  // Render Categories
  const sortedCategories = Object.keys(categories).filter(k => k !== "الكل").sort((a, b) => categories[b] - categories[a]);
  let catHtml = `<li><a href="#" class="active" data-category="الكل">الكل (${categories['الكل']})</a></li>`;
  sortedCategories.forEach(cat => {
    catHtml += `<li><a href="#" data-category="${escapeHtml(cat)}">${escapeHtml(cat)} (${categories[cat]})</a></li>`;
  });
  catContainer.innerHTML = catHtml;

  // Render Brands
  const sortedBrands = Object.keys(brands).filter(k => k !== "الكل").sort((a, b) => brands[b] - brands[a]);
  let brandHtml = `<li><a href="#" class="active" data-brand="الكل">الكل (${brands['الكل']})</a></li>`;
  sortedBrands.slice(0, 10).forEach(brand => { // Show top 10 brands
    brandHtml += `<li><a href="#" data-brand="${escapeHtml(brand)}">${escapeHtml(brand)} (${brands[brand]})</a></li>`;
  });
  brandContainer.innerHTML = brandHtml;

  // Setup Price Slider
  maxPrice = Math.ceil(maxPrice / 100) * 100; // Round up to nearest 100
  if (maxPrice > 0) {
    priceSlider.max = maxPrice;
    priceSlider.value = maxPrice;
    if (priceMaxDisplay) priceMaxDisplay.value = maxPrice;
    _activePriceFilter = maxPrice;
  }

  // Bind events
  catContainer.querySelectorAll('a').forEach(a => a.addEventListener('click', handleFilterChange));
  brandContainer.querySelectorAll('a').forEach(a => a.addEventListener('click', handleFilterChange));
  priceSlider.addEventListener('input', handlePriceSliderChange);
}

function handleFilterChange(e) {
  e.preventDefault();
  const target = e.currentTarget;
  const category = target.dataset.category;
  const brand = target.dataset.brand;

  if (category) {
    _activeCategoryFilter = category;
    document.querySelectorAll('#category-filters a').forEach(a => a.classList.remove('active'));
    target.classList.add('active');
  }

  if (brand) {
    _activeBrandFilter = brand;
    document.querySelectorAll('#brand-filters a').forEach(a => a.classList.remove('active'));
    target.classList.add('active');
  }

  applyAllFiltersAndRender();
}

function handlePriceSliderChange(e) {
  const priceMaxDisplay = document.getElementById('price-max-display');
  _activePriceFilter = Number(e.target.value);
  if (priceMaxDisplay) priceMaxDisplay.value = _activePriceFilter;
  
  // Debounce rendering for better performance
  clearTimeout(window._priceSliderTimeout);
  window._priceSliderTimeout = setTimeout(() => {
    applyAllFiltersAndRender();
  }, 250);
}

function applyAllFiltersAndRender() {
  _filteredSearchResults = _currentSearchResults.filter(p => {
    // Category filter
    if (_activeCategoryFilter !== "الكل") {
      const cat = p.category ? String(p.category).trim() : "أخرى";
      if (cat !== _activeCategoryFilter) return false;
    }

    // Brand filter
    if (_activeBrandFilter !== "الكل") {
      const brand = p.brand ? String(p.brand).trim() : "";
      if (brand !== _activeBrandFilter) return false;
    }

    // Price filter
    if (_activePriceFilter !== null) {
      const price = p.price || 0;
      if (price > _activePriceFilter) return false;
    }

    return true;
  });

  _currentPage = 1;
  renderResultsPage();
}

// Normalizes Arabic text to handle variations in letters
function normalizeArabicText(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[أإآا]/g, "ا")
    .replace(/ة/g, "ه")
    .replace(/ى/g, "ي")
    .replace(/[ًٌٍَُِّْ]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

// Light Arabic stemmer: strips plural suffixes, ال prefix, تاء مربوطة
function stemArabic(word) {
  var w = word.replace(/ات$/, "").replace(/ون$/, "").replace(/ين$/, "").replace(/ان$/, "").replace(/^ال/, "");
  // Also strip trailing ة/ه for تاء مربوطة normalization
  var w2 = w.replace(/[هة]$/, "");
  if (w2.length >= 2) w = w2;
  if (w.length < 2) w = word.replace(/^ال/, "");
  return w;
}

// Skeleton loading for search results
function showSearchSkeleton() {
  var el = document.getElementById("search-results");
  if (!el) return;
  if (el.querySelector(".search-skeleton")) return;
  var html = '<div class="search-skeleton" style="display:grid;grid-template-columns:repeat(2,1fr);gap:10px;padding:4px 0">';
  for (var i = 0; i < 6; i++) {
    html += '<div style="background:#F2F3F5;border-radius:14px;overflow:hidden;padding:10px">' +
      '<div class="skeleton" style="width:100%;aspect-ratio:3/4;border-radius:8px;margin-bottom:8px"></div>' +
      '<div class="skeleton" style="height:16px;width:80%;border-radius:4px;margin:0 auto 6px"></div>' +
      '<div class="skeleton" style="height:14px;width:50%;border-radius:4px;margin:0 auto"></div>' +
      '</div>';
  }
  html += '</div>';
  el.insertAdjacentHTML("afterbegin", html);
}

function hideSearchSkeleton() {
  var el = document.getElementById("search-results");
  if (!el) return;
  var sk = el.querySelector(".search-skeleton");
  if (sk) sk.remove();
}

// Server-side search (Supabase RPC: search_products)
let _activeSearchTerm = "";
let _searchRequestId = 0;
let _serverPage = 1;
let _serverTotal = 0;
let _loadingMore = false;

document.addEventListener("click", function (e) {
  if (e.target.closest && e.target.closest("#search-load-more")) loadMoreResults();
});

// Returns { products, total, count } for one page, in the server's ranking order.
async function fetchSearchPage(term, page) {
  const country = window.TaagerIntegration ? window.TaagerIntegration.getSelectedCountry() : null;
  const client = window.supabaseClient.raw();

  const { data, error } = await client.rpc("search_products", {
    q: term,
    page: page,
    page_size: _PRODUCTS_PER_PAGE,
    p_country: (country && country.code) || "EG"
  });
  if (error) throw error;
  if (!data || !data.length) return { products: [], total: 0, count: 0 };

  // Full rows are needed by the product card, cart and product page.
  const columns = typeof TAAGER_LIST_COLUMNS === "string" ? TAAGER_LIST_COLUMNS : "*";
  const full = await client.from("taager_products").select(columns).in("id", data.map(r => r.id));
  if (full.error) throw full.error;

  const byId = new Map((full.data || []).map(row => [String(row.id), row]));
  const products = data
    .map(r => normalizeTaagerDbProduct(byId.get(String(r.id)) || r))
    .filter(Boolean);
  if (typeof applyCachedRatingsOnly === "function") applyCachedRatingsOnly(products);
  if (window.TaagerIntegration) window.TaagerIntegration.mergeTaagerIntoStore(products);

  return { products: products, total: Number(data[0].total_count), count: data.length };
}

function showSearchMessage(text) {
  const resultsEl = document.getElementById("search-results");
  if (resultsEl) resultsEl.innerHTML = '<div class="search-empty-state">' + escapeHtml(text) + '</div>';
  document.getElementById("search-filter-container")?.classList.add("hidden");
  document.querySelector(".search-page-layout")?.classList.remove("results-visible");
}

async function loadMoreResults() {
  if (_loadingMore) return;
  _loadingMore = true;
  const requestId = _searchRequestId;
  const button = document.getElementById("search-load-more");
  if (button) { button.disabled = true; button.textContent = "جاري التحميل..."; }

  try {
    const result = await fetchSearchPage(_activeSearchTerm, _serverPage + 1);
    if (requestId !== _searchRequestId) return;
    _serverPage += 1;
    _serverTotal = result.count ? result.total : _currentSearchResults.length;
    _currentSearchResults = _currentSearchResults.concat(result.products);
    extractKeywordsFromProducts();

    // Rebuilding the sidebar resets it, so restore the user's selection.
    const category = _activeCategoryFilter;
    const brand = _activeBrandFilter;
    const slider = document.getElementById("price-range-slider");
    const priceWasSet = slider && _activePriceFilter !== null && _activePriceFilter < Number(slider.max);
    const price = _activePriceFilter;
    renderSidebarFilters();
    _activeCategoryFilter = category;
    _activeBrandFilter = brand;
    if (priceWasSet) {
      _activePriceFilter = price;
      slider.value = price;
      const display = document.getElementById("price-max-display");
      if (display) display.value = price;
    }
    document.querySelectorAll("#category-filters a").forEach(a => a.classList.toggle("active", a.dataset.category === category));
    document.querySelectorAll("#brand-filters a").forEach(a => a.classList.toggle("active", a.dataset.brand === brand));
    applyAllFiltersAndRender();
  } catch (error) {
    console.error("Search load more failed:", error);
    if (button) { button.disabled = false; button.textContent = "حصلت مشكلة، حاول تاني"; }
  } finally {
    _loadingMore = false;
  }
}

// Render dynamic category filter chips based on matching products
function renderCategoryFilters() {
  const filterContainer = document.getElementById("search-filter-container");
  if (!filterContainer) return;

  const counts = {};

  
  _currentSearchResults.forEach(p => {
    const cat = p.category ? String(p.category).trim() : "أخرى";
    counts[cat] = (counts[cat] || 0) + 1;
  });

  const categories = Object.keys(counts).sort((a, b) => counts[b] - counts[a]);

    if (categories.length <= 1) {
    filterContainer.classList.add("hidden");
    return;
  }

  filterContainer.classList.remove("hidden");

  let html = `<button type="button" class="filter-btn${_currentCategoryFilter === "الكل" ? " active" : ""}" data-category="الكل">
    <span>الكل</span> <small style="opacity:0.75; margin-right:4px;">(${_currentSearchResults.length})</small>
  </button>`;

  categories.forEach(cat => {
    html += `<button type="button" class="filter-btn${_currentCategoryFilter === cat ? " active" : ""}" data-category="${escapeHtml(cat)}">
      <span>${escapeHtml(cat)}</span> <small style="opacity:0.75; margin-right:4px;">(${counts[cat]})</small>
    </button>`;
  });

  filterContainer.innerHTML = html;

  filterContainer.querySelectorAll(".filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const cat = btn.getAttribute("data-category");
      _currentCategoryFilter = cat;
      _currentPage = 1;
      
      filterContainer.querySelectorAll(".filter-btn").forEach(b => {
        b.classList.toggle("active", b.getAttribute("data-category") === cat);
      });

      applyCategoryFilterAndRender();
    });
  });
}

// Filter results by selected category
function applyCategoryFilterAndRender() {
  if (_currentCategoryFilter === "الكل") {
    _filteredSearchResults = _currentSearchResults;
  } else {
    _filteredSearchResults = _currentSearchResults.filter(p => {
      const cat = p.category ? String(p.category).trim() : "أخرى";
      return cat === _currentCategoryFilter;
    });
  }

  renderResultsPage();
}

// Render all loaded results, then the "load more" button
function renderResultsPage() {
  const resultsEl = document.getElementById("search-results");
  if (!resultsEl) return;
  hideSearchSkeleton();

  const items = _filteredSearchResults || [];
  const totalText = _serverTotal >= 500 ? "أكثر من 500" : String(_serverTotal);
  let html = '<div style="padding:4px 8px;opacity:.75">' + totalText + ' نتيجة</div>';

  if (items.length) {
    html += '<div class="noon-grid">';
    for (let i = 0; i < items.length; i++) {
      html += typeof buildProductCard === "function" ? buildProductCard(items[i]) : "<div>product</div>";
    }
    html += '</div>';
  } else {
    html += '<div class="search-empty-state">لا توجد نتائج مطابقة للفلتر في المنتجات المعروضة.</div>';
  }

  if (_currentSearchResults.length < _serverTotal) {
    html += '<div style="text-align:center;padding:16px"><button type="button" id="search-load-more" ' +
      'style="background:#FFD500;color:#000;border:0;border-radius:10px;padding:12px 32px;font:inherit;font-weight:700;cursor:pointer">عرض المزيد</button></div>';
  }

  resultsEl.innerHTML = html;
  if (typeof attachProductCardEvents === "function") {
    attachProductCardEvents(resultsEl);
  }
}

// Global wrapper to prevent errors if called from external components
window.renderProductsInContainer = function(container, products) {
  _currentSearchResults = products || [];
  _serverTotal = _currentSearchResults.length;
  _currentCategoryFilter = "الكل";
  renderCategoryFilters();
  applyCategoryFilterAndRender();
};

async function performSearch(query) {
  const resultsEl = document.getElementById("search-results");
  if (!resultsEl) return;
  const layoutEl = document.querySelector('.search-page-layout');

  const term = normalizeTerm(query);
  const requestId = ++_searchRequestId;
  _activeSearchTerm = term;
  if (!term) {
    clearResults();
    setHistoryVisibility(true);
    renderSearchHistory();
    document.getElementById("search-filter-container")?.classList.add("hidden");
    if (layoutEl) layoutEl.classList.remove('results-visible');
    return;
  }

  hideSuggestions();
  setHistoryVisibility(false);
  saveSearchHistory(term);
  renderSearchHistory();

  if (window.history.replaceState) {
    const url = new URL(window.location.href);
    url.searchParams.set("q", term);
    window.history.replaceState(null, "", url);
  }

  clearResults();
  showSearchSkeleton();

  try {
    const result = await fetchSearchPage(term, 1);
    if (requestId !== _searchRequestId) return;

    _serverPage = 1;
    _serverTotal = result.total;
    _currentSearchResults = result.products;
    _currentCategoryFilter = "الكل";
    _activeCategoryFilter = "الكل";
    _activeBrandFilter = "الكل";
    _activePriceFilter = null;
    extractKeywordsFromProducts();

    if (!result.products.length) {
      showSearchMessage("لا توجد نتائج. جرّب كلمة تانية.");
      return;
    }

    renderSidebarFilters();
    applyAllFiltersAndRender();
    if (layoutEl) layoutEl.classList.add('results-visible');
  } catch (error) {
    if (requestId !== _searchRequestId) return;
    console.error("Search failed:", error);
    showSearchMessage("حصلت مشكلة في البحث. اضغط Enter وحاول تاني.");
  }
}

function initSearchPageUI(attempt) {
  var mobileInput = document.getElementById("search-input");
  var desktopInput = document.getElementById("buda-header-search-input");
  // The header is injected by noon-shell after DOMContentLoaded on small
  // viewports. Retry briefly instead of silently skipping ?q= and the input
  // listeners, which left the results page on a skeleton forever.
  var inputEl = desktopInput || mobileInput;
  if (!inputEl) {
    if ((attempt || 0) < 40) setTimeout(function () { initSearchPageUI((attempt || 0) + 1); }, 120);
    return;
  }
  if (inputEl.dataset.searchUiReady === "1") return;
  inputEl.dataset.searchUiReady = "1";

  if (mobileInput && desktopInput && mobileInput !== desktopInput) {
    mobileInput.addEventListener("input", function () { desktopInput.value = mobileInput.value; });
    desktopInput.addEventListener("input", function () { mobileInput.value = desktopInput.value; });
  }
  const clearBtn = document.getElementById("clear-button");
  const searchBtn = document.getElementById("search-button");
  const suggestionsEl = document.getElementById("suggestions");

  // Attach keydown to both inputs
  function attachSearchKeydown(el) {
    if (!el) return;
    el.addEventListener("keydown", function (event) {
      if (event.key !== "Enter") return;
      event.preventDefault();
      _suppressSuggestions = true;
      if (suggestionsEl) {
        suggestionsEl.innerHTML = "";
        suggestionsEl.classList.add("hidden");
      }
      setHistoryVisibility(false);
      performSearch(el.value).finally(function () {
        _suppressSuggestions = false;
      });
    });
  }
  attachSearchKeydown(mobileInput);
  attachSearchKeydown(desktopInput);

  // Check for ?q= query param from search redirect with Enter key
  var urlParams = new URLSearchParams(window.location.search);
  var queryFromUrl = normalizeTerm(urlParams.get("q") || "");
  if (mobileInput) mobileInput.value = queryFromUrl;
  if (desktopInput) desktopInput.value = queryFromUrl;
  localStorage.removeItem("lastSearch");

  renderSearchHistory();
  setHistoryVisibility(true);
  clearResults();

  if (queryFromUrl && !window.__searchUrlApplied) {
    window.__searchUrlApplied = true;
    performSearch(queryFromUrl);
  }

  function toggleClear() {
    if (!clearBtn) return;
    clearBtn.classList.toggle("hidden", !normalizeTerm(inputEl.value));
  }

  inputEl.addEventListener("focus", () => {
    if (!normalizeTerm(inputEl.value)) {
      renderSearchHistory();
      setHistoryVisibility(true);
    }
  });

  inputEl.addEventListener("input", () => {
    const term = normalizeTerm(inputEl.value);
    renderSuggestions(term);
    toggleClear();

    if (term) {
      setHistoryVisibility(false);
      return;
    }

    hideSuggestions();
    clearResults();
    renderSearchHistory();
    setHistoryVisibility(true);
    const filterContainer = document.getElementById("search-filter-container");
    if (filterContainer) filterContainer.classList.add("hidden");
    const paginationEl = document.getElementById("pagination");
    if (paginationEl) paginationEl.innerHTML = "";
  });

  inputEl.addEventListener("blur", () => {
    setTimeout(() => suggestionsEl?.classList.add("hidden"), 160);
  });

  clearBtn?.addEventListener("click", () => {
    inputEl.value = "";
    inputEl.focus();

    if (suggestionsEl) {
      suggestionsEl.innerHTML = "";
      suggestionsEl.classList.add("hidden");
    }

    clearResults();
    renderSearchHistory();
    setHistoryVisibility(true);
    toggleClear();
    const filterContainer = document.getElementById("search-filter-container");
    if (filterContainer) filterContainer.classList.add("hidden");
    const paginationEl = document.getElementById("pagination");
    if (paginationEl) paginationEl.innerHTML = "";
  });

  searchBtn?.addEventListener("click", () => {
    _suppressSuggestions = true;
    if (suggestionsEl) {
      suggestionsEl.innerHTML = "";
      suggestionsEl.classList.add("hidden");
    }
    setHistoryVisibility(false);
    performSearch(inputEl.value).finally(() => {
      _suppressSuggestions = false;
    });
  });

  toggleClear();
}

document.addEventListener("DOMContentLoaded", function () { initSearchPageUI(0); });
