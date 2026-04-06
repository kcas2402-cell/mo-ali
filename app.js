/* 
    ================================================================
    SHOP TRENDLY - Master Engine (English primary / Arabic secondary i18n)
    ================================================================
*/

const SITE_LANG_KEY = 'shopSiteLang';
const THEME_KEY = 'shopTheme';

let homeSearchTerm = '';
let homeCategoryFilter = '';

const CATEGORY_SECTION_MAP = {
    'Oversized Tees': 'section-tshirts',
    'Graphic Tees': 'section-tshirts',
    'Heavyweight Boxy': 'section-tshirts',
    'Polos': 'section-tshirts',
    'Cargo': 'section-bottoms',
    'Jeans': 'section-bottoms',
    'Chinos': 'section-bottoms',
    'Shorts': 'section-bottoms',
    'Linen': 'section-outerwear',
    'Oxford': 'section-outerwear',
    'Flannel': 'section-outerwear',
    'Short Sleeve': 'section-outerwear',
    'Puffer': 'section-outerwear',
    'Trench': 'section-outerwear',
    'Varsity': 'section-outerwear',
    'Vests': 'section-outerwear',
    'Watches': 'section-accessories',
    'Shades': 'section-accessories',
    'Caps': 'section-accessories',
    'Leather Goods': 'section-accessories'
};

