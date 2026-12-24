/* ============================================
   Home Page — Config-driven Section Renderer
   Preserves all data/API logic
   ============================================ */

// ========== CONFIG ==========
// The old category image files were never shipped, which produced 404s on
// every host. Inline SVG icons render everywhere without extra requests.
function categoryIcon(emoji, color) {
  return "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">' +
      '<rect width="200" height="200" rx="28" fill="' + color + '"/>' +
      '<text x="100" y="132" text-anchor="middle" font-size="92">' + emoji + "</text>" +
    "</svg>"
  );
}
// Inline wordmark logos keep the featured-brands section crisp and avoid
// relying on external logo CDNs that can be slow or blocked.
function escapeXmlText(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
function brandLogo(text, options) {
  options = options || {};
  var fg = options.fg || "#111827";
  var bg = options.bg || "#ffffff";
  var accent = options.accent || "";
  var fontSize = options.fontSize || 34;
  return "data:image/svg+xml," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 100">' +
      '<rect width="240" height="100" rx="20" fill="' + bg + '"/>' +
      (accent
        ? '<rect x="0" y="0" width="12" height="100" rx="6" fill="' + accent + '"/>'
        : "") +
      '<text x="' + (accent ? 132 : 120) + '" y="60" text-anchor="middle" ' +
        'font-family="Arial, Helvetica, sans-serif" font-size="' + fontSize + '" ' +
        'font-weight="800" fill="' + fg + '" letter-spacing="1">' +
        escapeXmlText(text) +
      "</text>" +
    "</svg>"
  );
}
var HOME_CONFIG = {
  // Banners array — images, links, sizes
  banners: [
    {
      url: "",
      link: "category.html?cat=beauty-and-care",
      size: "wide",
    },
    {
      url: "",
      link: "category.html?cat=phones",
      size: "half",
    },
    {
      url: "",
      link: "category.html?cat=headphones",
      size: "half",
    },
    {
      url: "",
      link: "category.html?cat=sports",
      size: "wide",
    },
    {
      url: "",
      link: "products.html",
      size: "wide",
    },
    {
      url: "",
      link: "products.html",
      size: "half",
    },
    {
      url: "",
      link: "products.html",
      size: "half",
    },
  ],
  // Hero slides
  heroSlides: [
    {
      img: "",
    },
    {
      img: "",
      link: "category.html?cat=beauty-and-care",
    },
    { img: "" },
    {
      img: "",
      link: "category.html?cat=phones",
    },
    { img: "" },
    {
      img: "",
      link: "category.html?cat=headphones",
    },
    { img: "" },
    {
      img: "",
      link: "category.html?cat=sports",
    },
    {
      img: "",
    },
  ],
  // Categories — inline icons, no missing image files
  categories: [
    {
      name: "إلكترونيات",
      img: categoryIcon("💻", "#e8f1ff"),
      link: "category-landing.html?slug=electronics",
    },
    {
      name: "موبايلات",
      img: categoryIcon("📱", "#e9fbf4"),
      link: "category-landing.html?slug=phones",
    },
    {
      name: "ملابس وأحذية",
      img: categoryIcon("👕", "#fff1e8"),
      link: "category-landing.html?slug=clothes",
    },
    {
      name: "تجميل وعناية",
      img: categoryIcon("💄", "#fce8f3"),
      link: "category-landing.html?slug=beauty-and-care",
    },
    {
      name: "عطور",
      img: categoryIcon("🧴", "#f3ecff"),
      link: "category-landing.html?slug=perfume",
    },
    {
      name: "رياضة",
      img: categoryIcon("🏋️", "#e8f7ff"),
      link: "category-landing.html?slug=sports",
    },
    {
      name: "منزل ومطبخ",
      img: categoryIcon("🏠", "#fff7dd"),
      link: "category-landing.html?slug=home",
    },
    {
      name: "ساعات",
      img: categoryIcon("⌚", "#eef0ff"),
      link: "category-landing.html?slug=watches",
    },
    {
      name: "سماعات",
      img: categoryIcon("🎧", "#e8f5f5"),
      link: "category-landing.html?slug=headphones",
    },
    {
      name: "ألعاب",
      img: categoryIcon("🎮", "#fdeaf0"),
      link: "category-landing.html?slug=toys",
    },
    {
      name: "أطفال",
      img: categoryIcon("🧸", "#fff0e0"),
      link: "category-landing.html?slug=baby",
    },
    {
      name: "أثاث وديكور",
      img: categoryIcon("🛋️", "#eff6e8"),
      link: "category-landing.html?slug=furniture",
    },
    {
      name: "مكتب ودراسة",
      img: categoryIcon("✏️", "#eef2ff"),
      link: "category-landing.html?slug=office",
    },
    {
      name: "كاميرات",
      img: categoryIcon("📷", "#f0f0f4"),
      link: "category-landing.html?slug=cameras",
    },
    {
      name: "مجوهرات",
      img: categoryIcon("💍", "#fff2f2"),
      link: "category-landing.html?slug=jewelry",
    },
    {
      name: "هدايا",
      img: categoryIcon("🎁", "#fff0f6"),
      link: "category-landing.html?slug=gifts",
    },
  ],
  // Brands — key matches the live catalog's brand value so every card links
  // to a listing that actually contains products.
  brands: [
    {
      key: "LC Waikiki",
      name: "LC Waikiki",
      label: "إل سي وايكيكي",
      img: brandLogo("LC Waikiki", { bg: "#f7d117", fg: "#111111", fontSize: 28 }),
      link: "products.html?brand=LC%20Waikiki",
      tagline: "أزياء عائلية بأسعار ذكية",
      accent: "#eab308",
    },
    {
      key: "Defacto",
      name: "Defacto",
      label: "ديفاكتو",
      img: brandLogo("DeFacto", { bg: "#111111", fg: "#ffffff", fontSize: 34 }),
      link: "products.html?brand=Defacto",
      tagline: "ستايل شبابي لكل يوم",
      accent: "#111111",
    },
    {
      key: "Nike",
      name: "Nike",
      label: "نايك",
      img: brandLogo("NIKE", { bg: "#111111", fg: "#ffffff", fontSize: 40 }),
      link: "products.html?brand=Nike",
      tagline: "Just Do It",
      accent: "#111111",
    },
    {
      key: "ADIDAS",
      name: "ADIDAS",
      label: "أديداس",
      img: brandLogo("adidas", { bg: "#ffffff", fg: "#111111", accent: "#111111", fontSize: 34 }),
      link: "products.html?brand=ADIDAS",
      tagline: "رياضة وأناقة",
      accent: "#111111",
    },
    {
      key: "Samsung",
      name: "Samsung",
      label: "سامسونج",
      img: brandLogo("SAMSUNG", { bg: "#1428a0", fg: "#ffffff", fontSize: 26 }),
      link: "products.html?brand=Samsung",
      tagline: "تكنولوجيا بلا حدود",
      accent: "#1428a0",
    },
    {
      key: "Apple",
      name: "Apple",
      label: "أبل",
      img: brandLogo("Apple", { bg: "#f5f5f7", fg: "#111111", fontSize: 38 }),
      link: "products.html?brand=Apple",
      tagline: "إبداع في كل تفصيلة",
      accent: "#6b7280",
    },
    {
      key: "Beko",
      name: "Beko",
      label: "بيكو",
      img: brandLogo("Beko", { bg: "#e30613", fg: "#ffffff", fontSize: 38 }),
      link: "products.html?brand=Beko",
      tagline: "بيتك أذكى",
      accent: "#e30613",
    },
    {
      key: "Haier",
      name: "Haier",
      label: "هاير",
      img: brandLogo("Haier", { bg: "#0057b8", fg: "#ffffff", fontSize: 38 }),
      link: "products.html?brand=Haier",
      tagline: "تبريد وراحة",
      accent: "#0057b8",
    },
    {
      key: "Midea",
      name: "Midea",
      label: "ميديا",
      img: brandLogo("Midea", { bg: "#00a3e0", fg: "#ffffff", fontSize: 38 }),
      link: "products.html?brand=Midea",
      tagline: "أجهزة تعيش معاك",
      accent: "#00a3e0",
    },
    {
      key: "Casio",
      name: "Casio",
      label: "كاسيو",
      img: brandLogo("CASIO", { bg: "#003399", fg: "#ffffff", fontSize: 36 }),
      link: "products.html?brand=Casio",
      tagline: "دقة على معصمك",
      accent: "#003399",
    },
    {
      key: "Philips",
      name: "Philips",
      label: "فيليبس",
      img: brandLogo("PHILIPS", { bg: "#0b5ed7", fg: "#ffffff", fontSize: 28 }),
      link: "products.html?brand=Philips",
      tagline: "جودة تثق بها",
      accent: "#0b5ed7",
    },
    {
      key: "Panasonic",
      name: "Panasonic",
      label: "باناسونيك",
      img: brandLogo("Panasonic", { bg: "#0b3d91", fg: "#ffffff", fontSize: 26 }),
      link: "products.html?brand=Panasonic",
      tagline: "تقنية يابانية",
      accent: "#0b3d91",
    },
    {
      key: "Sokany",
      name: "Sokany",
      label: "سوكاني",
      img: brandLogo("SOKANY", { bg: "#f97316", fg: "#ffffff", fontSize: 32 }),
      link: "products.html?brand=Sokany",
      tagline: "مطبخك أسهل",
      accent: "#f97316",
    },
    {
      key: "TOTAL",
      name: "TOTAL",
      label: "توتال",
      img: brandLogo("TOTAL", { bg: "#e11d48", fg: "#ffffff", fontSize: 38 }),
      link: "products.html?brand=TOTAL",
      tagline: "أدوات تعتمد عليها",
      accent: "#e11d48",
    },
  ],
  // The three large banners at the top of "برنداتك المميزة". Each one falls
  // back to another brand that has stock if its catalog is empty.
  featuredBrands: [
    {
      key: "LC Waikiki",
      headline: "أزياء العيلة",
      subline: "خصم يصل إلى 50%",
      cta: "تسوق الآن",
      badge: "الأكثر رواجاً",
    },
    {
      key: "Samsung",
      headline: "تكنولوجيا بلا حدود",
      subline: "شاشات وهواتف بأحدث إصدارات",
      cta: "اكتشف المزيد",
      badge: "وصل حديثاً",
    },
    {
      key: "Beko",
      headline: "بيتك أذكى",
      subline: "أجهزة منزلية تريح يومك",
      cta: "تسوق الآن",
      badge: "عروض خاصة",
    },
  ],
  // Image-led discovery rail. Product art is drawn from the live catalog so
  // this stays current without borrowing third-party campaign assets.
 
  // Noon-style category rails. Categories are matched against the live
  // product category; keywords are matched against the product name. The
  // AND match keeps accessories (cases, cables, covers) out of the rails.

  // Section order — types: hero, banner, categories, brands, offers, for-you, category-products, daily, random, taager-extra, shein-trend, shein-style, shein-deal
  sections: [
    { type: "banner", index: 0 },
    { type: "hero" },
    { type: "ad-hero" },
    { type: "categories" },
    { type: "features" },
    { type: "category-rail", railKey: "fridges" },
    { type: "category-rail", railKey: "screens" },
    { type: "mega-offers", id: "hm-mega-offers" },
    { type: "banner", index: 1 },

    { type: "banner", index: 2 },
    {
      type: "smart-categories",
      id: "hm-smart-cats",
      title: "تسوق حسب الفئة",
    },

    { type: "for-you", id: "hm-for-you", title: "قد يعجبك" },
    { type: "official-brands", id: "hm-official-brands", title: "ستور البرندات الرسمية" },
    { type: "recently-viewed", id: "hm-recently-viewed", title: "\u0645\u0646\u062a\u062c\u0627\u062a \u0634\u064a\u0643\u062a \u0639\u0644\u064a\u0647\u0627", viewAll: "product-listing.html?viewed=1" },

    { type: "banner", index: 3 },
    {
      type: "category-products",
      id: "hm-beauty",
      title: "روتين جمالك يبدأ هنا",
      mapKey: "beauty-products",
    },
    {
      type: "electronics-showcase",
      id: "hm-electronics-showcase",
      title: "إلكترونيات",
      viewAll: "product-listing.html?category=%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D8%A7%D8%AA",
    },
    {
      type: "category-products",
      id: "hm-electronics",
      title: "عروض الإلكترونيات",
      mapKey: "electronics-products",
      viewAll: "product-listing.html?category=%D8%A5%D9%84%D9%83%D8%AA%D8%B1%D9%88%D9%86%D9%8A%D8%A7%D8%AA",
      strictCategory: true,
    },
    { type: "banner", index: 4 },
    { type: "daily", id: "hm-daily", title: "اكتشافات جديدة كل يوم" },

    { type: "random", id: "hm-random", title: "مفاجآت تستحق التجربة" },
    {
      type: "taager-extra",
      id: "hm-extra-1",
      title: "خصومات قوية ومميزة",
      sortKey: "discount",
    },
    {
      type: "taager-extra",
      id: "hm-extra-2",
      title: "منتجات تحظى بأعلى التقييمات",
      sortKey: "rating",
    },
    { type: "banner", index: 5 },

    { type: "banner", index: 6 },
    {
      type: "taager-extra",
      id: "hm-extra-3",
      title: "اختيارات بأسعار معقولة",
      sortKey: "price",
    },
    {
      type: "taager-extra",
      id: "hm-extra-4",
      title: "تجارب متنوعة من المنتجات",
      sortKey: "random",
    },
    { type: "banner", index: 7 },
  ],
};

// Override banners from config
window.__HOME_BANNER_INDEX = 0;

// ========== CONSTANTS (kept from original) ==========
const CATEGORY_MAP = {
  "beauty-products": [
    "منتجات تجميل وعناية",
    "جمال وعناية",
    "beauty-and-care",
    "beauty",
    "تجميل",
    "عناية",
    "skincare",
    "makeup",
    "مكياج",
    "عطر",
    "perfume",
    "كريم",
    "cream",
  ],
  "electronics-products": [
    "إلكترونيات",
    "الكترونيات",
    "تلفزيون",
    "تلفزيونات",
    "شاشة",
    "screens",
    "television",
    "smart tv",
    "هواتف",
    "هاتف",
    "موبايل",
    "موبايلات",
    "phone",
    "phones",
    "smartphone",
    "iphone",
    "samsung",
    "لابتوب",
    "لابتوبات",
    "laptop",
    "laptops",
    "كمبيوتر",
    "computer",
    "كاميرا",
    "كاميرات",
    "camera",
    "cameras",
    "ساعة ذكية",
    "ساعات ذكية",
    "smart watch",
    "smartwatch",
    "gaming",
    "جيمينج",
    "ألعاب",
    "العاب",
    "gamepad",
    "console",
    "سماعة",
    "سماعات",
    "سماعات رأس",
    "سماعة رأس",
    "headphone",
    "headphones",
    "earphone",
    "earphones",
    "earbuds",
    "airpods",
    "headset",
    "هاندز فري",
    "سماعة بلوتوث",
    "سماعة لاسلكية",
    "wireless earphone",
    "speaker",
    "speakers",
    "ميكروفون",
    "microphone",
    "bluetooth earphone",
    "سماعة أذن",
    "سماعة رياضية",
    "سماعة محمولة",
  ],
};
const ARABIC_CATEGORY_MAP = {
  phones: "هواتف",
  watches: "ساعات",
  keyboards: "لوحات مفاتيح",
  headphones: "سماعات رأس",
  children: "ملابس أطفال",
  clothes: "ملابس أطفال",
  "beauty-and-care": "منتجات تجميل وعناية",
  sports: "منتجات رياضية",
};
const HOME_SUPABASE_BACKOFF_MS = 5 * 60 * 1000;
const RANDOM_PRODUCTS_ROTATION_MS = 40 * 1000;
const TAAGER_EXTRA_ROTATION_MS = 15 * 1000;
const RANDOM_PRODUCTS_COUNT = 10;
const TODAY_PRODUCTS_COUNT = 13;
const DAILY_PRODUCTS_COUNT = 8;
const HOME_PRODUCTS_SOURCE_CACHE_MS = 45 * 1000;
let randomProductsRotationTimer = null;
let lastRandomProductIds = [];
let taagerExtraRotationOffset = 0;
let taagerExtraRotationTimer = null;
let homeSourceCache = [];
let homeSourceCacheTimestamp = 0;
let homeSourceCacheCountry = "";

