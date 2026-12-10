/**
 * CSRGO Tools - Category Page Component
 * Renders category hero section, grid of tools in that category, and other categories section.
 * Hero card and tool cards use exactly the same styles as the /tools/ library page.
 */

let isCategoryPageRendered = false;
let categoryFavoriteIds = new Set();

// Accent colour per category (used by the "Other Categories" cards)
const CATEGORY_ACCENTS = {
  "image-tools": "emerald",
  "text-tools": "blue",
  "developer-tools": "orange",
  "math-calculators": "rose",
  "unit-converters": "amber",
  "security-tools": "indigo"
};

function getCategoryAccent(categoryId) {
  return CATEGORY_ACCENTS[categoryId] || "blue";
}

// Each tool's own colour comes from its "bg-<color>-50" class in app.js
function getToolAccent(tool) {
  const match = (tool.color || "").match(/bg-([a-z]+)-50/);
  return match ? match[1] : "blue";
}

function initCategoryPage(categoryId, title, description, icon, color) {
  if (isCategoryPageRendered) return;
  isCategoryPageRendered = true;

  const cat = (window.categories || []).find(c => c.id === categoryId);
  const pageTitle = title || (cat ? cat.name : categoryId);
  const pageDesc = description || (cat ? cat.description : getCategoryDescription(categoryId));
  const pageIcon = icon || (cat ? cat.icon : "grid");
  const toolCount = (window.tools || []).filter(t => t.category === categoryId).length;

  document.title = `${pageTitle} - CSRGO Tools`;

  // Hero card: same markup and classes as the /tools/ page header card
  const heroEl = document.getElementById("categoryHeroSection");
  if (heroEl) {
    heroEl.className = "";
    heroEl.innerHTML = `
      <div class="relative bg-white dark:bg-[#141B3D] rounded-2xl p-6 md:p-8 border border-gray-200/80 dark:border-gray-700/50 shadow-sm overflow-hidden group">
        <div class="absolute -top-32 -right-32 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/15 transition-colors duration-700"></div>
        <div class="absolute -bottom-32 -left-32 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none group-hover:bg-purple-500/15 transition-colors duration-700"></div>

        <div class="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div class="max-w-2xl">
            <div class="flex items-center gap-3 mb-3">
              <div class="w-12 h-12 rounded-2xl bg-gradient-to-r from-blue-500 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
                <i data-lucide="${pageIcon}" class="w-6 h-6"></i>
              </div>
              <div>
                <h1 class="text-2xl sm:text-3xl md:text-4xl font-black text-gray-900 dark:text-white tracking-tight leading-tight">
                  ${pageTitle}
                </h1>
              </div>
            </div>
            <p class="text-sm sm:text-base text-gray-600 dark:text-gray-400 leading-relaxed">
              ${pageDesc} <span class="font-bold text-gray-900 dark:text-white">${toolCount}</span> free tools, 100% private and client-side.
            </p>
          </div>

          <div class="self-start md:self-center shrink-0">
            <button type="button" onclick="copyCategoryPageUrl()" id="shareCategoryBtn"
              class="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-br from-slate-600 to-slate-800 hover:from-slate-500 hover:to-slate-700 text-white font-semibold text-xs sm:text-sm shadow-md shadow-slate-500/20 hover:shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all duration-300"
              title="Share this page" aria-label="Share">
              <i data-lucide="share-2" id="shareCategoryIcon" class="w-4 h-4"></i>
              <span id="shareCategoryText">Share</span>
            </button>
          </div>
        </div>
      </div>
    `;
  }

  if (window.lucide) {
    lucide.createIcons();
  }

  loadCategoryFavorites().then(() => renderTools(categoryId));
}

