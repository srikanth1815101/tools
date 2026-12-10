/**
 * CSRGO Tools - Main Application Script
 * Provides category management, global search, typewriter animation, and tool discovery.
 */

function getToolsByCategory(category) {
  return window.tools.filter(t => t.category === category);
}

function getToolsBySearch(query) {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  return window.tools.filter(tool => {
    const matchesName = tool.name && tool.name.toLowerCase().includes(term);
    const matchesDesc = tool.description && tool.description.toLowerCase().includes(term);
    const matchesKeywords = Array.isArray(tool.keywords) && tool.keywords.some(k => k.toLowerCase().includes(term));
    return matchesName || matchesDesc || matchesKeywords;
  });
}

function renderCategories() {
  // Category suites with live interactive tool cards are rendered directly in HTML
  if (window.lucide) {
    lucide.createIcons();
  }
}

function renderCategoryCard(category) {
  const toolsInCategory = getToolsByCategory(category.id);
  return `
    <div class="group relative bg-white dark:bg-[#141B3D] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 p-6 transition-all duration-300 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1.5 hover:border-blue-500/40 dark:hover:border-blue-500/40 h-full flex flex-col">
      <div class="flex justify-between items-start mb-4">
        <div class="w-12 h-12 rounded-xl flex items-center justify-center ${category.color} shadow-sm group-hover:scale-110 transition-transform">
          <i data-lucide="${category.icon}" class="w-6 h-6"></i>
        </div>
        <a href="/categories/${category.id}/" class="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 rounded-xl hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors">
          <span>${toolsInCategory.length} tools</span>
          <span class="transform transition-transform group-hover:translate-x-0.5">→</span>
        </a>
      </div>
      <h3 class="text-xl font-bold mb-2 text-gray-900 dark:text-white group-hover/card:text-blue-600 dark:group-hover/card:text-blue-400 transition-colors">${category.name}</h3>
      <p class="text-gray-600 dark:text-gray-400 text-sm mb-6 leading-relaxed">${category.description}</p>
      <div class="space-y-2 flex-grow">
        ${toolsInCategory.map((tool, idx) => renderToolItem(tool, idx)).join("")}
      </div>
    </div>
  `;
}

function renderToolItem(tool, index = 0) {
  const colors = [
    "bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    "bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    "bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400",
    "bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
    "bg-pink-50 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400",
    "bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
    "bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400",
    "bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400",
    "bg-gray-50 dark:bg-gray-700/50 text-gray-600 dark:text-gray-300"
  ];
  const href = tool.url.startsWith('/') ? tool.url : '/' + tool.url;
  return `
    <a href="${href}" class="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors group">
      <div class="w-8 h-8 rounded-lg flex items-center justify-center ${tool.color || colors[index % colors.length]} shrink-0 group-hover:scale-105 transition-transform">
        <i data-lucide="${tool.icon}" class="w-4 h-4"></i>
      </div>
      <div class="min-w-0 flex-1">
        <span class="font-semibold text-sm text-gray-900 dark:text-white group-hover/card:text-blue-600 dark:group-hover/card:text-blue-400 transition-colors truncate block">${tool.name}</span>
        <p class="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">${tool.description}</p>
      </div>
    </a>
  `;
}

// Global Categories Definition
window.categories = [
  {id:"image-tools",name:"Image Tools",description:"Convert, resize, and manipulate images online",icon:"image",color:"bg-green-50 text-green-600"},
  {id:"text-tools",name:"Text Tools",description:"Text manipulation and analysis tools",icon:"type",color:"bg-blue-50 text-blue-600"},
  {id:"math-calculators",name:"Math & Calculators",description:"Various calculators and mathematical tools",icon:"calculator",color:"bg-red-50 text-red-600"},
  {id:"unit-converters",name:"Unit Converters",description:"Convert units easily",icon:"ruler",color:"bg-yellow-50 text-yellow-600"},
  {id:"developer-tools",name:"Developer Tools",description:"Essential tools for web developers",icon:"code",color:"bg-orange-50 text-orange-600"},
  {id:"security-tools",name:"Security & Encryption",description:"Tools for security and data encryption",icon:"shield",color:"bg-indigo-50 text-indigo-600"}
];