// ========== UTILITY FUNCTIONS (unchanged from original) ==========
function isNetworkResolutionError(error) {
  var m = String(error?.message || error?.details || "").toLowerCase();
  return (
    m.includes("failed to fetch") ||
    m.includes("err_name_not_resolved") ||
    m.includes("networkerror") ||
    m.includes("network request failed")
  );
}
function isHomeSupabaseBackoffActive() {
  return Number(window.__Buda_SUPABASE_UNAVAILABLE_UNTIL || 0) > Date.now();
}
function markHomeSupabaseBackoff() {
  window.__Buda_SUPABASE_UNAVAILABLE_UNTIL =
    Date.now() + HOME_SUPABASE_BACKOFF_MS;
}
function getSupabaseProductsClient() {
  if (window.getSupabaseClient) return window.getSupabaseClient();
  if (window.supabaseClient && typeof window.supabaseClient.from === "function")
    return window.supabaseClient;
  if (window.supabase && typeof window.supabase.createClient === "function")
    return window.supabase.createClient(
      window.SUPABASE_URL,
      window.SUPABASE_ANON_KEY,
    );
  return null;
}
async function annotateProductsWithSupabaseRatings(products) {
  if (!Array.isArray(products) || !products.length) return products;
  var markAsRatingsSource = function (list) {
    return list.map(function (p) {
      return Object.assign({}, p, {
        rating: 0,
        reviewCount: 0,
        ratingSource: "ratings",
        rating_source: "ratings",
        hasSupabaseRatings: true,
      });
    });
  };
  var client = getSupabaseProductsClient();
  if (!client) return markAsRatingsSource(products);
  var ids = products
    .map(function (p) {
      return String(p?.id || "").trim();
    })
    .filter(function (id) {
      return id !== "";
    });
  if (!ids.length) return markAsRatingsSource(products);
  try {
    var ratingMap = {};
    try {
      var cached = JSON.parse(
        localStorage.getItem("hm_ratings_cache_v2") || "{}"
      );
      if (cached && cached.data && cached.at && Date.now() - Number(cached.at) < 86400000) {
        ratingMap = cached.data;
      }
    } catch (e) {}
    var seenIds = {};
    var missingIds = [];
    for (var ii = 0; ii < ids.length; ii++) {
      if (seenIds[ids[ii]]) continue;
      seenIds[ids[ii]] = 1;
      var known = ratingMap[ids[ii]];
      if (!known || (!known.total && !known.checked)) {
        missingIds.push(ids[ii]);
      }
    }
    if (missingIds.length) {
      var chunkSize = 100;
      var chunks = [];
      for (var i = 0; i < missingIds.length; i += chunkSize) {
        chunks.push(missingIds.slice(i, i + chunkSize));
      }
      async function fetchRatingsFor(chunk) {
        var res;
        try {
          res = await client.rpc("get_ratings_summary", { product_ids: chunk });
          if (res.error) throw res.error;
        } catch (e) {
          res = await client.from("ratings").select("item_id,rating").in("item_id", chunk);
        }
        return res;
      }
      var results = await Promise.all(chunks.map(fetchRatingsFor));
      for (var ri = 0; ri < results.length; ri++) {
        var result = results[ri];
        if (!result || result.error) {
          console.warn("ratings fetch error", result && result.error);
          continue;
        }
        if (Array.isArray(result.data)) {
          result.data.forEach(function (row) {
            var itemId = String(row.item_id || "");
            if (!itemId) return;
            var entry = ratingMap[itemId] || (ratingMap[itemId] = { sum: 0, total: 0 });
            if (row.total !== undefined) {
              var total = Math.round(Number(row.total)) || 0;
              if (total <= 0) {
                entry.checked = true;
                return;
              }
              entry.total = total;
              entry.sum = (Math.round(Number(row.star1)) || 0) * 1 +
                (Math.round(Number(row.star2)) || 0) * 2 +
                (Math.round(Number(row.star3)) || 0) * 3 +
                (Math.round(Number(row.star4)) || 0) * 4 +
                (Math.round(Number(row.star5)) || 0) * 5;
              return;
            }
            var v = Number(row.rating) || 0;
            if (v <= 0) {
              entry.checked = true;
              return;
            }
            entry.sum += v;
            entry.total++;
          });
        }
      }
      try {
        var prev = {};
        try {
          var stale = JSON.parse(localStorage.getItem("hm_ratings_cache_v2") || "{}");
          if (stale && stale.data) prev = stale.data;
        } catch (e2) {}
        var merged = {};
        Object.keys(ratingMap).forEach(function (k) { merged[k] = ratingMap[k]; });
        Object.keys(prev).forEach(function (k) {
          if (!merged[k]) merged[k] = prev[k];
        });
        localStorage.setItem(
          "hm_ratings_cache_v2",
          JSON.stringify({ at: Date.now(), data: merged })
        );
      } catch (e2) {}
    }
    return products.map(function (product) {
      var itemId = String(product?.id || "");
      var r = ratingMap[itemId];
      if (!r || !r.total)
        return Object.assign({}, product, {
          rating: 0,
          reviewCount: 0,
          ratingSource: "ratings",
          rating_source: "ratings",
          hasSupabaseRatings: true,
        });
      var avg = Number((r.sum / r.total).toFixed(1));
      return Object.assign({}, product, {
        rating: avg,
        reviewCount: r.total,
        ratingSource: "ratings",
        rating_source: "ratings",
        hasSupabaseRatings: true,
      });
    });
  } catch (e) {
    console.warn("ratings error", e);
    return markAsRatingsSource(products);
  }
}
function normalizeProducts(rows) {
  if (!Array.isArray(rows)) return [];
  return rows
    .filter(function (row) {
      return row && typeof row.id !== "undefined" && row.id !== null;
    })
    .map(function (row) {
      if (window.addProductToStore) window.addProductToStore(row);
      return row;
    });
}
function formatMoney(value) {
  return window.BudaStore
    ? window.BudaStore.formatMoney(value)
    : (Number(value) || 0).toFixed(2).replace(/\.00$/, "");
}
function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}
// Remote home configuration is editorial data. Some legacy rows contain the
// literal strings "undefined" or "null"; never surface those to shoppers or
// turn them into broken image requests.
function hmSafeText(value, fallback) {
  var text = String(value ?? "").trim();
  if (!text || /^(undefined|null|nan)$/i.test(text)) return fallback || "";
  return text;
}
function hmHasHomeVisualAsset(value) {
  return !!hmSafeText(value);
}
function getImage(product, width) {
  var candidates = window.BudaStore?.getProductImages
    ? window.BudaStore.getProductImages(product)
    : [product?.image || "assets/images/unnamed.png"];
  var primary = candidates[0] || "assets/images/unnamed.png";
  return getImagePathRaw(primary, width || 400);
}
function getImagePathRaw(path, width) {
  if (!hmHasHomeVisualAsset(path)) return "";
  if (width && window.BudaStore?.getResizedImageUrl) {
    return window.BudaStore.getResizedImageUrl(path, width) || path;
  }
  return window.BudaStore?.getImagePath
    ? window.BudaStore.getImagePath(path)
    : path;
}
function getGalleryImages(product) {
  var candidates = window.BudaStore?.getProductImages
    ? window.BudaStore.getProductImages(product)
    : [product?.image || "assets/images/unnamed.png"];
  return candidates.map(function (path) {
    return window.BudaStore?.getImagePath
      ? window.BudaStore.getImagePath(path)
      : path;
  });
}
function resolvePrice(product) {
  var supplierPrice = Number(product?.price) || 0;
  var sellingPrice = supplierPrice;
  if (window.PricingEngine && window.PricingEngine.tiersLoaded) {
    sellingPrice = window.PricingEngine.calculate(supplierPrice);
  }
  if (window.BudaStore?.resolveProductPrice) {
    var r = window.BudaStore.resolveProductPrice(product);
    var basePrice = r.currentPrice > 0 ? r.currentPrice : supplierPrice;
    var finalPrice = basePrice;
    if (window.PricingEngine && window.PricingEngine.tiersLoaded) {
      finalPrice = window.PricingEngine.calculate(basePrice);
    }
    var hasDiscount = r.hasDiscount || r.originalPrice > finalPrice;
    var origPrice =
      r.originalPrice > finalPrice
        ? r.originalPrice
        : hasDiscount
          ? finalPrice * 1.25
          : finalPrice;
    return {
      finalPrice: finalPrice,
      originalPrice: origPrice,
      hasDiscount: hasDiscount,
      discountPercent: hasDiscount
        ? Math.round(((origPrice - finalPrice) / origPrice) * 100)
        : 0,
    };
  }
  return {
    finalPrice: sellingPrice,
    originalPrice: sellingPrice,
    hasDiscount: false,
    discountPercent: 0,
  };
}
function resolveRating(product) {
  if (window.BudaStore?.resolveProductRating) {
    var r = window.BudaStore.resolveProductRating(product);
    return { rating: r.rating > 0 ? r.rating : 0, reviews: r.reviewCount };
  }
  return { rating: 0, reviews: 0 };
}
// ========== RATINGS FOR DISPLAYED PRODUCTS ONLY ==========
// First visits no longer annotate the whole catalog (that fired dozens of
// RPCs before any section painted). Cards render instantly using whatever
// the rating cache holds; a single small fetch then covers only the ids
// actually shown and patches the pills/rows in place.
var _hmRatingsCacheMem = null;
function hmRatingsCacheData() {
  try {
    if (!_hmRatingsCacheMem) {
      var p = JSON.parse(localStorage.getItem("hm_ratings_cache_v2") || "{}");
      _hmRatingsCacheMem = p && p.data ? { at: p.at, data: p.data } : { data: {} };
    }
    return _hmRatingsCacheMem.data;
  } catch (_e) { return {}; }
}
function applyRatingsFromCache(product) {
  if (!product || typeof product.id === "undefined" || product.hasSupabaseRatings) return;
  var r = hmRatingsCacheData()[String(product.id)];
  if (!r) return;
  if (r.total) {
    product.rating = Number((r.sum / r.total).toFixed(1));
    product.reviewCount = r.total;
  }
  product.ratingSource = "ratings";
  product.rating_source = "ratings";
  product.hasSupabaseRatings = true;
}
function _hmProductById(pid) {
  return window.BudaStore && window.BudaStore.getProductById ? window.BudaStore.getProductById(pid) : null;
}
function hmPatchRatingsDom(container, enrichedById) {
  if (!container) return;
  container.querySelectorAll(".noon-product-card").forEach(function (card) {
    var btn = card.querySelector("[data-view-product]");
    var pid = btn ? btn.getAttribute("data-view-product") : null;
    if (!pid) return;
    var p = (enrichedById && enrichedById[pid]) || _hmProductById(pid);
    if (!p) return;
    var pill = card.querySelector(".noon-rating-pill");
    if ((p.reviewCount || 0) > 0) {
      var html = '<span class="noon-rating-stars">\u2605</span> <span>' + Number(p.rating || 0).toFixed(1) + '</span> <span class="noon-rating-count">(' + p.reviewCount + ')</span>';
      if (pill) pill.innerHTML = html;
      else {
        var title = card.querySelector(".noon-title");
        if (title) {
          var np = document.createElement("div");
          np.className = "noon-rating-pill";
          np.innerHTML = html;
          title.insertAdjacentElement("afterend", np);
        }
      }
    } else if (pill) {
      pill.remove();
    }
  });
  container.querySelectorAll(".hm-shein-card").forEach(function (card) {
    var pid = card.getAttribute("data-view-product");
    if (!pid) return;
    var p = (enrichedById && enrichedById[pid]) || _hmProductById(pid);
    if (!p) return;
    var rEl = card.querySelector(".hm-shein-rating");
    if ((p.reviewCount || 0) > 0) {
      var html = '\u2605 ' + Number(p.rating || 0).toFixed(1) + ' <small>(' + p.reviewCount + ')</small>';
      if (rEl) rEl.innerHTML = html;
      else {
        var np = document.createElement("div");
        np.className = "hm-shein-rating";
        np.innerHTML = html;
        var info = card.querySelector(".hm-shein-card-info");
        if (info) {
          var price = card.querySelector(".hm-shein-price");
          if (price) price.insertAdjacentElement("afterend", np);
          else info.appendChild(np);
        }
      }
    } else if (rEl) {
      rEl.remove();
    }
  });
}
function hmEnsureDisplayedRatings(list, container) {
  if (!Array.isArray(list) || !list.length) return;
  var cache = hmRatingsCacheData();
  var missing = [];
  (list || []).forEach(function (p) {
    if (!p || typeof p.id === "undefined") return;
    if (p.hasSupabaseRatings) return;
    var r = cache[String(p.id)];
    if (!r || (!r.total && !r.checked)) missing.push(String(p.id));
  });
  if (!missing.length) return;
  annotateProductsWithSupabaseRatings(list).then(function (enriched) {
    _hmRatingsCacheMem = null;
    var byId = {};
    (enriched || []).forEach(function (p) { if (p && typeof p.id !== "undefined") byId[String(p.id)] = p; });
    hmPatchRatingsDom(container, byId);
  }).catch(function () {});
}
function shuffleProducts(products) {
  var items = [].concat(products);
  for (var i = items.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var tmp = items[i];
    items[i] = items[j];
    items[j] = tmp;
  }
  return items;
}
function pickRandomProducts(products, count, excludedIds) {
  var list = Array.isArray(products)
    ? products.filter(function (p) {
        return p && typeof p.id !== "undefined" && p.id !== null;
      })
    : [];
  if (!list.length) return [];
  var limit = Math.min(count, list.length);
  var excluded = new Set(
    (excludedIds || []).map(function (id) {
      return String(id);
    }),
  );
  var filtered = list.filter(function (p) {
    return !excluded.has(String(p.id));
  });
  return shuffleProducts(filtered.length >= limit ? filtered : list).slice(
    0,
    limit,
  );
}
function normalizeText(value) {
  return String(value || "")
    .trim()
    .toLowerCase();
}
function toProductTimestamp(product) {
  var raw =
    product?.created_at || product?.createdAt || product?.updated_at || "";
  var parsed = Date.parse(String(raw || ""));
  return Number.isFinite(parsed) ? parsed : 0;
}
function getProductSearchText(product) {
  var parts = [
    product.name,
    product.title,
    product.description,
    product.category,
    product.brand,
    product.type,
  ];
  if (Array.isArray(product.tags)) parts = parts.concat(product.tags);
  if (Array.isArray(product.categories))
    parts = parts.concat(product.categories);
  return normalizeText(parts.filter(Boolean).join(" "));
}
function filterProductsBySearchTerm(products, term) {
  var normalizedTerm = normalizeText(term || "");
  if (!normalizedTerm) return [].concat(products);
  return products.filter(function (p) {
    return getProductSearchText(p).includes(normalizedTerm);
  });
}
function filterProductsByCategoryCandidates(products, candidates) {
  var tokens = (candidates || [])
    .map(function (v) {
      return normalizeText(v);
    })
    .filter(Boolean);
  if (!tokens.length) return [];
  return products.filter(function (p) {
    var haystack = normalizeText(p?.category) + " " + normalizeText(p?.name);
    return tokens.some(function (t) {
      return haystack.includes(t);
    });
  });
}
// Category rails need a slightly smarter Arabic normalizer than the legacy
// filters: the catalog mixes ثلاجة/ثلاجه, أحذية/احذيه and similar spellings.
function hmNormalizeArabic(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/\s+/g, " ")
    .trim();
}
function hmIncludesAny(haystack, terms) {
  if (!terms || !terms.length) return false;
  var normalized = hmNormalizeArabic(haystack);
  if (!normalized) return false;
  return terms.some(function (term) {
    var needle = hmNormalizeArabic(term);
    return needle && normalized.indexOf(needle) !== -1;
  });
}
function hmProductMatchesRail(product, rail) {
  if (!product || !rail) return false;
  var name = hmNormalizeArabic(product.name || product.title || "");
  var category = hmNormalizeArabic(product.category || "");
  var brand = hmNormalizeArabic(product.brand || "");
  var haystack = name + " " + category + " " + brand;
  if (hmIncludesAny(haystack, rail.exclude)) return false;
  var categories = rail.categories || [];
  var keywordCategories = rail.keywordCategories || [];
  var keywords = rail.keywords || [];
  var directMatch = categories.length > 0 && hmIncludesAny(category, categories);
  var keywordCategoryMatch =
    keywordCategories.length > 0 && hmIncludesAny(category, keywordCategories);
  var keywordMatch = keywords.length > 0 && hmIncludesAny(name, keywords);
  if (rail.match === "any") {
    return directMatch || (keywordCategoryMatch && keywordMatch);
  }
  if (directMatch) return true;
  if (keywordCategoryMatch) return keywordMatch;
  if (!categories.length && !keywordCategories.length) return keywordMatch;
  return false;
}
function hmDedupeProducts(products) {
  var seen = {};
  return (products || []).filter(function (p) {
    if (!p || typeof p.id === "undefined" || p.id === null) return false;
    var key = hmNormalizeArabic(p.name || "") + "|" + hmNormalizeArabic(p.brand || "");
    if (seen[key]) return false;
    seen[key] = true;
    return true;
  });
}
function hmRailProducts(rail) {
  var matched = (HM.allProducts || []).filter(function (p) {
    return hmProductMatchesRail(p, rail);
  });
  matched = hmDedupeProducts(matched);
  matched.sort(function (a, b) {
    var ar = resolvePrice(a);
    var br = resolvePrice(b);
    var arating = resolveRating(a);
    var brating = resolveRating(b);
    return (
      (br.discountPercent || 0) - (ar.discountPercent || 0) ||
      (brating.reviews || 0) - (arating.reviews || 0) ||
      (brating.rating || 0) - (arating.rating || 0)
    );
  });
  return matched;
}
function selectTodayProducts(products, term) {
  var filtered = filterProductsBySearchTerm(products, term);
  if (!filtered.length) return [];
  var startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  var todayStartMs = startOfToday.getTime();
  var withTs = filtered
    .map(function (p) {
      return { product: p, timestamp: toProductTimestamp(p) };
    })
    .filter(function (e) {
      return e.timestamp > 0;
    });
  var todayProducts = withTs
    .filter(function (e) {
      return e.timestamp >= todayStartMs;
    })
    .sort(function (a, b) {
      return b.timestamp - a.timestamp;
    })
    .map(function (e) {
      return e.product;
    });
  if (todayProducts.length) return todayProducts.slice(0, TODAY_PRODUCTS_COUNT);
  if (withTs.length)
    return withTs
      .sort(function (a, b) {
        return b.timestamp - a.timestamp;
      })
      .slice(0, TODAY_PRODUCTS_COUNT)
      .map(function (e) {
        return e.product;
      });
  return filtered.slice(0, TODAY_PRODUCTS_COUNT);
}
function selectDailyProducts(products) {
  if (!products.length) return [];
  var limit = Math.min(DAILY_PRODUCTS_COUNT, products.length);
  var seed = Math.floor(Date.now() / 86400000);
  var picks = [];
  for (var i = 0; i < limit; i++)
    picks.push(products[(seed + i) % products.length]);
  return picks;
}
function isWishlistedProduct(productId) {
  return window.BudaStore?.isInWishlist
    ? window.BudaStore.isInWishlist(productId)
    : false;
}
function setWishlistButtonState(button, active) {
  if (!button) return;
  var icon = button.querySelector(".material-icons-outlined");
  button.classList.toggle("is-active", Boolean(active));
  button.setAttribute("aria-pressed", active ? "true" : "false");
  if (icon) icon.textContent = active ? "favorite" : "favorite_border";
}
function syncWishlistButtons(container) {
  (container || document)
    .querySelectorAll("[data-wishlist]")
    .forEach(function (button) {
      setWishlistButtonState(
        button,
        isWishlistedProduct(button.getAttribute("data-wishlist")),
      );
    });
}

// ========== FETCH DATA ==========
// Shared IndexedDB cache (same schema as supabase-client.js's fetchAllProducts)
// so the home page reuses the cross-page product cache instead of re-downloading
// the whole catalog on every visit.
const HOME_PRODUCTS_IDB_TTL_MS = 10 * 60 * 1000;
const HOME_PRODUCTS_IDB_DB = "buda_products_cache";
const HOME_PRODUCTS_IDB_STORE = "products";
// One bucket per country. A single shared key served the whole catalog to every
// market, so a Saudi visitor was handed the Egyptian cache entry.
function homeProductsIdbKey() {
  var cc = (window.TaagerIntegration?.getSelectedCountry?.() || {}).code || "";
  return "PRODUCTS:v2:" + (String(cc).toUpperCase() || "NONE");
}
function readHomeProductsIdbCache() {
  if (!window.indexedDB) return Promise.resolve(null);
  var key = homeProductsIdbKey();
  return new Promise(function (resolve) {
    var req;
    try {
      req = window.indexedDB.open(HOME_PRODUCTS_IDB_DB, 1);
    } catch (_e) {
      resolve(null);
      return;
    }
    req.onsuccess = function () {
      var db = req.result;
      try {
        var tx = db.transaction(HOME_PRODUCTS_IDB_STORE, "readonly");
        var g = tx.objectStore(HOME_PRODUCTS_IDB_STORE).get(key);
        g.onsuccess = function () {
          var entry = g.result;
          if (db && db.close) { try { db.close(); } catch (_c) {} }
          resolve(entry || null);
        };
        g.onerror = function () {
          if (db && db.close) { try { db.close(); } catch (_c) {} }
          resolve(null);
        };
      } catch (_e2) {
        if (db && db.close) { try { db.close(); } catch (_c) {} }
        resolve(null);
      }
    };
    req.onerror = function () {
      resolve(null);
    };
  });
}
function writeHomeProductsIdbCache(products) {
  if (!window.indexedDB || !Array.isArray(products) || !products.length)
    return Promise.resolve();
  var key = homeProductsIdbKey();
  return new Promise(function (resolve) {
    var req;
    try {
      req = window.indexedDB.open(HOME_PRODUCTS_IDB_DB, 1);
    } catch (_e) {
      resolve();
      return;
    }
    req.onupgradeneeded = function () {
      var db = req.result;
      if (!db.objectStoreNames.contains(HOME_PRODUCTS_IDB_STORE))
        db.createObjectStore(HOME_PRODUCTS_IDB_STORE);
    };
    req.onsuccess = function () {
      var db = req.result;
      try {
        var tx = db.transaction(HOME_PRODUCTS_IDB_STORE, "readwrite");
        tx.objectStore(HOME_PRODUCTS_IDB_STORE)
          .put({ t: Date.now(), products: products }, key);
        tx.oncomplete = function () { if (db && db.close) { try { db.close(); } catch (_c) {} } resolve(); };
        tx.onerror = function () { if (db && db.close) { try { db.close(); } catch (_c) {} } resolve(); };
        tx.onabort = function () { if (db && db.close) { try { db.close(); } catch (_c) {} } resolve(); };
      } catch (_e2) {
        if (db && db.close) { try { db.close(); } catch (_c) {} }
        resolve();
      }
    };
    req.onerror = function () {
      resolve();
    };
  });
}

async function fetchSupabaseProducts(filter) {
  if (isHomeSupabaseBackoffActive()) return [];
  var q = String(filter || "").trim().toLowerCase();
  var mapped = q ? ARABIC_CATEGORY_MAP[q] : null;
  var data = null;
  var isLocalDev =
    location.hostname === "localhost" || location.hostname === "127.0.0.1";
  var proxyLoaded = false;
  var leanSourced = false;

  // Warm-cache fast path: reuse the shared IndexedDB product cache
  // (10-minute TTL) so repeat visits render without a catalog download.
  if (!isLocalDev && !mapped) {
    try {
      var cachedEntry = await readHomeProductsIdbCache();
      if (
        cachedEntry &&
        cachedEntry.t &&
        Array.isArray(cachedEntry.products) &&
        cachedEntry.products.length &&
        Date.now() - Number(cachedEntry.t) < HOME_PRODUCTS_IDB_TTL_MS
      ) {
        data = cachedEntry.products;
      }
    } catch (_e0) {
      data = null;
    }
  }

  if (!data && !window.__productsProxyUnavailable && !isLocalDev) {
    try {
      var url = "/api/products";
      var params = [];
      if (mapped) params.push("filter=" + encodeURIComponent(mapped));
      else params.push("lean=1");
      var activeCountry = (window.TaagerIntegration?.getSelectedCountry?.() || {}).code;
      if (activeCountry) params.push("country=" + encodeURIComponent(activeCountry));
      url += "?" + params.join("&");
      var res = await fetch(url);
      if (res.ok) {
        var payload = await res.json();
        // An empty array is truthy, so assigning it straight to `data` used to
        // skip the Supabase fallback below and blank the whole home page.
        data = Array.isArray(payload) && payload.length ? payload : null;
        proxyLoaded = true;
        leanSourced = true;
      } else window.__productsProxyUnavailable = true;
    } catch (e) {
      window.__productsProxyUnavailable = true;
      console.warn("cache proxy failed, falling back:", e);
    }
  }
  if (!data) {
    var client = getSupabaseProductsClient();
    if (!client || typeof client.from !== "function") return [];
    try {
      if (
        !mapped &&
        typeof window.supabaseClient?.fetchAllProductsLean === "function"
      ) {
        data = await window.supabaseClient.fetchAllProductsLean();
        leanSourced = true;
      }
    } catch (e) {
      data = null;
    }
    if (!data) {
      try {
        if (typeof window.supabaseClient?.fetchAllProducts === "function") {
          data = await window.supabaseClient.fetchAllProducts();
        } else {
          var query = client.from("products").select("*");
          if (mapped) query = query.eq("category", mapped);
          var result = await query.order("created_at", { ascending: false });
          if (result.error) {
            if (isNetworkResolutionError(result.error)) markHomeSupabaseBackoff();
            console.warn("fetch error:", result.error);
            return [];
          }
          data = result.data;
        }
      } catch (e) {
        if (isNetworkResolutionError(e)) markHomeSupabaseBackoff();
        console.warn("fetch failed:", e);
        return [];
      }
    }
  }
  var matched = normalizeProducts(data);
  var needsRatings = !matched.length || !matched.some(function (p) { return p.hasSupabaseRatings; });
  // Lean rows carry no ratings yet; the renderers fetch them only for the
  // products actually displayed, so a brand-new visitor never waits for
  // (or fires) dozens of whole-catalog rating RPCs.
  var enriched = needsRatings && !leanSourced ? await annotateProductsWithSupabaseRatings(matched) : matched;
  if (proxyLoaded && !leanSourced && !q && enriched.length) {
    writeHomeProductsIdbCache([].concat(enriched)).catch(function () {});
  }
  if (window.addProductToStore)
    enriched.forEach(function (p) {
      window.addProductToStore(p);
    });
  if (window.TaagerIntegration) {
    var cc = (window.TaagerIntegration.getSelectedCountry() || {}).code;
    var tp = await window.TaagerIntegration.fetchTaagerProducts(cc);
    window.TaagerIntegration.mergeTaagerIntoStore(tp);
    enriched.push.apply(enriched, tp);
    // No "keep the unfiltered list when the filter comes up empty" escape
    // hatch: that fallback is what repopulated a Saudi page with the Egyptian
    // catalog. Strict filtering means a thin market simply renders thin.
    enriched = window.TaagerIntegration.filterByCountry(enriched, cc);
  }
  var currentCountry = (window.TaagerIntegration?.getSelectedCountry?.() || {}).code;
  enriched = filterProductsByCountry(enriched, currentCountry);
  if (q) return filterProductsBySearchTerm(enriched, q);
  return enriched;
}

// Filter products by country code (EG/SA)
function filterProductsByCountry(products, countryCode) {
  if (!Array.isArray(products)) return [];
  var cc = String(countryCode || "").toUpperCase();
  if (!cc) return [];
  if (window.TaagerIntegration && typeof window.TaagerIntegration.filterProductsByCountry === "function") {
    return window.TaagerIntegration.filterProductsByCountry(products, cc);
  }
  return products.filter(function(p) {
    var pCountry = (p?.country || p?.country_code || "").toUpperCase();
    var list = Array.isArray(p?.available_countries) ? p.available_countries : [];
    if (list.length) {
      return list.some(function (entry) {
        return String(entry || "").toUpperCase() === cc;
      });
    }
    if (!pCountry) {
      // Untagged Jumia rows are Egyptian (the scraper targets jumia.com.eg).
      var isJumia =
        String((p && p.source) || "").toLowerCase() === "jumia" ||
        /^jumia(?:$|[\W_0-9])/i.test(String((p && p.id) || ""));
      return isJumia && cc === "EG";
    }
    return pCountry === cc;
  });
}
function getLocalProducts() {
  var cc = (window.TaagerIntegration?.getSelectedCountry?.() || {}).code;
  return window.BudaStore?.getAllProducts
    ? normalizeProducts(
        Object.values(window.BudaStore.getAllProducts()).filter(Boolean).filter(function(p) {
          if (window.TaagerIntegration && typeof window.TaagerIntegration.matchesCountry === "function") {
            return window.TaagerIntegration.matchesCountry(p, cc);
          }
          return filterProductsByCountry([p], cc).length > 0;
        })
      )
    : [];
}
function invalidateHomeProductsSourceCache() {
  homeSourceCache = [];
  homeSourceCacheCountry = "";
  homeSourceCacheTimestamp = 0;
}
async function getHomeSourceProducts(options) {
  var forceRefresh = Boolean(options?.forceRefresh);
  var now = Date.now();
  var country = (window.TaagerIntegration?.getSelectedCountry?.() || {}).code || "";
  // The memo below is only valid for the country it was built from; switching
  // markets has to force a rebuild or the previous country's products return.
  if (
    !forceRefresh &&
    homeSourceCache.length &&
    homeSourceCacheCountry === country &&
    now - homeSourceCacheTimestamp < HOME_PRODUCTS_SOURCE_CACHE_MS
  )
    return [].concat(homeSourceCache);
  var products = await fetchSupabaseProducts("");
  if (!products.length) products = getLocalProducts();
  // Filter products by current country
  products = filterProductsByCountry(products, country);
  // Enrich products with originalPrice from store database
  var _storeAll = window.BudaStore?.getAllProducts ? window.BudaStore.getAllProducts() : {};
  products = products.map(function(p) {
    var _sp = _storeAll[p.id];
    if (_sp && (_sp.originalPrice > (Number(p.price) || 0))) {
      if (!p.originalPrice || Number(p.originalPrice) <= Number(p.price)) {
        p.originalPrice = _sp.originalPrice;
      }
    }
    return p;
  });
  homeSourceCache = normalizeProducts(products);
  homeSourceCacheCountry = country;
  homeSourceCacheTimestamp = now;
  return [].concat(homeSourceCache);
}

// ========== REAL TRUST BADGES (same logic as PDP delivery-card) ==========
function buildProductBadges(raw) {
  raw = raw || {};
  var ret = raw.return_allowed;
  var canReturn = ret === true || ret === "true" || ret === 1 || ret === "1";
  var declaredReturn = ret !== undefined && ret !== null && ret !== "";
  var warranty = raw.warranty ? String(raw.warranty).trim() : "";
  var warrantyLabel = warranty
    ? warranty.indexOf("ضمان") === 0
      ? warranty
      : "ضمان " + warranty
    : "ضمان لمدة عام";
  var freeShip = !!(raw.free_shipping || raw.freeShipping);
  return [
    {
      icon: "local_shipping",
      label: freeShip ? "توصيل مجاني خلال 2-5 أيام" : "توصيل سريع خلال 2-5 أيام",
    },
    { icon: "verified", label: warrantyLabel },
    {
      icon: declaredReturn && !canReturn ? "block" : "published_with_changes",
      label:
        canReturn || !declaredReturn
          ? "إرجاع مجاني 14 يوم"
          : "لا يمكن إرجاع هذا المنتج",
    },
    { icon: "storefront", label: "استلام من نقاط BudoQ" },
  ];
}