// Share button (same behaviour as the /tools/ page)
window.copyCategoryPageUrl = function () {
  const url = window.location.href;
  const onCopied = () => {
    const text = document.getElementById("shareCategoryText");
    const icon = document.getElementById("shareCategoryIcon");
    const btn = document.getElementById("shareCategoryBtn");
    if (text) text.textContent = "Copied!";
    if (icon) icon.setAttribute("data-lucide", "check");
    if (btn) btn.classList.add("from-emerald-600", "to-teal-700");
    if (window.lucide) lucide.createIcons();
    setTimeout(() => {
      if (text) text.textContent = "Share";
      const freshIcon = document.getElementById("shareCategoryIcon");
      if (freshIcon) freshIcon.setAttribute("data-lucide", "share-2");
      if (btn) btn.classList.remove("from-emerald-600", "to-teal-700");
      if (window.lucide) lucide.createIcons();
    }, 2000);
  };
  const fallback = () => {
    const input = document.createElement("input");
    input.value = url;
    document.body.appendChild(input);
    input.select();
    try { document.execCommand("copy"); onCopied(); } catch (err) {}
    document.body.removeChild(input);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(url).then(onCopied).catch(fallback);
  } else {
    fallback();
  }
};

async function loadCategoryFavorites() {
  if (window.toolsDB && typeof window.toolsDB.getFavorites === "function") {
    try {
      const favs = await window.toolsDB.getFavorites();
      categoryFavoriteIds = new Set(favs.map(f => f.id));
    } catch (e) {
      console.error("Failed to load favorites", e);
    }
  }
}

// Favourite star (same behaviour as the /tools/ page)
window.toggleToolFavorite = async function (e, toolId) {
  e.preventDefault();
  e.stopPropagation();
  const tool = (window.tools || []).find(t => t.id === toolId);
  if (!tool) return;
  const btn = document.getElementById(`fav-btn-${toolId}`);
  if (categoryFavoriteIds.has(toolId)) {
    categoryFavoriteIds.delete(toolId);
    if (window.toolsDB) { try { await window.toolsDB.removeFavorite(toolId); } catch (err) {} }
    if (btn) {
      btn.classList.remove("text-amber-500", "fill-amber-500");
      btn.classList.add("text-gray-400");
      btn.title = "Add to favorites";
      const star = btn.querySelector("svg");
      if (star) star.classList.remove("fill-current");
    }
  } else {
    categoryFavoriteIds.add(toolId);
    if (window.toolsDB) { try { await window.toolsDB.addFavorite(tool); } catch (err) {} }
    if (btn) {
      btn.classList.remove("text-gray-400");
      btn.classList.add("text-amber-500", "fill-amber-500");
      btn.title = "Remove from favorites";
      const star = btn.querySelector("svg");
      if (star) star.classList.add("fill-current");
    }
  }
};

// Tool card: same markup and classes as the /tools/ page cards
function renderCategoryToolCard(tool) {
  const c = getToolAccent(tool);
  const isFav = categoryFavoriteIds.has(tool.id);
  const href = tool.url.startsWith("/") ? tool.url : "/" + tool.url;
  return `
    <div class="group relative flex items-center gap-3.5 p-3.5 bg-white dark:bg-[#141B3D] rounded-xl border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-lg hover:shadow-${c}-500/15 hover:-translate-y-0.5 hover:border-${c}-300 dark:hover:border-${c}-500/50 transition-all duration-300 overflow-hidden">
      <span class="absolute inset-0 bg-gradient-to-r from-${c}-50/80 to-transparent dark:from-${c}-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></span>
      <a href="${href}" class="absolute inset-0 z-10 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-${c}-500" aria-label="Open ${tool.name}"></a>

      <div class="relative w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-${c}-400 to-${c}-600 text-white flex items-center justify-center shadow-md shadow-${c}-500/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
        <i data-lucide="${tool.icon || "wrench"}" class="w-5 h-5"></i>
      </div>

      <div class="relative min-w-0 flex-1">
        <h3 class="text-sm sm:text-[15px] font-bold text-gray-900 dark:text-white truncate group-hover:text-${c}-600 dark:group-hover:text-${c}-400 transition-colors">
          ${tool.name}
        </h3>
        <p class="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">
          ${tool.description}
        </p>
      </div>

      <button
        type="button"
        id="fav-btn-${tool.id}"
        onclick="toggleToolFavorite(event, '${tool.id}')"
        class="relative z-20 self-start -mt-1 -mr-1 w-8 h-8 rounded-lg hover:bg-amber-50 dark:hover:bg-amber-500/10 hover:text-amber-500 flex items-center justify-center transition-colors ${isFav ? "text-amber-500 fill-amber-500" : "text-gray-400"}"
        title="${isFav ? "Remove from favorites" : "Add to favorites"}"
        aria-label="Favorite"
      >
        <i data-lucide="star" class="w-4 h-4 ${isFav ? "fill-current" : ""}"></i>
      </button>
    </div>
  `;
}