// Global Tools Definition
window.tools = [
  {id:"image-to-png",name:"Image to PNG Converter",description:"Convert images to PNG format",icon:"image",url:"/tools/image-to-png-converter/",category:"image-tools",color:"bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400"},
  {id:"image-to-jpg",name:"Image to JPG Converter",description:"Convert images to JPG format",icon:"image",url:"/tools/image-to-jpg-converter/",category:"image-tools",color:"bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"},
  {id:"image-resizer",name:"Image Resizer",description:"Resize images to desired dimensions",icon:"scaling",url:"/tools/image-resizer/",category:"image-tools",color:"bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"},
  {id:"image-compressor",name:"Image Compressor",description:"Compress images without losing quality",icon:"image-upscale",url:"/tools/image-compressor/",category:"image-tools",color:"bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400"},
  {id:"image-cropper",name:"Image Cropper",description:"Crop images to desired size",icon:"crop",url:"/tools/image-cropper/",category:"image-tools",color:"bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"},
  {id:"image-to-base64",name:"Convert Image to Base64",description:"Convert images to Base64 string",icon:"file-code",url:"/tools/convert-image-to-base64/",category:"image-tools",color:"bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"},
  {id:"webp-to-png",name:"Convert WebP to PNG",description:"Convert WebP images to PNG format",icon:"image",url:"/tools/convert-webp-to-png/",category:"image-tools",color:"bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400"},
  {id:"gif-maker",name:"GIF Maker",description:"Create animated GIFs from images",icon:"image-play",url:"/tools/gif-maker/",category:"image-tools",color:"bg-fuchsia-50 dark:bg-fuchsia-900/30 text-fuchsia-600 dark:text-fuchsia-400"},
  {id:"qr-generator",name:"QR Code Generator",description:"Generate QR codes for any content",icon:"qr-code",url:"/tools/qr-code-generator/",category:"image-tools",color:"bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"},
  {id:"screenshot-to-pdf",name:"Image to PDF Converter",description:"Convert images to PDF format",icon:"file",url:"/tools/image-to-pdf-converter/",category:"image-tools",color:"bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"},
  {id:"word-counter",name:"Word Counter",description:"Count words in your text",icon:"whole-word",url:"/tools/word-counter/",category:"text-tools",color:"bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"},
  {id:"white-space-removal",name:"White Space Removal",description:"Remove extra spaces, tabs, and line breaks",icon:"letter-text",url:"/tools/white-space-removal/",category:"text-tools",keywords:["white space","text cleaning","format text","remove spaces","remove tabs","remove line breaks","text formatting","clean text"],color:"bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400"},
  {id:"case-converter",name:"Case Converter",description:"Convert text between different cases",icon:"type",url:"/tools/case-converter/",category:"text-tools",color:"bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"},
  {id:"text-to-handwriting",name:"Text to Handwriting Converter",description:"Convert your text into realistic handwriting",icon:"pen-tool",url:"/tools/text-to-handwriting/",category:"text-tools",color:"bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"},
  {id:"speech-to-text",name:"Speech-to-Text",description:"Convert speech to text",icon:"mic",url:"/tools/speech-to-text/",category:"text-tools",color:"bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"},
  {id:"url-encoder",name:"URL Encoder & Decoder",description:"Encode or decode URLs",icon:"link",url:"/tools/url-encoder-decoder/",category:"text-tools",color:"bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"},
  {id:"random-text",name:"Random Text Generator",description:"Generate random text",icon:"shuffle",url:"/tools/random-text-generator/",category:"text-tools",color:"bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"},
  {id:"json-formatter",name:"JSON Formatter",description:"Format and validate JSON",icon:"braces",url:"/tools/json-formatter/",category:"developer-tools",color:"bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"},
  {id:"html-to-markdown",name:"HTML to Markdown Converter",description:"Convert HTML to Markdown",icon:"code",url:"/tools/html-to-markdown-converter/",category:"developer-tools",color:"bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"},
  {id:"css-minifier",name:"CSS Minifier",description:"Minify CSS code",icon:"file-code",url:"/tools/css-minifier/",category:"developer-tools",color:"bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"},
  {id:"js-minifier",name:"JavaScript Minifier",description:"Minify JavaScript code",icon:"file-code-2",url:"/tools/javascript-minifier/",category:"developer-tools",color:"bg-yellow-50 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400"},
  {id:"sql-formatter",name:"SQL Formatter",description:"Format SQL queries",icon:"database",url:"/tools/sql-formatter/",category:"developer-tools",color:"bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400"},
  {id:"htaccess-generator",name:"HTACCESS Redirect Generator",description:"Generate HTACCESS redirect rules",icon:"circle-arrow-out-up-right",url:"/tools/htaccess-redirect-generator/",category:"developer-tools",color:"bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"},
  {id:"markdown-to-html",name:"Markdown to HTML Converter",description:"Convert Markdown to HTML",icon:"code-xml",url:"/tools/markdown-to-html-converter/",category:"developer-tools",color:"bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"},
  {id:"color-picker",name:"Color Code Picker",description:"Pick and convert color codes",icon:"palette",url:"/tools/color-code-picker/",category:"developer-tools",color:"bg-fuchsia-50 dark:bg-fuchsia-900/30 text-fuchsia-600 dark:text-fuchsia-400"},
  {id:"base64-encoder",name:"Base64 Encoder & Decoder",description:"Encode or decode Base64",icon:"file-code",url:"/tools/base64-encoder-decoder/",category:"developer-tools",color:"bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400"},
  {id:"percentage-calculator",name:"Percentage Calculator",description:"Calculate percentages",icon:"percent",url:"/tools/percentage-calculator/",category:"math-calculators",color:"bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"},
  {id:"age-calculator",name:"Age Calculator",description:"Calculate age from birth date",icon:"calendar",url:"/tools/age-calculator/",category:"math-calculators",color:"bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"},
  {id:"bmi-calculator",name:"BMI Calculator",description:"Calculate Body Mass Index",icon:"activity",url:"/tools/bmi-calculator/",category:"math-calculators",color:"bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"},
  {id:"loan-calculator",name:"Loan EMI Calculator",description:"Calculate loan EMI",icon:"credit-card",url:"/tools/loan-emi-calculator/",category:"math-calculators",color:"bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400"},
  {id:"scientific-calculator",name:"Scientific Calculator",description:"Advanced mathematical calculations",icon:"calculator",url:"/tools/scientific-calculator/",category:"math-calculators",color:"bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"},
  {id:"discount-calculator",name:"Discount Calculator",description:"Calculate discounts",icon:"tag",url:"/tools/discount-calculator/",category:"math-calculators",color:"bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"},
  {id:"binary-converter",name:"Binary to Decimal Converter",description:"Convert between binary and decimal",icon:"binary",url:"/tools/binary-to-decimal-converter/",category:"math-calculators",color:"bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400"},
  {id:"tip-calculator",name:"Tip Calculator",description:"Calculate tips and splits",icon:"hand-platter",url:"/tools/tip-calculator/",category:"math-calculators",color:"bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"},
  {id:"length-converter",name:"Length Converter",description:"Convert between length units",icon:"ruler",url:"/tools/length-converter/",category:"unit-converters",color:"bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"},
  {id:"weight-converter",name:"Weight Converter",description:"Convert between weight units",icon:"scale",url:"/tools/weight-converter/",category:"unit-converters",color:"bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"},
  {id:"speed-converter",name:"Speed Converter",description:"Convert between speed units",icon:"gauge",url:"/tools/speed-converter/",category:"unit-converters",color:"bg-orange-50 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400"},
  {id:"temperature-converter",name:"Temperature Converter",description:"Convert between temperature units",icon:"thermometer",url:"/tools/temperature-converter/",category:"unit-converters",color:"bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"},
  {id:"volume-converter",name:"Volume Converter",description:"Convert between volume units",icon:"box",url:"/tools/volume-converter/",category:"unit-converters",color:"bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400"},
  {id:"data-converter",name:"Data Storage Converter",description:"Convert between data storage units",icon:"hard-drive",url:"/tools/data-storage-converter/",category:"unit-converters",color:"bg-cyan-50 dark:bg-cyan-900/30 text-cyan-600 dark:text-cyan-400"},
  {id:"energy-converter",name:"Energy Converter",description:"Convert between energy units",icon:"zap",url:"/tools/energy-converter/",category:"unit-converters",color:"bg-amber-50 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"},
  {id:"pressure-converter",name:"Pressure Converter",description:"Convert between pressure units",icon:"wind-arrow-down",url:"/tools/pressure-converter/",category:"unit-converters",color:"bg-teal-50 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400"},
  {id:"fuel-converter",name:"Fuel Efficiency Converter",description:"Convert between fuel efficiency units",icon:"fuel",url:"/tools/fuel-efficiency-converter/",category:"unit-converters",color:"bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"},
  {id:"angle-converter",name:"Angle Converter",description:"Convert between angle units",icon:"compass",url:"/tools/angle-converter/",category:"unit-converters",color:"bg-fuchsia-50 dark:bg-fuchsia-900/30 text-fuchsia-600 dark:text-fuchsia-400"},
  {id:"md5-generator",name:"MD5 Hash Generator",description:"Generate MD5 hashes",icon:"key",url:"/tools/md5-hash-generator/",category:"security-tools",color:"bg-rose-50 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400"},
  {id:"sha256-generator",name:"SHA256 Hash Generator",description:"Generate SHA256 hashes",icon:"key-round",url:"/tools/sha256-hash-generator/",category:"security-tools",color:"bg-violet-50 dark:bg-violet-900/30 text-violet-600 dark:text-violet-400"},
  {id:"password-generator",name:"Password Generator",description:"Generate secure passwords",icon:"lock",url:"/tools/password-generator/",category:"security-tools",color:"bg-emerald-50 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400"},
  {id:"random-string",name:"Random String Generator",description:"Generate random strings",icon:"hash",url:"/tools/random-string-generator/",category:"security-tools",color:"bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400"},
];