const translations = {
    en: {
        langSwitchToAr: 'العربية',
        langSwitchToEn: 'English',
        home: 'Home',
        styles: 'Styles',
        buyNow: 'Buy now on Amazon',
        adminPortal: 'Admin portal',
        adminLogOut: 'Log out',
        catTops: 'T-Shirts',
        catBottoms: 'Bottoms',
        catShirts: 'Shirts',
        catOuterwear: 'Outerwear',
        catAccessories: 'Accessories',
        subOversized: 'Oversized Tees',
        subGraphic: 'Graphic Tees',
        subHeavy: 'Heavyweight Boxy',
        subPolos: 'Premium Polos',
        subCargo: 'Cargo Pants',
        subJeans: 'Relaxed Jeans',
        subChinos: 'Tailored Chinos',
        subShorts: 'Casual Shorts',
        subLinen: 'Linen Shirts',
        subOxford: 'Oxford Shirts',
        subFlannel: 'Flannel Shirts',
        subShortSleeve: 'Short Sleeve',
        subPuffer: 'Puffer Jackets',
        subTrench: 'Trench Coats',
        subVarsity: 'Varsity Jackets',
        subVests: 'Padded Vests',
        subWatches: 'Classic Watches',
        subShades: 'Retro Shades',
        subCaps: 'Streetwear Caps',
        subLeather: 'Leather Goods',
        heroTitle: 'Choose Your Style',
        heroSub: "Curated men's fashion. Exceptional quality. Handpicked from Amazon.",
        secOffers: 'Special Offers',
        secTshirts: 'T-Shirts',
        secBottoms: 'Bottoms',
        secOuterwear: 'Shirts & Outerwear',
        secAccessories: 'Accessories',
        secAllProducts: 'Explore the full collection',
        themeToggle: 'Toggle theme',
        accountSettings: 'Account settings',
        viewToolbarAria: 'Product layout',
        viewListTitle: 'List view',
        viewStandardTitle: 'Standard grid',
        viewDenseTitle: 'Dense grid',
        globalSearchPh: 'Search styles & products…',
        profileLoginTitle: 'Sign in',
        shopOnAmazon: 'Shop on Amazon',
        saleBadge: 'Sale! ✨',
        homeGridEmpty: 'No products in this section yet.',
        homeGridEmptyAll: 'No products have been added yet.',
        modalDesc: 'Distinct, modern design crafted for comfort and durability. Premium materials built to last.',
        modalBuyAmazon: '🛒 Shop on Amazon',
        modalMainAlt: 'Main preview',
        adminDocTitle: 'Dashboard — Shop Trendly',
        adminLogoAlt: 'Shop Trendly logo',
        adminLiveStore: 'View live store',
        adminNavDashboard: '🏠 Overview & stats',
        adminNavProducts: '➕ Add new product',
        adminNavSettings: '⚙️ Store settings',
        adminDashTitle: 'Statistics overview',
        adminTotalClicks: 'Total clicks',
        adminActiveProducts: 'Active products',
        adminProductsToolbar: 'Products, search & management',
        adminTotalProductsSuffix: 'products',
        adminSearchLabel: 'Search by product name',
        adminSearchPh: 'Type part of a product name…',
        adminThName: 'Product name',
        adminThCategory: 'Category / style',
        adminThClicks: 'Visits',
        adminThActions: 'Actions',
        adminSortTitleName: 'Sort by product name',
        adminSortTitleCategory: 'Sort by category',
        adminSortTitleClicks: 'Sort by visits',
        adminEmptyProducts: 'No products yet.',
        adminEmptySearch: 'No results match your search.',
        adminEditTitle: 'Edit',
        adminDeleteTitle: 'Delete',
        adminProductFormTitle: 'New product details',
        adminLabelProductName: 'Product name',
        adminPhProductName: 'e.g. Summer cotton tee',
        adminLabelPrice: 'Current price ($)',
        adminLabelOldPrice: 'Original price (before discount)',
        adminLabelMainImage: '🖼️ Main image (from device)',
        adminMainImageHint: 'Tap to choose the main image…',
        adminLabelGallery: '📸 Gallery (3 slots)',
        adminImgSlot2: 'Image 2',
        adminImgSlot3: 'Image 3',
        adminImgSlot4: 'Image 4',
        adminLabelAffiliate: 'Affiliate link (Amazon / Impact)',
        adminLabelCategory: 'Main category',
        adminLabelStyle: 'Sub-style / model',
        adminLabelBadges: 'Display & badges',
        adminChkOffer: 'Show sale badge',
        adminChkTrending: 'Mark as trending',
        adminSubmitProduct: 'Save & publish product ✅',
        adminSettingsTitle: 'Store settings',
        adminLabelAnnouncement: 'Top announcement text',
        adminPhAnnouncement: 'e.g. 50% off for a limited time!',
        adminLabelAnnColor: 'Announcement background color',
        adminLabelCurrency: 'Currency',
        currencyUsd: '$ (USD)',
        currencyEgp: 'EGP (Egyptian pound)',
        currencyEur: '€ (Euro)',
        adminSaveSettings: 'Save all settings ⚙️',
        optCatOffers: 'Special offers',
        optCatTees: 'T-Shirts',
        optCatBottoms: 'Bottoms',
        optCatOuter: 'Shirts & outerwear',
        optCatAcc: 'Accessories',
        adminStyleGeneral: 'General',
        toastProductIncomplete: 'Please complete required fields (name, images, link, original price) to publish.',
        toastProductSaved: 'Product saved and published successfully.',
        toastDeleted: 'Deleted successfully.',
        confirmDeleteProduct: 'Permanently delete this product?',
        totalClicksTitle: 'Total clicks',
        activeProductsTitle: 'Active products'
    },
    ar: {
        langSwitchToAr: 'العربية',
        langSwitchToEn: 'English',
        home: 'الرئيسية',
        styles: 'الأنماط',
        buyNow: 'اشتري الآن عبر أمازون',
        adminPortal: 'بوابة الإدارة',

        catTops: 'تيشيرتات',
        catBottoms: 'بناطيل',
        catShirts: 'قمصان',
        catOuterwear: 'جواكت',
        catAccessories: 'إكسسوارات',
        subOversized: 'تيشيرتات اوفر سايز',
        subGraphic: 'تيشيرتات مطبوعة',
        subHeavy: 'تيشيرتات ثقيلة (بوكسي)',
        subPolos: 'بولو فاخر',
        subCargo: 'بنطلونات كارغو',
        subJeans: 'جينز مريح',
        subChinos: 'بنطلونات شينو',
        subShorts: 'شورتات كاجوال',
        subLinen: 'قمصان كتان',
        subOxford: 'قمصان أكسفورد',
        subFlannel: 'قمصان فلانيل',
        subShortSleeve: 'قصيرة الأكمام',
        subPuffer: 'جواكت بافر',
        subTrench: 'معاطف ترينش',
        subVarsity: 'جواكت فارسيتي',
        subVests: 'فيست مبطن',
        subWatches: 'ساعات كلاسيكية',
        subShades: 'نظارات ريترو',
        subCaps: 'كابات ستريت وير',
        subLeather: 'منتجات جلدية',
        heroTitle: 'اختر أسلوبك',
        heroSub: 'أزياء رجالية مختارة. جودة ممتازة. منتقاة من أمازون.',
        secOffers: 'عروض وخصومات',
        secTshirts: 'تيشيرتات',
        secBottoms: 'بناطيل',
        secOuterwear: 'قمصان وجواكت',
        secAccessories: 'إكسسوارات',
        secAllProducts: 'استكشف المجموعة الكاملة',
        themeToggle: 'تبديل المظهر',
        accountSettings: 'إعدادات الحساب',
        viewToolbarAria: 'طريقة عرض المنتجات',
        viewListTitle: 'عرض قائمة',
        viewStandardTitle: 'شبكة عادية',
        viewDenseTitle: 'شبكة مدمجة',
        globalSearchPh: 'ابحث عن الأنماط والمنتجات…',
        profileLoginTitle: 'تسجيل الدخول',
        shopOnAmazon: 'تسوق الآن عبر أمازون',
        saleBadge: 'تخفيض! ✨',
        homeGridEmpty: 'لا توجد منتجات في هذا القسم بعد.',
        homeGridEmptyAll: 'لم يتم إضافة منتجات بعد.',
        modalDesc: 'تصميم فريد وعصري؛ تم تصميمه بعناية ليناسب ستايلك الخاص ويمنحك الراحة الكاملة. جودة خامات عالية تدوم طويلاً.',
        modalBuyAmazon: '🛒 تسوق الآن عبر أمازون',
        modalMainAlt: 'معاينة رئيسية',
        adminDocTitle: 'لوحة التحكم — شوب تريندلي',
        adminLogoAlt: 'شعار شوب تريندلي',
        adminLiveStore: 'عرض المتجر المباشر',
        adminNavDashboard: '🏠 نظرة عامة (إحصائيات)',
        adminNavProducts: '➕ إضافة منتج جديد',
        adminNavSettings: '⚙️ الإعدادات العامة',
        adminDashTitle: 'لوحة الإحصائيات العامة',
        adminTotalClicks: 'إجمالي النقرات',
        adminActiveProducts: 'المنتجات النشطة',
        adminProductsToolbar: 'المنتجات والبحث والإدارة',
        adminTotalProductsSuffix: 'منتج',
        adminSearchLabel: 'بحث عن اسم المنتج',
        adminSearchPh: 'اكتب جزءاً من اسم المنتج…',
        adminThName: 'اسم المنتج',
        adminThCategory: 'القسم / النمط',
        adminThClicks: 'الزيارات',
        adminThActions: 'الإجراءات',
        adminSortTitleName: 'ترتيب حسب اسم المنتج',
        adminSortTitleCategory: 'ترتيب حسب القسم',
        adminSortTitleClicks: 'ترتيب حسب الزيارات',
        adminEmptyProducts: 'لا توجد منتجات بعد.',
        adminEmptySearch: 'لا توجد نتائج مطابقة لبحثك.',
        adminEditTitle: 'تعديل',
        adminDeleteTitle: 'حذف',
        adminProductFormTitle: 'إضافة مواصفات المنتج الجديد',
        adminLabelProductName: 'اسم المنتج',
        adminPhProductName: 'مثال: تيشيرت صيفي قطني',
        adminLabelPrice: 'السعر الفعلي ($)',
        adminLabelOldPrice: 'السعر الأصلي (قبل الخصم)',
        adminLabelMainImage: '🖼️ الصورة الرئيسية (من الكمبيوتر)',
        adminMainImageHint: 'اضغط لاختيار الصورة الأساسية…',
        adminLabelGallery: '📸 معرض الصور الفرعي (Gallery)',
        adminImgSlot2: 'صورة ٢',
        adminImgSlot3: 'صورة ٣',
        adminImgSlot4: 'صورة ٤',
        adminLabelAffiliate: 'رابط الأفيلييت (أمازون / إمباكت)',
        adminLabelCategory: 'التصنيف الرئيسي',
        adminLabelStyle: 'النمط الفرعي / الموديل',
        adminLabelBadges: 'خيارات العرض والشارات',
        adminChkOffer: 'تفعيل شارة (خصم)',
        adminChkTrending: 'إضافة لقسم الرائج',
        adminSubmitProduct: 'حفظ ونشر المنتج للموقع ✅',
        adminSettingsTitle: 'إعدادات المتجر العامة',
        adminLabelAnnouncement: 'نص شريط الإعلانات العلوي',
        adminPhAnnouncement: 'مثال: خصم ٥٠٪ لفترة محدودة!',
        adminLabelAnnColor: 'لون خلفية شريط الإعلانات',
        adminLabelCurrency: 'العملة المستخدمة',
        currencyUsd: '$ (الدولار)',
        currencyEgp: 'EGP (الجنيه المصري)',
        currencyEur: '€ (اليورو)',
        adminSaveSettings: 'حفظ كافة الإعدادات ⚙️',
        optCatOffers: 'عروض وخصومات',
        optCatTees: 'تيشيرتات',
        optCatBottoms: 'بناطيل',
        optCatOuter: 'قمصان وجواكت',
        optCatAcc: 'إكسسوارات',
        adminStyleGeneral: 'عام',
        toastProductIncomplete: '⚠️ يرجى إكمال الحقول الأساسية (الاسم، الصور، الرابط، السعر الأصلي) لنشر المنتج.',
        toastProductSaved: '✨ تم حفظ ونشر المنتج بنجاح ✨',
        toastDeleted: '✅ تم الحذف بنجاح',
        confirmDeleteProduct: '🗑️ حذف المنتج نهائياً؟',
        totalClicksTitle: 'إجمالي النقرات',
        activeProductsTitle: 'المنتجات النشطة'
    }
};