// ========== ROTATING TRUST BADGES (like the search rotator) ==========
var _noonBadgeTimer = null;
function startNoonBadgeRotator() {
  if (_noonBadgeTimer) return;
  if (
    typeof window.matchMedia === "function" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  _noonBadgeTimer = window.setInterval(function () {
    var strips = document.querySelectorAll(".noon-badges");
    strips.forEach(function (strip) {
      var track = strip.querySelector(".noon-badge-track");
      if (!track || track.children.length < 2) return;
      var cur = (Number(strip.getAttribute("data-badge-idx")) || 0) + 1;
      if (cur >= track.children.length) cur = 0;
      strip.setAttribute("data-badge-idx", String(cur));
      var itemH = track.children[0].offsetHeight || 18;
      track.style.transform = "translateY(-" + cur * itemH + "px)";
    });
  }, 2600);
}

// ========== BUILD PRODUCT CARD ==========
// ========== VARIANT SWATCHES (color dots on the card image) ==========
// Taager products have no colors column — variants are sibling rows
// sharing the same raw_data.productId (same logic as PDP buildVariants).
var _variantCache = {};
var VARIANT_HEX = {
  "ابيض": "#ffffff", "white": "#ffffff", "شفاف": "#e2e8f0",
  "اسود": "#111111", "black": "#111111",
  "احمر": "#e11d48", "red": "#e11d48",
  "ازرق": "#2563eb", "blue": "#2563eb", "كحلي": "#0f2a5c", "navy": "#0f2a5c", "سماوي": "#7dd3fc", "اجل": "#1e90ff",
  "اخضر": "#16a34a", "green": "#16a34a", "زيتي": "#556b2f", "تركواز": "#14b8a6", "فيروزي": "#14b8a6",
  "اصفر": "#facc15", "yellow": "#facc15", "ذهبي": "#d4af37", "gold": "#d4af37", "دهبي": "#d4af37",
  "بني": "#7c4a21", "brown": "#7c4a21", "عنابي": "#7b1e3b", "نبيتي": "#7b1e3b", "خمري": "#7b1e3b",
  "رمادي": "#9ca3af", "رمادى": "#9ca3af", "gray": "#9ca3af", "grey": "#9ca3af", "فضي": "#c0c0c0", "silver": "#c0c0c0", "فضى": "#c0c0c0",
  "وردي": "#ec4899", "زهري": "#ec4899", "pink": "#ec4899", "فوشيا": "#d946ef",
  "بيج": "#e8d8bf", "beige": "#e8d8bf", "كراميل": "#b5713a", "كاكاو": "#4e342e",
  "بنفسجي": "#7c3aed", "purple": "#7c3aed", "موف": "#a78bfa", "لافندر": "#b4a7d6",
  "برتقالي": "#f97316", "orange": "#f97316"
};
function _normColorKey(s) {
  return String(s || "").toLowerCase()
    .replace(/[أإآ]/g, "ا").replace(/ى/g, "ي").replace(/ة/g, "ه")
    .replace(/\s+/g, " ").trim();
}
function colorNameToHex(v) {
  var raw = String(v || "").trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(raw)) return raw;
  var s = _normColorKey(raw);
  if (VARIANT_HEX[s]) return VARIANT_HEX[s];
  for (var k in VARIANT_HEX) { if (_normColorKey(k) === s) return VARIANT_HEX[k]; }
  for (var k2 in VARIANT_HEX) { if (s && s.indexOf(_normColorKey(k2)) !== -1) return VARIANT_HEX[k2]; }
  return "#cbd5e1";
}
function getProductVariants(p) {
  if (!p || !p.id) return [];
  if (_variantCache[p.id]) return _variantCache[p.id];
  var vals = [];
  var direct = p.colors || p.color_options || p.variants || p.options || p.variant_options;
  if (Array.isArray(direct) && direct.length) {
    vals = direct.map(function (o) { return typeof o === "string" ? o : (o && (o.label || o.name || o.value)) || ""; });
  } else if (p.source === "taager") {
    var selfVal = "";
    try {
      var pr = typeof p.raw_data === "string" ? JSON.parse(p.raw_data) : p.raw_data;
      var pa = pr && pr.attributes && pr.attributes[0];
      selfVal = (pa && pa.value) || "";
      var pid = String((pr && (pr.productId || pr.product_id)) || "");
      if (pid) {
        var pool = window.BudaStore && window.BudaStore.getAllProducts ? Object.values(window.BudaStore.getAllProducts() || {}) : [];
        var name = String(p.name || "").trim().toLowerCase();
        for (var i = 0; i < pool.length; i++) {
          var x = pool[i];
          if (!x || x.id === p.id || x.source !== "taager") continue;
          var match = false, xval = "";
          try {
            var xp = typeof x.raw_data === "string" ? JSON.parse(x.raw_data) : x.raw_data;
            if (!xp) continue;
            xpid = String((xp && (xp.productId || xp.product_id)) || "");
            var xa = xp.attributes && xp.attributes[0];
            xval = (xa && xa.value) || "";
            match = xpid ? xpid === pid : (name.length > 3 && x.name && String(x.name).trim().toLowerCase() === name);
          } catch (e2) { match = false; }
          if (match && xval) vals.push(xval);
        }
      }
    } catch (e) {}
    if (selfVal) vals.unshift(selfVal);
  }
  vals = vals.filter(Boolean);
  _variantCache[p.id] = vals;
  return vals;
}

function buildProductCard(product) {
  var rp = resolvePrice(product);
  if (!rp.hasDiscount) {
    var _rawOrig = Number(product.originalPrice || product.old_price || product.price_before_discount || 0);
    if (_rawOrig > 0 && _rawOrig > rp.finalPrice) {
      rp = {
        finalPrice: rp.finalPrice,
        originalPrice: _rawOrig,
        hasDiscount: true,
        discountPercent: Math.round(((_rawOrig - rp.finalPrice) / _rawOrig) * 100),
      };
    }
  }
  var rr = resolveRating(product);
  var images = getGalleryImages(product);
  var id = String(product.id);
  var isWish = isWishlistedProduct(id);
  var fb = window.BudaStore?.getImagePath
    ? window.BudaStore.getImagePath(
        window.BudaStore.DEFAULT_PRODUCT_IMAGE || "assets/images/unnamed.png",
      )
    : "../assets/images/unnamed.png";
  // Single, compressed image per card. Rendering every gallery photo made
  // each section fetch several full-size originals at once — that stalls the
  // page. The first image is resized to a small width via the /api/img CDN.
  var imgs =
    '<img class="noon-gallery-img active" src="' +
    (images[0] ? getImagePathRaw(images[0], 400) : fb) +
    '" alt="' +
    escapeHtml(product.name || "منتج") +
    '" loading="lazy" decoding="async" onerror="this.onerror=null;this.src=\'' +
    fb +
    "'\" />";
  var dots = "",
    counter = "";
  var sellerName = product.seller || product.brand || "";
  var instMonths = Math.min(24, Math.max(3, Number(product.installment_months) || 3));
  var isOfficial = product.official_store || product.is_official || false;
  var variantCount = getProductVariants(product).length;
  return (
    '<article class="noon-product-card">' +
    '<div class="noon-product-media-wrap">' +
    (rp.hasDiscount && rp.discountPercent > 10
      ? '<span class="buda-badge">-' + rp.discountPercent + '%</span>'
      : "") +
    (isOfficial
      ? '<span class="buda-badge-official">المتجر الرسمي</span>'
      : "") +
    '<button class="icon-btn noon-wishlist-btn ' +
    (isWish ? "is-active" : "") +
    '" data-wishlist="' +
    id +
    '" aria-label="إضافة إلى المفضلة" aria-pressed="' +
    (isWish ? "true" : "false") +
    '">' +
    '<span class="material-icons-outlined" style="font-size:18px;">' +
    (isWish ? "favorite" : "favorite_border") +
    "</span></button>" +
    '<button class="noon-product-media" data-view-product="' + id +
    '" aria-label="عرض المنتج">' +
    '<div class="buda-pulse-dot" data-pulse-dot="' + id + '"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div>' +
    imgs +
    (dots ? '<span class="noon-img-dots">' + dots + "</span>" : "") +
    (counter) +
    "</button>" +
    "" +
    '<button class="noon-add-square" data-add-to-cart="' +
    id +
    '" aria-label="إضافة إلى السلة">+</button>' +
    (variantCount > 1
      ? '<span class="noon-variants-badge" title="متوفر بأكثر من لون ونوع"><span class="material-icons-outlined" aria-hidden="true">palette</span><span class="noon-variants-count">' + variantCount + '</span></span>'
      : "") +
    '</div>' +
    '<div class="noon-product-body">' +
    '<h4 class="noon-title">' +
    escapeHtml(product.name || "منتج") +
    "</h4>" +
    (sellerName ? '<div class="noon-seller">' + escapeHtml(sellerName) + "</div>" : "") +
    '<div class="budoq-select-mark"><span class="material-icons-outlined" aria-hidden="true">verified</span><span>اختيار بودوكيو</span></div>' +
    (rr.reviews > 0
      ? '<div class="noon-rating-pill"><span class="noon-rating-stars">★</span> <span>' +
        rr.rating.toFixed(1) +
        '</span> <span class="noon-rating-count">(' +
        rr.reviews +
        ")</span></div>"
      : "") +
    '<div class="noon-price-line">' +
    '<span class="noon-price">' +
    formatMoney(rp.finalPrice) +
    "</span>" +
    (rp.hasDiscount
      ? '<span class="noon-price-compare"><span class="noon-old-price">' +
        formatMoney(rp.originalPrice) +
        '</span><span class="noon-discount-pill">' +
        rp.discountPercent +
        "%</span></span>"
      : "") +
    "</div>" +
    '<div class="noon-installment" data-months="' +
    instMonths +
    '"><span class="material-icons-outlined">bolt</span><span class="noon-install-text">' +
    formatMoney(rp.finalPrice / instMonths) +
    " / شهر</span></div>" +
    '<div class="noon-badges"><div class="noon-badge-track">' +
    buildProductBadges(product)
      .map(function (b2) {
        return (
          '<div class="noon-badge-item"><span class="material-icons-outlined">' +
          b2.icon +
          "</span><span>" +
          b2.label +
          "</span></div>"
        );
      })
      .join("") +
    "</div></div>" +
    "</div></article>"
  );
}

// ========== RE-RENDER PRICES AFTER TIERS LOAD ==========
document.addEventListener("boda:pricing-updated", function () {
  var cards = document.querySelectorAll(".noon-product-card");
  cards.forEach(function (card) {
    var pid = card.querySelector("[data-view-product]")?.getAttribute("data-view-product");
    if (!pid) return;
    var product = window.BudaStore?.getProductById
      ? window.BudaStore.getProductById(pid)
      : null;
    if (!product) return;
    var rp = resolvePrice(product);
    var priceEl = card.querySelector(".noon-price");
    var oldPriceEl = card.querySelector(".noon-old-price");
    var discountEl = card.querySelector(".noon-discount-pill");
    var installmentEl = card.querySelector(".noon-installment");
    if (priceEl) priceEl.textContent = formatMoney(rp.finalPrice);
    if (oldPriceEl) oldPriceEl.textContent = rp.hasDiscount ? formatMoney(rp.originalPrice) : "";
    if (discountEl) discountEl.textContent = rp.hasDiscount ? rp.discountPercent + "%" : "";
    if (installmentEl) {
      var months = Number(installmentEl.getAttribute("data-months")) || 3;
      var instTextEl = installmentEl.querySelector(".noon-install-text");
      if (instTextEl) instTextEl.textContent = formatMoney(rp.finalPrice / months) + " / شهر";
    }
  });
});
function navigateToProduct(pid) {
  if (!pid) return;
  var selected = window.BudaStore?.getProductById
    ? window.BudaStore.getProductById(pid)
    : null;
  if (selected) {
    try {
      sessionStorage.setItem(
        "selectedProduct",
        encodeURIComponent(JSON.stringify(selected)),
      );
    } catch {}
  }
  window.location.href = "product.html?id=" + encodeURIComponent(pid);
}

function openGalleryViewer(productId, startIndex) {
  var p = window.BudaStore?.getProductById
    ? window.BudaStore.getProductById(productId)
    : null;
  if (!p) return;
  var images = window.BudaStore?.getProductImages
    ? window.BudaStore.getProductImages(p)
    : [];
  if (images.length < 2) return;
  var current = Math.max(0, Math.min(startIndex || 0, images.length - 1));

  var overlay = document.createElement("div");
  overlay.className = "noon-gallery-overlay";
  overlay.innerHTML =
    '<div class="noon-gallery-overlay-inner">' +
    '<button class="noon-gallery-overlay-close" aria-label="إغلاق">&times;</button>' +
    '<div class="noon-gallery-overlay-main">' +
    '<button class="noon-gallery-overlay-arrow noon-gallery-overlay-prev" aria-label="السابق"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg></button>' +
    '<div class="noon-gallery-overlay-image-wrap">' +
    images.map(function(src, i) {
      return '<img src="' + src + '" alt="" class="noon-gallery-overlay-img' + (i === current ? ' active' : '') + '" data-index="' + i + '" />';
    }).join("") +
    '</div>' +
    '<button class="noon-gallery-overlay-arrow noon-gallery-overlay-next" aria-label="التالي"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg></button>' +
    '</div>' +
    '<div class="noon-gallery-overlay-bottom">' +
    '<div class="noon-gallery-overlay-dots">' +
    images.map(function(_, i) {
      return '<span' + (i === current ? ' class="active"' : '') + ' data-index="' + i + '"></span>';
    }).join("") +
    '</div>' +
    '<div class="noon-gallery-overlay-counter"><span class="noon-gv-current">' + (current + 1) + '</span>/<span class="noon-gv-total">' + images.length + '</span></div>' +
    '</div></div>';

  document.body.appendChild(overlay);

  function updateGallery(idx) {
    if (idx < 0) idx = images.length - 1;
    if (idx >= images.length) idx = 0;
    current = idx;
    overlay.querySelectorAll(".noon-gallery-overlay-img").forEach(function(img, i) {
      img.classList.toggle("active", i === current);
    });
    overlay.querySelectorAll(".noon-gallery-overlay-dots span").forEach(function(s, i) {
      s.classList.toggle("active", i === current);
    });
    var counterEl = overlay.querySelector(".noon-gv-current");
    if (counterEl) counterEl.textContent = current + 1;
  }

  overlay.querySelector(".noon-gallery-overlay-close").addEventListener("click", function() {
    overlay.remove();
  });
  overlay.addEventListener("click", function(e) {
    if (e.target === overlay) overlay.remove();
  });
  overlay.querySelector(".noon-gallery-overlay-prev").addEventListener("click", function() {
    updateGallery(current - 1);
  });
  overlay.querySelector(".noon-gallery-overlay-next").addEventListener("click", function() {
    updateGallery(current + 1);
  });
  overlay.querySelectorAll(".noon-gallery-overlay-dots span").forEach(function(s) {
    s.addEventListener("click", function() {
      var idx = parseInt(s.getAttribute("data-index"), 10);
      if (!isNaN(idx)) updateGallery(idx);
    });
  });
  document.addEventListener("keydown", function keyHandler(e) {
    if (!document.body.contains(overlay)) {
      document.removeEventListener("keydown", keyHandler);
      return;
    }
    if (e.key === "Escape") overlay.remove();
    if (e.key === "ArrowLeft") updateGallery(current - 1);
    if (e.key === "ArrowRight") updateGallery(current + 1);
  });
}

function updateCardCounter(wrap) {
  var counter = wrap && wrap.querySelector(".noon-img-counter .noon-img-current");
  if (!counter) return;
  var imgs = wrap.querySelectorAll(".noon-gallery-img");
  var active = -1;
  imgs.forEach(function(img, i) { if (img.classList.contains("active")) active = i; });
  if (active >= 0) counter.textContent = active + 1;
}

function attachProductCardEvents(container) {
  container.querySelectorAll("[data-add-to-cart]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      e.stopPropagation();
      var pid = b.getAttribute("data-add-to-cart");
      if (!window.BudaStore) return;
      var p = window.BudaStore.getProductById(pid);
      if (!p) return;
      window.BudaStore.addToCart(p, 1);
      window.BudaStore.updateCartCount();
      if (window.BudaUI) window.BudaUI.refreshShell();
    });
  });
  container.querySelectorAll("[data-view-product]").forEach(function (b) {
    b.addEventListener("click", function (e) {
      if (e.target.closest(".noon-img-dots")) return;
      e.stopPropagation();
      var pid = b.getAttribute("data-view-product");
      navigateToProduct(pid);
    });
  });
  container.querySelectorAll(".noon-product-card").forEach(function (card) {
    card.addEventListener("click", function (e) {
      var target = e.target;
      if (
        target.closest("[data-add-to-cart]") ||
        target.closest("[data-wishlist]") ||
        target.closest(".noon-img-dots") ||
        target.closest("[data-view-product]")
      )
        return;
      var pid = card.querySelector("[data-view-product]")
        ?.getAttribute("data-view-product");
      navigateToProduct(pid);
    });
  });
  container.querySelectorAll("[data-wishlist]").forEach(function (b) {
    b.addEventListener("click", function () {
      var pid = b.getAttribute("data-wishlist");
      if (!window.BudaStore) return;
      setWishlistButtonState(b, window.BudaStore.toggleWishlist(pid));
    });
  });
  container.addEventListener("click", function (e) {
    var dot = e.target.closest(".noon-img-dots span");
    if (!dot) return;
    e.preventDefault();
    e.stopPropagation();
    var dots = dot.parentNode;
    var imgs = dots.parentNode.querySelectorAll(".noon-gallery-img");
    var idx = parseInt(dot.getAttribute("data-index"), 10);
    if (isNaN(idx)) return;
    dots.querySelectorAll("span").forEach(function (s) {
      s.classList.remove("active");
    });
    imgs.forEach(function (img) {
      img.classList.remove("active");
    });
    if (imgs[idx]) imgs[idx].classList.add("active");
    if (dots.children[idx]) dots.children[idx].classList.add("active");
    updateCardCounter(wrap = dots.parentNode.closest(".noon-product-media-wrap") || dots.parentNode);
  });
  // ---- Noon-style gallery arrows ----
  container.addEventListener("click", function (e) {
    var btn = e.target.closest(".noon-gallery-arrow-prev, .noon-gallery-arrow-next");
    if (!btn) return;
    e.preventDefault();
    e.stopPropagation();
    var wrap = btn.closest(".noon-product-media-wrap");
    if (!wrap) return;
    var imgs = wrap.querySelectorAll(".noon-gallery-img");
    if (imgs.length < 2) return;
    var currentIdx = -1;
    imgs.forEach(function (img, i) {
      if (img.classList.contains("active")) currentIdx = i;
    });
    var nextIdx;
    if (btn.classList.contains("noon-gallery-arrow-next")) {
      nextIdx = currentIdx + 1 >= imgs.length ? 0 : currentIdx + 1;
    } else {
      nextIdx = currentIdx - 1 < 0 ? imgs.length - 1 : currentIdx - 1;
    }
    imgs.forEach(function (img) { img.classList.remove("active"); });
    if (imgs[nextIdx]) imgs[nextIdx].classList.add("active");
    var dots = wrap.querySelector(".noon-img-dots");
    if (dots) {
      var spans = dots.querySelectorAll("span");
      spans.forEach(function (s) { s.classList.remove("active"); });
      if (spans[nextIdx]) spans[nextIdx].classList.add("active");
    }
    updateCardCounter(wrap);
  });
  // ---- Noon-style hover auto-play & mobile swipe ----
  container.querySelectorAll(".noon-product-media-wrap").forEach(function (wrap) {
    var imgs = wrap.querySelectorAll(".noon-gallery-img");
    if (imgs.length < 2) return;
    var timer = null;
    var touchStartX = 0;
    var touchEndX = 0;
    function goTo(idx) {
      imgs.forEach(function (img) { img.classList.remove("active"); });
      if (imgs[idx]) imgs[idx].classList.add("active");
      var dots = wrap.querySelector(".noon-img-dots");
      if (dots) {
        var spans = dots.querySelectorAll("span");
        spans.forEach(function (s) { s.classList.remove("active"); });
        if (spans[idx]) spans[idx].classList.add("active");
      }
      updateCardCounter(wrap);
    }
    function nextImage() {
      var active = -1;
      imgs.forEach(function (img, i) { if (img.classList.contains("active")) active = i; });
      goTo(active + 1 >= imgs.length ? 0 : active + 1);
    }
    function resetToFirst() {
      if (timer) { clearInterval(timer); timer = null; }
      goTo(0);
    }
    wrap.addEventListener("mouseenter", function () {
      if (timer) { clearInterval(timer); timer = null; }
      timer = setInterval(nextImage, 1000);
    });
    wrap.addEventListener("mouseleave", function () {
      if (timer) { clearInterval(timer); timer = null; }
      goTo(0);
    });
    // Mobile swipe
    wrap.addEventListener("touchstart", function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    wrap.addEventListener("touchend", function (e) {
      touchEndX = e.changedTouches[0].screenX;
      var diff = touchStartX - touchEndX;
      var active = -1;
      imgs.forEach(function (img, i) { if (img.classList.contains("active")) active = i; });
      if (Math.abs(diff) > 30) {
        if (diff > 0) {
          goTo(active + 1 >= imgs.length ? 0 : active + 1);
        } else {
          goTo(active - 1 < 0 ? imgs.length - 1 : active - 1);
        }
      }
    }, { passive: true });
  });
  syncWishlistButtons(container);
}

// ========== SECTION RENDERER ==========
var HM = {};
HM.contentEl = null;
HM.allProducts = [];
HM.taagerOnly = [];
HM.sectionData = {}; // stores rendered data for each section id

// Banner size mapping
HM.bannerClass = function (size) {
  var map = {
    wide: "hm-banner-wide",
    half: "hm-banner-half",
    third: "hm-banner-third",
    small: "hm-banner-small",
    large: "hm-banner-large",
  };
  return map[size] || "hm-banner-half";
};

// Enable drag scroll on carousel
HM.enableCarouselDrag = function (container) {
  var dragData = { isDown: false, moved: false };
  var startX = 0,
    scrollLeft = 0;
  container.addEventListener("mousedown", function (e) {
    dragData.isDown = true;
    dragData.moved = false;
    container.classList.add("dragging");
    startX = e.pageX - container.offsetLeft;
    scrollLeft = container.scrollLeft;
  });
  container.addEventListener("mouseleave", function () {
    dragData.isDown = false;
    container.classList.remove("dragging");
  });
  container.addEventListener("mouseup", function () {
    dragData.isDown = false;
    container.classList.remove("dragging");
  });
  container.addEventListener("mousemove", function (e) {
    if (!dragData.isDown) return;
    e.preventDefault();
    var walk = (e.pageX - container.offsetLeft - startX) * 1.5;
    container.scrollLeft = scrollLeft - walk;
    if (Math.abs(walk) > 5) dragData.moved = true;
  });
  // Nav buttons
  var wrap = container.closest(".hm-carousel-wrap");
  if (!wrap) return;
  var prev = wrap.querySelector(".hm-carousel-nav.prev");
  var next = wrap.querySelector(".hm-carousel-nav.next");
  if (!prev || !next) return;
  function update() {
    prev.classList.toggle("visible", container.scrollLeft > 2);
    next.classList.toggle(
      "visible",
      container.scrollLeft < container.scrollWidth - container.clientWidth - 2,
    );
  }
  container.addEventListener("scroll", update);
  setTimeout(update, 100);
  function scrollByCard(dir) {
    var cards = container.querySelectorAll(".noon-product-card");
    if (!cards.length) return;
    container.scrollBy({
      left: dir * (cards[0].offsetWidth + 10),
      behavior: "smooth",
    });
  }
  prev.addEventListener("click", function () {
    scrollByCard(-1);
  });
  next.addEventListener("click", function () {
    scrollByCard(1);
  });
};

// Render a product carousel section — capped at 10 products per section so
// the home page stays light (each card now shows a single image too).
HM.renderProductCarousel = function (section, products) {
  if (!window.BudaStore || !HM.contentEl) return null;
  var list = normalizeProducts(products || []).slice(0, 10);
  var id = section.id || "hm-section-" + Math.random().toString(36).slice(2);
  var html =
    '<section class="hm-section hm-fade" id="sec-' +
    id +
    '">' +
    '<div class="hm-section-head">' +
    "<h2>" +
    escapeHtml(section.title || "") +
    "</h2>" +
    (section.viewAll
      ? '<a href="' + escapeHtml(section.viewAll) + '">عرض الكل</a>'
      : "") +
    "</div>" +
    '<div class="hm-section-body">' +
    '<div class="hm-carousel-wrap">' +
    '<button class="hm-carousel-nav prev" type="button" aria-label="السابق"><span class="material-icons-outlined">chevron_left</span></button>' +
    '<div class="hm-carousel" id="' +
    id +
    '"></div>' +
    '<button class="hm-carousel-nav next" type="button" aria-label="التالي"><span class="material-icons-outlined">chevron_right</span></button>' +
    "</div></div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var sectionEl = temp.firstElementChild;
  HM.contentEl.appendChild(sectionEl);
  var container = sectionEl.querySelector(".hm-carousel");
  if (!container) return null;
  if (!list.length) {
    sectionEl.style.display = "none";
    return null;
  }
  list.forEach(applyRatingsFromCache);
  container.innerHTML = list
    .map(function (p) {
      return buildProductCard(p);
    })
    .join("");
  attachProductCardEvents(container);
  HM.enableCarouselDrag(container);
  hmEnsureDisplayedRatings(list, sectionEl);
  return container;
};