// Popular Tool Identifiers
const popularToolIds = [
  "image-to-png",
  "image-to-jpg",
  "image-resizer",
  "image-compressor",
  "image-cropper",
  "meta-tag-generator",
  "keyword-density",
  "word-counter",
  "case-converter",
  "json-formatter",
  "bmi-calculator",
  "currency-converter",
  "length-converter",
  "md5-generator",
  "password-generator",
  "youtube-thumbnail",
  "instagram-downloader",
  "barcode-generator",
  "resume-builder",
  "random-number",
  "ai-chatbot",
  "meme-generator",
  "tip-calculator",
  "sql-formatter",
  "color-picker"
];

function renderPopularTools() {
  const row1 = document.getElementById("popularToolsRow1");
  if (!row1) return;

  const popularTools = popularToolIds
    .map(id => window.tools.find(t => t.id === id))
    .filter(Boolean);

  const colors = [
    "bg-blue-50 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
    "bg-green-50 text-green-600 dark:bg-green-900/30 dark:text-green-400",
    "bg-yellow-50 text-yellow-600 dark:bg-yellow-900/30 dark:text-yellow-400",
    "bg-purple-50 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400",
    "bg-pink-50 text-pink-600 dark:bg-pink-900/30 dark:text-pink-400",
    "bg-orange-50 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400",
    "bg-red-50 text-red-600 dark:bg-red-900/30 dark:text-red-400",
    "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
  ];

  const itemsHtml = popularTools
    .map((tool, idx) => `
    <a href="${tool.url}" class="group/card shrink-0 inline-flex items-center gap-2 sm:gap-2.5 px-3 py-1 sm:px-4 sm:py-2 rounded-full glass-pill text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:border-blue-400 dark:hover:border-blue-400/50 hover:scale-105 active:scale-95 transition-all duration-200 whitespace-nowrap shadow-sm text-left">
      <div class="w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center ${tool.color || colors[idx % colors.length]} shrink-0 group-hover/card:scale-110 transition-transform">
        <i data-lucide="${tool.icon}" class="w-3.5 h-3.5 sm:w-4 sm:h-4"></i>
      </div>
      <span class="font-semibold text-[11px] sm:text-sm text-gray-800 dark:text-gray-200 group-hover/card:text-blue-600 dark:group-hover/card:text-blue-400 transition-colors whitespace-nowrap">
        ${tool.name}
      </span>
    </a>
  `)
    .join("");

  // Duplicate items for continuous seamless 0% -> -50% CSS marquee loop (matching DSA / blog reference)
  row1.innerHTML = itemsHtml + itemsHtml;

  if (window.lucide) {
    lucide.createIcons();
  }
}