function getSiteLang() {
    const v = localStorage.getItem(SITE_LANG_KEY);
    return v === 'ar' ? 'ar' : 'en';
}

function setSiteLang(lang) {
    localStorage.setItem(SITE_LANG_KEY, lang === 'ar' ? 'ar' : 'en');
    applySiteLanguage();
}

function getSiteTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'dark' || stored === 'light') return stored;
    const current = document.documentElement.getAttribute('data-theme');
    return current === 'dark' ? 'dark' : 'light';
}

function setSiteTheme(theme) {
    const value = theme === 'dark' ? 'dark' : 'light';
    localStorage.setItem(THEME_KEY, value);
    applySiteTheme();
}

function toggleSiteTheme() {
    setSiteTheme(getSiteTheme() === 'dark' ? 'light' : 'dark');
}

function applySiteTheme() {
    if (typeof document === 'undefined') return;
    const theme = getSiteTheme();
    document.documentElement.setAttribute('data-theme', theme);
}

function updateSearchVisibility() {
    const clearSearch = document.getElementById('clear-search');
    if (!clearSearch) return;
    clearSearch.style.display = homeSearchTerm.trim() || homeCategoryFilter ? 'inline-flex' : 'none';
}

function getHomeFilteredProducts() {
    const search = homeSearchTerm.trim().toLowerCase();
    return shopProducts.filter((p) => {
        if (p.isHidden) return false;

        if (homeCategoryFilter) {
            const categoryMatch = (p.category || '').toLowerCase().includes(homeCategoryFilter.toLowerCase());
            const styleMatch = (p.style || '').toLowerCase().includes(homeCategoryFilter.toLowerCase());
            if (!categoryMatch && !styleMatch) return false;
        }

        if (!search) return true;
        const fields = [p.name, p.category, p.style].filter(Boolean).map((value) => value.toString().toLowerCase());
        return fields.some((value) => value.includes(search));
    });
}