// Noon-style category rail: large tinted header, one strong accent colour per
// category, and the same performant product carousel used elsewhere.
HM.renderCategoryRail = function (section) {
  if (!window.BudaStore || !HM.contentEl) return null;
  var rail =
    HOME_CONFIG.categoryRails && HOME_CONFIG.categoryRails[section.railKey];
  if (!rail) return null;
  var list = hmRailProducts(rail).slice(
    0,
    Number(section.limit) || Number(rail.limit) || 10,
  );
  if (!list.length) return null;
  var id = section.id || "hm-rail-" + section.railKey;
  var viewAll = section.viewAll || rail.viewAll || "";
  var title = section.title || rail.title || "";
  var subtitle = section.subtitle || rail.subtitle || "";
  var icon = section.icon || rail.icon || "local_offer";
  var accent = section.accent || rail.accent || "#7c3aed";
  var ink = section.ink || rail.ink || "#1e1b4b";
  var soft = section.soft || rail.soft || "#ede9fe";
  var softer = section.softer || rail.softer || "#f5f3ff";
  var style =
    "--rail-accent:" +
    accent +
    ";--rail-ink:" +
    ink +
    ";--rail-soft:" +
    soft +
    ";--rail-softer:" +
    softer +
    ";";
  var html =
    '<section class="hm-section hm-cat-rail hm-fade" id="sec-' +
    escapeHtml(id) +
    '" style="' +
    escapeHtml(style) +
    '">' +
    '<div class="hm-cat-rail-head">' +
    '<div class="hm-cat-rail-heading">' +
    '<span class="hm-cat-rail-icon material-icons-outlined" aria-hidden="true">' +
    escapeHtml(icon) +
    "</span>" +
    '<div class="hm-cat-rail-copy">' +
    '<h2 class="hm-cat-rail-title">' +
    escapeHtml(title) +
    "</h2>" +
    (subtitle
      ? '<p class="hm-cat-rail-sub">' + escapeHtml(subtitle) + "</p>"
      : "") +
    "</div></div>" +
    (viewAll
      ? '<a class="hm-cat-rail-viewall" href="' +
        escapeHtml(viewAll) +
        '">عرض الكل <span class="material-icons-outlined">chevron_left</span></a>'
      : "") +
    "</div>" +
    '<div class="hm-cat-rail-body">' +
    '<div class="hm-carousel-wrap">' +
    '<button class="hm-carousel-nav prev" type="button" aria-label="السابق"><span class="material-icons-outlined">chevron_right</span></button>' +
    '<div class="hm-carousel" id="' +
    escapeHtml(id) +
    '"></div>' +
    '<button class="hm-carousel-nav next" type="button" aria-label="التالي"><span class="material-icons-outlined">chevron_left</span></button>' +
    "</div></div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var sectionEl = temp.firstElementChild;
  HM.contentEl.appendChild(sectionEl);
  var container = sectionEl.querySelector(".hm-carousel");
  if (!container) return null;
  list.forEach(applyRatingsFromCache);
  container.innerHTML = list
    .map(function (p) {
      return buildProductCard(p);
    })
    .join("");
  attachProductCardEvents(container);
  HM.enableCarouselDrag(container);
  hmEnsureDisplayedRatings(list, sectionEl);
  return container;
};

// "برنداتك المميزة" — clean brand tiles (Noon/Amazon-style), no promo CTA clutter.
HM.renderFeaturedBrands = function (section) {
  if (!HM.contentEl) return null;
  var brands = HOME_CONFIG.brands || [];
  if (!brands.length) return null;
  var products = HM.allProducts || [];
  var brandStats = {};
  products.forEach(function (p) {
    var key = hmNormalizeArabic(p.brand || "");
    if (!key) return;
    if (!brandStats[key]) brandStats[key] = { count: 0 };
    brandStats[key].count++;
  });
  function statFor(brand) {
    return brandStats[hmNormalizeArabic(brand.key || brand.name)] || null;
  }
  var items = brands
    .map(function (brand) {
      var stat = statFor(brand);
      return stat && stat.count ? { brand: brand, count: stat.count } : null;
    })
    .filter(Boolean)
    .sort(function (a, b) { return b.count - a.count; })
    .slice(0, 12);
  if (!items.length) {
    // fallback: show configured brands even if counts missing
    items = brands.slice(0, 12).map(function (brand) {
      var stat = statFor(brand);
      return { brand: brand, count: stat ? stat.count : 0 };
    });
  }
  if (!items.length) return null;
  function brandHref(brand) {
    return brand.link || "products.html?brand=" + encodeURIComponent(brand.key || brand.name);
  }
  var html =
    '<section class="hm-section hm-brands-showcase hm-fade" id="sec-' +
    escapeHtml(section.id || "hm-featured-brands") + '">' +
    '<div class="hm-sec-head hm-brands-showcase-head">' +
    '<div class="hm-brands-showcase-copy">' +
    '<h2 class="hm-sec-title">\u0628\u0631\u0646\u062f\u0627\u062a\u0643 \u0627\u0644\u0645\u0645\u064a\u0632\u0629</h2>' +
    '<p class="hm-sec-sub hm-brands-showcase-sub">\u0645\u0627\u0631\u0643\u0627\u062a \u0639\u0627\u0644\u0645\u064a\u0629 \u0645\u062e\u062a\u0627\u0631\u0629 \u0628\u0623\u0633\u0639\u0627\u0631 \u062a\u0633\u062a\u0627\u0647\u0644</p>' +
    '</div>' +
    '<a class="hm-sec-link hm-brands-showcase-all" href="' +
    escapeHtml(section.viewAll || "products.html") +
    '">\u0639\u0631\u0636 \u0627\u0644\u0643\u0644 <span class="material-icons-outlined">chevron_left</span></a>' +
    '</div>' +
    '<div class="hm-brands-showcase-grid">';
  items.forEach(function (item) {
    var brand = item.brand;
    var label = brand.label || brand.name || "";
    html +=
      '<a class="hm-brand-tile" href="' + escapeHtml(brandHref(brand)) + '" aria-label="' + escapeHtml(label) + '">' +
      '<span class="hm-brand-tile-logo">' +
      '<img src="' + getImagePathRaw(brand.img) + '" alt="' + escapeHtml(label) + '" loading="lazy" />' +
      '</span>' +
      '<span class="hm-brand-tile-name">' + escapeHtml(label) + '</span>' +
      (item.count ? '<span class="hm-brand-tile-count">' + item.count + ' \u0645\u0646\u062a\u062c</span>' : '') +
      '</a>';
  });
  html += '</div></section>';
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var el = temp.firstElementChild;
  HM.contentEl.appendChild(el);
  return el;
};

// ========== RENDER SECTIONS ==========
// Preloads the first hero slide image (the LCP candidate) the moment the
// dynamic config is ready, so its fetch starts before static sections paint.
HM.preloadHeroLcp = function () {
  var slides = HOME_CONFIG && HOME_CONFIG.heroSlides;
  if (!slides || !slides.length || !slides[0] || !slides[0].img) return;
  if (document.querySelector('link[rel="preload"][href="' + getImagePathRaw(slides[0].img, hmNoonHeroActive() ? 900 : 1400) + '"]')) return;
  var preload = document.createElement("link");
  preload.rel = "preload";
  preload.as = "image";
  preload.href = getImagePathRaw(slides[0].img, hmNoonHeroActive() ? 900 : 1400);
  preload.fetchPriority = "high";
  document.head.appendChild(preload);
};

HM.renderHeroLegacy = function () {
  var slides = HOME_CONFIG.heroSlides;
  if (!slides || !slides.length) return;
  var bars = "";
  for (var bi = 0; bi < slides.length; bi++) {
    bars +=
      '<span class="hm-hero-bar' +
      (bi === 0 ? " active" : "") +
      '"><span class="hm-hero-bar-fill"></span></span>';
  }
  var slidesHtml = "";
  for (var si = 0; si < slides.length; si++) {
    var s = slides[si];
    slidesHtml +=
      '<div class="hm-hero-slide" data-idx="' +
      si +
      '">' +
      '<a href="' +
      escapeHtml(s.link || "#") +
      '">' +
      '<div class="hm-hero-slide-img"><div class="buda-pulse-dot"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' +
      getImagePathRaw(s.img, 1400) +
      '" alt="" loading="' +
      (si === 0 ? "eager" : "lazy") +
      '"' +
      (si === 0 ? ' fetchpriority="high"' : "") +
      ' /></div>' +
      "</a></div>";
  }
  var html =
    '<div class="hm-hero-wrap hm-fade">' +
    '<div class="hm-hero" id="hm-hero">' +
    '<div class="hm-hero-track" id="hm-hero-track">' +
    slidesHtml +
    "</div>" +
    '<div class="hm-hero-bar-wrap">' +
    bars +
    "</div>" +
    '<button class="hm-hero-arrow hm-hero-arrow-prev" type="button" aria-label="السابق"><span class="material-icons-outlined">chevron_right</span></button>' +
    '<button class="hm-hero-arrow hm-hero-arrow-next" type="button" aria-label="التالي"><span class="material-icons-outlined">chevron_left</span></button>' +
    "</div></div>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  HM.preloadHeroLcp();
  HM.contentEl.appendChild(temp.firstElementChild);
};

// ===== هيرو بنفس شكل نون =====
// أول صورة هيرو = البنر الثابت على الجنب، وفوقه سلايدر الإعلانات.
// باقي صور الهيرو = كروت طويلة في سلايدر (3 في الشاشة). الأسهم بتظهر بالهوفر بس.
// لو صور الهيرو أقل من 2، بيرجع للهيرو القديم تلقائي.
function hmNoonHeroSlides() {
  return (HOME_CONFIG.heroSlides || []).filter(function (s) {
    return s && s.img;
  });
}
function hmNoonHeroActive() {
  return hmNoonHeroSlides().length >= 2;
}
function hmNoonHeroAds() {
  var ads = (HOME_CONFIG._adBanners || []).filter(function (a) {
    return a && a.image_url;
  });
  var used = 0;
  (HOME_CONFIG.sections || []).forEach(function (s) {
    if (s.type === "banner" && s.index >= 1) used++;
  });
  var free = ads.slice(used);
  return free.length ? free : ads;
}

var HM_NH_CHEVRON =
  '<svg width="8" height="14" viewBox="0 0 8 14" fill="none" aria-hidden="true"><path d="M6.5 1L1 7L6.5 13" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

HM.renderHero = function () {
  if (!hmNoonHeroActive()) return HM.renderHeroLegacy();
  if (!HM.contentEl) return null;
  var slides = hmNoonHeroSlides();
  var fixed = slides[0];
  var cards = slides.slice(1);
  var ads = hmNoonHeroAds();

  function img(url, w, eager, high) {
    return (
      '<img src="' + escapeHtml(getImagePathRaw(url, w)) + '" alt="" draggable="false" decoding="async" loading="' +
      (eager ? "eager" : "lazy") + '"' + (high ? ' fetchpriority="high"' : "") + " />"
    );
  }
  function btns(extra) {
    return "";
  }

  var cardsHtml = cards.map(function (s, i) {
    return '<a class="nh-card" href="' + escapeHtml(s.link || "#") + '">' + img(s.img, 700, i < 3, false) + "</a>";
  }).join("");

  var adHtml = "";
  if (ads.length) {
    adHtml =
      '<div class="nh-ad nh-slider" data-loop="1" data-auto="' + (ads.length > 1 ? "1" : "0") + '">' +
      '<div class="nh-track nh-ad-track">' +
      ads.map(function (a, i) {
        return (
          '<a class="nh-ad-slide" href="' + escapeHtml(a.link_url || "#") + '">' + img(a.image_url, 900, i === 0, false) +
          '<span class="nh-ad-badge">' + escapeHtml(a.badge_text || "مدفوع") + "</span></a>"
        );
      }).join("") +
      "</div>" +
      (ads.length > 1 ? btns(" nh-btn-sm") : "") +
      "</div>";
  }

  var html =
    '<div class="nh-wrap hm-fade" id="hm-noon-hero"><div class="nh-row">' +
    '<div class="nh-main"><div class="nh-cards nh-slider"><div class="nh-track nh-cards-track">' + cardsHtml + "</div>" +
    (cards.length > 1 ? btns("") : "") + "</div></div>" +
    '<div class="nh-side">' + adHtml +
    '<a class="nh-fixed" href="' + escapeHtml(fixed.link || "#") + '">' + img(fixed.img, 900, true, true) + "</a>" +
    "</div></div></div>";

  var temp = document.createElement("div");
  temp.innerHTML = html;
  var el = temp.firstElementChild;
  HM.preloadHeroLcp();
  HM.contentEl.appendChild(el);
  Array.prototype.forEach.call(el.querySelectorAll(".nh-slider"), hmNhInitSlider);
  return el;
};

