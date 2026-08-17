/**
 * app.js — الملف الرئيسي للمنصة
 * حقوق العمال في العراق
 * آخر تحديث: أغسطس 2026
 */

'use strict';

// ===== حالة التطبيق =====
const AppState = {
  currentPage: 'home',
  inspectionSelectedKey: null,
  courtSelectedKey: null,
  welcomeDismissed: false,
};

// ===== إدارة الصفحات =====
const PAGES = {
  'home':                    'page-home',
  'labor-law':               'page-labor-law',
  'complaints':              'page-complaints',
  'complaints-electronic':   'page-complaints-electronic',
  'complaints-inspection':   'page-complaints-inspection',
  'complaints-labor-court':  'page-complaints-labor-court',
  'about':                   'page-about',
};

const NAV_MAP = {
  'home':                   'nav-home',
  'labor-law':              'nav-labor-law',
  'complaints':             'nav-complaints',
  'complaints-electronic':  'nav-complaints',
  'complaints-inspection':  'nav-complaints',
  'complaints-labor-court': 'nav-complaints',
  'about':                  'nav-about',
};

function navigateTo(pageKey) {
  // إخفاء جميع الصفحات
  Object.values(PAGES).forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('active');
  });

  // إظهار الصفحة المطلوبة
  const targetId = PAGES[pageKey];
  if (!targetId) return;
  const targetEl = document.getElementById(targetId);
  if (targetEl) {
    targetEl.classList.add('active');
    AppState.currentPage = pageKey;
  }

  // تحديث شريط التنقل
  document.querySelectorAll('.nav-link').forEach(el => el.classList.remove('active'));
  const navId = NAV_MAP[pageKey];
  if (navId) {
    const navEl = document.getElementById(navId);
    if (navEl) navEl.classList.add('active');
  }

  // الانتقال للأعلى بشكل سلس
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // إغلاق قائمة الهاتف إن كانت مفتوحة
  closeMobileMenu();

  // تحديث URL hash بدون إعادة تحميل
  history.pushState({ page: pageKey }, '', '#' + pageKey);
}

// ===== القائمة المتنقلة =====
function toggleMobileMenu() {
  const menu   = document.getElementById('mobile-menu');
  const burger = document.getElementById('hamburger-btn');
  const isOpen = menu.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
}

function closeMobileMenu() {
  const menu   = document.getElementById('mobile-menu');
  const burger = document.getElementById('hamburger-btn');
  menu.classList.remove('open');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}

// ===== شاشة الترحيب =====
function closeWelcome() {
  const screen = document.getElementById('welcome-screen');
  if (screen) {
    screen.style.opacity = '0';
    screen.style.transition = 'opacity 0.4s ease';
    setTimeout(() => {
      screen.style.display = 'none';
      AppState.welcomeDismissed = true;
    }, 400);
  }
}

// ===== بناء قائمة المحافظات — تفتيش العمل =====
function buildInspectionProvinces() {
  const grid = document.getElementById('inspection-provinces-grid');
  if (!grid) return;

  grid.innerHTML = '';
  APP_CONFIG.inspection_provinces.forEach(province => {
    const btn = document.createElement('button');
    btn.className = 'province-btn';
    btn.textContent = province.name;
    btn.dataset.key = province.key;
    btn.setAttribute('aria-label', 'اختيار محافظة ' + province.name);
    btn.addEventListener('click', () => selectInspectionProvince(province.key, province.name, btn));
    grid.appendChild(btn);
  });
}

function selectInspectionProvince(key, name, btnEl) {
  // إزالة التحديد من الكل
  document.querySelectorAll('#inspection-provinces-grid .province-btn').forEach(b => {
    b.classList.remove('selected');
  });

  // تحديد المختار
  btnEl.classList.add('selected');
  AppState.inspectionSelectedKey = key;
  document.getElementById('inspection-selected-name').textContent = name;
  document.getElementById('inspection-error').style.display = 'none';
}