function scrollToSection(targetId, event) {
    if (event && event.preventDefault) event.preventDefault();
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function filterCategory(category, event) {
    if (event && event.preventDefault) event.preventDefault();
    homeCategoryFilter = category || '';
    homeSearchTerm = category || '';
    const searchInput = document.getElementById('global-search');
    if (searchInput) searchInput.value = homeSearchTerm;
    updateSearchVisibility();
    renderHome();

    const sectionId = CATEGORY_SECTION_MAP[category] || 'section-all-products';
    const target = document.getElementById(sectionId);
    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

function t(key) {
    const L = getSiteLang();
    const pack = translations[L] || translations.en;
    return (pack && pack[key]) || translations.en[key] || key;
}

function getLocaleForNumbers() {
    return getSiteLang() === 'ar' ? 'ar-EG' : 'en-US';
}

function getSortLocale() {
    return getSiteLang() === 'ar' ? 'ar' : 'en';
}

function applySiteLanguage() {
    if (typeof document === 'undefined') return;
    const lang = getSiteLang();
    document.documentElement.lang = lang === 'ar' ? 'ar' : 'en';
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-i18n]').forEach((el) => {
        const key = el.getAttribute('data-i18n');
        if (!key) return;
        const val = t(key);
        if (val !== undefined && val !== '') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (key) el.placeholder = t(key);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
        const key = el.getAttribute('data-i18n-title');
        if (key) el.title = t(key);
    });

    document.querySelectorAll('[data-i18n-aria-label]').forEach((el) => {
        const key = el.getAttribute('data-i18n-aria-label');
        if (key) el.setAttribute('aria-label', t(key));
    });

    document.querySelectorAll('[data-i18n-alt]').forEach((el) => {
        const key = el.getAttribute('data-i18n-alt');
        if (key) el.alt = t(key);
    });

    document.querySelectorAll('option[data-i18n-opt]').forEach((opt) => {
        const key = opt.getAttribute('data-i18n-opt');
        if (key) opt.textContent = t(key);
    });

    const lt = document.getElementById('lang-toggle');
    if (lt) lt.textContent = lang === 'en' ? t('langSwitchToAr') : t('langSwitchToEn');
    const alt = document.getElementById('admin-lang-toggle');
    if (alt) alt.textContent = lang === 'en' ? t('langSwitchToAr') : t('langSwitchToEn');

    if (window.location.pathname.includes('admin.html')) {
        document.title = t('adminDocTitle');
    }

    const path = window.location.pathname;
    if (!path.includes('admin.html') && !path.includes('login.html') && document.getElementById('grid-all-products')) {
        renderHome();
    }
    if (path.includes('admin.html')) {
        renderAdmin();
        const pc = document.getElementById('prod-category');
        if (pc) updateSubOptions(pc.value);
    }
}

const SHOP_CONFIG = {
    sections: [
        { id: 'section-offers', name: 'عروض وخصومات' },
        { id: 'section-tshirts', name: 'تيشيرتات' },
        { id: 'section-bottoms', name: 'بناطيل' },
        { id: 'section-outerwear', name: 'قمصان وجواكت' },
        { id: 'section-accessories', name: 'إكسسوارات' }
    ],
    subCategories: {
        'تيشيرتات': ['تيشيرتات اوفر سايز', 'تيشيرتات مطبوعة (Graphic)', 'تيشيرتات ثقيلة (Boxy)', 'بولو فاخر'],
        'بناطيل': ['بنطلونات كارغو', 'جينز مريح', 'بنطلونات شينو', 'شورتات كاجوال'],
        'قمصان وجواكت': ['قمصان كتان', 'قمصان أكسفورد', 'قمصان فلانيل', 'جواكت بافر', 'معاطف ترينش', 'جواكت فارسيتي', 'فيست مبطن'],
        'إكسسوارات': ['ساعات كلاسيكية', 'نظارات شمسية ريترو', 'كابات ستريت وير', 'منتجات جلدية'],
        'عروض وخصومات': ['العروض الرمضانية', 'تصفية الموسم', 'عروض نهاية العام']
    }
};

let shopProducts = [];
let shopSettings = {
    currency: '$',
    announcement: 'Limited time — curated picks on sale!',
    announcementColor: '#fdfd96'
};

const API_BASE = '';
let overviewSort = { key: 'clicks', dir: 'desc' };

const fetchJson = async (url, options = {}) => {
    const response = await fetch(`${API_BASE}${url}`, {
        headers: { 'Content-Type': 'application/json' },
        ...options
    });
    if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || response.statusText);
    }
    return response.json();
};

const loadServerData = async () => {
    try {
        const [products, settings] = await Promise.all([
            fetchJson('/api/products'),
            fetchJson('/api/settings')
        ]);
        shopProducts = products || [];
        shopSettings = settings || shopSettings;
    } catch (error) {
        console.warn('Could not load server data:', error.message);
    }
};

const saveData = () => {
    refreshUI();
};

const refreshUI = () => {
    if (window.location.pathname.includes('admin.html')) renderAdmin();
    else renderHome();
};

const GRID_VIEW_STORAGE_KEY = 'shopHomeGridViews';
const GRID_VIEW_CLASSES = ['view-list', 'view-standard', 'view-dense'];

const HOME_GRID_CATEGORY = {
    'grid-offers': 'خصومات خاصة',
    'grid-tshirts': 'تيشيرتات',
    'grid-bottoms': 'بناطيل',
    'grid-outerwear': 'قمصان وجواكت',
    'grid-accessories': 'إكسسوارات'
};

function readGridViewsStorage() {
    try {
        return JSON.parse(localStorage.getItem(GRID_VIEW_STORAGE_KEY) || '{}');
    } catch (_) {
        return {};
    }
}

function writeGridView(gridId, view) {
    const savedMap = readGridViewsStorage();
    savedMap[gridId] = view;
    try {
        localStorage.setItem(GRID_VIEW_STORAGE_KEY, JSON.stringify(savedMap));
    } catch (_) {}
}

function applyHomeGridView(gridId, view, toggleWrap) {
    const grid = document.getElementById(gridId);
    if (!grid || !['list', 'standard', 'dense'].includes(view)) return;
    GRID_VIEW_CLASSES.forEach((c) => grid.classList.remove(c));
    grid.classList.add(`view-${view}`);
    if (toggleWrap) {
        toggleWrap.querySelectorAll('.view-btn').forEach((btn) => {
            btn.classList.toggle('active', btn.getAttribute('data-view') === view);
        });
    }
}