function renderTools(categoryId) {
  const toolsList = (window.tools || []).filter(t => t.category === categoryId);
  const grid = document.getElementById("tools-grid");
  if (!grid) return;

  if (toolsList.length !== 0) {
    grid.innerHTML = toolsList.map(renderCategoryToolCard).join("");

    if (window.lucide) {
      lucide.createIcons();
    }

    renderOtherCategories(categoryId);
  } else {
    grid.innerHTML = `
      <div class="col-span-full text-center py-12">
        <div class="w-16 h-16 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-4">
          <i data-lucide="alert-circle" class="w-8 h-8 text-gray-400"></i>
        </div>
        <p class="text-gray-400 text-lg">No tools found in this category.</p>
      </div>
    `;

    if (window.lucide) {
      lucide.createIcons();
    }
  }
}

function renderOtherCategories(currentCategoryId) {
  const otherCats = (window.categories || []).filter(c => c.id !== currentCategoryId);
  const otherContainer = document.getElementById("otherCategoriesSection");
  if (!otherContainer) return;

  otherContainer.innerHTML = `
    <div class="relative bg-white dark:bg-[#141B3D] rounded-2xl p-5 sm:p-6 md:p-8 border border-gray-200/80 dark:border-gray-700/50 shadow-sm overflow-hidden">
      <div class="absolute -top-32 -left-32 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
      <div class="absolute -bottom-32 -right-32 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <!-- Section header -->
      <div class="relative flex items-center justify-between gap-4 mb-5 sm:mb-6">
        <div class="flex items-center gap-3 min-w-0">
          <div class="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl bg-gradient-to-r from-purple-500 to-blue-600 text-white flex items-center justify-center shadow-lg shadow-purple-500/20">
            <i data-lucide="layers" class="w-5 h-5"></i>
          </div>
          <div class="min-w-0">
            <h2 class="text-lg sm:text-xl md:text-2xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">Explore Other Categories</h2>
            <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 truncate">More free tool collections, all client-side</p>
          </div>
        </div>
        <a href="/tools/" class="hidden sm:inline-flex shrink-0 items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 text-sm font-bold hover:bg-blue-100 dark:hover:bg-blue-500/20 transition-colors">
          All tools <i data-lucide="arrow-right" class="w-4 h-4"></i>
        </a>
      </div>

      <!-- Category rows (same card language as the tool cards) -->
      <div class="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        ${otherCats
          .map(cat => {
            const a = getCategoryAccent(cat.id);
            const count = (window.tools || []).filter(t => t.category === cat.id).length;
            return `
          <a href="/categories/${cat.id}/" class="group relative flex items-center gap-3.5 p-3.5 bg-[#F8FAFC] dark:bg-[#0F1535] rounded-xl border border-gray-100 dark:border-gray-700/50 hover:bg-white dark:hover:bg-[#1A224D] hover:shadow-lg hover:shadow-${a}-500/15 hover:-translate-y-0.5 hover:border-${a}-300 dark:hover:border-${a}-500/50 active:scale-[0.99] transition-all duration-300 overflow-hidden">
            <div class="relative w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-${a}-400 to-${a}-600 text-white flex items-center justify-center shadow-md shadow-${a}-500/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
              <i data-lucide="${cat.icon}" class="w-5 h-5"></i>
            </div>
            <div class="relative min-w-0 flex-1">
              <h3 class="text-sm sm:text-[15px] font-bold text-gray-900 dark:text-white truncate group-hover:text-${a}-600 dark:group-hover:text-${a}-400 transition-colors">${cat.name}</h3>
              <p class="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">${cat.description}</p>
            </div>
            <span class="relative shrink-0 text-[11px] font-bold px-2 py-1 rounded-lg bg-${a}-50 dark:bg-${a}-500/10 text-${a}-600 dark:text-${a}-400">${count}</span>
          </a>
        `;
          })
          .join("")}
        <!-- All tools tile (completes the grid; shown on phones in place of the header link) -->
        <a href="/tools/" class="group relative flex items-center gap-3.5 p-3.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/30 hover:-translate-y-0.5 active:scale-[0.99] transition-all duration-300">
          <div class="w-11 h-11 shrink-0 rounded-xl bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
            <i data-lucide="layout-grid" class="w-5 h-5"></i>
          </div>
          <div class="min-w-0 flex-1">
            <h3 class="text-sm sm:text-[15px] font-bold truncate">All Tools</h3>
            <p class="text-xs text-white/80 truncate mt-0.5">Browse the full library</p>
          </div>
          <i data-lucide="arrow-right" class="w-5 h-5 shrink-0 group-hover:translate-x-1 transition-transform"></i>
        </a>
      </div>
    </div>
  `;

  if (window.lucide) {
    lucide.createIcons();
  }
}