function hmNhInitSlider(slider) {
  var track = slider.querySelector(".nh-track");
  if (!track) return;
  var prev = slider.querySelector(".nh-prev");
  var next = slider.querySelector(".nh-next");
  var loop = slider.getAttribute("data-loop") === "1";
  var auto = slider.getAttribute("data-auto") === "1";

  function isRtl() { return getComputedStyle(track).direction === "rtl"; }
  function gap() {
    var g = parseFloat(getComputedStyle(track).columnGap);
    return isNaN(g) ? 0 : g;
  }
  function maxScroll() { return track.scrollWidth - track.clientWidth; }
  function update() {
    if (loop) return;
    var pos = Math.abs(track.scrollLeft);
    if (prev) prev.disabled = pos <= 2;
    if (next) next.disabled = pos >= maxScroll() - 2;
  }
  function go(dir) {
    var sign = isRtl() ? -1 : 1;
    var pos = Math.abs(track.scrollLeft);
    var max = maxScroll();
    if (loop && dir > 0 && pos >= max - 2) {
      track.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    if (loop && dir < 0 && pos <= 2) {
      track.scrollTo({ left: sign * max, behavior: "smooth" });
      return;
    }
    track.scrollBy({ left: (track.clientWidth + gap()) * dir * sign, behavior: "smooth" });
  }
  if (prev) prev.addEventListener("click", function () { go(-1); });
  if (next) next.addEventListener("click", function () { go(1); });
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.setTimeout(update, 0);

  // سحب بالماوس (اللمس بيشتغل طبيعي)
  var down = false, moved = false, startX = 0, startLeft = 0;
  track.addEventListener("pointerdown", function (e) {
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    down = true; moved = false; startX = e.clientX; startLeft = track.scrollLeft;
    track.style.scrollBehavior = "auto";
    track.style.scrollSnapType = "none";
    track.classList.add("nh-dragging");
  });
  window.addEventListener("pointermove", function (e) {
    if (!down) return;
    var dx = e.clientX - startX;
    if (Math.abs(dx) > 5) moved = true;
    track.scrollLeft = startLeft - dx;
  });
  window.addEventListener("pointerup", function () {
    if (!down) return;
    down = false;
    track.classList.remove("nh-dragging");
    var first = track.firstElementChild;
    var unit = first ? first.getBoundingClientRect().width + gap() : track.clientWidth;
    var idx = Math.round(Math.abs(track.scrollLeft) / unit);
    var sign = isRtl() ? -1 : 1;
    track.style.scrollSnapType = "";
    track.style.scrollBehavior = "";
    track.scrollTo({ left: sign * idx * unit, behavior: "smooth" });
  });
  track.addEventListener("click", function (e) {
    if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
  }, true);

  // تشغيل تلقائي لسلايدر الإعلانات
  if (auto && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    var paused = false;
    slider.addEventListener("mouseenter", function () { paused = true; });
    slider.addEventListener("mouseleave", function () { paused = false; });
    slider.addEventListener("touchstart", function () { paused = true; }, { passive: true });
    slider.addEventListener("touchend", function () { window.setTimeout(function () { paused = false; }, 4000); }, { passive: true });
    var timer = window.setInterval(function () {
      if (!document.body.contains(slider)) { window.clearInterval(timer); return; }
      if (paused || document.hidden) return;
      go(1);
    }, 5000);
  }
}

HM.renderBanner = function (section) {
  var idx = section.index;
  var banner = HOME_CONFIG.banners[idx];
  if (!banner) return;
  var sizeClass = HM.bannerClass(banner.size);
  // Index 0 = top announcement banner
  if (idx === 0) {
    var html = '';
    var dyn = banner._dynamic;
    if (dyn && dyn.type === 'image_banner' && banner.url) {
      html = '<div class="hm-banner-top-wrap hm-fade" style="padding:0 16px var(--hm-top-gap,6px);">' +
        '<a href="' + escapeHtml(banner.link || '#') + '" style="display:block;border-radius:10px;overflow:hidden;">' +
        '<div class="hm-banner-img"><div class="buda-pulse-dot"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' + getImagePathRaw(banner.url, 1400) + '" style="width:100%;display:block;border-radius:10px;" onerror="this.style.display=\'none\'" /></div>' +
        '</a></div>';
    } else if (dyn && dyn.type === 'icon_banner') {
      html = '<div class="hm-banner-top-wrap hm-fade">' +
        '<a class="hm-banner-top" href="' + escapeHtml(banner.link || '#') + '" style="background:' + (dyn.bg || '#f8f4ff') + ';border-color:' + (dyn.border || '#f3e8ff') + ';">' +
        '<span class="hm-banner-top-icon" style="background:' + (dyn.accentColor || '#7c3aed') + ';">' +
        '<span class="material-icons-outlined" style="font-size:18px;">' + (dyn.icon || 'local_shipping') + '</span></span>' +
        '<div class="hm-banner-top-text"><strong style="color:' + (dyn.textColor || '#1a2530') + ';">' + escapeHtml(dyn.heading || '') + '</strong>' +
        (dyn.subtext ? '<span style="color:' + (dyn.accentColor || '#7c3aed') + ';">' + escapeHtml(dyn.subtext) + '</span>' : '') + '</div>' +
        '<span class="hm-banner-top-arrow"><span class="material-icons-outlined" style="color:' + (dyn.accentColor || '#7c3aed') + ';">chevron_left</span></span>' +
        "</a></div>";
    } else {
      html = '<div class="hm-banner-top-wrap hm-fade">' +
        "</a></div>";
    }
    var temp = document.createElement("div");
    temp.innerHTML = html;
    HM.contentEl.appendChild(temp.firstElementChild);
    return;
  }
  // Regular banners — use Supabase ad banners if available
  var adBanners = HOME_CONFIG._adBanners;
  if (adBanners && adBanners.length && adBanners[idx - 1]) {
    var ad = adBanners[idx - 1];
    var html =
      '<div class="hm-banner-wrap hm-fade">' +
      '<div class="hm-banner ' + sizeClass + '">' +
'<a href="' + escapeHtml(ad.link_url || "#") + '"><div class="hm-banner-img"><div class="buda-pulse-dot"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' + getImagePathRaw(ad.image_url) + '" alt="" loading="lazy" /></div></a>' +
      '<span class="ad-badge">' + escapeHtml(ad.badge_text || 'مدفوع') + '</span>' +
      "</div></div>";
    var temp = document.createElement("div");
    temp.innerHTML = html;
    HM.contentEl.appendChild(temp.firstElementChild);
    return;
  }
  // No ad set for this slot: hide the section instead of showing a broken image
  if (!banner.url) return;
  var html =
    '<div class="hm-banner-wrap hm-fade">' +
    '<div class="hm-banner ' +
    sizeClass +
    '">' +
    '<a href="' +
    escapeHtml(banner.link || "#") +
    '"><div class="hm-banner-img"><div class="buda-pulse-dot"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' +
    getImagePathRaw(banner.url) +
    '" alt="" loading="lazy" /></div></a>' +
    '<span class="ad-badge">مدفوع</span>' +
    "</div></div>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  HM.contentEl.appendChild(temp.firstElementChild);
};

// Mobile-only ad strip directly under the hero.
// Picks the first home_ad_banners row NOT already shown by the regular ad slots
// (slots use adBanners[idx-1] for banner index 1..n), so no image is duplicated.
HM.renderAdHero = function () {
  // الإعلانات بقت جوه الهيرو الجديد (سلايدر فوق البنر الثابت)
  if (hmNoonHeroActive()) return null;
  var adBanners = HOME_CONFIG._adBanners;
  if (!adBanners || !adBanners.length) return null;
  var usedSlots = 0;
  HOME_CONFIG.sections.forEach(function (s) {
    if (s.type === "banner" && s.index >= 1) usedSlots++;
  });
  var ad = null;
  for (var i = 0; i < adBanners.length; i++) {
    if (i >= usedSlots) {
      ad = adBanners[i];
      break;
    }
  }
  if (!ad || !ad.image_url) return null;
  var html =
    '<div class="buda-home-banner-wrap hm-fade">' +
    '<div class="buda-home-banner">' +
    '<a href="' + escapeHtml(ad.link_url || "#") + '"><div class="hm-banner-img"><div class="buda-pulse-dot"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' + getImagePathRaw(ad.image_url) + '" alt="" loading="lazy" /></div></a>' +
    '<span class="ad-badge">' + escapeHtml(ad.badge_text || "مدفوع") + '</span>' +
    "</div></div>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  HM.contentEl.appendChild(temp.firstElementChild);
  return temp.firstElementChild;
};

HM.renderCategories = function () {
  var cats = HOME_CONFIG.categories;
  if (!cats || !cats.length) return;
  var pairCount = Math.ceil(cats.length / 2);
  var pairsHtml = "";
  for (var ci = 0; ci < cats.length; ci += 2) {
    pairsHtml += '<div class="hm-cats-pair">';
    var cat1 = cats[ci];
    pairsHtml +=
      '<a class="hm-cat-card" href="' +
      escapeHtml(cat1.link || "#") +
      '">' +
      '<div class="hm-cat-card-img"><img src="' +
      getImagePathRaw(cat1.img) +
      '" alt="' +
      escapeHtml(cat1.name) +
      '" loading="lazy" onerror="this.style.display=\'none\'" /></div>' +
      '<span class="hm-cat-card-name">' +
      escapeHtml(cat1.name) +
      "</span></a>";
    if (ci + 1 < cats.length) {
      var cat2 = cats[ci + 1];
      pairsHtml +=
        '<a class="hm-cat-card" href="' +
        escapeHtml(cat2.link || "#") +
        '">' +
        '<div class="hm-cat-card-img"><img src="' +
        getImagePathRaw(cat2.img) +
        '" alt="' +
        escapeHtml(cat2.name) +
        '" loading="lazy" onerror="this.style.display=\'none\'" /></div>' +
        '<span class="hm-cat-card-name">' +
        escapeHtml(cat2.name) +
        "</span></a>";
    }
    pairsHtml += "</div>";
  }
  // Indicator dots — one per pair
  var indicatorHtml = '<div class="hm-cats-indicator">';
  for (var di = 0; di < pairCount; di++) {
    indicatorHtml += "<span" + (di === 0 ? ' class="active"' : "") + "></span>";
  }
  indicatorHtml += "</div>";
  var html =
    '<div class="hm-cats-wrap hm-fade">' +
    '<div class="hm-cats-section">' +
    '<div class="hm-cats-head"><h2>أشترى حسب الفئه</h2></div>' +
    '<div class="hm-cats-body">' +
    '<div class="hm-cats-scroll-wrap">' +
    '<button class="hm-cats-btn prev" type="button" aria-label="السابق">❮</button>' +
    '<div class="hm-cats-scroll" id="hm-cats-scroll">' +
    pairsHtml +
    "</div>" +
    '<button class="hm-cats-btn next" type="button" aria-label="التالي">❯</button>' +
    "</div>" +
    indicatorHtml +
    "</div></div></div>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var el = temp.firstElementChild;
  HM.contentEl.appendChild(el);
  // init arrows
  var catsWrap = el.querySelector(".hm-cats-scroll-wrap");
  var scrollEl = el.querySelector(".hm-cats-scroll");
  if (catsWrap && scrollEl) {
    var prevBtn = catsWrap.querySelector(".prev");
    var nextBtn = catsWrap.querySelector(".next");
    if (prevBtn) prevBtn.addEventListener("click", function () { scrollEl.scrollBy({ left: -250, behavior: "smooth" }); });
    if (nextBtn) nextBtn.addEventListener("click", function () { scrollEl.scrollBy({ left: 250, behavior: "smooth" }); });
  }
  // Update capsule indicator on scroll
  if (scrollEl) {
    var dots = el.querySelectorAll(".hm-cats-indicator span");
    if (dots.length) {
      scrollEl.addEventListener("scroll", function () {
        var pairElements = scrollEl.querySelectorAll(".hm-cats-pair");
        if (!pairElements.length) return;
        var scrollLeft = scrollEl.scrollLeft;
        var totalWidth = scrollEl.scrollWidth - scrollEl.clientWidth;
        var activeIdx = Math.min(
          Math.round((scrollLeft / totalWidth) * (pairCount - 1)),
          pairCount - 1,
        );
        dots.forEach(function (d, i) {
          d.classList.toggle("active", i === activeIdx);
        });
      });
    }
  }
};

HM.renderBrands = function () {
  var brands = HOME_CONFIG.brands;
  if (!brands || !brands.length) return;
  var html =
    '<section class="hm-section hm-fade">' +
    '<div class="hm-section-head"><h2>تسوق من أفضل الماركات</h2></div>' +
    '<div class="hm-section-body"><div class="hm-brands">';
  brands.forEach(function (b) {
    html +=
      '<a class="hm-brand" href="' +
      escapeHtml(b.link || "#") +
      '">' +
      '<div class="hm-brand-logo"><img src="' +
      getImagePathRaw(b.img) +
      '" alt="' +
      escapeHtml(b.name) +
      '" loading="lazy" /></div>' +
      "<span>" +
      escapeHtml(b.name) +
      "</span></a>";
  });
  html += "</div></div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  HM.contentEl.appendChild(temp.firstElementChild);
};

/** Features section — mobile card + desktop sidebar */
HM.renderFeatures = function () {
  if (!HM.contentEl) return;
  var html =
/* Desktop: stacked vertical cards */
    '<div class="hm-features-desktop">' +

    '</div></div>';
  var temp = document.createElement("div");
  temp.innerHTML = html;
  HM.contentEl.appendChild(temp.firstElementChild);
};


// ========== SMART CATEGORY SHOWCASE (4 premium cards) ==========
HM.renderSmartCategories = function (section) {
  var cards = HOME_CONFIG._smartCategories || [];
  if (!cards || !cards.length) {
    
  }
  var html =
    '<section class="hm-section hm-fade hm-smart-cats" id="sec-' + (section.id || 'hm-smart-cats') + '">' +
    '<div class="hm-section-body"><div class="hm-cats-scroll-wrap"><button class="hm-cats-btn prev" type="button" aria-label="السابق">❮</button><div class="hm-smart-cats-grid">';
  cards.forEach(function (card, i) {
    html +=
      '<a class="hm-smart-cat-card' + (card.icon ? ' hm-smart-cat-fallback' : '') + '" href="' + escapeHtml(card.link_url || '#') + '" style="--sc-gradient-from:' + (card.gradient_from || '#1e2a3a') + ';--sc-gradient-to:' + (card.gradient_to || '#33404f') + '">' +
      (card.icon
        ? '<span class="material-icons-outlined hm-smart-cat-icon">' + card.icon + '</span>'
        : '<div class="hm-smart-cat-media">' +
      '<img src="' + getImagePathRaw(card.image_url) + '" alt="' + escapeHtml(card.title) + '" loading="' + (i < 2 ? 'eager' : 'lazy') + '" onerror="this.style.display=\'none\'" />' +
      '</div>') +
      '<div class="hm-smart-cat-overlay"></div>' +
      '<div class="hm-smart-cat-content">' +
      '<h3 class="hm-smart-cat-title">' + escapeHtml(card.title) + '</h3>' +
      (card.subtitle ? '<p class="hm-smart-cat-subtitle">' + escapeHtml(card.subtitle) + '</p>' : '') +
      '</div></a>';
  });
  html += '</div><button class="hm-cats-btn next" type="button" aria-label="التالي">❯</button></div></div></section>';
  var temp = document.createElement("div");
  temp.innerHTML = html;
  if (HM.contentEl) {
    var el2 = temp.firstElementChild;
    HM.contentEl.appendChild(el2);
    // init arrows
    var scWrap = el2.querySelector(".hm-cats-scroll-wrap");
    var scGrid = el2.querySelector(".hm-smart-cats-grid");
    if (scWrap && scGrid) {
      var pb = scWrap.querySelector(".prev");
      var nb = scWrap.querySelector(".next");
      if (pb) pb.addEventListener("click", function () { scGrid.scrollBy({ left: -250, behavior: "smooth" }); });
      if (nb) nb.addEventListener("click", function () { scGrid.scrollBy({ left: 250, behavior: "smooth" }); });
    }
  }
};

HM.renderOffers = function (section) {
  var taagerOnly = HM.taagerOnly;
  var excludeMap = {};
  (section.excludeIds || []).forEach(function (pid) {
    excludeMap[String(pid)] = true;
  });
  var offers = taagerOnly
    .filter(function (p) {
      if (excludeMap[String(p.id)]) return false;
      var rp = resolvePrice(p);
      return rp.hasDiscount && rp.discountPercent > 30;
    })
    .sort(function (a, b) {
      return resolvePrice(b).discountPercent - resolvePrice(a).discountPercent;
    });
  if (section.rotate && offers.length > 12) {
    var rot = 0;
    try {
      rot =
        (parseInt(localStorage.getItem("hm_summer_rotate") || "0", 10) + 5) %
        offers.length;
      localStorage.setItem("hm_summer_rotate", String(rot));
    } catch (e) { rot = 0; }
    offers = offers.slice(rot).concat(offers.slice(0, rot));
  }
  offers = offers.slice(0, 12);
  return HM.renderProductCarousel(section, offers.length ? offers : null);
};


HM.getRecentlyViewedIds = function (limit) {
  var max = Math.max(0, Number(limit) || 0);
  function read(store) {
    try {
      if (!store) return [];
      var raw = store.getItem("boda_recently_viewed_products");
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }
  var merged = read(window.localStorage).concat(read(window.sessionStorage));
  // keep order by viewedAt desc when available, else keep first-seen order
  merged = merged.map(function (item, idx) {
    var id = "";
    var ts = 0;
    if (item && typeof item === "object") { id = item.id != null ? String(item.id) : ""; ts = Number(item.viewedAt || item.ts || 0) || 0; }
    else if (item != null && item !== "") { id = String(item); }
    return { id: String(id || "").trim(), ts: ts, idx: idx };
  }).filter(function (x) { return !!x.id; });
  merged.sort(function (a, b) { return (b.ts - a.ts) || (a.idx - b.idx); });
  var ids = [];
  var seen = {};
  merged.forEach(function (item) {
    if (seen[item.id]) return;
    seen[item.id] = true;
    ids.push(item.id);
  });
  return max ? ids.slice(0, max) : ids;
};

HM.renderRecentlyViewed = function (section) {
  var ids = HM.getRecentlyViewedIds(25);
  if (ids.length < 10) return null; // minimum 10 products before showing
  var byId = {};
  (HM.allProducts || []).forEach(function (p) {
    if (p && p.id != null) byId[String(p.id)] = p;
  });
  var picks = [];
  ids.forEach(function (id) {
    var p = byId[String(id)];
    if (!p && window.BudaStore && typeof window.BudaStore.getProductById === "function") {
      try { p = window.BudaStore.getProductById(id); } catch (e) { p = null; }
    }
    if (p) picks.push(p);
  });
  if (picks.length < 10) return null;
  var show = picks.slice(0, 10); // newest first, max 10 on home
  var sec = Object.assign({}, section, { viewAll: section.viewAll || "product-listing.html?viewed=1" });
  return HM.renderProductCarousel(sec, show);
};
HM.renderForYou = function (section) {
  var products = HM.allProducts;
  var picks = pickRandomProducts(products, 10, []);
  return HM.renderProductCarousel(section, picks);
};

// Electronics discovery lives directly above the matching deals rail. Each
// tile uses a live product image when there is a match, otherwise its CSS/icon
// fallback still makes the destination clear and keeps the grid balanced.
function hmElectronicsTileProduct(products, terms) {
  var matches = filterProductsByCategoryCandidates(products || [], terms || []);
  if (!matches.length) return null;
  return matches.slice().sort(function (a, b) {
    return (
      (resolvePrice(b).discountPercent || 0) - (resolvePrice(a).discountPercent || 0) ||
      (resolveRating(b).rating || 0) - (resolveRating(a).rating || 0)
    );
  })[0];
}

HM.renderElectronicsShowcase = function (section) {
  if (!HM.contentEl) return null;
  var items = HOME_CONFIG.electronicsShowcase || [];
  if (!items.length) return null;
  var products = HM.allProducts || [];
  var id = section.id || "hm-electronics-showcase";
  var html =
    '<section class="hm-section hm-fade hm-electronics-showcase" id="sec-' +
    escapeHtml(id) +
    '">' +
    '<div class="hm-electronics-showcase-head">' +
    '<div class="hm-electronics-showcase-title">' +
    '<span class="hm-electronics-eyebrow">اختيارات تقنية على ذوقك</span>' +
    '<h2>' +
    escapeHtml(section.title || "إلكترونيات") +
    "</h2></div>" +
    (section.viewAll
      ? '<a class="hm-electronics-view-all" href="' +
        escapeHtml(section.viewAll) +
        '"><span>شوف الكل</span><span class="material-icons-outlined" aria-hidden="true">arrow_back</span></a>'
      : "") +
    "</div>" +
    '<div class="hm-electronics-tiles" role="list">' +
    items
      .map(function (item) {
        var product = hmElectronicsTileProduct(products, item.terms);
        var image = product ? getImage(product, 520) : "";
        var emptyClass = image ? "" : " is-empty";
        return (
          '<a class="hm-electronics-tile hm-electronics-tile--' +
          escapeHtml(item.tone || "cobalt") +
          emptyClass +
          '" role="listitem" href="' +
          escapeHtml(item.link || "product-listing.html") +
          '">' +
          '<span class="hm-electronics-tile-art">' +
          (image
            ? '<img src="' +
              escapeHtml(image) +
              '" alt="' +
              escapeHtml(item.title || "إلكترونيات") +
              '" loading="lazy" decoding="async" onerror="this.style.display=\'none\';this.nextElementSibling.classList.add(\'is-visible\')" />'
            : "") +
          '<span class="hm-electronics-tile-fallback material-icons-outlined' +
          (image ? "" : " is-visible") +
          '" aria-hidden="true">' +
          escapeHtml(item.icon || "devices") +
          "</span></span>" +
          '<span class="hm-electronics-tile-copy"><strong>' +
          escapeHtml(item.title || "إلكترونيات") +
          '</strong><span>تسوّق الآن<span class="material-icons-outlined" aria-hidden="true">arrow_back</span></span></span>' +
          "</a>"
        );
      })
      .join("") +
    "</div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var sectionEl = temp.firstElementChild;
  HM.contentEl.appendChild(sectionEl);
  return sectionEl;
};

HM.renderCategoryProducts = function (section) {
  var mapKey = section.mapKey;
  var candidates = CATEGORY_MAP[mapKey] || [mapKey];
  var filtered = filterProductsByCategoryCandidates(HM.allProducts, candidates);
  if (filtered.length < 4 && !section.strictCategory) {
    var uncategorized = HM.allProducts.filter(function (p) {
      var cat = String(p.category || "")
        .trim()
        .toLowerCase();
      return (
        cat === "" ||
        cat === "بدون تصنيف" ||
        cat === "null" ||
        cat === "undefined"
      );
    });
    var seen = new Set(
      filtered.map(function (p) {
        return p.id;
      }),
    );
    for (var i = 0; i < uncategorized.length && filtered.length < 12; i++) {
      if (!seen.has(uncategorized[i].id)) {
        filtered.push(uncategorized[i]);
        seen.add(uncategorized[i].id);
      }
    }
  }
  filtered.sort(function (a, b) {
    return (
      (resolvePrice(b).discountPercent || 0) -
        (resolvePrice(a).discountPercent || 0) ||
      (b.rating || 0) - (a.rating || 0)
    );
  });
  return HM.renderProductCarousel(section, filtered.slice(0, 12));
};

HM.renderDaily = function (section) {
  return HM.renderProductCarousel(section, selectDailyProducts(HM.allProducts));
};

HM.renderRandom = function (section) {
  var picks = pickRandomProducts(
    HM.allProducts,
    RANDOM_PRODUCTS_COUNT,
    lastRandomProductIds,
  );
  lastRandomProductIds = picks.map(function (p) {
    return String(p.id);
  });
  return HM.renderProductCarousel(section, picks);
};

HM.renderTaagerExtra = function (section) {
  var pool = HM.taagerOnly.length
    ? [].concat(HM.taagerOnly)
    : [].concat(HM.allProducts);
  if (!pool.length) return null;
  if (section.sortKey === "discount")
    pool.sort(function (a, b) {
      return resolvePrice(b).discountPercent - resolvePrice(a).discountPercent;
    });
  else if (section.sortKey === "rating")
    pool.sort(function (a, b) {
      return resolveRating(b).rating - resolveRating(a).rating;
    });
  else if (section.sortKey === "price")
    pool.sort(function (a, b) {
      return (Number(a.price) || 0) - (Number(b.price) || 0);
    });
  else pool = shuffleProducts(pool);
  var sectionIndex = HOME_CONFIG.sections.indexOf(section);
  var offset = (taagerExtraRotationOffset * 5 + sectionIndex * 7) % pool.length;
  var rotated = pool.slice(offset).concat(pool.slice(0, offset));
  return HM.renderProductCarousel(section, rotated.slice(0, 10));
};

// ========== SHEIN-STYLE RENDERERS ==========

function initSheinCarousel(sectionEl, gridSel, wrapSel) {
  var grid = sectionEl.querySelector(gridSel);
  var wrap = sectionEl.querySelector(wrapSel);
  if (!grid || !wrap) return;
  var prev = wrap.querySelector('.prev');
  var next = wrap.querySelector('.next');
  if (prev) prev.addEventListener('click', function(){ grid.scrollBy({ left: -155, behavior: 'smooth' }); });
  if (next) next.addEventListener('click', function(){ grid.scrollBy({ left: 155, behavior: 'smooth' }); });
}

/** SHEIN Trend — Bold gradient header, large product cards with trend badge */
HM.renderSheinTrend = function (section) {
  if (!HM.allProducts.length) return null;
  var pool = shuffleProducts([].concat(HM.allProducts)).slice(0, 10);
  pool.forEach(applyRatingsFromCache);
  var palettes = [
    ["#ff6b9d", "#c44dff"],
    ["#00d2ff", "#3a7bd5"],
    ["#ff9a9e", "#fad0c4"],
    ["#667eea", "#764ba2"],
    ["#f093fb", "#f5576c"],
    ["#4facfe", "#00f2fe"],
  ];
  var pal = palettes[Math.floor(Math.random() * palettes.length)];
  var html =
    '<section class="hm-section hm-fade hm-shein-trend" id="sec-' +
    section.id +
    '" style="background:linear-gradient(135deg,' +
    pal[0] +
    "08," +
    pal[1] +
    '08)">' +
    '<div class="hm-shein-trend-header">' +
    (section.badge
      ? '<span class="hm-shein-badge" style="background:rgba(0,0,0,0.06);color:' +
        pal[0] +
        ";border:1px solid " +
        pal[0] +
        '40">' +
        escapeHtml(section.badge) +
        "</span>"
      : "") +
    (section.title
      ? '<h2 class="hm-shein-title" style="color:' +
        pal[0] +
        '">' +
        escapeHtml(section.title) +
        "</h2>"
      : "") +
    '<a class="hm-view-all" href="section.html?type=' +
    section.type +
    "&id=" +
    section.id +
    "&title=" +
    encodeURIComponent(section.title || "") +
    '">عرض الكل</a>' +
    "</div>" +
    '<div class="hm-shein-trend-body"><div class="hm-shein-grid-wrap"><button class="hm-shein-grid-btn prev" type="button" aria-label="السابق">❮</button><button class="hm-shein-grid-btn next" type="button" aria-label="التالي">❯</button><div class="hm-shein-grid">';
  pool.forEach(function (p) {
    var rp = resolvePrice(p);
    var rr = resolveRating(p);
    var img = getImage(p);
    var id = String(p.id);
    var isWish = isWishlistedProduct(id);
    html +=
      '<div class="hm-shein-card" data-view-product="' +
      id +
      '">' +
      '<div class="hm-shein-card-img"><div class="buda-pulse-dot" data-pulse-dot="' + id + '"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' +
      img +
      '" alt="' +
      escapeHtml(p.name || "") +
      '" loading="lazy" onerror="this.style.display=\'none\'" />' +
      '<button class="hm-shein-wish ' +
      (isWish ? "active" : "") +
      '" data-wishlist="' +
      id +
      '" aria-label="مفضلة"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></button>' +
      (rp.hasDiscount
        ? '<span class="hm-shein-discount">-' + rp.discountPercent + "%</span>"
        : "") +
      "</div>" +
      '<div class="hm-shein-card-info"><h4>' +
      escapeHtml((p.name || "").slice(0, 35)) +
      "</h4>" +
      '<div class="hm-shein-price"><span class="hm-shein-current">' +
      formatMoney(rp.finalPrice) +
      "</span>" +
      (rp.hasDiscount
        ? '<span class="hm-shein-old">' +
          formatMoney(rp.originalPrice) +
          "</span>"
        : "") +
      "</div>" +
      (rr.reviews > 0
        ? '<div class="hm-shein-rating">★ ' +
          rr.rating.toFixed(1) +
          " <small>(" +
          rr.reviews +
          ")</small></div>"
        : "") +
      '<button class="hm-shein-add" data-add-to-cart="' +
      id +
      '">+ أضف للسلة</button></div></div>';
  });
  html += "</div></div></div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var sectionEl = temp.firstElementChild;
  HM.contentEl.appendChild(sectionEl);
  attachProductCardEvents(sectionEl);
  initSheinCarousel(sectionEl, '.hm-shein-grid', '.hm-shein-grid-wrap');
  hmEnsureDisplayedRatings(pool, sectionEl);
  return sectionEl;
};

HM.renderSheinStyle = function (section) {
  if (!HM.allProducts.length) return null;
  var pool = shuffleProducts([].concat(HM.allProducts)).slice(0, 10);
  pool.forEach(applyRatingsFromCache);
  var hero = pool[0];
  var rest = pool.slice(1, 10);
  if (!hero) return null;
  var heroImg = getImage(hero, 900);
  var rp = resolvePrice(hero);
  var palettes = [
    ["#2d1b69", "#11998e"],
    ["#fc5c7d", "#6a82fb"],
    ["#0f0c29", "#302b63"],
  ];
  var pal = palettes[Math.floor(Math.random() * palettes.length)];
  var html =
    '<section class="hm-section hm-fade hm-shein-style" id="sec-' +
    section.id +
    '">' +
    '<div class="hm-shein-style-head">' +
    '<h2 class="hm-shein-title" style="color:' +
    pal[0] +
    '">' +
    escapeHtml(section.title || "شاهد أيضاً") +
    "</h2>" +
    '<a class="hm-view-all" href="section.html?type=' +
    section.type +
    "&id=" +
    section.id +
    "&title=" +
    encodeURIComponent(section.title || "") +
    '">عرض الكل</a></div>' +
    '<div class="hm-shein-style-body"><div class="hm-shein-split">' +
    '<div class="hm-shein-hero" data-view-product="' +
    String(hero.id) +
    '" style="background:linear-gradient(135deg,' +
    pal[0] +
    "08," +
    pal[1] +
    '08)">' +
    '<div class="hm-shein-hero-img"><div class="buda-pulse-dot"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' +
    heroImg +
    '" alt="' +
    escapeHtml(hero.name || "") +
    '" loading="lazy" onerror="this.style.display=\'none\'" /></div>' +
    '<div class="hm-shein-hero-overlay" style="background:linear-gradient(transparent, rgba(0,0,0,0.15))"><span class="hm-shein-hero-label" style="color:' +
    pal[0] +
    '">اختيار المحرر</span>' +
    '<h3 style="color:#fff;">' +
    escapeHtml((hero.name || "").slice(0, 30)) +
    "</h3>" +
    '<div class="hm-shein-price"><span class="hm-shein-current" style="color:#fff;">' +
    formatMoney(rp.finalPrice) +
    "</span>" +
    (rp.hasDiscount
      ? '<span class="hm-shein-old" style="color:rgba(255,255,255,0.5);">' +
        formatMoney(rp.originalPrice) +
        "</span>"
      : "") +
    "</div>" +
    '<button class="hm-shein-add hm-shein-add-lg" data-add-to-cart="' +
    String(hero.id) +
    '">تسوق الآن</button></div></div>' +
    '<div class="hm-shein-side-wrap"><button class="hm-shein-side-btn prev" type="button" aria-label="السابق">❮</button><button class="hm-shein-side-btn next" type="button" aria-label="التالي">❯</button><div class="hm-shein-side">';
  rest.forEach(function (p) {
    var img = getImage(p);
    var pr = resolvePrice(p);
    var pid = String(p.id);
    html +=
      '<div class="hm-shein-side-card" data-view-product="' +
      pid +
      '">' +
      '<div class="hm-shein-side-img"><div class="buda-pulse-dot" data-pulse-dot="' + pid + '"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' +
      img +
      '" alt="" loading="lazy" onerror="this.style.display=\'none\'" /></div>' +
      "<div><h4>" +
      escapeHtml((p.name || "").slice(0, 20)) +
      "</h4>" +
      '<span class="hm-shein-current">' +
      formatMoney(pr.finalPrice) +
      "</span></div></div>";
  });
  html += "</div></div></div></div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var sectionEl = temp.firstElementChild;
  HM.contentEl.appendChild(sectionEl);
  attachProductCardEvents(sectionEl);
  initSheinCarousel(sectionEl, '.hm-shein-side', '.hm-shein-side-wrap');
  hmEnsureDisplayedRatings(pool, sectionEl);
  return sectionEl;
};

/** SHEIN Deal — Large discount hero card + product row */
HM.renderSheinDeal = function (section) {
  if (!HM.allProducts.length) return null;
  var pool = [].concat(HM.allProducts).filter(function (p) {
    var rp = resolvePrice(p);
    return (
      rp.hasDiscount && rp.discountPercent >= (section.discountFilter || 30)
    );
  });
  if (!pool.length) pool = [].concat(HM.allProducts);
  pool.sort(function (a, b) {
    return resolvePrice(b).discountPercent - resolvePrice(a).discountPercent;
  });
  var picks = pool.slice(0, 10);
  picks.forEach(applyRatingsFromCache);
  var hero = picks[0];
  var rest = picks.slice(1, 10);
  if (!hero) return null;
  var heroImg = getImage(hero);
  var rp = resolvePrice(hero);
  var html =
    '<section class="hm-section hm-fade hm-shein-deal" id="sec-' +
    section.id +
    '">' +
    '<div class="hm-shein-deal-head">' +
    '<h2 class="hm-shein-title hm-shein-deal-title">' +
    escapeHtml(section.title || "عرض مميز") +
    "</h2>" +
    '<span class="hm-shein-deal-tag">وفر ' +
    rp.discountPercent +
    "%</span>" +
    '<a class="hm-view-all" href="section.html?type=' +
    section.type +
    "&id=" +
    section.id +
    "&title=" +
    encodeURIComponent(section.title || "") +
    "&discountFilter=" +
    (section.discountFilter || 30) +
    '">عرض الكل</a></div>' +
    '<div class="hm-shein-deal-body"><div class="hm-shein-deal-hero" data-view-product="' +
    String(hero.id) +
    '">' +
    '<div class="hm-shein-deal-hero-img"><div class="buda-pulse-dot" data-pulse-dot="' + String(hero.id) + '"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' +
    heroImg +
    '" alt="' +
    escapeHtml(hero.name || "") +
    '" loading="lazy" onerror="this.style.display=\'none\'" />' +
    '<div class="hm-shein-deal-circle">-' +
    rp.discountPercent +
    "%</div></div>" +
    '<div class="hm-shein-deal-hero-info"><h3>' +
    escapeHtml((hero.name || "").slice(0, 40)) +
    "</h3>" +
    '<div class="hm-shein-deal-prices"><span class="hm-shein-deal-current">' +
    formatMoney(rp.finalPrice) +
    "</span>" +
    '<span class="hm-shein-deal-old">' +
    formatMoney(rp.originalPrice) +
    "</span></div>" +
    '<button class="hm-shein-add hm-shein-add-lg" data-add-to-cart="' +
    String(hero.id) +
    '">احصل عليه الآن</button></div></div>' +
    '<div class="hm-shein-deal-row-wrap"><button class="hm-shein-row-btn prev" type="button" aria-label="السابق">❮</button><button class="hm-shein-row-btn next" type="button" aria-label="التالي">❯</button><div class="hm-shein-deal-row">';
  rest.forEach(function (p) {
    var img = getImage(p);
    var pr = resolvePrice(p);
    var pid = String(p.id);
    html +=
      '<div class="hm-shein-deal-mini" data-view-product="' +
      pid +
      '">' +
      '<div class="hm-shein-deal-mini-img"><div class="buda-pulse-dot" data-pulse-dot="' + pid + '"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' +
      img +
      '" alt="" loading="lazy" onerror="this.style.display=\'none\'" /></div>' +
      (pr.hasDiscount
        ? '<span class="hm-shein-discount hm-shein-discount-sm">-' +
          pr.discountPercent +
          "%</span>"
        : "") +
      '<span class="hm-shein-current">' +
      formatMoney(pr.finalPrice) +
      "</span></div>";
  });
  html += "</div></div></div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var sectionEl = temp.firstElementChild;
  HM.contentEl.appendChild(sectionEl);
  attachProductCardEvents(sectionEl);
  initSheinCarousel(sectionEl, '.hm-shein-deal-row', '.hm-shein-deal-row-wrap');
  hmEnsureDisplayedRatings([].concat(hero).concat(rest), sectionEl);
  return sectionEl;
};

/** SHEIN New — Latest arrivals with NEW badge */
HM.renderSheinNew = function (section) {
  if (!HM.allProducts.length) return null;
  var pool = [].concat(HM.allProducts);
  pool.sort(function (a, b) {
    return (
      (b.created_at || b.createdAt || "").localeCompare(
        a.created_at || a.createdAt || "",
      ) || 0
    );
  });
  var picks = pool.slice(0, 10);
  picks.forEach(applyRatingsFromCache);
  var palettes = [
    ["#ff6b9d", "#c44dff"],
    ["#00d2ff", "#3a7bd5"],
    ["#ff9a9e", "#fad0c4"],
    ["#667eea", "#764ba2"],
    ["#f093fb", "#f5576c"],
    ["#4facfe", "#00f2fe"],
  ];
  var pal = palettes[Math.floor(Math.random() * palettes.length)];
  var html =
    '<section class="hm-section hm-fade hm-shein-trend" id="sec-' +
    section.id +
    '" style="background:linear-gradient(135deg,' +
    pal[0] +
    "08," +
    pal[1] +
    '08)">' +
    '<div class="hm-shein-trend-head">' +
    (section.badge
      ? '<span class="hm-shein-badge" style="background:rgba(0,0,0,0.06);color:' +
        pal[0] +
        ";border:1px solid " +
        pal[0] +
        '40">' +
        escapeHtml(section.badge) +
        "</span>"
      : "") +
    '<h2 class="hm-shein-title" style="color:' +
    pal[0] +
    '">' +
    escapeHtml(section.title || "وصل حديثاً") +
    "</h2>" +
    '<a class="hm-view-all" href="section.html?type=' +
    section.type +
    "&id=" +
    section.id +
    "&title=" +
    encodeURIComponent(section.title || "") +
    '">عرض الكل</a>' +
    "</div>" +
    '<div class="hm-shein-trend-body"><div class="hm-shein-grid-wrap"><button class="hm-shein-grid-btn prev" type="button" aria-label="السابق">❮</button><button class="hm-shein-grid-btn next" type="button" aria-label="التالي">❯</button><div class="hm-shein-grid">';
  picks.forEach(function (p) {
    var rp = resolvePrice(p);
    var rr = resolveRating(p);
    var img = getImage(p);
    var id = String(p.id);
    var isWish = isWishlistedProduct(id);
    html +=
      '<div class="hm-shein-card" data-view-product="' +
      id +
      '">' +
      '<div class="hm-shein-card-img"><div class="buda-pulse-dot" data-pulse-dot="' + id + '"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' +
      img +
      '" alt="' +
      escapeHtml(p.name || "") +
      '" loading="lazy" onerror="this.style.display=\'none\'" />' +
      '<span class="hm-shein-discount">جديد</span>' +
      '<button class="hm-shein-wish ' +
      (isWish ? "active" : "") +
      '" data-wishlist="' +
      id +
      '" aria-label="مفضلة"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg></button></div>' +
      '<div class="hm-shein-card-info"><h4>' +
      escapeHtml((p.name || "").slice(0, 35)) +
      "</h4>" +
      '<div class="hm-shein-price"><span class="hm-shein-current">' +
      formatMoney(rp.finalPrice) +
      "</span>" +
      (rp.hasDiscount
        ? '<span class="hm-shein-old">' +
          formatMoney(rp.originalPrice) +
          "</span>"
        : "") +
      "</div>" +
      (rr.reviews > 0
        ? '<div class="hm-shein-rating">★ ' +
          rr.rating.toFixed(1) +
          " <small>(" +
          rr.reviews +
          ")</small></div>"
        : "") +
      '<button class="hm-shein-add" data-add-to-cart="' +
      id +
      '">+ أضف للسلة</button></div></div>';
  });
  html += "</div></div></div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var sectionEl = temp.firstElementChild;
  HM.contentEl.appendChild(sectionEl);
  attachProductCardEvents(sectionEl);
  initSheinCarousel(sectionEl, '.hm-shein-grid', '.hm-shein-grid-wrap');
  hmEnsureDisplayedRatings(picks, sectionEl);
  return sectionEl;
};

/** SHEIN Brands — Brand cards with colored backgrounds */
HM.renderSheinBrands = function (section) {
  var brands = HOME_CONFIG.brands;
  if (!brands || !brands.length) return null;
  var brandColors = [
    "#ff6b9d22",
    "#667eea22",
    "#22c55e22",
    "#f59e0b22",
    "#e74c3c22",
    "#8b5cf622",
    "#06b6d422",
    "#f9731622",
    "#ec489922",
    "#14b8a622",
  ];
  var html =
    '<section class="hm-section hm-fade hm-shein-trend" id="sec-' +
    section.id +
    '">' +
    '<div class="hm-section-head"><h2>' +
    escapeHtml(section.title || "تسوق حسب الماركة") +
    "</h2></div>" +
    '<div class="hm-shein-brands-body"><div class="hm-shein-brands-grid">';
  brands.forEach(function (b, i) {
    var bg = brandColors[i % brandColors.length];
    var borderColor = bg.replace("22", "44");
    html +=
      '<a class="hm-shein-brand-card" href="' +
      escapeHtml(b.link || "#") +
      '" style="background:' +
      bg +
      ";border-color:" +
      borderColor +
      '">' +
      '<div class="hm-shein-brand-logo" style="border-color:' +
      borderColor +
      '"><img src="' +
      getImagePathRaw(b.img) +
      '" alt="' +
      escapeHtml(b.name) +
      '" loading="lazy" onerror="this.style.display=\'none\'" /></div>' +
      '<span class="hm-shein-brand-name" style="color:' +
      borderColor.replace("44", "") +
      '">' +
      escapeHtml(b.name) +
      "</span></a>";
  });
  html += "</div></div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  HM.contentEl.appendChild(temp.firstElementChild);
  return temp.firstElementChild;
};

// ===== ستور البرندات الرسمية (Noon-style brand banner slider) =====
// كل 3 بنرات = عمود. الرابط بيفتح صفحة المنتجات مفلترة بالبراند.
var HM_OFFICIAL_BRANDS_IMG = "https://a.nooncdn.com/mpcms/EN0003/assets/";
var HM_OFFICIAL_BRANDS = [
    ["berghoff store", "c598a076-7756-4881-a33e-662f87bb1f07", "berghoff-store"],
    ["vivo brandstore", "9c52096d-e337-4a61-84b9-249a9af2df76", "vivo-brandstore"],
    ["ysl store", "298c9fa6-979d-4443-beb4-02f4b250a178", "ysl-store"],
    ["kerastase store", "aa71693d-e54d-4723-be20-6f7372ace7c7", "kerastase-store"],
    ["liqui moly", "9298e7d6-d285-450c-8084-6b36b61776d3", "liqui-moly"],
    ["oraimo", "af2a67d8-b7f8-44bc-aa99-83367363ed6f", "oraimo"],
    ["bosch store", "cf364fe2-997c-46d6-92c0-150565373435", "bosch-store"],
    ["adidas store", "fd89feb1-2b95-44eb-9a3b-b9d99c9c73d3", "adidas-store"],
    ["infinix", "c3fcf7da-ae71-494c-a31f-8343a76ac1e6", "infinix"],
    ["aukey", "ea4f4ac0-81ad-41f8-8dec-b958beaa145f", "aukey"],
    ["mercusys", "5f05b177-29b0-4f8d-bfa3-34f15bfb1249", "mercusys"],
    ["Happy vision", "90c74f4d-d58e-421e-918e-0182b3af2530", "happy-vision"],
    ["ezzelarab", "92da0689-1428-43f0-9998-1f097b508d77", "ezzelarab"],
    ["trendyol brand store", "c0cd3a50-481e-4513-b78e-80231fdd00d4", "trendyol-brand-store"],
    ["TPlink brand store", "f489af4d-abcb-4054-995c-b01cb78efd03", "tplink-brand-store"],
    ["la roche posay store", "0b852e8b-a7ed-40bb-8ce0-ea41119d6216", "la-roche-posay-store"],
    ["elaraby", "3777f7a1-cf90-4899-9524-e5fc2337780e", "elaraby"],
    ["toshiba brand store", "37b9ec4b-293b-4c50-a73e-c90d78fe9ba1", "toshiba-brand-store"],
    ["Ndarrah", "797ffc9d-4af8-4b97-8b17-3960193a5bd0", "ndarrah"],
    ["elf brand store", "aab7b2d8-c9ec-4cce-a39a-1bfb3573beb0", "elf-brand-store"],
    ["midea brand store", "e2c02925-94e0-4362-8a4e-4c96171d28c9", "midea-brand-store"],
    ["limitless", "ae74994f-0d46-4821-abd8-239e83a7a869", "limitless"],
    ["defacto", "259b5a46-9286-4fe4-8542-5098d0401f14", "defacto"],
    ["starville store", "c0db2d85-0d17-499f-b796-3c8a9c3dd435", "starville-store"],
    ["haier brand store", "c523cf8e-c789-4bb0-856c-ee2a967f0ce2", "haier-brand-store"],
    ["casio official store", "2c20fbc6-d50a-4202-a79b-76af13a3fe9d", "casio-official-store"],
    ["loreal store", "f1cbc7c2-9e63-44d6-a240-1d79f187def7", "loreal-store"],
    ["yves rocher store", "7a996100-2e8f-406f-8d02-a4e282b94ab0", "yves-rocher-store"],
    ["tank store", "ec9ecf80-1438-4c9a-9eaf-c306c0de118f", "tank-store"],
    ["huawei official", "93f778d4-33bd-466a-b0af-42cdfcb600ad", "huawei-official"],
    ["Molfix store", "5f1d8d43-d4c1-4bf9-a0f4-62bd7cff76fa", "molfix-store"],
    ["eva store", "ee3e770e-eedf-406e-8182-d32b02697146", "eva-store"],
    ["kiko milano", "26936857-2623-4555-9a5a-1983ac92e2c9", "kiko-milano"],
    ["eucerin store", "cffd71f3-b9d1-4180-8456-7086395ed9f8", "eucerin-store"],
    ["caesar brandstore", "bfb7de65-3f3f-49f4-8849-8285ee8ec788", "caesar-brandstore"],
    ["womens secret store", "b325759d-1a29-4355-a97b-b7ec552aacf6", "womens-secret-store"],
    ["flormar store", "d037e7ee-d0cd-4e16-9cfb-4d99743268ac", "flormar-store"],
    ["Mobil brand store", "2f256876-d3ca-44fc-b7de-77c1612d8412", "mobil-brand-store"],
    ["fresh store", "cce44d20-ff8d-4382-9916-a5fac6536891", "fresh-store"],
    ["brides house store", "a995380c-a391-402b-8ee0-e4d262861223", "brides-house-store"],
    ["philips store", "878b5565-3a9d-4749-84bf-895a5b25500f", "philips-store"],
    ["lp store", "f5889f2d-66b3-414d-a675-08b74216fca8", "lp-store"],
    ["dermactive store", "54efe85f-98cb-4651-946d-c16b34521fdc", "dermactive-store"],
    ["cerave store", "e9a6d491-d4ea-43fb-bd46-88fccf0aa157", "cerave-store"],
    ["schneider store", "19613570-7b2e-45e0-b068-0e8df9256c79", "schneider-store"],
    ["rushbrush store", "a48f46e5-23b5-45df-a00e-14a4f21199b9", "rushbrush-store"],
    ["bionnex store", "772165e2-4803-4027-bb75-7dd7a8cc15b6", "bionnex-store"],
    ["kolagra store", "1d15de5d-4a13-45e8-a82d-c3fabd4cc5fc", "kolagra-store"],
    ["familia brand store", "6030347b-1c49-4eec-964c-a96c4ecfde67", "familia-brand-store"],
    ["dji", "7a100673-efcd-4f16-9813-bc50dc1bd810", "dji"],
    ["papia brand store", "12fb6554-82fa-4838-bd7c-23a97ee721bf", "papia-brand-store"],
    ["bebem store", "7be0837a-d673-4fa3-bffb-834597a15ae6", "bebem-store"],
    ["Skechers brand store", "46b9d699-6908-4c56-a489-9eafb9e6a896", "skechers-brand-store"],
    ["Anta Store", "7f5a95c9-ee1a-4f74-ac27-1634efce020c", "anta-store"],
    ["acm store", "01de1d9e-e758-452b-923e-2c90babe2c88", "acm-store"],
    ["lipton brand store", "60c21657-5295-4baa-961c-0f0f8e4a879d", "lipton-brand-store"],
    ["ariika store", "56541518-6f29-4cb7-a1cf-3eaec5657bb5", "ariika-store"],
    ["nivea store", "95ff7f2b-96d9-4e0a-b343-d7f31118c9a8", "nivea-store"],
    ["superkids brand store", "eb497176-6e42-4798-be89-289c27853812", "superkids-brand-store"],
    ["bosch tools store", "5071691e-72fc-4c7e-b59c-d9e7c8b75fd2", "bosch-tools-store"],
    ["clary store", "8dff27c9-05d2-448e-afdb-54ea64564978", "clary-store"],
    ["btc brand store", "b6b5189a-3ab8-4209-ac1d-e00a17ad4d11", "btc-brand-store"],
    ["armani store", "1af6a994-d047-4540-8102-c06b3e0a7c71", "armani-store"],
    ["catrice brand store", "ca127a78-f56a-4bfc-8a36-7d44049c2709", "catrice-brand-store"],
    ["lancome store", "48e7498a-c9f9-4522-afa1-731828786867", "lancome-store"],
    ["total brand store", "72e05cc6-e722-47bb-975c-bf88ba2cba30", "total-brand-store"],
    ["nutriville brand store", "a39bc4e3-3cce-43e9-99ee-6c79123f700e", "nutriville-brand-store"],
    ["spire store", "00eb2694-e999-4086-9fa3-7e80364a30c2", "spire-store"],
    ["telofill store", "93fd9ace-1d52-4068-8aca-680e2714f030", "telofill-store"],
    ["Ritex brand store", "50eb98e4-3486-4107-97f0-7e718288d1b8", "ritex-brand-store"],
    ["garnier store", "0283b962-1219-42ed-b342-3825a127931a", "garnier-store"],
    ["uriage store", "65b2b2a6-d3cf-4077-a485-72ee32e97042", "uriage-store"],
    ["nuxe store", "60c5ae3f-4cb1-4881-a815-c946b90b0419", "nuxe-store"],
    ["avene brand store", "6453241e-b3bb-4994-a95a-7da36f2e8f9a", "avene-brand-store"],
    ["mlay store", "77fc02b0-c29a-4511-be2d-2447a39e1080", "mlay-store"],
    ["leaves store", "03f9bb46-ecdd-4934-b12a-36da1108d84e", "leaves-store"],
    ["forever21 brand store", "df4c5045-147b-4d17-a4c9-c4b777380d66", "forever21-brand-store"],
    ["desigual brandstore", "17990460-d9af-44ad-a14f-129ceca7c31f", "desigual-brandstore"],
    ["benetton brand store", "e8f0d5d4-a373-417e-8056-d285cf1e521d", "benetton-brand-store"],
    ["zinnia brandstore", "a7da9168-2eb7-4f10-95d9-019a07a3ddde", "zinnia-brandstore"],
    ["Neoflam brandstore", "cefc5a49-96be-4c9d-8699-110858a2d58d", "neoflam-brandstore"],
    ["skinova store", "ad0efa57-3b4a-4355-8f0b-4ebfbe3dbc55", "skinova-store"],
    ["lavie enrose brandstore", "4b4e9861-c60e-4fa8-b512-070be1b55a01", "lavie-enrose-brandstore"],
    ["medinza store", "f5ac7627-ed95-4505-b7c4-9744c0143009", "medinza-store"],
    ["skinify store", "171de931-63ab-4c9a-a230-532120ab2b56", "skinify-store"],
    ["myvi", "7645cdf2-96ca-4152-99d1-71a377277903", "myvi"],
    ["laptech brandstore", "8614daf1-54cb-42fa-bc9f-d577dea15ed6", "laptech-brandstore"],
    ["essence", "c6df565a-73d6-4c82-87ae-1895255eefaf", "essence"],
    ["vileda", "88bb13dd-7a15-4478-a7bb-b2e8490bd437", "vileda"],
    ["salux", "c0b5e99a-3076-4d7b-9a2d-15d6fc3b787a", "salux"],
    ["dermedic", "2ef56982-5a9f-4704-8ee3-7dd1d942edae", "dermedic"],
    ["valentino store", "0c26315a-0bc3-47db-9296-2c192c3b2669", "valentino-store"],
    ["ravin", "2959a898-3ae2-4b6e-82e8-8373eb0fa57f", "ravin"],
    ["sam socks", "0b03e678-378f-40f3-84c9-39af67c8b4ae", "sam-socks"],
    ["gliss", "424d83ac-d77d-4dfd-a23a-cf2f48ea42af", "gliss"],
    ["niimbot", "a09eafa7-27fe-40b2-a05b-bff979bc1879", "niimbot"],
    ["honor", "a33306a7-39a3-46e3-b4f0-ef0a8c804042", "honor"],
    ["kingsmith", "4f2ad016-d3ea-4e04-b917-2065ede8963a", "kingsmith"],
    ["black pearl", "37b1f32a-e876-4ea0-8aa8-5b1542216721", "black-pearl"],
    ["elsewedy industries", "bbc8a4d5-f975-41f3-816e-f9daf7824ef9", "elsewedy-industries"],
    ["mark ryden", "468ed9af-bf3c-48de-b80c-3da9840d8e77", "mark-ryden"],
    ["icon", "3fae0fa0-36a7-4e3f-8982-aa36e1df6821", "icon"],
    ["lotfy group", "bb7ffa94-01a5-40b7-bfc5-efc1f1a20cea", "lotfy-group"],
    ["iLock brand store", "e46f8b48-232a-40b5-a1ec-5b591bef9082", "ilock-brand-store"],
    ["home gallery store", "4305cac9-5ff9-4279-b72f-11bcd1788aa2", "home-gallery-store"]
];

HM.renderOfficialBrands = function (section) {
  if (!HM.contentEl) return null;
  var id = (section && section.id) || "hm-official-brands";
  var title = (section && section.title) || "ستور البرندات الرسمية";
  var arrow = '<svg viewBox="0 0 532 532"><path fill="currentColor" d="M355.66 11.354c13.793-13.805 36.208-13.805 50.001 0 13.785 13.804 13.785 36.238 0 50.034L201.22 266l204.442 204.61c13.785 13.805 13.785 36.239 0 50.044-13.793 13.796-36.208 13.796-50.002 0a5994246.277 5994246.277 0 0 0-229.332-229.454 35.065 35.065 0 0 1-10.326-25.126c0-9.2 3.393-18.26 10.326-25.2C172.192 194.973 332.731 34.31 355.66 11.354Z"/></svg>';
  var cols = "";
  for (var i = 0; i < HM_OFFICIAL_BRANDS.length; i += 3) {
    cols += '<div class="obs-col">';
    HM_OFFICIAL_BRANDS.slice(i, i + 3).forEach(function (b) {
      var brandName = b[0].replace(/\s*(official\s*)?(brand\s*)?store$/i, "").trim() || b[0];
      var base = HM_OFFICIAL_BRANDS_IMG + b[1] + ".png?width=";
      cols +=
        '<a class="obs-card" href="products.html?brand=' + encodeURIComponent(brandName) + '">' +
        '<img alt="' + escapeHtml(b[0]) + '" loading="lazy" decoding="async"' +
        ' src="' + base + '640"' +
        ' srcset="' + base + '480 480w, ' + base + '640 640w, ' + base + '980 980w"' +
        ' sizes="(max-width: 768px) 50vw, 25vw" /></a>';
    });
    cols += "</div>";
  }
  var html =
    '<section class="hm-section hm-fade obs-section" id="sec-' + escapeHtml(id) + '">' +
    '<div class="hm-section-head"><h2>' + escapeHtml(title) + "</h2></div>" +
    '<div class="obs-wrapper">' +
    '<button class="obs-btn obs-prev" type="button" aria-label="السابق" disabled>' + arrow + "</button>" +
    '<div class="obs-track">' + cols + "</div>" +
    '<button class="obs-btn obs-next" type="button" aria-label="التالي">' + arrow + "</button>" +
    "</div></section>";
  var temp = document.createElement("div");
  temp.innerHTML = html;
  var el = temp.firstElementChild;
  HM.contentEl.appendChild(el);
  hmBindOfficialBrands(el);
  return el;
};

function hmBindOfficialBrands(sectionEl) {
  var track = sectionEl.querySelector(".obs-track");
  var prev = sectionEl.querySelector(".obs-prev");
  var next = sectionEl.querySelector(".obs-next");
  if (!track || !prev || !next) return;
  function update() {
    var max = track.scrollWidth - track.clientWidth;
    var pos = Math.abs(track.scrollLeft);
    prev.disabled = pos <= 2;
    next.disabled = pos >= max - 2;
  }
  function page(dir) {
    var rtl = getComputedStyle(track).direction === "rtl";
    track.scrollBy({ left: track.clientWidth * dir * (rtl ? -1 : 1), behavior: "smooth" });
  }
  prev.addEventListener("click", function () { page(-1); });
  next.addEventListener("click", function () { page(1); });
  track.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  window.setTimeout(update, 0);
}

// Section dispatch
HM.renderSection = function (section) {
  switch (section.type) {
    case "hero":
      return HM.renderHero();
    case "ad-hero":
      return HM.renderAdHero();
    case "banner":
      return HM.renderBanner(section);
    case "categories":
      return HM.renderCategories();
    case "features":
      return HM.renderFeatures();
    case "brands":
      return HM.renderBrands();
    case "category-rail":
      return HM.renderCategoryRail(section);
    case "featured-brands":
      return HM.renderFeaturedBrands(section);
    case "offers":
      return HM.renderOffers(section);
    case "for-you":
      return HM.renderForYou(section);
    case "official-brands":
      return HM.renderOfficialBrands(section);
    case "recently-viewed":
      return HM.renderRecentlyViewed(section);
    case "electronics-showcase":
      return HM.renderElectronicsShowcase(section);
    case "category-products":
      return HM.renderCategoryProducts(section);
    case "daily":
      return HM.renderDaily(section);
    case "random":
      return HM.renderRandom(section);
    case "taager-extra":
      return HM.renderTaagerExtra(section);
    case "shein-trend":
      return HM.renderSheinTrend(section);
    case "shein-style":
      return HM.renderSheinStyle(section);
    case "shein-deal":
      return HM.renderSheinDeal(section);
    case "shein-new":
      return HM.renderSheinNew(section);
    case "shein-brands":
      return HM.renderSheinBrands(section);
    case "smart-categories":
      return HM.renderSmartCategories(section);
    default:
      return null;
  }
};

HM.renderAll = function () {
  if (!HM.contentEl) return;
  HM.contentEl.innerHTML = "";
  HOME_CONFIG.sections.forEach(function (section) {
    HM.renderSection(section);
  });
  startNoonBadgeRotator();
};

HM.renderSectionIntoSkeleton = function (skeletonEl, section, index, insertBeforeEl) {
  if (!skeletonEl || !HM.contentEl) return null;
  var originalContentEl = HM.contentEl;
  var marker = document.createComment("hm-render-marker");
  // Always append marker at end; renderSection appends after it (end of skeletonEl).
  skeletonEl.appendChild(marker);
  HM.contentEl = skeletonEl;
  try {
    HM.renderSection(section);
  } finally {
    HM.contentEl = originalContentEl;
  }
  var node = marker.nextElementSibling;
  marker.remove();
  if (node) node.setAttribute("data-hm-section-index", String(index));
  // If there's no matching placeholder but there is a next placeholder, move node before it.
  if (node && insertBeforeEl && insertBeforeEl.parentNode === skeletonEl && node !== insertBeforeEl) {
    skeletonEl.insertBefore(node, insertBeforeEl);
  }
  return node || null;
};

HM.promoteHydratedSkeleton = function (skeletonEl) {
  if (!skeletonEl || !HM.contentEl) return;
  var frag = document.createDocumentFragment();
  while (skeletonEl.firstChild) frag.appendChild(skeletonEl.firstChild);
  HM.contentEl.insertBefore(frag, skeletonEl);
  skeletonEl.remove();
};

// Static (non-product) sections render before the products feed arrives:
// banner(0), hero(1), ad-hero(2), categories(3), features(4). Everything after
// index 4 needs the product list.
var HM_STATIC_END_INDEX = 4;

function hmPrepareSkeleton() {
  if (!HM.contentEl) return null;
  var skeletonEl = document.getElementById("hm-skeleton");
  if (!skeletonEl) return null;

  // Keep only the skeleton variant matching the current viewport so
  // hydration replaces the right placeholders (mobile vs desktop).
  var isDesktop = window.matchMedia("(min-width: 1200px)").matches;
  var removeSelector = isDesktop ? ".sk-mob" : ".sk-desk";
  Array.from(skeletonEl.querySelectorAll(removeSelector)).forEach(function (el) { el.remove(); });

  document.body.classList.add("home-hydrating");
  document.body.classList.remove("home-loading");
  return skeletonEl;
}

function hmRenderRange(skeletonEl, startIndex, endIndex, onDone) {
  if (!skeletonEl) {
    if (onDone) onDone();
    return;
  }
  var index = startIndex;
  function renderOne() {
    var section = HOME_CONFIG.sections[index];
    var placeholder = skeletonEl.querySelector(
      '[data-skeleton-index="' + index + '"]',
    );
    // For sections without a matching skeleton placeholder, insert before the
    // next placeholder so DOM order matches section config order.
    var nextPlaceholder = null;
    if (!placeholder) {
      for (var j = index + 1; j < HOME_CONFIG.sections.length; j++) {
        nextPlaceholder = skeletonEl.querySelector('[data-skeleton-index="' + j + '"]');
        if (nextPlaceholder) break;
      }
    }
    var node = HM.renderSectionIntoSkeleton(skeletonEl, section, index, nextPlaceholder);
    if (node) {
      node.classList.add("hm-reveal");
      if (placeholder && placeholder !== node) {
        placeholder.replaceWith(node);
      } else if (!placeholder && nextPlaceholder && node.parentNode === skeletonEl) {
        // ensure correct position (renderSectionIntoSkeleton should have inserted before nextPlaceholder)
      } else if (!placeholder && !nextPlaceholder) {
        // appended at end is fine
      }
    } else if (placeholder) {
      placeholder.remove();
    }
    index++;
  }

  function renderBatch() {
    if (index > endIndex) {
      if (onDone) onDone();
      return;
    }
    var batchSize = index <= HM_STATIC_END_INDEX ? 1 : 2;
    for (var i = 0; i < batchSize && index <= endIndex; i++) renderOne();
    window.setTimeout(renderBatch, index <= HM_STATIC_END_INDEX ? 90 : 70);
  }

  window.requestAnimationFrame(renderBatch);
}

function hmFinishHydration(skeletonEl) {
  if (!skeletonEl) return;
  HM.promoteHydratedSkeleton(skeletonEl);
  hmRevealHome();
}

// The page CSS loads async (see the preload tracker in home.html), so wait for
// it before dropping the skeleton. Revealing the real content earlier would
// paint it unstyled. The timeout keeps hydration from ever stalling.
function hmRevealHome() {
  if (document.documentElement.classList.contains("css-ready")) {
    hmApplyLoaded();
    return;
  }
  var revealed = false;
  function go() {
    if (revealed) return;
    revealed = true;
    hmApplyLoaded();
  }
  document.addEventListener("css-ready", go, { once: true });
  setTimeout(go, 2500);
}

function hmApplyLoaded() {
  document.body.classList.remove("home-hydrating");
  document.body.classList.add("home-loaded");
}

function hmRenderStaticSkeleton(skeletonEl) {
  return new Promise(function (resolve) {
    hmRenderRange(skeletonEl, 0, HM_STATIC_END_INDEX, resolve);
  });
}

function hmRenderProductSkeleton(skeletonEl) {
  return new Promise(function (resolve) {
    hmRenderRange(
      skeletonEl,
      HM_STATIC_END_INDEX + 1,
      HOME_CONFIG.sections.length - 1,
      function () {
        hmFinishHydration(skeletonEl);
        startNoonBadgeRotator();
        resolve();
      },
    );
  });
}

// ========== HERO CAROUSEL (Noon-style, Swiper-like) ==========
HM.heroIndex = 0;
HM.heroSlideCount = 0;
HM.heroTimer = null;
HM.heroProgressTimer = null;
HM.heroSliderInited = false;
HM.initHeroSlider = function () {
  if (HM.heroSliderInited) return;
  var hero = document.getElementById("hm-hero");
  var track = document.getElementById("hm-hero-track");
  if (!hero || !track) return;
  HM.heroSliderInited = true;
  var realSlides = Array.from(track.querySelectorAll(".hm-hero-slide"));
  var bars = hero.querySelectorAll(".hm-hero-bar");
  HM.heroSlideCount = realSlides.length;
  if (!HM.heroSlideCount) return;

  // ── Hover arrows (desktop) ──
  var arrowPrev = hero.querySelector(".hm-hero-arrow-prev");
  var arrowNext = hero.querySelector(".hm-hero-arrow-next");
  function viaArrow(dirFn) {
    stopAuto();
    dirFn();
    setTimeout(function () {
      if (!isDragging) startAuto();
    }, autoInterval + 500);
  }
  [arrowPrev, arrowNext].forEach(function (a) {
    if (!a) return;
    a.addEventListener("mousedown", function (e) { e.stopPropagation(); });
    a.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      viaArrow(a === arrowPrev ? prev : next);
    });
  });

  // ── Config ──
  var slidesPerView = 1; // full slide at a time
  var gap = 0; // px between slides
  var transitionMs = 350;
  var autoInterval = 4000;
  var snapThreshold = 0.25; // 25% of slide width to snap
  var dragDamping = 0.4; // resistance during drag
  var isDragging = false;
  var isAnimating = false;

  var slideWidth = 0;
  var unit = 0; // slideWidth + gap

  // ── Layout ──
  function calcWidth() {
    return (hero.offsetWidth - (slidesPerView - 1) * gap) / slidesPerView;
  }

  function setupLayout() {
    slideWidth = calcWidth();
    unit = slideWidth + gap;
    realSlides.forEach(function (s) {
      s.style.width = slideWidth + "px";
    });

    // Remove old clones
    track.querySelectorAll(".hm-hero-clone").forEach(function (c) {
      c.remove();
    });
    // Clone first & last for infinite loop
    var fc = realSlides[0].cloneNode(true);
    fc.classList.add("hm-hero-clone");
    var lc = realSlides[HM.heroSlideCount - 1].cloneNode(true);
    lc.classList.add("hm-hero-clone");
    track.appendChild(fc);
    track.insertBefore(lc, realSlides[0]);
    // Set clone widths
    track.querySelectorAll(".hm-hero-clone").forEach(function (s) {
      s.style.width = slideWidth + "px";
    });
  }

  // ── Transform helpers ──
  var currentTranslate = 0;

  function trackIdxFromX(tx) {
    return Math.round(-tx / unit);
  }

  function setTransformTo(trackIdx, instant) {
    var tx = -(trackIdx * unit);
    currentTranslate = tx;
    track.style.transition = instant
      ? "none"
      : "transform " + transitionMs + "ms cubic-bezier(0.25, 0.46, 0.45, 0.94)";
    track.style.transform = "translate3d(" + tx + "px,0,0)";
  }

  function updateBars(idx) {
    bars.forEach(function (b, i) {
      b.classList.toggle("active", i === idx);
    });
  }

  // ── Progress ──
  function resetProgress() {
    hero.querySelectorAll(".hm-hero-bar-fill").forEach(function (f) {
      f.style.width = "0%";
    });
    if (HM.heroProgressTimer) {
      clearInterval(HM.heroProgressTimer);
      HM.heroProgressTimer = null;
    }
  }

  function startProgress() {
    resetProgress();
    if (!bars[HM.heroIndex]) return;
    var fill = bars[HM.heroIndex].querySelector(".hm-hero-bar-fill");
    if (!fill) return;
    var pct = 0,
      step = 100 / (autoInterval / 50);
    HM.heroProgressTimer = setInterval(function () {
      pct += step;
      if (pct > 100) pct = 100;
      fill.style.width = pct + "%";
    }, 50);
  }

  // ── Navigation ──
  function goTo(slideIdx, instant) {
    var newIdx =
      ((slideIdx % HM.heroSlideCount) + HM.heroSlideCount) % HM.heroSlideCount;
    HM.heroIndex = newIdx;

    var trackIdx;
    if (slideIdx < 0)
      trackIdx = 0; // clone_last
    else if (slideIdx >= HM.heroSlideCount)
      trackIdx = HM.heroSlideCount + 1; // clone_first
    else trackIdx = HM.heroIndex + 1; // real slide

    setTransformTo(trackIdx, !!instant);
    if (!instant) {
      isAnimating = true;
      updateBars(HM.heroIndex);
      resetProgress();
      startProgress();
    }
  }

  function next() {
    goTo(HM.heroIndex + 1);
  }

  function prev() {
    goTo(HM.heroIndex - 1);
  }

  // ── Infinite loop teleport ──
  track.addEventListener("transitionend", function () {
    var tidx = trackIdxFromX(currentTranslate);
    isAnimating = false;
    // At clone_last (track 0) → jump to real last (track N)
    if (tidx === 0) {
      HM.heroIndex = HM.heroSlideCount - 1;
      setTransformTo(HM.heroSlideCount, true);
      updateBars(HM.heroIndex);
    }
    // At clone_first (track N+1) → jump to real first (track 1)
    else if (tidx === HM.heroSlideCount + 1) {
      HM.heroIndex = 0;
      setTransformTo(1, true);
      updateBars(0);
    }
  });

  // ── Auto play ──
  function startAuto() {
    stopAuto();
    HM.heroTimer = setInterval(next, autoInterval);
  }

  function stopAuto() {
    if (HM.heroTimer) {
      clearInterval(HM.heroTimer);
      HM.heroTimer = null;
    }
    resetProgress();
  }

  // ── Touch ──
  var tch = { sx: 0, cx: 0, ok: false, moved: false, baseTx: 0 };
  hero.addEventListener(
    "touchstart",
    function (e) {
      if (isAnimating) return;
      var t = e.touches[0];
      tch.sx = t.clientX;
      tch.cx = t.clientX;
      tch.ok = true;
      tch.moved = false;
      tch.baseTx = currentTranslate;
      isDragging = true;
      stopAuto();
    },
    { passive: true },
  );

  hero.addEventListener(
    "touchmove",
    function (e) {
      if (!tch.ok || isAnimating) return;
      tch.cx = e.touches[0].clientX;
      var dx = tch.cx - tch.sx;
      if (Math.abs(dx) > 5) tch.moved = true;
      // Damped + clamped drag
      var maxOff = unit;
      var off = dx * dragDamping;
      if (off > maxOff) off = maxOff;
      if (off < -maxOff) off = -maxOff;
      track.style.transition = "none";
      track.style.transform = "translate3d(" + (tch.baseTx + off) + "px,0,0)";
    },
    { passive: true },
  );

  hero.addEventListener(
    "touchend",
    function () {
      if (!tch.ok) return;
      tch.ok = false;
      isDragging = false;
      var dx = tch.cx - tch.sx;
      var threshold = slideWidth * snapThreshold;
      if (tch.moved && Math.abs(dx) > threshold) {
        if (dx > 0) prev();
        else next();
      } else {
        // Snap back
        setTransformTo(trackIdxFromX(tch.baseTx), false);
      }
      // Resume auto after idle
      setTimeout(function () {
        if (!isDragging) startAuto();
      }, autoInterval + 500);
    },
    { passive: true },
  );

  // ── Mouse ──
  var mse = { down: false, sx: 0, cx: 0, baseTx: 0, moved: false };
  hero.addEventListener("mousedown", function (e) {
    if (isAnimating) return;
    mse.down = true;
    mse.moved = false;
    mse.sx = e.clientX;
    mse.cx = e.clientX;
    mse.baseTx = currentTranslate;
    isDragging = true;
    stopAuto();
  });

  window.addEventListener("mousemove", function (e) {
    if (!mse.down || isAnimating) return;
    mse.cx = e.clientX;
    var dx = mse.cx - mse.sx;
    if (Math.abs(dx) > 5) mse.moved = true;
    var maxOff = unit;
    var off = dx * dragDamping;
    if (off > maxOff) off = maxOff;
    if (off < -maxOff) off = -maxOff;
    track.style.transition = "none";
    track.style.transform = "translate3d(" + (mse.baseTx + off) + "px,0,0)";
  });

  window.addEventListener("mouseup", function () {
    if (!mse.down) return;
    mse.down = false;
    isDragging = false;
    var dx = mse.cx - mse.sx;
    var threshold = slideWidth * snapThreshold;
    if (mse.moved && Math.abs(dx) > threshold) {
      if (dx > 0) prev();
      else next();
    } else {
      setTransformTo(trackIdxFromX(mse.baseTx), false);
    }
    setTimeout(function () {
      if (!isDragging) startAuto();
    }, autoInterval + 500);
  });

  hero.addEventListener("mouseenter", stopAuto);
  hero.addEventListener("mouseleave", function () {
    if (!isDragging) startAuto();
  });

  // ── Init ──
  setupLayout();
  // Start at first real slide (track index 1)
  setTransformTo(1, true);
  updateBars(0);
  startAuto();

  // ── Resize ──
  var resizeTimer;
  window.addEventListener("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      slideWidth = calcWidth();
      unit = slideWidth + gap;
      hero
        .querySelectorAll(".hm-hero-slide, .hm-hero-clone")
        .forEach(function (s) {
          s.style.width = slideWidth + "px";
        });
      setTransformTo(HM.heroIndex + 1, true);
    }, 150);
  });
};