function applyAllSavedHomeGridViews() {
    const savedMap = readGridViewsStorage();
    document.querySelectorAll('.view-toggles[data-target]').forEach((toggleWrap) => {
        const gridId = toggleWrap.getAttribute('data-target');
        if (!gridId) return;
        const stored = savedMap[gridId];
        if (stored && ['list', 'standard', 'dense'].includes(stored)) {
            applyHomeGridView(gridId, stored, toggleWrap);
        }
    });
}

function onHomeViewToggleClick(e) {
    if (window.location.pathname.includes('admin.html') || window.location.pathname.includes('login.html')) return;
    const btn = e.target.closest('.view-toggles .view-btn');
    if (!btn) return;
    const toggleWrap = btn.closest('.view-toggles');
    const gridId = toggleWrap && toggleWrap.getAttribute('data-target');
    const view = btn.getAttribute('data-view');
    if (!gridId || !view || !['list', 'standard', 'dense'].includes(view)) return;
    applyHomeGridView(gridId, view, toggleWrap);
    writeGridView(gridId, view);
}

let homeGridToggleBound = false;

function initHomeGridViews() {
    if (window.location.pathname.includes('admin.html') || window.location.pathname.includes('login.html')) return;
    if (!homeGridToggleBound) {
        document.addEventListener('click', onHomeViewToggleClick);
        homeGridToggleBound = true;
    }
    applyAllSavedHomeGridViews();
}

const showToast = (msg, type = 'success') => {
    const cont = document.getElementById('toast-container');
    if (!cont) return;
    const toast = document.createElement('div');
    toast.className = `toast-neon ${type === 'error' ? 'toast-error' : ''}`;
    toast.innerHTML = `<span>${msg}</span>`;
    cont.appendChild(toast);
    setTimeout(() => { toast.classList.add('hide'); setTimeout(() => toast.remove(), 400); }, 3000);
};

function renderHome() {
    if (window.location.pathname.includes('admin.html') || window.location.pathname.includes('login.html')) return;
    if (!document.getElementById('grid-all-products')) return;

    renderAnnouncement();
    const pool = getHomeFilteredProducts();
    const emptyHtml = `<p class="home-grid-empty">${t('homeGridEmpty')}</p>`;
    const emptyAllHtml = `<p class="home-grid-empty">${t('homeGridEmptyAll')}</p>`;

    const makeCard = (p) => {
        const sym = shopSettings.currency || '$';
        const price = parseFloat(p.price);
        const oldPrice = parseFloat(p.oldPrice);
        const isOnSale = price < oldPrice;
        const priceStr = sym === 'EGP' ? `${p.price} ${sym}` : `${sym}${p.price}`;
        const oldPriceStr = sym === 'EGP' ? `${p.oldPrice} ${sym}` : `${sym}${p.oldPrice}`;
        const saleHtml = `<span class="badge" style="background:#EF4444;">${t('saleBadge')}</span>`;
        const trendingHtml = p.isTrending ? `<span class="badge" style="background: #10B981; margin-left: 8px;">Trending</span>` : '';
        
        return `
            <div class="card" style="animation: fadeInUp 0.5s ease-out forwards;">
                ${isOnSale ? saleHtml : ''}${p.isTrending ? trendingHtml : ''}
                <div class="card-img-wrapper" onclick="openProductModal(${p.id})">
                    <img loading="lazy" decoding="async" src="${p.image || 'images/placeholder-prod.png'}" class="primary-img" alt="${p.name}">
                </div>
                <div class="card-body">
                    <h3 class="card-title" onclick="openProductModal(${p.id})" style="cursor:pointer;">${p.name}</h3>
                    <p class="price">
                        <strong>${priceStr}</strong>
                        ${isOnSale ? `<span style="text-decoration: line-through; color:rgba(255,255,255,0.4); font-size:0.85rem; margin-right:8px;">${oldPriceStr}</span>` : ''}
                    </p>
                    <a href="${p.link}" target="_blank" rel="noopener" referrerpolicy="origin" class="btn btn-primary" onclick="handleProductClick(${p.id})">${t('shopOnAmazon')}</a>
                </div>
            </div>`;
    };

    Object.entries(HOME_GRID_CATEGORY).forEach(([gridId, categoryValue]) => {
        const el = document.getElementById(gridId);
        if (!el) return;
        const slice = pool.filter((p) => p.category === categoryValue);
        el.innerHTML = slice.length ? slice.map(makeCard).join('') : emptyHtml;
    });

    const allGrid = document.getElementById('grid-all-products');
    if (allGrid) {
        allGrid.innerHTML = pool.length ? pool.map(makeCard).join('') : emptyAllHtml;
    }
}

window.openProductModal = (id) => {
    const p = shopProducts.find(x => x.id == id);
    if (!p) return;
    const modal = document.getElementById('product-modal');
    if(!modal) return;

    window.modalProductId = id;

    const sym = shopSettings.currency || '$';
    const priceStr = sym === 'EGP' ? `${p.price} ${sym}` : `${sym}${p.price}`;

    const mainImg = document.getElementById('modal-main-img');
    if (mainImg) {
        mainImg.src = p.image || 'images/placeholder-prod.png';
        mainImg.alt = t('modalMainAlt');
    }
    document.getElementById('modal-title').innerText = p.name;
    document.getElementById('modal-price').innerText = priceStr;
    const buyBtn = document.getElementById('modal-buy-btn');
    if (buyBtn) {
        buyBtn.href = p.link;
        buyBtn.textContent = t('modalBuyAmazon');
    }

    const galleryCont = document.getElementById('modal-gallery-thumbs');
    const allImgs = [p.image, ...(p.gallery || [])].filter(img => img && img !== 'images/placeholder-prod.png');
    galleryCont.innerHTML = allImgs.map(img => `
        <img loading="lazy" decoding="async" src="${img}" onclick="document.getElementById('modal-main-img').src='${img}'" style="width: 70px; height: 70px; border-radius: 8px; cursor:pointer; object-fit:cover; border: 1px solid rgba(255,255,255,0.1);">
    `).join('');
    modal.style.display = 'flex';
};