function getCategoryDescription(categoryId) {
  const descriptions = {
    "image-tools": "Convert, resize, and optimize your images",
    "text-tools": "Format, analyze, and transform your text",
    "developer-tools": "Essential tools for web development",
    "math-calculators": "Perform complex calculations and conversions",
    "unit-converters": "Convert between different units of measurement",
    "security-tools": "Keep your data safe and secure"
  };
  return descriptions[categoryId] || "Explore our collection of tools";
}

// Ensure category styling is loaded
(function () {
  if (!document.getElementById("csrgo-category-styles")) {
    const style = document.createElement("style");
    style.id = "csrgo-category-styles";
    style.textContent = `
      .gradient-bg {
        background: linear-gradient(135deg, #4F46E5 0%, #7C3AED 100%);
      }
      .gradient-logo-text {
        background-image: linear-gradient(90deg, var(--csrgo-purple, #7C3AED) 10%, var(--csrgo-blue, #2563EB) 90%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        text-fill-color: transparent;
        font-weight: 800;
        letter-spacing: -0.01em;
        text-shadow: 0 2px 8px rgba(124, 58, 237, 0.08);
      }
      .card-hover {
        transition: all 0.3s ease;
      }
      .card-hover:hover {
        transform: translateY(-5px);
        box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
      }
      .animate-float {
        animation: float 3s ease-in-out infinite;
      }
      .animate-fade-in {
        opacity: 0;
        animation: fadeIn 0.6s ease-out forwards;
      }
      .animate-hero-heading {
        animation: heroHeading 1s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      .animate-hero-desc {
        animation: heroDesc 0.8s 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      .animate-hero-search {
        animation: heroSearch 0.9s 0.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
      }
      @keyframes float {
        0% { transform: translateY(0px); }
        50% { transform: translateY(-10px); }
        100% { transform: translateY(0px); }
      }
      @keyframes fadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }
      @keyframes heroHeading {
        0% { opacity: 0; transform: scale(0.95) translateY(20px); filter: brightness(0.8); }
        60% { opacity: 1; transform: scale(1.03) translateY(-2px); filter: brightness(1.1); }
        100% { opacity: 1; transform: scale(1) translateY(0); filter: brightness(1); }
      }
      @keyframes heroDesc {
        0% { opacity: 0; }
        100% { opacity: 1; }
      }
      @keyframes heroSearch {
        0% { opacity: 0; transform: translateY(20px) scale(0.98); }
        100% { opacity: 1; transform: translateY(0) scale(1); }
      }
      .drop-zone-active {
        border-color: #3B82F6 !important;
        background-color: #EFF6FF;
      }
    `;
    document.head.appendChild(style);
  }
})();