// ========== SUPABASE SECTIONS ==========
async function renderSupabaseSections() {
  if (!window.supabaseClient || typeof window.supabaseClient.from !== "function") return;
  var client = window.supabaseClient;
  try {
    var { data: sections, error } = await client.from("home_sections").select("*").eq("is_active", true).order("sort_order", { ascending: true });
    if (error || !sections || !sections.length) return;
    for (var si = 0; si < sections.length; si++) {
      var sec = sections[si];
      var products = [];
      if (sec.selection_mode === "manual") {
        var { data: sp } = await client.from("section_products").select("product_id").eq("section_id", sec.id).order("sort_order", { ascending: true });
        products = (sp || []).map(function(s) { return window.BudaStore ? window.BudaStore.getProductById(s.product_id) : null; }).filter(Boolean);
      } else {
        var rules = sec.auto_rules || {};
        var all = HM.allProducts || [];
        products = all.filter(function(p) {
          if (rules.category) { var pc = (p.category || "").toLowerCase(); var rc = rules.category.toLowerCase(); if (pc.indexOf(rc) === -1) return false; }
          if (rules.source && p.source !== rules.source) return false;
          if (rules.price_min > 0 && (Number(p.price) || 0) < rules.price_min) return false;
          if (rules.price_max > 0 && (Number(p.price) || 0) > rules.price_max) return false;
          if (rules.discount_min > 0 || rules.discount_max < 100) {
            var rp = window.BudaStore ? window.BudaStore.resolveProductPrice(p) : {};
            var dp = rp.discountPercent || 0;
            if (rules.discount_min > 0 && dp < rules.discount_min) return false;
            if (rules.discount_max < 100 && dp > rules.discount_max) return false;
          }
          if (rules.rating_min > 0 && (Number(p.rating) || 0) < rules.rating_min) return false;
          return true;
        });
        if (rules.sort_by === "discount") products.sort(function(a,b) { return ((window.BudaStore ? window.BudaStore.resolveProductPrice(b).discountPercent : 0) || 0) - ((window.BudaStore ? window.BudaStore.resolveProductPrice(a).discountPercent : 0) || 0); });
        else if (rules.sort_by === "rating") products.sort(function(a,b) { return (b.rating || 0) - (a.rating || 0); });
        else if (rules.sort_by === "price") products.sort(function(a,b) { return (a.price || 0) - (b.price || 0); });
        else products.sort(function() { return 0.5 - Math.random(); });
        products = products.slice(0, Math.min(Number(sec.display_count) || 12, 10));
      }
      if (!products.length) continue;
      var sectionConfig = {
        id: "supabase-" + sec.id,
        type: "custom",
        title: sec.title || "",
        subtitle: sec.subtitle || "",
        badge: sec.badge || "",
      };
      HM.renderProductCarousel(sectionConfig, products);
    }
  } catch (_e) {
    console.warn("Supabase sections error:", _e);
  }
}