window.closeModal = () => {
    const modal = document.getElementById('product-modal');
    if(modal) modal.style.display = 'none';
};

window.copyPrivateLink = () => {
    const linkField = document.getElementById('prod-share-link');
    if (!linkField || !linkField.value) {
        showToast('No link generated yet', 'error');
        return;
    }
    navigator.clipboard.writeText(linkField.value).then(() => {
        showToast('Private link copied to clipboard!', 'success');
    }).catch(() => {
        showToast('Failed to copy link', 'error');
    });
};

function sortProductsForOverview(a, b) {
    const d = overviewSort.dir === 'asc' ? 1 : -1;
    const loc = getSortLocale();
    if (overviewSort.key === 'clicks') {
        return ((a.clicks || 0) - (b.clicks || 0)) * d;
    }
    if (overviewSort.key === 'name') {
        return a.name.localeCompare(b.name, loc, { sensitivity: 'base' }) * d;
    }
    const catCmp = (a.category || '').localeCompare(b.category || '', loc, { sensitivity: 'base' });
    if (catCmp !== 0) return catCmp * d;
    return a.name.localeCompare(b.name, loc, { sensitivity: 'base' }) * d;
}

function updateOverviewSortHeaders() {
    document.querySelectorAll('#dashboard .overview-th-sortable').forEach((th) => {
        const key = th.getAttribute('data-sort-key');
        const on = overviewSort.key === key;
        th.classList.toggle('overview-th-sort-active', on);
        th.setAttribute('aria-sort', on ? (overviewSort.dir === 'asc' ? 'ascending' : 'descending') : 'none');
    });
}

function applyOverviewTableLayout() {
    const table = document.getElementById('admin-overview-table');
    if (!table) return;
    const w = window.innerWidth;
    if (w < 560) {
        table.style.setProperty('--ow-c1', '30%');
        table.style.setProperty('--ow-c2', '28%');
        table.style.setProperty('--ow-c3', '14%');
        table.style.setProperty('--ow-c4', '28%');
    } else if (w < 900) {
        table.style.setProperty('--ow-c1', '32%');
        table.style.setProperty('--ow-c2', '28%');
        table.style.setProperty('--ow-c3', '15%');
        table.style.setProperty('--ow-c4', '20%');
    } else {
        table.style.setProperty('--ow-c1', '34%');
        table.style.setProperty('--ow-c2', '26%');
        table.style.setProperty('--ow-c3', '14%');
        table.style.setProperty('--ow-c4', '18%');
    }
}