function setupCategoryReveal() {
  const categoriesSection = document.getElementById("categoriesSection");
  if (categoriesSection) {
    categoriesSection.classList.remove("opacity-0", "pointer-events-none");
  }
}

function showPopularTools(show) {
  const popularSection = document.getElementById("popularToolsSection");
  if (popularSection) {
    popularSection.style.display = show ? "" : "none";
  }
}

function setupSearch() {
  const searchInput = document.getElementById("searchInput");
  const searchForm = document.getElementById("searchForm");
  let currentQuery = "";

  if (!searchInput) return;

  searchInput.addEventListener("input", e => {
    const term = e.target.value;
    currentQuery = term;
    const results = getToolsBySearch(term);
    renderSearchResults(results, term);
  });

  if (searchForm) {
    searchForm.addEventListener("submit", e => {
      e.preventDefault();
      const results = getToolsBySearch(currentQuery);
      renderSearchResults(results, currentQuery);
    });
  }
}

const colorPalette = [
  "bg-blue-50 text-blue-600",
  "bg-green-50 text-green-600",
  "bg-yellow-50 text-yellow-600",
  "bg-purple-50 text-purple-600",
  "bg-pink-50 text-pink-600",
  "bg-orange-50 text-orange-600",
  "bg-red-50 text-red-600",
  "bg-indigo-50 text-indigo-600",
  "bg-gray-50 text-gray-600"
];

