(function () {
  function initSimilarTools() {
    const currentTool = window.CSRGO_TOOL_INFO || null;
    if (!currentTool) return;

    function getSimilarTools(tool) {
      if (!tool || !tool.category) return [];
      const candidates = (window.tools || []).filter(
        (t) => t.category === tool.category && t.url !== tool.url && t.name !== tool.name
      );
      for (let i = candidates.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [candidates[i], candidates[j]] = [candidates[j], candidates[i]];
      }
      return candidates.slice(0, 3);
    }

    const similar = getSimilarTools(currentTool);
    if (!similar.length) return;

    const categoryObj = (window.categories || []).find((c) => c.id === currentTool.category);

    // Same card as the /tools/ library page
    function renderSimilarCard(tool) {
      const match = (tool.color || "").match(/bg-([a-z]+)-50/);
      const c = match ? match[1] : "blue";
      const href = tool.url.startsWith("/") ? tool.url : "/" + tool.url;
      return `
        <a href="${href}" class="group relative flex items-center gap-3.5 p-3.5 bg-white dark:bg-[#141B3D] rounded-xl border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-lg hover:shadow-${c}-500/15 hover:-translate-y-0.5 hover:border-${c}-300 dark:hover:border-${c}-500/50 transition-all duration-300 overflow-hidden">
          <span class="absolute inset-0 bg-gradient-to-r from-${c}-50/80 to-transparent dark:from-${c}-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></span>
          <div class="relative w-11 h-11 shrink-0 rounded-xl bg-gradient-to-br from-${c}-400 to-${c}-600 text-white flex items-center justify-center shadow-md shadow-${c}-500/30 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
            <i data-lucide="${tool.icon || "wrench"}" class="w-5 h-5"></i>
          </div>
          <div class="relative min-w-0 flex-1">
            <h3 class="text-sm sm:text-[15px] font-bold text-gray-900 dark:text-white truncate group-hover:text-${c}-600 dark:group-hover:text-${c}-400 transition-colors">${tool.name}</h3>
            <p class="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">${tool.description}</p>
          </div>
          <i data-lucide="chevron-right" class="relative w-4 h-4 shrink-0 text-gray-300 dark:text-gray-600 group-hover:text-${c}-500 group-hover:translate-x-0.5 transition-all"></i>
        </a>
      `;
    }

    const placeholder = document.getElementById("similarToolsSection");
    if (!placeholder) return;

    const catHref = categoryObj ? `/categories/${categoryObj.id}/` : "/tools/";
    placeholder.innerHTML = `
      <div class="flex items-center justify-between gap-4 mb-4">
        <h2 class="text-xl sm:text-2xl font-black tracking-tight text-gray-900 dark:text-white">Similar Tools</h2>
        <a href="${catHref}" class="group shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white dark:bg-[#141B3D] border border-gray-200 dark:border-gray-700/60 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-200 shadow-sm hover:border-purple-300 hover:text-purple-600 dark:hover:border-purple-500/50 dark:hover:text-purple-400 transition-colors duration-200">
          <span class="hidden sm:inline">View all ${categoryObj ? categoryObj.name : "tools"}</span><span class="sm:hidden">View all</span>
          <i data-lucide="arrow-right" class="w-4 h-4 group-hover:translate-x-0.5 transition-transform"></i>
        </a>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        ${similar.map(renderSimilarCard).join("")}
      </div>
    `;

    if (window.lucide) {
      lucide.createIcons();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSimilarTools);
  } else {
    initSimilarTools();
  }
})();