// ========== SUMMER OFFERS (mobile-only, above Most Sold / mega offers) ==========
function renderSummerSection() {
  if (!HM.contentEl) return;
  if (window.innerWidth >= 768) return;
  var megaEl = HM.contentEl.querySelector(".buda-mega-offers");
  if (!megaEl) return;
  var existing = document.getElementById("sec-hm-summer");
  if (existing) return;
  var forYouIds = [];
  var forYouSec = document.getElementById("sec-hm-offers");
  if (forYouSec) {
    forYouSec.querySelectorAll("[data-view-product]").forEach(function (el) {
      forYouIds.push(el.getAttribute("data-view-product"));
    });
  }

  var secEl = container ? container.closest(".hm-section") : null;
  if (!secEl) {
    var hidden = document.getElementById("sec-hm-summer");
    if (hidden) hidden.remove();
    return;
  }
  HM.contentEl.insertBefore(secEl, megaEl);
}

// ========== MEGA OFFERS RENDERER (Noon-style 3 columns) ==========
HM.renderMegaOffers = function (section) {
  if (!HM.allProducts.length) return null;
  var pool = [].concat(HM.allProducts);
  pool.sort(function (a, b) { return resolvePrice(b).discountPercent - resolvePrice(a).discountPercent; });
  var cfg = HOME_CONFIG._megaConfig || {};
  // Col 1: اشتري أكثر
  var col1Mode = cfg.col1_mode || 'manual';
  var col1Items = [];
  if (col1Mode === 'auto') {
    col1Items = shuffleProducts(pool).slice(0, 4);
  } else {
    if (HOME_CONFIG._megaCol1Ids && HOME_CONFIG._megaCol1Ids.length) {
      var idMap1 = {};
      HM.allProducts.forEach(function (p) { idMap1[String(p.id)] = p; });
      HOME_CONFIG._megaCol1Ids.forEach(function (pid) {
        if (idMap1[pid]) col1Items.push(idMap1[pid]);
      });
    }
    if (!col1Items.length) col1Items = shuffleProducts(pool).slice(0, 4);
  }
  // Col 2: عروض ميجا
  var col2Mode = cfg.col2_mode || 'auto';
  var col2Items = [];
  if (col2Mode === 'auto') {
    col2Items = pool.slice(0, 4);
  } else {
    if (HOME_CONFIG._megaCol2Ids && HOME_CONFIG._megaCol2Ids.length) {
      var idMap2 = {};
      HM.allProducts.forEach(function (p) { idMap2[String(p.id)] = p; });
      HOME_CONFIG._megaCol2Ids.forEach(function (pid) {
        if (idMap2[pid]) col2Items.push(idMap2[pid]);
      });
    }
    if (!col2Items.length) col2Items = pool.slice(0, 4);
  }
  var html =
    '<div class="buda-mega-offers hm-fade">' +
    '  <div class="buda-mega-col buda-mega-col-1">' +
    '    <h3 class="buda-mega-col-title"><span class="material-icons-outlined">emoji_events</span> الأكثر مبيعاً</h3>' +
    '    <div class="buda-mega-grid" id="buda-mega-grid-3">';
  col1Items.forEach(function (p, idx) {
    var rp = resolvePrice(p);
    var img = getImage(p);
    html +=
      '<div class="buda-mega-product" data-view-product="' + String(p.id) + '">' +
      '<span class="buda-mega-rank">' + (idx + 1) + '</span>' +
      (rp.hasDiscount ? '<span class="buda-mega-product-badge">-' + rp.discountPercent + '%</span>' : '') +
      '<div class="buda-mega-product-img-wrap"><div class="buda-pulse-dot" data-pulse-dot="' + String(p.id) + '"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img class="buda-mega-product-img" src="' + img + '" alt="' + escapeHtml(p.name || '') + '" loading="lazy" onerror="this.style.display=\'none\'" /></div>' +
      '<div class="buda-mega-product-info">' +
      '<p class="buda-mega-product-name">' + escapeHtml((p.name || '').slice(0, 25)) + '</p>' +
      '<span class="buda-mega-product-price">' + formatMoney(rp.finalPrice) + '</span>' +
      (rp.hasDiscount ? '<span class="buda-mega-product-old">' + formatMoney(rp.originalPrice) + '</span>' : '') +
      '</div></div>';
  });
  html +=
    '    </div></div>' +
    '  <div class="buda-mega-col buda-mega-col-2">' +
    '    <h3 class="buda-mega-col-title"><span class="material-icons-outlined">bolt</span> عروض خاطفة</h3>' +
    '    <div class="buda-mega-grid" id="buda-mega-grid-2">';
  col2Items.forEach(function (p) {
    var rp = resolvePrice(p);
    var img = getImage(p);
    html +=
      '<div class="buda-mega-product" data-view-product="' + String(p.id) + '">' +
      (rp.hasDiscount ? '<span class="buda-mega-stamp">-' + rp.discountPercent + '%</span>' : '') +
      '<div class="buda-mega-product-img-wrap"><div class="buda-pulse-dot" data-pulse-dot="' + String(p.id) + '"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img class="buda-mega-product-img" src="' + img + '" alt="' + escapeHtml(p.name || '') + '" loading="lazy" onerror="this.style.display=\'none\'" /></div>' +
      '<div class="buda-mega-product-info">' +
      '<p class="buda-mega-product-name">' + escapeHtml((p.name || '').slice(0, 25)) + '</p>' +
      '<span class="buda-mega-product-price">' + formatMoney(rp.finalPrice) + '</span>' +
      (rp.hasDiscount ? '<span class="buda-mega-product-old">' + formatMoney(rp.originalPrice) + '</span>' : '') +
      (rp.hasDiscount ? '<span class="buda-mega-product-discount">-' + rp.discountPercent + '%</span>' : '') +
      '</div></div>';
  });
  // Col 3: banners from Supabase or defaults
  var banners = HOME_CONFIG._megaBanners && HOME_CONFIG._megaBanners.length ? HOME_CONFIG._megaBanners : [
    { image_url: '../assets/images/Home/ar_mb_eg-sfu-01_(14).1782231635.9679332_20260701054344.png', link_url: 'products.html?category=electronics', title: 'إلكترونيات', subtitle: 'خصم يصل إلى 50%' },
    { image_url: '../assets/images/Home/ar_mb_eg-sfu-01.1782196424.5733478_20260701065112.png', link_url: 'products.html?category=beauty-and-care', title: 'عروض التجميل', subtitle: 'تسوق الآن' }
  ];
  html +=
    '    </div></div>' +
    '  <div class="buda-mega-col buda-mega-col-3">' +
    '    <h3 class="buda-mega-col-title"><span class="material-icons-outlined">confirmation_number</span> كوبونات التوفير</h3>' +
    '    <div class="buda-mega-banners">';
  banners.forEach(function (b) {
    html +=
      '      <a class="buda-mega-banner buda-coupon" href="' + escapeHtml(b.link_url || '#') + '">' +
      '        <span class="buda-coupon-tag">وفّر أكثر</span>' +
      '        <div class="hm-banner-img"><div class="buda-pulse-dot"><div class="buda-pulse-dot-inner"><div class="buda-pulse-dot-circle"></div></div></div><img src="' + getImagePathRaw(b.image_url) + '" alt="" loading="lazy" onerror="this.closest(\'.buda-mega-banner\').style.display=\'none\'" /></div>' +
      '        <div class="buda-mega-banner-overlay"><strong>' + escapeHtml(b.title || '') + '</strong><span>' + escapeHtml(b.subtitle || '') + '</span></div>' +
      '      </a>';
  });
  html +=
    '    </div>' +
    '  </div></div>';
  var temp = document.createElement('div');
  temp.innerHTML = html;
  var el = temp.firstElementChild;
  if (!HM.contentEl) return null;
  HM.contentEl.appendChild(el);
  attachProductCardEvents(el);
  return el;
};

