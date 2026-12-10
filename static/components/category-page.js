/**
 * CSRGO Tools - Category Page Component
 * Renders category hero section, grid of tools in that category, and other categories section.
 * Mobile-first: single column on phones, widening to 2/3 columns.
 */

let isCategoryPageRendered = false;

// Accent colour per category (Tailwind colour names; CDN JIT picks up the generated classes)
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
  const a = getCategoryAccent(categoryId);
  const toolCount = (window.tools || []).filter(t => t.category === categoryId).length;

  document.title = `${pageTitle} - CSRGO Tools`;

  const heroEl = document.getElementById("categoryHeroSection");
  if (heroEl) {
    heroEl.className = "relative";
    heroEl.innerHTML = `
      <div class="relative overflow-hidden rounded-3xl border border-${a}-100 dark:border-${a}-500/20 bg-gradient-to-br from-${a}-50 via-white to-white dark:from-${a}-500/10 dark:via-[#141B3D] dark:to-[#141B3D] p-5 sm:p-8 md:p-10 shadow-sm">
        <div class="absolute -top-16 -right-16 w-48 h-48 sm:w-64 sm:h-64 rounded-full bg-${a}-400/20 blur-3xl pointer-events-none"></div>

        <!-- Breadcrumb -->
        <nav class="relative flex items-center gap-1.5 text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-5 sm:mb-6" aria-label="Breadcrumb">
          <a href="/" class="hover:text-${a}-600 dark:hover:text-${a}-400 transition-colors">Home</a>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5 shrink-0"></i>
          <a href="/tools/" class="hover:text-${a}-600 dark:hover:text-${a}-400 transition-colors">Tools</a>
          <i data-lucide="chevron-right" class="w-3.5 h-3.5 shrink-0"></i>
          <span class="font-semibold text-gray-700 dark:text-gray-200 truncate">${pageTitle}</span>
        </nav>

        <div class="relative flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
          <div class="w-14 h-14 sm:w-16 sm:h-16 shrink-0 rounded-2xl bg-gradient-to-br from-${a}-400 to-${a}-600 text-white flex items-center justify-center shadow-lg shadow-${a}-500/30">
            <i data-lucide="${pageIcon}" class="w-7 h-7 sm:w-8 sm:h-8"></i>
          </div>
          <div class="min-w-0">
            <h1 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-gray-900 dark:text-white leading-tight">
              ${pageTitle}
            </h1>
            <p class="mt-2 text-sm sm:text-base md:text-lg text-gray-600 dark:text-gray-400 leading-relaxed max-w-2xl">
              ${pageDesc}
            </p>
          </div>
        </div>

        <!-- Stat chips -->
        <div class="relative flex flex-wrap gap-2 mt-5 sm:mt-6">
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-${a}-500 text-white text-xs sm:text-sm font-bold shadow-sm shadow-${a}-500/30">
            <i data-lucide="layout-grid" class="w-3.5 h-3.5"></i> ${toolCount} tools
          </span>
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-gray-200/80 dark:border-gray-700/60 text-gray-700 dark:text-gray-300 text-xs sm:text-sm font-semibold">
            <i data-lucide="shield-check" class="w-3.5 h-3.5 text-emerald-500"></i> 100% client-side
          </span>
          <span class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/80 dark:bg-white/5 border border-gray-200/80 dark:border-gray-700/60 text-gray-700 dark:text-gray-300 text-xs sm:text-sm font-semibold">
            <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-500"></i> Instant results
          </span>
        </div>
      </div>
    `;
  }

  if (window.lucide) {
    lucide.createIcons();
  }

  renderTools(categoryId);
}

function renderCategoryToolCard(tool) {
  const c = getToolAccent(tool);
  const href = tool.url.startsWith("/") ? tool.url : "/" + tool.url;
  return `
    <a href="${href}" class="group relative flex items-center gap-3.5 p-3.5 sm:p-4 bg-white dark:bg-[#141B3D] rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-lg hover:shadow-${c}-500/15 hover:-translate-y-0.5 hover:border-${c}-300 dark:hover:border-${c}-500/50 active:scale-[0.99] transition-all duration-300 overflow-hidden">
      <span class="absolute inset-0 bg-gradient-to-r from-${c}-50/80 to-transparent dark:from-${c}-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></span>
      <div class="relative w-11 h-11 sm:w-12 sm:h-12 shrink-0 rounded-xl bg-gradient-to-br from-${c}-400 to-${c}-600 text-white flex items-center justify-center shadow-md shadow-${c}-500/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
        <i data-lucide="${tool.icon || "wrench"}" class="w-5 h-5 sm:w-6 sm:h-6"></i>
      </div>
      <div class="relative min-w-0 flex-1">
        <h3 class="text-sm sm:text-base font-bold text-gray-900 dark:text-white truncate group-hover:text-${c}-600 dark:group-hover:text-${c}-400 transition-colors">${tool.name}</h3>
        <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 truncate mt-0.5">${tool.description}</p>
      </div>
      <i data-lucide="chevron-right" class="relative w-5 h-5 shrink-0 text-gray-300 dark:text-gray-600 group-hover:text-${c}-500 group-hover:translate-x-0.5 transition-all"></i>
    </a>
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
    <div class="flex items-end justify-between gap-4 mb-4 sm:mb-6">
      <div>
        <h2 class="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">Other Categories</h2>
        <p class="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">Explore more tool collections</p>
      </div>
      <a href="/tools/" class="shrink-0 inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-blue-600 dark:text-blue-400 hover:underline">
        All tools <i data-lucide="arrow-right" class="w-4 h-4"></i>
      </a>
    </div>
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
      ${otherCats
        .map(cat => {
          const a = getCategoryAccent(cat.id);
          const count = (window.tools || []).filter(t => t.category === cat.id).length;
          return `
        <a href="/categories/${cat.id}/" class="group flex flex-col items-start gap-3 p-4 max-md:[&:last-child:nth-child(odd)]:col-span-2 bg-white dark:bg-[#141B3D] rounded-2xl border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-lg hover:shadow-${a}-500/15 hover:-translate-y-0.5 hover:border-${a}-300 dark:hover:border-${a}-500/50 active:scale-[0.98] transition-all duration-300">
          <div class="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-gradient-to-br from-${a}-400 to-${a}-600 text-white flex items-center justify-center shadow-md shadow-${a}-500/30 group-hover:scale-110 transition-transform duration-300">
            <i data-lucide="${cat.icon}" class="w-5 h-5"></i>
          </div>
          <div class="min-w-0 w-full">
            <h3 class="text-sm sm:text-base font-bold text-gray-900 dark:text-white leading-snug group-hover:text-${a}-600 dark:group-hover:text-${a}-400 transition-colors">${cat.name}</h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">${count} tools</p>
          </div>
        </a>
      `;
        })
        .join("")}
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