function renderAdmin() {
    if (!window.location.pathname.includes('admin.html')) return;

    const loc = getLocaleForNumbers();
    const totalClicks = shopProducts.reduce((sum, p) => sum + (p.clicks || 0), 0);
    const activeCount = shopProducts.filter((p) => !p.isHidden).length;
    const statClicksEl = document.getElementById('stat-total-clicks');
    const statActiveEl = document.getElementById('stat-active-products');
    if (statClicksEl) statClicksEl.textContent = totalClicks.toLocaleString(loc);
    if (statActiveEl) statActiveEl.textContent = activeCount.toLocaleString(loc);

    const totalProdLabel = document.getElementById('total-prod-count');
    const searchVal = document.getElementById('admin-search-input') ? document.getElementById('admin-search-input').value.toLowerCase().trim() : '';
    if (totalProdLabel) {
        totalProdLabel.textContent = `${shopProducts.length.toLocaleString(loc)} ${t('adminTotalProductsSuffix')}`;
    }

    const filtered = shopProducts.filter((p) => p.name.toLowerCase().includes(searchVal));
    const overviewTbody = document.getElementById('admin-overview-tbody');
    if (overviewTbody) {
        let bodyHtml = '';
        if (shopProducts.length === 0) {
            bodyHtml = `<tr><td colspan="4" class="admin-table-empty">${t('adminEmptyProducts')}</td></tr>`;
        } else if (filtered.length === 0) {
            bodyHtml = `<tr><td colspan="4" class="admin-table-empty">${t('adminEmptySearch')}</td></tr>`;
        } else {
            const sorted = [...filtered].sort(sortProductsForOverview);
            const editT = t('adminEditTitle').replace(/"/g, '&quot;');
            const delT = t('adminDeleteTitle').replace(/"/g, '&quot;');
            bodyHtml = sorted.map((p, rowIndex) => `
            <tr class="admin-row admin-overview-row" style="--admin-row-i:${rowIndex}">
                <td>
                    <div class="admin-cell-frame admin-cell-frame--name clickable-name" onclick="editProduct(${p.id})" role="link" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();editProduct(${p.id});}">${p.name}</div>
                </td>
                <td>
                    <div class="admin-cell-frame admin-cell-frame--category"><span class="badge-cat">${p.category || '—'}</span>${p.style ? `<br><small class="admin-cell-style">${p.style}</small>` : ''}</div>
                </td>
                <td>
                    <div class="admin-cell-frame admin-cell-frame--visits visit-count">${(p.clicks || 0).toLocaleString(loc)}</div>
                </td>
                <td class="admin-actions-cell">
                    <div class="admin-cell-frame admin-cell-frame--actions">
                        <button type="button" class="action-btn" onclick="editProduct(${p.id})" title="${editT}">✏️</button>
                        <button type="button" class="action-btn" onclick="deleteProduct(${p.id})" title="${delT}">🗑️</button>
                    </div>
                </td>
            </tr>`).join('');
        }
        overviewTbody.innerHTML = bodyHtml;
    }
    applyOverviewTableLayout();
    updateOverviewSortHeaders();
}

function renderAnnouncement() {
    const bar = document.getElementById('announcement-bar');
    if (!bar) return;
    if (shopSettings.announcement && shopSettings.announcement.trim()) {
        bar.style.display = 'block';
        bar.textContent = shopSettings.announcement;
        bar.style.backgroundColor = shopSettings.announcementColor || '#fdfd96';
    } else {
        bar.style.display = 'none';
    }
}

function loadSettingsForm() {
    const annText = document.getElementById('setting-announcement-text');
    const annColor = document.getElementById('setting-announcement-color');
    const currency = document.getElementById('setting-currency');
    if (annText) annText.value = shopSettings.announcement || '';
    if (annColor) annColor.value = shopSettings.announcementColor || '#fdfd96';
    if (currency) currency.value = shopSettings.currency || '$';
}

async function saveSettingsForm() {
    const annText = document.getElementById('setting-announcement-text');
    const annColor = document.getElementById('setting-announcement-color');
    const currency = document.getElementById('setting-currency');
    shopSettings.announcement = annText ? annText.value.trim() : shopSettings.announcement;
    shopSettings.announcementColor = annColor ? annColor.value : shopSettings.announcementColor;
    shopSettings.currency = currency ? currency.value : shopSettings.currency;
    try {
        shopSettings = await fetchJson('/api/settings', {
            method: 'PUT',
            body: JSON.stringify(shopSettings)
        });
        renderAnnouncement();
        refreshUI();
    } catch (error) {
        showToast(error.message, 'error');
    }
}

window.editProduct = (id) => {
    const p = shopProducts.find(x => x.id == id);
    if(p) {
        document.getElementById('prod-id').value = p.id;
        document.getElementById('prod-name').value = p.name;
        document.getElementById('prod-price').value = p.price;
        document.getElementById('prod-old-price').value = p.oldPrice || '';
        document.getElementById('prod-link').value = p.link;
        
        // Generate and display private vanity link
        const vanityLink = `${window.location.origin}/product.html?id=${p.id}`;
        document.getElementById('prod-share-link').value = vanityLink;
        
        document.getElementById('prod-category').value = p.category;

        updateSubOptions(p.category);
        const styleSelect = document.getElementById('prod-style');
        if(styleSelect) styleSelect.value = p.style || '';

        const offerCheckbox = document.getElementById('prod-is-offer');
        const trendingCheckbox = document.getElementById('prod-trending');
        if (offerCheckbox) offerCheckbox.checked = !!p.isOffer;
        if (trendingCheckbox) trendingCheckbox.checked = !!p.isTrending;

        const mainPrev = document.getElementById('img-preview');
        if(mainPrev) { mainPrev.src = p.image || ''; mainPrev.style.display = p.image ? 'inline-block' : 'none'; }
        
        (p.gallery || []).forEach((src, idx) => {
            const prev = document.getElementById(`prev-g${idx+1}`);
            if(prev) { prev.src = src; prev.style.display = 'inline-block'; }
        });

        document.querySelector('[data-target="products"]').click();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
};

window.deleteProduct = async (id) => {
    if (confirm(t('confirmDeleteProduct'))) {
        try {
            await fetchJson(`/api/products/${id}`, { method: 'DELETE' });
            shopProducts = shopProducts.filter(p => p.id != id);
            saveData();
            showToast(t('toastDeleted'));
        } catch (error) {
            showToast(error.message, 'error');
        }
    }
};

window.handleProductClick = async (id) => {
    const p = shopProducts.find(x => x.id == id);
    if (!p) return;
    try {
        await fetchJson(`/api/products/${id}/click`, { method: 'POST' });
        p.clicks = (p.clicks || 0) + 1;
        saveData();
    } catch (error) {
        console.warn('Click update failed:', error.message);
    }
};

window.logoutAdmin = () => {
    sessionStorage.removeItem('isAdminLoggedIn');
    window.location.href = 'login.html';
};

const updateSubOptions = (cat) => {
    const select = document.getElementById('prod-style');
    if(!select) return;
    const list = SHOP_CONFIG.subCategories[cat] || [];
    const gen = t('adminStyleGeneral');
    select.innerHTML = list.map(opt => `<option value="${opt}">${opt}</option>`).join('') || `<option value="عام">${gen}</option>`;
};

document.addEventListener('DOMContentLoaded', async () => {
    applySiteTheme();
    await loadServerData();
    applySiteLanguage();
    initHomeGridViews();

    const langToggle = document.getElementById('lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', () => setSiteLang(getSiteLang() === 'en' ? 'ar' : 'en'));
    }
    const adminLang = document.getElementById('admin-lang-toggle');
    if (adminLang) {
        adminLang.addEventListener('click', () => setSiteLang(getSiteLang() === 'en' ? 'ar' : 'en'));
    }

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            toggleSiteTheme();
        });
    }

    const searchInput = document.getElementById('global-search');
    const clearSearch = document.getElementById('clear-search');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            homeSearchTerm = e.target.value || '';
            if (!homeSearchTerm) homeCategoryFilter = '';
            updateSearchVisibility();
            renderHome();
        });
    }
    if (clearSearch) {
        clearSearch.addEventListener('click', (e) => {
            e.preventDefault();
            homeSearchTerm = '';
            homeCategoryFilter = '';
            if (searchInput) searchInput.value = '';
            updateSearchVisibility();
            renderHome();
        });
    }

    const gearTrigger = document.getElementById('gear-icon-trigger');
    const gearMenu = document.getElementById('gear-menu');
    if (gearTrigger && gearMenu) {
        gearTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            gearMenu.classList.toggle('active');
        });
        document.addEventListener('click', (e) => {
            if (!gearTrigger.contains(e.target) && !gearMenu.contains(e.target)) {
                gearMenu.classList.remove('active');
            }
        });
    }

    document.querySelectorAll('#dashboard .overview-th-sortable').forEach((th) => {
        th.addEventListener('click', () => {
            const key = th.getAttribute('data-sort-key');
            if (!key || !['name', 'category', 'clicks'].includes(key)) return;
            if (overviewSort.key === key) {
                overviewSort.dir = overviewSort.dir === 'asc' ? 'desc' : 'asc';
            } else {
                overviewSort.key = key;
                overviewSort.dir = key === 'clicks' ? 'desc' : 'asc';
            }
            renderAdmin();
        });
    });

    window.addEventListener('resize', () => {
        if (window.location.pathname.includes('admin.html')) applyOverviewTableLayout();
    });

    const catSelect = document.getElementById('prod-category');
    if(catSelect) {
        catSelect.onchange = (e) => updateSubOptions(e.target.value);
        updateSubOptions(catSelect.value);
    }

    if (window.location.pathname.includes('admin.html')) {
        loadSettingsForm();
        renderAdmin();
    }

    const bindFile = (id, prevId) => {
        const inp = document.getElementById(id);
        const prev = document.getElementById(prevId);
        if(inp && prev) {
            inp.onchange = (e) => {
                const reader = new FileReader();
                reader.onload = (f) => { prev.src = f.target.result; prev.style.display = 'inline-block'; };
                reader.readAsDataURL(e.target.files[0]);
            };
        }
    };
    bindFile('prod-image-file', 'img-preview');
    bindFile('file-g1', 'prev-g1'); bindFile('file-g2', 'prev-g2'); bindFile('file-g3', 'prev-g3');

    const productForm = document.getElementById('product-form');
    if(productForm) {
        productForm.onsubmit = async (e) => {
            e.preventDefault();
            const id = document.getElementById('prod-id').value;
            const previewImg = document.getElementById('img-preview');
            const mainImg = previewImg && previewImg.src && !previewImg.src.includes('placeholder') ? previewImg.src : null;
            
            const name = document.getElementById('prod-name').value.trim();
            const oldPrice = document.getElementById('prod-old-price').value.trim();
            const link = document.getElementById('prod-link').value.trim();
            const category = document.getElementById('prod-category').value;
            const style = document.getElementById('prod-style').value;
            const gallery = [
                document.getElementById('prev-g1').src,
                document.getElementById('prev-g2').src,
                document.getElementById('prev-g3').src
            ].filter(src => src && !src.includes('placeholder'));
            const isOffer = document.getElementById('prod-is-offer') ? document.getElementById('prod-is-offer').checked : false;
            const isTrending = document.getElementById('prod-trending') ? document.getElementById('prod-trending').checked : false;

            if (!name || !mainImg || !link || !category || !oldPrice || gallery.length === 0) {
                showToast(t('toastProductIncomplete'), "error");
                return;
            }

            const newProd = {
                name,
                price: document.getElementById('prod-price').value || oldPrice,
                oldPrice,
                link,
                shareLink: '', // Generated vanity URL from product ID, not user input
                category,
                style,
                isHidden: false,
                image: mainImg,
                gallery,
                isOffer,
                isTrending,
                clicks: id ? (shopProducts.find(p => p.id == id).clicks || 0) : 0
            };

            try {
                const saved = id ? await fetchJson(`/api/products/${id}`, {
                    method: 'PUT',
                    body: JSON.stringify(newProd)
                }) : await fetchJson('/api/products', {
                    method: 'POST',
                    body: JSON.stringify(newProd)
                });

                if (id) {
                    const idx = shopProducts.findIndex(x => x.id == id);
                    if (idx >= 0) shopProducts[idx] = saved;
                } else {
                    shopProducts.unshift(saved);
                }

                saveData();
                
                // Display the generated private link
                if (!id && saved && saved.id) {
                    const vanityLink = `${window.location.origin}/product.html?id=${saved.id}`;
                    document.getElementById('prod-share-link').value = vanityLink;
                    showToast('Product saved! Your private link is ready to share.');
                } else {
                    showToast(t('toastProductSaved'));
                }
                
                productForm.reset();
                document.querySelectorAll('img[id^="prev-"], img#img-preview').forEach(i => i.style.display='none');
            } catch (error) {
                showToast(error.message, 'error');
            }
        };
    }

    const menuLinks = document.querySelectorAll('#admin-menu a');
    const adminSections = document.querySelectorAll('.admin-section');
    menuLinks.forEach(link => {
        link.onclick = (e) => {
            const target = link.getAttribute('data-target'); if(!target) return;
            e.preventDefault();
            menuLinks.forEach(l => l.classList.remove('active'));
            adminSections.forEach(s => s.classList.remove('active'));
            link.classList.add('active');
            const sec = document.getElementById(target); if(sec) sec.classList.add('active');
        };
    });

    const settingsForm = document.getElementById('settings-form');
    if (settingsForm) {
        settingsForm.onsubmit = (e) => {
            e.preventDefault();
            saveSettingsForm();
            showToast(t('toastProductSaved'));
        };
    }
});