function openInspectionMap() {
  const key = AppState.inspectionSelectedKey;
  if (!key) {
    const errEl = document.getElementById('inspection-error');
    errEl.style.display = 'block';
    errEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const url = APP_CONFIG.inspection[key];
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

// ===== بناء قائمة المحافظات — محاكم العمل =====
function buildCourtProvinces() {
  const grid = document.getElementById('court-provinces-grid');
  if (!grid) return;

  grid.innerHTML = '';
  APP_CONFIG.court_provinces.forEach(province => {
    const btn = document.createElement('button');
    btn.className = 'province-btn';
    btn.textContent = province.name;
    btn.dataset.key = province.key;
    btn.setAttribute('aria-label', 'اختيار محافظة ' + province.name);
    btn.addEventListener('click', () => selectCourtProvince(province.key, province.name, btn));
    grid.appendChild(btn);
  });
}

function selectCourtProvince(key, name, btnEl) {
  document.querySelectorAll('#court-provinces-grid .province-btn').forEach(b => {
    b.classList.remove('selected');
  });

  btnEl.classList.add('selected');
  AppState.courtSelectedKey = key;
  document.getElementById('court-selected-name').textContent = name;
  document.getElementById('court-error').style.display = 'none';
}

function openCourtMap() {
  const key = AppState.courtSelectedKey;
  if (!key) {
    const errEl = document.getElementById('court-error');
    errEl.style.display = 'block';
    errEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  const url = APP_CONFIG.labor_court[key];
  if (url) {
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

// ===== بناء صفحة القانون =====
function buildLaborLaw() {
  const container = document.getElementById('law-content');
  if (!container) return;

  container.innerHTML = '';

  LABOR_LAW_DATA.chapters.forEach(chapter => {
    const chapterEl = document.createElement('div');
    chapterEl.className = 'law-chapter';
    chapterEl.dataset.chapterId = chapter.id;

    // رأس الفصل
    const headerEl = document.createElement('div');
    headerEl.className = 'chapter-header collapsed';
    headerEl.innerHTML = `
      <span>${chapter.title}</span>
      <span class="chapter-toggle">▲</span>
    `;
    headerEl.addEventListener('click', () => toggleChapter(headerEl));

    // جسم الفصل
    const bodyEl = document.createElement('div');
    bodyEl.className = 'chapter-body';

    chapter.articles.forEach(article => {
      const articleEl = buildArticleEl(article);
      bodyEl.appendChild(articleEl);
    });

    chapterEl.appendChild(headerEl);
    chapterEl.appendChild(bodyEl);
    container.appendChild(chapterEl);
  });
}

function buildArticleEl(article) {
  const el = document.createElement('div');
  el.className = 'article-item';
  el.dataset.articleId = article.id;
  el.dataset.searchText = `مادة ${article.id} ${article.title || ''} ${article.text}`.toLowerCase();
  el._originalText = article.text;

  el.innerHTML = `
    <div class="article-header" onclick="toggleArticle(this.parentElement)">
      <span class="article-number">م ${article.id}</span>
      <span class="article-title-text">${article.title || 'المادة ' + article.id}</span>
      <span class="article-expand">▼</span>
    </div>
    <div class="article-body">
      <p class="article-text" id="article-text-${article.id}">${escapeHtml(article.text)}</p>
      <button class="copy-btn" onclick="copyArticle('${article.id}')" id="copy-btn-${article.id}" aria-label="نسخ نص المادة">
        📋 نسخ النص
      </button>
    </div>
  `;

  return el;
}

function toggleChapter(headerEl) {
  headerEl.classList.toggle('collapsed');
}

function toggleArticle(articleEl) {
  articleEl.classList.toggle('expanded');
}

function copyArticle(articleId) {
  const textEl = document.getElementById(`article-text-${articleId}`);
  if (!textEl) return;

  const text = textEl.textContent || textEl.innerText;
  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById(`copy-btn-${articleId}`);
    if (btn) {
      btn.textContent = '✅ تم النسخ';
      btn.classList.add('copied');
      setTimeout(() => {
        btn.innerHTML = '📋 نسخ النص';
        btn.classList.remove('copied');
      }, 2000);
    }
  }).catch(() => {
    // fallback للمتصفحات القديمة
    const range = document.createRange();
    range.selectNode(textEl);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    document.execCommand('copy');
    window.getSelection().removeAllRanges();
  });
}

// ===== البحث في القانون =====
let searchTimeout = null;

function searchLaw(query) {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => doSearch(query.trim()), 200);
}

function normalizeNumbers(str) {
  if (!str) return '';
  const arabicNumbers = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  return str.replace(/[٠-٩]/g, d => arabicNumbers.indexOf(d));
}

function doSearch(query) {
  const lowerQuery = query.toLowerCase();
  const articles = document.querySelectorAll('.article-item');
  const noResults = document.getElementById('no-results');
  let foundCount = 0;

  // هل البحث برقم مادة؟
  const articleNumMatch = query.match(/(?:المادة|مادة|م|article)\s*([0-9٠-٩]+)/i) || (query.match(/^[0-9٠-٩]+$/) ? [null, query] : null);

  articles.forEach(articleEl => {
    const searchText = articleEl.dataset.searchText || '';
    let visible = false;

    if (!query) {
      visible = true;
    } else if (articleNumMatch) {
      const num = normalizeNumbers(articleNumMatch[1]);
      visible = normalizeNumbers(articleEl.dataset.articleId) === num;
      if (visible) {
        // افتح المادة مباشرة
        articleEl.classList.add('expanded');
        // افتح الفصل أيضاً
        const chapter = articleEl.closest('.law-chapter');
        if (chapter) {
          const header = chapter.querySelector('.chapter-header');
          if (header) header.classList.remove('collapsed');
        }
      }
    } else {
      visible = searchText.includes(lowerQuery);
      if (visible) {
        articleEl.classList.add('expanded');
        const chapter = articleEl.closest('.law-chapter');
        if (chapter) {
          const header = chapter.querySelector('.chapter-header');
          if (header) header.classList.remove('collapsed');
        }
      }
    }

    const textEl = articleEl.querySelector('.article-text');
    if (textEl && articleEl._originalText) {
      if (query && !articleNumMatch && visible) {
        const escapedQuery = query.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&');
        const regex = new RegExp(`(${escapedQuery})`, 'gi');
        textEl.innerHTML = escapeHtml(articleEl._originalText).replace(regex, '<span class="highlight">$1</span>');
      } else {
        textEl.innerHTML = escapeHtml(articleEl._originalText);
      }
    }

    articleEl.classList.toggle('hidden', !visible);
    if (visible) foundCount++;
  });

  // إظهار/إخفاء الفصول بناءً على المقالات الظاهرة
  document.querySelectorAll('.law-chapter').forEach(chapter => {
    const visibleArticles = chapter.querySelectorAll('.article-item:not(.hidden)');
    chapter.style.display = visibleArticles.length > 0 ? 'block' : 'none';
  });

  // رسالة عدم النتائج
  if (noResults) {
    noResults.style.display = (query && foundCount === 0) ? 'block' : 'none';
  }
}

function quickSearch(term) {
  const input = document.getElementById('law-search-input');
  if (input) {
    input.value = term;
    doSearch(term);
    input.focus();
  }
}

function clearSearch() {
  const input = document.getElementById('law-search-input');
  if (input) {
    input.value = '';
    doSearch('');
    input.focus();
  }
}

// ===== مساعدات =====
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ===== معالجة URL Hash للتنقل المباشر =====
function handleHashNavigation() {
  const hash = window.location.hash.slice(1);
  if (hash && PAGES[hash]) {
    navigateTo(hash);
  }
}

// ===== التهيئة عند تحميل الصفحة =====
document.addEventListener('DOMContentLoaded', () => {
  // بناء قوائم المحافظات
  buildInspectionProvinces();
  buildCourtProvinces();

  // بناء صفحة القانون
  buildLaborLaw();

  // التنقل عبر Hash
  handleHashNavigation();

  // معالجة زر الرجوع في المتصفح
  window.addEventListener('popstate', (e) => {
    if (e.state && e.state.page) {
      navigateTo(e.state.page);
    } else {
      navigateTo('home');
    }
  });

  // إغلاق القائمة عند النقر خارجها
  document.addEventListener('click', (e) => {
    const menu   = document.getElementById('mobile-menu');
    const burger = document.getElementById('hamburger-btn');
    if (
      menu.classList.contains('open') &&
      !menu.contains(e.target) &&
      !burger.contains(e.target)
    ) {
      closeMobileMenu();
    }
  });

  // دعم لوحة المفاتيح للبطاقات
  document.querySelectorAll('[role="button"]').forEach(el => {
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.click();
      }
    });
  });
});