function renderToolCard(tool, index) {
  const category = window.categories.find(c => c.id === tool.category);
  const color = tool.color || colorPalette[index % colorPalette.length];
  return `
    <a href="${tool.url}" class="block bg-white dark:bg-[#141B3D] rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700/50 p-5 transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 hover:border-blue-500/40 dark:hover:border-blue-500/40 outline-none group/searchcard">
      <div class="flex items-center gap-4">
        <div class="w-12 h-12 rounded-xl flex items-center justify-center ${color} shrink-0 group-hover/searchcard:scale-110 transition-transform shadow-sm">
          <i data-lucide="${tool.icon}" class="w-6 h-6"></i>
        </div>
        <div class="flex-1 min-w-0">
          <div class="font-bold text-base text-gray-900 dark:text-white group-hover/searchcard:text-blue-600 dark:group-hover/searchcard:text-blue-400 transition-colors">${tool.name}</div>
          <div class="text-gray-500 dark:text-gray-400 text-xs sm:text-sm mt-1 line-clamp-2 leading-relaxed">${tool.description}</div>
        </div>
      </div>
      <hr class="my-3 border-gray-100 dark:border-gray-800">
      <div class="flex items-center justify-between text-xs text-gray-400">
        <span>Category: <strong class="text-gray-700 dark:text-gray-300">${category ? category.name : ""}</strong></span>
        <span class="text-blue-600 dark:text-blue-400 font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">Open Tool →</span>
      </div>
    </a>
  `;
}