// ========== HOME-SPECIFIC HEADER ENHANCEMENTS (search autocomplete with products) ==========
function initBudaUI() {
  if (window._budaHomeUIInited) return;
  window._budaHomeUIInited = true;

  var searchInput = document.getElementById('search-input');
  var suggestionItems = document.getElementById('budaSearchSuggestionItems');
  var searchWrap = searchInput ? searchInput.closest('.buda-header__search') : null;

  function renderSuggestions(term) {
    if (!suggestionItems || !term.trim()) { if (suggestionItems) suggestionItems.innerHTML = ''; return; }
    var products = HM.allProducts || [];
    var matched = products.filter(function (p) {
      return (p.name || '').toLowerCase().indexOf(term.toLowerCase()) > -1;
    }).slice(0, 5);
    if (!matched.length) { suggestionItems.innerHTML = ''; return; }
    suggestionItems.innerHTML = matched.map(function (p) {
      return '<div class="buda-search-dd-item" data-search-term="' + escapeHtml(p.name) + '">' +
        '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg> ' + escapeHtml(p.name) + '</div>';
    }).join('');
    suggestionItems.querySelectorAll('[data-search-term]').forEach(function (el) {
      el.addEventListener('click', function () {
        var term = el.getAttribute('data-search-term');
        if (term) window.location.href = 'search.html?q=' + encodeURIComponent(term);
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('focus', function () {
      var target = searchInput.getAttribute('data-search-target') || 'search.html';
      window.location.href = target;
    });
    searchInput.addEventListener('input', function () {
      var val = searchInput.value.trim();
      if (val) { renderSuggestions(val); }
    });
  }
}

// Override renderSection to include mega-offers
var _origRenderSection = HM.renderSection;
HM.renderSection = function (section) {
  if (section.type === 'mega-offers') {
    return HM.renderMegaOffers(section);
  }
  return _origRenderSection(section);
};

// ========== DYNAMIC CONFIG (cached → edge API → Supabase) ==========
// The home config (hero, banners, sections) is the top LCP bottleneck, so it
// resolves from three tiers — returning visitors paint instantly with zero
// network, and even first visitors skip Supabase's per-query latency:
//   1. local cache (10 min)            — instant, no network
//   2. /api/home-config (CDN-cached)   — one fast edge request
//   3. direct parallel Supabase reads  — fallback (local dev / API outage)

var HM_CONFIG_CACHE_KEY_PREFIX = "hm_config_cache_v2_";
var HM_CONFIG_CACHE_TTL_MS = 10 * 60 * 1000;
// Hero slides, banners and category tiles are stored per country, so the local
// cache has to be per country too — one shared key replayed the previous
// market's artwork right after a country switch.
function hmConfigCacheKey(country) {
  return HM_CONFIG_CACHE_KEY_PREFIX + (String(country || "NONE").toUpperCase());
}

function _hmCurrentDevice() { return window.innerWidth >= 1024 ? 'desktop' : 'mobile'; }
function _hmPickDeviceRows(rows, device) {
  if (!rows || !rows.length) return rows;
  var exact = rows.filter(function (r) { return r.device === device; });
  if (exact.length) return exact;
  var fallback = rows.filter(function (r) { return !r.device || r.device === 'mobile'; });
  return fallback.length ? fallback : rows;
}

function hmReadConfigCache(country) {
  try {
    var raw = localStorage.getItem(hmConfigCacheKey(country));
    if (!raw) return null;
    var parsed = JSON.parse(raw);
    if (!parsed || !parsed.data || Number(parsed.at) + HM_CONFIG_CACHE_TTL_MS < Date.now()) return null;
    return parsed.data;
  } catch (_e) { return null; }
}

function hmWriteConfigCache(data, country) {
  try {
    localStorage.setItem(hmConfigCacheKey(country), JSON.stringify({ at: Date.now(), data: data }));
  } catch (_e) {}
}

// Maps a raw config payload (rows produced by /api/home-config or by the
// direct Supabase reads below) into HOME_CONFIG. Device-filtering runs here
// so both transport tiers share exactly the same mapping.
function hmApplyDynamicData(data) {
  if (!data) return;
  var device = _hmCurrentDevice();

  if (Array.isArray(data.hero) && data.hero.length) {
    var heroRows = _hmPickDeviceRows(data.hero, device);
    if (heroRows.length) {
      HOME_CONFIG.heroSlides = heroRows.map(function (s) {
        return { img: s.image_url, link: s.link_url && s.link_url !== '#' ? s.link_url : undefined };
      });
    }
  }

  if (Array.isArray(data.categories) && data.categories.length) {
    HOME_CONFIG.categories = data.categories.map(function (c) {
      return { name: c.name, img: c.image_url, link: c.link_url };
    });
  }

  // Banner top — replace the first banner entry with dynamic data
  if (Array.isArray(data.banners) && data.banners.length) {
    var bannerRows = _hmPickDeviceRows(data.banners, device);
    if (bannerRows.length) {
      var b = bannerRows[0];
      if (b.type === 'image_banner' && b.image_url) {
        HOME_CONFIG.banners[0] = {
          url: b.image_url,
          link: b.link_url || '#',
          size: 'wide',
          _dynamic: { type: 'image_banner', bg: 'transparent', border: 'none', padding: '0' }
        };
      } else {
        HOME_CONFIG.banners[0] = {
          url: '',
          link: b.link_url || '#',
          size: 'wide',
          _dynamic: {
            type: 'icon_banner',
            icon: b.icon || 'local_shipping',
            heading: b.heading || '',
            subtext: b.subtext || '',
            bg: b.background_color || '#f8f4ff',
            border: b.border_color || '#f3e8ff',
            textColor: b.text_color || '#1a2530',
            accentColor: b.accent_color || '#7c3aed'
          }
        };
      }
    }
  }

  if (data.megaConfig && typeof data.megaConfig === 'object') HOME_CONFIG._megaConfig = data.megaConfig;
  if (Array.isArray(data.megaCol1)) HOME_CONFIG._megaCol1Ids = data.megaCol1;
  if (Array.isArray(data.megaCol2)) HOME_CONFIG._megaCol2Ids = data.megaCol2;
  if (Array.isArray(data.megaBanners) && data.megaBanners.length) HOME_CONFIG._megaBanners = data.megaBanners;

  if (Array.isArray(data.smartCategories) && data.smartCategories.length) {
    HOME_CONFIG._smartCategories = data.smartCategories.map(function (c) {
      var gf = /^#[0-9a-fA-F]{6}$/.test(String(c.gradient_from || '')) ? c.gradient_from : '#1e2a3a';
      var gt = /^#[0-9a-fA-F]{6}$/.test(String(c.gradient_to || '')) ? c.gradient_to : '#33404f';
      return {
        title: c.title,
        subtitle: c.subtitle || '',
        image_url: c.image_url,
        link_url: c.link_url || '#',
        gradient_from: gf,
        gradient_to: gt,
      };
    });
  }

  if (Array.isArray(data.adBanners) && data.adBanners.length) {
    HOME_CONFIG._adBanners = _hmPickDeviceRows(data.adBanners, device);
  }
}

async function hmFetchConfigViaApi(country) {
  try {
    var host = String(location.hostname || "");
    if (location.protocol === "file:" || /^(localhost|127\.0\.0\.1|\[::1\])$/.test(host)) return null;
    var url = "/api/home-config?country=" + encodeURIComponent(country || "EG");
    var resp = await fetch(url, { headers: { Accept: "application/json" } });
    if (!resp.ok) return null;
    var data = await resp.json();
    var hasData = data && (Array.isArray(data.hero) || Array.isArray(data.banners));
    return hasData ? data : null;
  } catch (_e) { return null; }
}

HM.loadDynamicConfig = async function () {
  try {
    // Read the resolved selection, not the raw legacy mirror key, so a
    // geo-detected country is honoured.
    var country = (window.TaagerIntegration?.getSelectedCountry?.() || {}).code
      || localStorage.getItem('userCountry')
      || 'EG';

    // Tier 1 — instant local cache, no network at all
    var cached = hmReadConfigCache(country);
    if (cached) { hmApplyDynamicData(cached); return; }

    // Tier 2 — single CDN-cached edge request
    var viaApi = await hmFetchConfigViaApi(country);
    if (viaApi) {
      hmApplyDynamicData(viaApi);
      hmWriteConfigCache(viaApi, country);
      return;
    }

    // Tier 3 — direct parallel Supabase reads (local dev / API outage)
    var raw = await hmLoadConfigFromSupabase(country);
    if (!raw) return;
    hmApplyDynamicData(raw);
    hmWriteConfigCache(raw, country);
  } catch (e) {
    console.warn('[HM] Failed to load dynamic config:', e);
  }
};

async function hmLoadConfigFromSupabase(country) {
  if (typeof getSupabaseClient !== 'function') return null;
  var client = getSupabaseClient();
  if (!client) return null;

  // Get section IDs for this country (fall back to EG when the stored country has no page config)
  var pageSecReq = await client.from('home_page_sections').select('id,section_type').eq('country', country).eq('is_active', true);
  var pageSections = pageSecReq.data;
  if (!pageSecReq.error && (!pageSections || !pageSections.length)) {
    var psFb = await client.from('home_page_sections').select('id,section_type').eq('country', 'EG').eq('is_active', true);
    if (psFb.data && psFb.data.length) pageSections = psFb.data;
  }
  if (!pageSections || !pageSections.length) return null;

  var sectionMap = {};
  pageSections.forEach(function (s) { sectionMap[s.section_type] = s.id; });

  var raw = {};

  // Fire all section queries in parallel — they only depend on the section
  // ids above, never on each other's rows. The slowest one (typically the
  // hero slides) now caps the total time instead of stacking sequentially.
  var configQueries = [];

  // 1. Hero slides (raw rows kept; device filtering happens in hmApplyDynamicData)
  if (sectionMap.hero) {
    configQueries.push((async function () {
      var { data: heroSlides } = await client.from('home_hero_slides').select('*').eq('section_id', sectionMap.hero).order('sort_order');
      if (heroSlides && heroSlides.length) raw.hero = heroSlides;
    })());
  }

  // 2. Categories
  if (sectionMap.categories) {
    configQueries.push((async function () {
      var { data: cats } = await client.from('home_categories').select('*').eq('section_id', sectionMap.categories).order('sort_order');
      if (cats && cats.length) raw.categories = cats;
    })());
  }

  // 3. Banner top
  if (sectionMap.banner_top) {
    configQueries.push((async function () {
      var { data: banners } = await client.from('home_banners').select('*').eq('section_id', sectionMap.banner_top).order('sort_order');
      if (banners && banners.length) raw.banners = banners;
    })());
  }

  // 4. Mega offers — config, then both columns, then banners (internal order kept)
  if (sectionMap.mega_offers) {
    configQueries.push((async function () {
      var megaConfig = {};
      try {
        var { data: megaCfg } = await client.from('home_section_config').select('config_key,config_value').eq('section_id', sectionMap.mega_offers);
        if (megaCfg) megaCfg.forEach(function (c) { megaConfig[c.config_key] = c.config_value; });
      } catch(e) { /* table not ready yet */ }
      if (Object.keys(megaConfig).length) raw.megaConfig = megaConfig;

      async function _fetchMegaCol(sid, col) {
        var q = client.from('home_mega_products').select('product_id').eq('section_id', sid).order('sort_order');
        if (window.__hasMegaCol !== false) {
          q = q.eq('col', col);
        }
        try {
          var { data } = await q;
          return data ? data.map(function(p) { return p.product_id; }) : [];
        } catch(e) {
          if (window.__hasMegaCol === undefined) { window.__hasMegaCol = false; }
          return [];
        }
      }
      raw.megaCol1 = await _fetchMegaCol(sectionMap.mega_offers, 1);
      raw.megaCol2 = await _fetchMegaCol(sectionMap.mega_offers, 2);

      var { data: megaBanners } = await client.from('home_mega_banners').select('*').eq('section_id', sectionMap.mega_offers).order('sort_order');
      if (megaBanners && megaBanners.length) raw.megaBanners = megaBanners;
    })());
  }

  // 5. Smart Category Showcase — runs independently so a failing step
  //    above never leaves the section empty (renderer shows default cards)
  configQueries.push((async function () {
    try {
      var smartCc = (window.TaagerIntegration?.getSelectedCountry?.() || {}).code || country || 'EG';
      var smartRows = null;
      var scReq = await client.from('smart_category_showcase').select('*').eq('is_active', true).eq('country_code', smartCc).order('sort_order');
      if (!scReq.error && scReq.data && scReq.data.length) smartRows = scReq.data;
      if (!smartRows) {
        var scFbReq = await client.from('smart_category_showcase').select('*').eq('is_active', true).eq('country_code', 'EG').order('sort_order');
        if (!scFbReq.error && scFbReq.data && scFbReq.data.length) smartRows = scFbReq.data;
      }
      if (smartRows && smartRows.length) raw.smartCategories = smartRows;
    } catch (e) {
      console.warn('[HM] Failed to load smart categories:', e);
    }
  })());

  // 6. Ad banners
  if (sectionMap && sectionMap.ad_banners) {
    configQueries.push((async function () {
      try {
        var { data: adBanners } = await client.from('home_ad_banners').select('*').eq('section_id', sectionMap.ad_banners).eq('is_active', true).order('sort_order');
        if (adBanners && adBanners.length) raw.adBanners = adBanners;
      } catch (e) {
        console.warn('[HM] Failed to load ad banners:', e);
      }
    })());
  }

  await Promise.all(configQueries);
  return raw;
}

// ========== COUNTRY GATE (mandatory country selection before browsing) ==========
function initCountryGate() {
  var gate = document.getElementById("hm-country-gate");
  if (!gate) return;

  var optionsEl = document.getElementById("hmCountryGateOptions");
  var opened = false;

  function listCountries() {
    if (!window.TaagerIntegration || !window.TaagerIntegration.getAvailableCountries) return [];
    return window.TaagerIntegration.getAvailableCountries();
  }

  function flagEmoji(country) {
    if (!country || !country.flag) return "";
    return /[^\x00-\x7F]/.test(String(country.flag)) ? String(country.flag) : "";
  }

  function openGate() {
    if (opened) return;
    opened = true;
    gate.classList.add("is-open");
    gate.setAttribute("aria-hidden", "false");
    document.body.classList.add("hm-gate-open");
  }

  function closeGate() {
    if (!opened) return;
    opened = false;
    gate.classList.remove("is-open");
    gate.setAttribute("aria-hidden", "true");
    document.body.classList.remove("hm-gate-open");
  }

  function maybeOpen() {
    if (!window.TaagerIntegration || !window.TaagerIntegration.getSelectedCountry) return;
    var selected = window.TaagerIntegration.getSelectedCountry();
    if (selected && selected.code) closeGate();
    else openGate();
  }

  var countries = listCountries();
  if (window.TaagerIntegration && optionsEl && countries.length) {
    optionsEl.innerHTML = countries
      .map(function (country) {
        var flag = flagEmoji(country);
        return (
          '<button type="button" class="hm-country-gate__option" data-gate-country="' +
          country.code +
          '">' +
          (flag ? '<span class="hm-country-gate__flag">' + flag + "</span>" : "") +
          "<span>" +
          country.name +
          "</span>" +
          "</button>"
        );
      })
      .join("");

    optionsEl.querySelectorAll("[data-gate-country]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var code = btn.getAttribute("data-gate-country");
        var target = null;
        for (var i = 0; i < countries.length; i++) {
          if (countries[i].code === code) {
            target = countries[i];
            break;
          }
        }
        if (target) {
          window.TaagerIntegration.setSelectedCountry(target);
          closeGate();
        }
      });
    });
  }

  document.addEventListener("boda:country-changed", function () {
    maybeOpen();
  });

  // Small delay so any startup country restore (profile) can finish first
  setTimeout(maybeOpen, 250);
}

// ========== MOBILE: HIDE HEADER TOP-ROW ON SCROLL DOWN (search stays) ==========
function initScrollHeaderHider() {
  if (window._budaScrollHeaderHider) return;
  window._budaScrollHeaderHider = true;
  if (
    window.matchMedia &&
    !window.matchMedia("(max-width: 767px)").matches
  )
    return;

  var HIDE_DELAY = 750;
  var SHOW_DELAY = 1250;
  var lastY = Math.max(0, window.pageYOffset || 0);
  var timer = null;
  var ignoreUntil = 0;

  function clearTimer() {
    if (timer) {
      clearTimeout(timer);
      timer = null;
    }
  }
  function hideHeader() {
    if (!document.body.classList.contains("hm-scrolled-down"))
      document.body.classList.add("hm-scrolled-down");
    ignoreUntil = Date.now() + 500;
  }
  function showHeader() {
    if (document.body.classList.contains("hm-scrolled-down"))
      document.body.classList.remove("hm-scrolled-down");
    ignoreUntil = Date.now() + 500;
  }

  function evalState() {
    var y = Math.max(0, window.pageYOffset || 0);
    if (Date.now() < ignoreUntil) {
      lastY = y;
      return;
    }
    var down = y > lastY + 10;
    var up = y < lastY - 10;
    lastY = y;
    if (y <= 60) {
      clearTimer();
      showHeader();
      return;
    }
    var hidden = document.body.classList.contains("hm-scrolled-down");
    if (down) {
      if (hidden) {
        clearTimer();
        return;
      }
      if (timer) return;
      timer = setTimeout(function () {
        timer = null;
        hideHeader();
      }, HIDE_DELAY);
    } else if (up) {
      if (!hidden) {
        clearTimer();
        return;
      }
      if (timer) return;
      timer = setTimeout(function () {
        timer = null;
        showHeader();
      }, SHOW_DELAY);
    }
  }

  var ticking = false;
  window.addEventListener(
    "scroll",
    function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(function () {
        ticking = false;
        evalState();
      });
    },
    { passive: true }
  );
}

// ========== INIT ==========
HM.init = async function () {
  var isHome = document.getElementById("hm-content") !== null;
  if (!isHome) return;
  HM.contentEl = document.getElementById("hm-content");
  initBudaUI();
  initScrollHeaderHider();
  initCountryGate();
  if (
    window.skeletonLoader &&
    typeof window.skeletonLoader.hideSkeleton === "function"
  ) {
    window.skeletonLoader.hideSkeleton(document.body);
  }

  document.documentElement.lang = "ar";
  document.documentElement.dir = "rtl";
  if (window.BudaStore?.updateCartCount) window.BudaStore.updateCartCount();
  var deliverTo = document.getElementById("deliver-to-text");
  if (deliverTo) {
    var email = String(localStorage.getItem("userEmail") || "").trim();
    var selected = "";
    if (email) {
      var country = "EG";
      try { country = localStorage.getItem("userCountry") || "EG"; } catch {}
      if (window.TaagerIntegration && window.TaagerIntegration.getSelectedCountry) {
        var selC = window.TaagerIntegration.getSelectedCountry();
        if (selC && selC.code) country = selC.code;
      }
      var selKey = "buda_selected_address_" + email + "_" + country;
      var allKey = "buda_saved_addresses_" + email + "_" + country;
      var selId = localStorage.getItem(selKey) || '';
      try { selId = JSON.parse(selId); } catch {}
      if (selId) {
        var all = []; try { all = JSON.parse(localStorage.getItem(allKey) || '[]'); } catch {}
        var found = all.find(function (a) { return String(a.id) === String(selId); });
        if (found) {
          selected = found.fullAddress || found.area || found.street || found.building || found.label || found.name || '';
        }
      }
      if (!selected) selected = localStorage.getItem("selected_address_" + email) || "";
    }
    deliverTo.textContent = selected || "اختر عنوان التوصيل";
  }

  // Resolve the visitor's country before anything reads a catalog, so a Saudi
  // visitor never sees an Egyptian first paint. This resolves instantly when a
  // country is already stored and is bounded by the geo endpoint's own timeout.
  if (window.TaagerIntegration && typeof window.TaagerIntegration.detectCountry === "function") {
    try {
      await window.TaagerIntegration.detectCountry();
    } catch (_e) {
      console.warn("[HM] country detection failed, using stored selection");
    }
  }

  // Start data loading in PARALLEL so rendering never waits on a
  // sequential config → products chain.
  var configPromise = HM.loadDynamicConfig();
  var productsPromise = getHomeSourceProducts();
  var skeletonEl = hmPrepareSkeleton();

  // PHASE 1 — top-of-page (banner, hero, categories, features) renders as
  // soon as the lightweight dynamic config is ready, before products arrive.
  if (configPromise) await configPromise;
  HM.preloadHeroLcp();
  if (skeletonEl) {
    await hmRenderStaticSkeleton(skeletonEl);
  }
  HM.initHeroSlider();

  // PHASE 2 — product sections render once the products feed resolves.
  var source = [];
  try {
    source = await productsPromise;
  } catch (_e) {
    console.warn("home products fetch failed:", _e);
    source = getLocalProducts();
  }
  HM.allProducts = normalizeProducts(source);
  HM.taagerOnly = HM.allProducts.filter(function (p) {
    return p.source === "taager";
  });

  if (skeletonEl) {
    await hmRenderProductSkeleton(skeletonEl);
  } else {
    HM.contentEl.innerHTML = "";
    HOME_CONFIG.sections.forEach(function (section) {
      HM.renderSection(section);
    });
    HM.initHeroSlider();
    startNoonBadgeRotator();
    hmApplyLoaded();
  }
  renderSummerSection();

  // Render dynamic sections from Supabase
  renderSupabaseSections();

  // Taager extra — render once, no auto-rotation
  function refreshTaagerExtraSections() {
    taagerExtraRotationOffset++;
    HOME_CONFIG.sections.forEach(function (sec) {
      if (sec.type === "taager-extra") {
        var el = document.getElementById("sec-" + sec.id);
        if (el) el.remove();
        HM.renderTaagerExtra(sec);
      }
    });
  }

  // Wishlist sync
  document.addEventListener("boda:wishlist-updated", function () {
    syncWishlistButtons(document);
  });

  // Products updated
  document.addEventListener("boda:products-updated", async function () {
    invalidateHomeProductsSourceCache();
    lastRandomProductIds = [];
    taagerExtraRotationOffset = 0;
    var source = await getHomeSourceProducts({ forceRefresh: true });
    HM.allProducts = normalizeProducts(source);
    HM.taagerOnly = HM.allProducts.filter(function (p) {
      return p.source === "taager";
    });
    HM.contentEl.innerHTML = "";
    HM.renderAll();
    renderSummerSection();
  });

  // Country changed
  document.addEventListener("boda:country-changed", async function () {
    invalidateHomeProductsSourceCache();
    lastRandomProductIds = [];
    taagerExtraRotationOffset = 0;
    await HM.loadDynamicConfig();
    var source = await getHomeSourceProducts({ forceRefresh: true });
    HM.allProducts = normalizeProducts(source);
    HM.taagerOnly = HM.allProducts.filter(function (p) {
      return p.source === "taager";
    });
    HM.contentEl.innerHTML = "";
    HM.renderAll();
    renderSummerSection();
  });

  // Geo detection that lands after the first render (e.g. the shell resolved it
  // on its own) still has to repaint the catalog for the detected market.
  document.addEventListener("boda:country-detected", async function (e) {
    var detected = e && e.detail;
    if (!detected || !detected.code) return;
    invalidateHomeProductsSourceCache();
    lastRandomProductIds = [];
    taagerExtraRotationOffset = 0;
    await HM.loadDynamicConfig();
    var source = await getHomeSourceProducts({ forceRefresh: true });
    HM.allProducts = normalizeProducts(source);
    HM.taagerOnly = HM.allProducts.filter(function (p) {
      return p.source === "taager";
    });
    HM.contentEl.innerHTML = "";
    HM.renderAll();
    renderSummerSection();
  });
};

document.addEventListener("DOMContentLoaded", function () {
  HM.init();
});