function escapeSearchHtml(str) {
  return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

// Compact result row in the same style as the /tools/ cards
function renderHeroResultCard(tool) {
  const match = (tool.color || "").match(/bg-([a-z]+)-50/);
  const c = match ? match[1] : "blue";
  const href = tool.url.startsWith("/") ? tool.url : "/" + tool.url;
  return `
    <a href="${href}" class="group flex items-center gap-3 p-3 bg-white dark:bg-[#141B3D] rounded-xl border border-gray-100 dark:border-gray-700/50 shadow-sm hover:shadow-md hover:border-${c}-300 dark:hover:border-${c}-500/50 transition-all duration-200">
      <div class="w-10 h-10 shrink-0 rounded-xl bg-gradient-to-br from-${c}-400 to-${c}-600 text-white flex items-center justify-center shadow-md shadow-${c}-500/25">
        <i data-lucide="${tool.icon || "wrench"}" class="w-5 h-5"></i>
      </div>
      <div class="min-w-0 flex-1">
        <div class="text-sm font-bold text-gray-900 dark:text-white truncate group-hover:text-${c}-600 dark:group-hover:text-${c}-400 transition-colors">${escapeSearchHtml(tool.name)}</div>
        <div class="text-xs text-gray-500 dark:text-gray-400 truncate mt-0.5">${escapeSearchHtml(tool.description || "")}</div>
      </div>
      <i data-lucide="chevron-right" class="w-4 h-4 shrink-0 text-gray-300 dark:text-gray-600 group-hover:text-${c}-500 transition-colors"></i>
    </a>
  `;
}

function setHeroSearchMode(searching) {
  ["heroQuickActions", "heroChips"].forEach(id => {
    const el = document.getElementById(id);
    if (!el) return;
    // They already faded in on page load; drop the entrance animation so
    // they reappear instantly (re-showing would restart it from invisible)
    el.classList.remove("opacity-0", "animate-slide-up");
    el.style.opacity = "1";
    el.classList.toggle("hidden", searching);
  });
  const panel = document.getElementById("heroSearchResults");
  if (panel) panel.classList.toggle("hidden", !searching);
  showPopularTools(!searching);
}

function renderSearchResults(results, query) {
  const panel = document.getElementById("heroSearchResults");

  // Home page: show results right under the search bar
  if (panel) {
    if (!query.trim()) {
      panel.innerHTML = "";
      setHeroSearchMode(false);
      return;
    }
    setHeroSearchMode(true);
    const safeQuery = escapeSearchHtml(query.trim());
    panel.innerHTML = results.length
      ? `
        <div class="flex items-center justify-between gap-3 px-1 mb-2">
          <span class="text-xs sm:text-sm font-semibold text-gray-500 dark:text-gray-400">${results.length} tool${results.length === 1 ? "" : "s"} for "<span class="text-gray-900 dark:text-white">${safeQuery}</span>"</span>
        </div>
        <div class="max-h-[50vh] overflow-y-auto overscroll-contain grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5 p-1 -m-1">
          ${results.map(renderHeroResultCard).join("")}
        </div>`
      : `
        <div class="bg-white dark:bg-[#141B3D] border border-gray-100 dark:border-gray-700/50 rounded-xl p-5 text-center shadow-sm">
          <div class="w-10 h-10 rounded-xl bg-gray-100 dark:bg-gray-800 text-gray-400 flex items-center justify-center mx-auto mb-2">
            <i data-lucide="search-x" class="w-5 h-5"></i>
          </div>
          <p class="text-sm font-bold text-gray-800 dark:text-gray-100">No tools found for "${safeQuery}"</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Try "json", "image", "hash" or "convert".</p>
        </div>`;
    if (window.lucide) lucide.createIcons();
    return;
  }

  const container = document.getElementById("searchResults");
  if (!container) return;

  if (!query.trim()) {
    container.innerHTML = "";
    showPopularTools(true);
    return;
  }

  showPopularTools(false);
  container.innerHTML = `
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <div class="flex items-center justify-between mb-6 pb-3 border-b border-gray-200 dark:border-gray-800">
        <h2 class="text-xl sm:text-2xl font-bold text-gray-900 dark:text-white">
          ${results.length > 0 ? `Search Results for "${escapeSearchHtml(query)}" <span class="text-sm font-semibold text-blue-600 dark:text-blue-400 ml-2">(${results.length} found)</span>` : `No results found for "${escapeSearchHtml(query)}"`}
        </h2>
      </div>
      ${
        results.length > 0
          ? `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              ${results.map((tool, idx) => renderToolCard(tool, idx)).join("")}
            </div>`
          : ""
      }
    </div>
  `;

  if (window.lucide) {
    lucide.createIcons();
  }
}

const typewriterColorCycle = [
  "#2563eb",
  "#059669",
  "#ca8a04",
  "#7c3aed",
  "#db2777",
  "#ea580c",
  "#dc2626",
  "#4f46e5",
  "#4b5563"
];

function typewriterTick() {
  const phrases = window.typewriterPhrases;
  if (!phrases || phrases.length === 0) return;

  let phraseIndex = window.typewriterIndex;
  let charIdx = window.charIndex;
  let isDeleting = window.isDeleting;

  const textEl = document.getElementById("searchTypewriterText");
  const overlayEl = document.getElementById("searchTypewriterOverlay");
  const searchInput = window.searchInput;
  const searchIcon = document.getElementById("searchIcon");

  if (!textEl || !searchInput) return;

  if (searchInput.value && searchInput.value.length > 0) {
    if (overlayEl) overlayEl.style.display = "none";
    return;
  }

  if (overlayEl) overlayEl.style.display = "flex";

  const currentPhrase = phrases[phraseIndex];
  const currentColor = typewriterColorCycle[phraseIndex % typewriterColorCycle.length];

  textEl.style.color = currentColor;
  setTimeout(() => {
    if (searchIcon) {
      const icon = searchIcon.querySelector("i");
      if (icon) icon.style.color = currentColor;
    }
  }, 0);

  if (isDeleting) {
    if (charIdx === 0) {
      isDeleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      window.typewriterIndex = phraseIndex;
      window.isDeleting = isDeleting;
      setTimeout(typewriterTick, 500);
      return;
    } else {
      charIdx--;
      window.charIndex = charIdx;
      textEl.textContent = currentPhrase.substring(0, charIdx);
      setTimeout(typewriterTick, 50);
      return;
    }
  } else {
    if (charIdx === currentPhrase.length) {
      isDeleting = true;
      window.isDeleting = isDeleting;
      setTimeout(typewriterTick, 1000);
      return;
    } else {
      charIdx++;
      window.charIndex = charIdx;
      textEl.textContent = currentPhrase.substring(0, charIdx);
      setTimeout(typewriterTick, 100);
      return;
    }
  }
}

let heroCategoryScrollIndex = 0;
let heroCategoryRowWidth = 0;
let heroCategoryIconWidth = 0;

function renderHeroCategoriesRow() {
  const row = document.getElementById("heroCategoriesRow");
  if (!row) return;

  const inner = row.querySelector(".hero-icons-inner");
  if (!inner) return;

  const duplicatedCategories = [...window.categories, ...window.categories];
  inner.innerHTML = duplicatedCategories
    .map(
      cat => `
    <span class="hero-category-icon ${cat.color}"><i data-lucide="${cat.icon}"></i></span>
  `
    )
    .join("");

  if (window.lucide) {
    lucide.createIcons();
  }

  setTimeout(() => {
    heroCategoryRowWidth = inner.scrollWidth / 2;
    heroCategoryIconWidth = inner.firstElementChild
      ? inner.firstElementChild.offsetWidth + 20
      : 60;
  }, 100);
}

function autoScrollHeroCategoriesRow() {
  const row = document.getElementById("heroCategoriesRow");
  if (!row) return;

  const inner = row.querySelector(".hero-icons-inner");
  if (!inner) return;

  let offsetIndex = 0;
  let currentOffset = 0;

  setTimeout(function animate() {
    const targetOffset = -offsetIndex * heroCategoryIconWidth;
    inner.style.transition = "transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)";
    inner.style.transform = `translateX(${targetOffset}px)`;
    currentOffset = targetOffset;

    setTimeout(() => {
      offsetIndex++;
      if (offsetIndex >= window.categories.length) {
        inner.style.transition = "none";
        inner.style.transform = "translateX(0px)";
        offsetIndex = 0;
        currentOffset = 0;
        setTimeout(animate, 900);
      } else {
        setTimeout(animate, 900);
      }
    }, 700);
  }, 900);
}

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("categoriesSection")) {
    renderCategories();
    renderPopularTools();
    setupCategoryReveal();
    setupSearch();

    const toolNames = window.tools.map(t => t.name);
    const toolCategories = window.tools.map(t => t.category);
    let initialIndex = Math.floor(Math.random() * toolNames.length);

    const searchInput = document.getElementById("searchInput");
    window.typewriterPhrases = toolNames;
    window.typewriterCategoryMap = toolCategories;
    window.typewriterIndex = initialIndex;
    window.charIndex = 0;
    window.isDeleting = false;
    window.searchInput = searchInput;

    if (searchInput) {
      typewriterTick();
      searchInput.addEventListener("input", () => {
        if (!searchInput.value) {
          window.charIndex = 0;
          window.isDeleting = false;
          window.typewriterIndex = Math.floor(Math.random() * toolNames.length);
          typewriterTick();
        }
      });
    }

    renderHeroCategoriesRow();
    autoScrollHeroCategoriesRow();
  }

  if (window.lucide) {
    lucide.createIcons();
  }
});