        /**
         * ============================================
         * SUDANESE JALABIYAS SHOP - MAIN JAVASCRIPT
         * ============================================
         * 
         * This module handles:
         * 1. Language switching (Arabic/English)
         * 2. Mobile navigation
         * 3. Header scroll effects
         * 4. Cart functionality
         * 5. Accessibility enhancements
         */

        (function() {
            'use strict';

            // ============================================
            // TRANSLATIONS DATA
            // ============================================
            const translations = {
                ar: {
                    
                    // Search
                    'search.placeholder': 'ابحث عن جلابية...',
                    'search.label': 'البحث عن منتجات',
                    'search.button': 'بحث',
                    
                    // Language
                    'lang.current': 'EN',
                    'lang.toggle': 'تغيير اللغة إلى الإنجليزية',
                    
                    // Cart
                    'cart.button': 'عربة التسوق',
                    'cart.items': 'عناصر',
                    
                    // Navigation
                    'nav.menu': 'القائمة',
                    'nav.home': 'الرئيسية',
                    'nav.men': 'رجالي',
                    'nav.women': 'نسائي',
                    'nav.kids': 'أطفال',
                    'nav.offers': 'عروض',
                    'nav.sale': 'خصم',
                    'nav.new': 'وصل حديثاً',
                    'nav.traditional': 'جلابيات تراثية',
                    
                    // Hero
                    'hero.badge': 'تشكيلة جديدة 2024',
                    'hero.title.line1': 'اكتشف أرقى',
                    'hero.title.line2': 'الجلابيات السودانية',
                    'hero.description': 'تصاميم أصيلة تجمع بين الموروث السوداني العريق والأناقة العصرية. اختر من بين أفضل الخامات والتطريزات اليدوية الفاخرة.',
                    'hero.cta.shop': 'تسوق الآن',
                    'hero.cta.offers': 'عروض اليوم',
                    'hero.stats.products': 'منتج',
                    'hero.stats.customers': 'عميل',
                    'hero.stats.rating': 'تقييم',
                    'hero.floating.quality': 'جودة عالية',
                    'hero.floating.qualityDesc': '100% قطن',
                    'hero.floating.delivery': 'توصيل سريع',
                    'hero.floating.deliveryDesc': 'خلال 24 ساعة',
                    'hero.floating.guarantee': 'ضمان',
                    'hero.floating.guaranteeDesc': 'استرجاع مجاني',
                    'hero.image.placeholder': 'صورة الجلابية المميزة'
                },
                en: {
                    // Logo
                    'logo.title': 'Sudanese Jalabiyas',
                    'logo.subtitle': 'Authenticity & Elegance',
                    
                    // Search
                    'search.placeholder': 'Search for jalabiyas...',
                    'search.label': 'Search products',
                    'search.button': 'Search',
                    
                    // Language
                    'lang.current': 'ع',
                    'lang.toggle': 'Switch to Arabic',
                    
                    // Cart
                    'cart.button': 'Shopping Cart',
                    'cart.items': 'items',
                    
                    // Navigation
                    'nav.menu': 'Menu',
                    'nav.home': 'Home',
                    'nav.men': 'Men',
                    'nav.women': 'Women',
                    'nav.kids': 'Kids',
                    'nav.offers': 'Offers',
                    'nav.sale': 'Sale',
                    'nav.new': 'New Arrivals',
                    'nav.traditional': 'Traditional',
                    
                    // Hero
                    'hero.badge': 'New Collection 2024',
                    'hero.title.line1': 'Discover the Finest',
                    'hero.title.line2': 'Sudanese Jalabiyas',
                    'hero.description': 'Authentic designs that blend traditional Sudanese heritage with modern elegance. Choose from the finest fabrics and luxurious hand embroidery.',
                    'hero.cta.shop': 'Shop Now',
                    'hero.cta.offers': "Today's Offers",
                    'hero.stats.products': 'Products',
                    'hero.stats.customers': 'Customers',
                    'hero.stats.rating': 'Rating',
                    'hero.floating.quality': 'High Quality',
                    'hero.floating.qualityDesc': '100% Cotton',
                    'hero.floating.delivery': 'Fast Delivery',
                    'hero.floating.deliveryDesc': 'Within 24 hours',
                    'hero.floating.guarantee': 'Guarantee',
                    'hero.floating.guaranteeDesc': 'Free Returns',
                    'hero.image.placeholder': 'Featured Jalabiya Image'
                }
            };

            // ============================================
            // STATE MANAGEMENT
            // ============================================
            const state = {
                currentLang: 'ar',
                cartCount: 3,
                mobileMenuOpen: false
            };

            // ============================================
            // DOM ELEMENTS
            // ============================================
            const elements = {
                html: document.documentElement,
                body: document.body,
                header: document.querySelector('.header'),
                langToggle: document.getElementById('lang-toggle'),
                cartBtn: document.getElementById('cart-btn'),
                cartCount: document.getElementById('cart-count'),
                mobileMenuBtn: document.getElementById('mobile-menu-btn'),
                mobileNav: document.getElementById('mobile-nav'),
                mobileNavOverlay: document.getElementById('mobile-nav-overlay'),
                mobileNavClose: document.getElementById('mobile-nav-close'),
                searchInput: document.getElementById('search-input')
            };

            // ============================================
            // LANGUAGE SWITCHER MODULE
            // ============================================
            const LanguageSwitcher = {
                /**
                 * Initialize language from localStorage or default to Arabic
                 */
                init() {
                    const savedLang = localStorage.getItem('preferredLanguage') || 'ar';
                    this.setLanguage(savedLang, false);
                },

                /**
                 * Toggle between Arabic and English
                 */
                toggle() {
                    const newLang = state.currentLang === 'ar' ? 'en' : 'ar';
                    this.setLanguage(newLang, true);
                },

                /**
                 * Set the language and update all translations
                 * @param {string} lang - Language code ('ar' or 'en')
                 * @param {boolean} animate - Whether to animate the transition
                 */
                setLanguage(lang, animate = true) {
                    state.currentLang = lang;
                    
                    // Update HTML attributes
                    elements.html.setAttribute('lang', lang);
                    elements.html.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
                    
                    // Update body class for font family
                    if (lang === 'en') {
                        elements.body.classList.add('lang-en');
                    } else {
                        elements.body.classList.remove('lang-en');
                    }

                    // Apply translations with optional animation
                    if (animate) {
                        this.animateTransition(() => this.applyTranslations());
                    } else {
                        this.applyTranslations();
                    }

                    // Save preference
                    localStorage.setItem('preferredLanguage', lang);

                    // Update aria labels
                    this.updateAriaLabels();
                },

                /**
                 * Apply all translations to elements with data-i18n attributes
                 */
                applyTranslations() {
                    const langData = translations[state.currentLang];

                    // Update text content
                    document.querySelectorAll('[data-i18n]').forEach(el => {
                        const key = el.getAttribute('data-i18n');
                        if (langData[key]) {
                            el.textContent = langData[key];
                        }
                    });

                    // Update placeholders
                    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                        const key = el.getAttribute('data-i18n-placeholder');
                        if (langData[key]) {
                            el.setAttribute('placeholder', langData[key]);
                        }
                    });

                    // Update aria labels
                    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
                        const key = el.getAttribute('data-i18n-aria');
                        if (langData[key]) {
                            el.setAttribute('aria-label', langData[key]);
                        }
                    });
                },

                /**
                 * Animate the language transition
                 * @param {Function} callback - Function to call during transition
                 */
                animateTransition(callback) {
                    elements.body.style.opacity = '0.5';
                    elements.body.style.transition = 'opacity 0.15s ease';
                    
                    setTimeout(() => {
                        callback();
                        elements.body.style.opacity = '1';
                    }, 150);
                },

                /**
                 * Update ARIA labels based on current language
                 */
                updateAriaLabels() {
                    const langData = translations[state.currentLang];
                    
                    if (elements.langToggle) {
                        const ariaLabel = state.currentLang === 'ar' 
                            ? 'Switch to English' 
                            : 'التغيير إلى العربية';
                        elements.langToggle.setAttribute('aria-label', ariaLabel);
                    }

                    if (elements.cartBtn) {
                        const cartLabel = state.currentLang === 'ar'
                            ? `عربة التسوق - ${state.cartCount} عناصر`
                            : `Shopping Cart - ${state.cartCount} items`;
                        elements.cartBtn.setAttribute('aria-label', cartLabel);
                    }
                }
            };

            // ============================================
            // MOBILE NAVIGATION MODULE
            // ============================================
            const MobileNav = {
                /**
                 * Initialize mobile navigation
                 */
                init() {
                    this.bindEvents();
                },

                /**
                 * Bind event listeners
                 */
                bindEvents() {
                    if (elements.mobileMenuBtn) {
                        elements.mobileMenuBtn.addEventListener('click', () => this.toggle());
                    }

                    if (elements.mobileNavClose) {
                        elements.mobileNavClose.addEventListener('click', () => this.close());
                    }

                    if (elements.mobileNavOverlay) {
                        elements.mobileNavOverlay.addEventListener('click', () => this.close());
                    }

                    // Close on escape key
                    document.addEventListener('keydown', (e) => {
                        if (e.key === 'Escape' && state.mobileMenuOpen) {
                            this.close();
                        }
                    });

                    // Close on resize if open
                    window.addEventListener('resize', Utils.debounce(() => {
                        if (window.innerWidth >= 768 && state.mobileMenuOpen) {
                            this.close();
                        }
                    }, 250));
                },

                /**
                 * Toggle mobile navigation
                 */
                toggle() {
                    if (state.mobileMenuOpen) {
                        this.close();
                    } else {
                        this.open();
                    }
                },

                /**
                 * Open mobile navigation
                 */
                open() {
                    state.mobileMenuOpen = true;
                    
                    elements.mobileMenuBtn.classList.add('active');
                    elements.mobileMenuBtn.setAttribute('aria-expanded', 'true');
                    
                    elements.mobileNav.classList.add('active');
                    elements.mobileNav.setAttribute('aria-hidden', 'false');
                    
                    elements.mobileNavOverlay.classList.add('active');
                    
                    // Prevent body scroll
                    elements.body.style.overflow = 'hidden';

                    // Focus first menu item for accessibility
                    setTimeout(() => {
                        const firstLink = elements.mobileNav.querySelector('.nav__mobile-link');
                        if (firstLink) firstLink.focus();
                    }, 300);
                },

                /**
                 * Close mobile navigation
                 */
                close() {
                    state.mobileMenuOpen = false;
                    
                    elements.mobileMenuBtn.classList.remove('active');
                    elements.mobileMenuBtn.setAttribute('aria-expanded', 'false');
                    
                    elements.mobileNav.classList.remove('active');
                    elements.mobileNav.setAttribute('aria-hidden', 'true');
                    
                    elements.mobileNavOverlay.classList.remove('active');
                    
                    // Restore body scroll
                    elements.body.style.overflow = '';

                    // Return focus to menu button
                    elements.mobileMenuBtn.focus();
                }
            };

            // ============================================
            // HEADER MODULE
            // ============================================
            const Header = {
                /**
                 * Initialize header functionality
                 */
                init() {
                    this.bindScrollEvent();
                },

                /**
                 * Bind scroll event for header shadow
                 */
                bindScrollEvent() {
                    let lastScroll = 0;
                    
                    window.addEventListener('scroll', Utils.throttle(() => {
                        const currentScroll = window.pageYOffset;
                        
                        if (currentScroll > 10) {
                            elements.header.classList.add('scrolled');
                        } else {
                            elements.header.classList.remove('scrolled');
                        }

                        lastScroll = currentScroll;
                    }, 100));
                }
            };

            // ============================================
            // CART MODULE
            // ============================================
            const Cart = {
                /**
                 * Initialize cart functionality
                 */
                init() {
                    this.updateCount(state.cartCount);
                    this.bindEvents();
                },

                /**
                 * Bind cart events
                 */
                bindEvents() {
                    if (elements.cartBtn) {
                        elements.cartBtn.addEventListener('click', () => {
                            // Future: Open cart drawer/modal
                            console.log('Cart clicked - items:', state.cartCount);
                            this.animateBadge();
                        });
                    }
                },

                /**
                 * Update cart count
                 * @param {number} count - New cart count
                 */
                updateCount(count) {
                    state.cartCount = count;
                    
                    if (elements.cartCount) {
                        elements.cartCount.textContent = count;
                        elements.cartCount.style.display = count > 0 ? 'flex' : 'none';
                    }

                    // Update aria label
                    LanguageSwitcher.updateAriaLabels();
                },

                /**
                 * Add item to cart
                 * @param {Object} item - Item to add
                 */
                addItem(item) {
                    state.cartCount++;
                    this.updateCount(state.cartCount);
                    this.animateBadge();
                },

                /**
                 * Animate the cart badge
                 */
                animateBadge() {
                    if (elements.cartCount) {
                        elements.cartCount.style.animation = 'none';
                        elements.cartCount.offsetHeight; // Trigger reflow
                        elements.cartCount.style.animation = 'cartBadgePop 0.3s ease';
                    }
                }
            };

            // ============================================
            // SEARCH MODULE
            // ============================================
            const Search = {
                /**
                 * Initialize search functionality
                 */
                init() {
                    this.bindEvents();
                },

                /**
                 * Bind search events
                 */
                bindEvents() {
                    const searchForm = document.querySelector('.search-form');
                    
                    if (searchForm) {
                        searchForm.addEventListener('submit', (e) => {
                            e.preventDefault();
                            const query = elements.searchInput?.value.trim();
                            
                            if (query) {
                                this.performSearch(query);
                            }
                        });
                    }

                    // Add search suggestions functionality (future enhancement)
                    if (elements.searchInput) {
                        elements.searchInput.addEventListener('input', Utils.debounce((e) => {
                            const query = e.target.value.trim();
                            if (query.length >= 2) {
                                // Future: Show search suggestions
                                console.log('Search query:', query);
                            }
                        }, 300));
                    }
                },

                /**
                 * Perform search
                 * @param {string} query - Search query
                 */
                performSearch(query) {
                    // Future: Implement actual search
                    console.log('Searching for:', query);
                }
            };

            // ============================================
            // NAVIGATION ACTIVE STATE MODULE
            // ============================================
            const Navigation = {
                /**
                 * Initialize navigation
                 */
                init() {
                    this.bindEvents();
                },

                /**
                 * Bind navigation events
                 */
                bindEvents() {
                    // Desktop navigation
                    document.querySelectorAll('.nav__link').forEach(link => {
                        link.addEventListener('click', (e) => {
                            this.setActiveLink(e.currentTarget, '.nav__link');
                        });
                    });

                    // Mobile navigation
                    document.querySelectorAll('.nav__mobile-link').forEach(link => {
                        link.addEventListener('click', (e) => {
                            this.setActiveLink(e.currentTarget, '.nav__mobile-link');
                            MobileNav.close();
                        });
                    });
                },

                /**
                 * Set active state on navigation link
                 * @param {HTMLElement} clickedLink - The clicked link
                 * @param {string} selector - Selector for all links
                 */
                setActiveLink(clickedLink, selector) {
                    document.querySelectorAll(selector).forEach(link => {
                        link.classList.remove('active');
                    });
                    clickedLink.classList.add('active');
                }
            };

            // ============================================
            // UTILITY FUNCTIONS
            // ============================================
            const Utils = {
                /**
                 * Debounce function
                 * @param {Function} func - Function to debounce
                 * @param {number} wait - Wait time in ms
                 * @returns {Function} - Debounced function
                 */
                debounce(func, wait) {
                    let timeout;
                    return function executedFunction(...args) {
                        const later = () => {
                            clearTimeout(timeout);
                            func(...args);
                        };
                        clearTimeout(timeout);
                        timeout = setTimeout(later, wait);
                    };
                },

                /**
                 * Throttle function
                 * @param {Function} func - Function to throttle
                 * @param {number} limit - Time limit in ms
                 * @returns {Function} - Throttled function
                 */
                throttle(func, limit) {
                    let inThrottle;
                    return function executedFunction(...args) {
                        if (!inThrottle) {
                            func(...args);
                            inThrottle = true;
                            setTimeout(() => inThrottle = false, limit);
                        }
                    };
                }
            };

            // ============================================
            // ACCESSIBILITY ENHANCEMENTS
            // ============================================
            const Accessibility = {
                /**
                 * Initialize accessibility features
                 */
                init() {
                    this.setupFocusVisible();
                    this.setupReducedMotion();
                },

                /**
                 * Setup focus-visible polyfill behavior
                 */
                setupFocusVisible() {
                    // Add class when user is using keyboard
                    document.addEventListener('keydown', (e) => {
                        if (e.key === 'Tab') {
                            document.body.classList.add('using-keyboard');
                        }
                    });

                    // Remove class on mouse click
                    document.addEventListener('mousedown', () => {
                        document.body.classList.remove('using-keyboard');
                    });
                },

                /**
                 * Respect reduced motion preferences
                 */
                setupReducedMotion() {
                    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
                    
                    if (mediaQuery.matches) {
                        document.documentElement.style.setProperty('--transition-fast', '0ms');
                        document.documentElement.style.setProperty('--transition-base', '0ms');
                        document.documentElement.style.setProperty('--transition-slow', '0ms');
                    }

                    mediaQuery.addEventListener('change', (e) => {
                        if (e.matches) {
                            document.documentElement.style.setProperty('--transition-fast', '0ms');
                            document.documentElement.style.setProperty('--transition-base', '0ms');
                            document.documentElement.style.setProperty('--transition-slow', '0ms');
                        } else {
                            document.documentElement.style.setProperty('--transition-fast', '150ms');
                            document.documentElement.style.setProperty('--transition-base', '250ms');
                            document.documentElement.style.setProperty('--transition-slow', '350ms');
                        }
                    });
                }
            };

            // ============================================
            // INITIALIZATION
            // ============================================
            function init() {
                // Initialize all modules
                LanguageSwitcher.init();
                MobileNav.init();
                Header.init();
                Cart.init();
                Search.init();
                Navigation.init();
                Accessibility.init();

                // Bind language toggle
                if (elements.langToggle) {
                    elements.langToggle.addEventListener('click', () => {
                        LanguageSwitcher.toggle();
                    });
                }

                console.log('🛍️ Sudanese Jalabiyas Shop initialized successfully!');
            }

            // Run initialization when DOM is ready
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', init);
            } else {
                init();
            }

            // Expose modules globally for potential external use
            window.SudaneseJalabiyasShop = {
                LanguageSwitcher,
                Cart,
                MobileNav,
                state
            };

        })();





        /**
 * ============================================
 * PRODUCTS SECTION MODULE
 * ============================================
 * 
 * This module handles all functionality for the Products section including:
 * - Product data management
 * - Category filtering
 * - Product card rendering
 * - Add to cart functionality
 * - Wishlist management
 * - Quick view modal
 * - Toast notifications
 * - Load more functionality
 * 
 */

        (function() {
            'use strict';
        
            // ============================================
            // PRODUCTS DATA
            // ============================================
            const productsData = [
                {
                    id: 1,
                    name: {
                        ar: 'جلابية سودانية',
                        en: 'Luxury Sudanese Jalabiya'
                    },
                    category: 'men',
                    categoryName: {
                        ar: 'رجالي',
                        en: 'Men'
                    },
                    price: 99,
                    oldPrice: 150,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-1.webp',
                    rating: 4,
                    reviewCount: 124,
                    badges: ['bestseller'],
                    inStock: true,
                    isNew: false,
                    isSale: true
                },
                {
                    id: 2,
                    name: {
                        ar: 'جلابية تراثية مطرزة',
                        en: 'Embroidered Traditional Jalabiya'
                    },
                    category: 'traditional',
                    categoryName: {
                        ar: 'تراثي',
                        en: 'Traditional'
                    },
                    price: 85,
                    oldPrice: null,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-2.webp',
                    rating: 5,
                    reviewCount: 89,
                    badges: ['new'],
                    inStock: true,
                    isNew: true,
                    isSale: false
                },
                {
                    id: 3,
                    name: {
                        ar: 'عباية نسائية',
                        en: 'Elegant Women Ebaya'
                    },
                    category: 'women',
                    categoryName: {
                        ar: 'نسائي',
                        en: 'Women'
                    },
                    price: 100,
                    oldPrice: 199,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-3.webp',
                    rating: 4,
                    reviewCount: 156,
                    badges: ['sale'],
                    inStock: true,
                    isNew: false,
                    isSale: true
                },
                {
                    id: 4,
                    name: {
                        ar: 'جلابية أطفال ملونة',
                        en: 'Colorful Kids Jalabiya'
                    },
                    category: 'kids',
                    categoryName: {
                        ar: 'أطفال',
                        en: 'Kids'
                    },
                    price: 80,
                    oldPrice: null,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-4.webp',
                    rating: 4,
                    reviewCount: 67,
                    badges: [],
                    inStock: true,
                    isNew: false,
                    isSale: false
                },
                {
                    id: 5,
                    name: {
                        ar: 'جلابية رجالية كلاسيكية',
                        en: 'Classic Men Jalabiya'
                    },
                    category: 'men',
                    categoryName: {
                        ar: 'رجالي',
                        en: 'Men'
                    },
                    price: 140,
                    oldPrice: 170,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-1.webp',
                    rating: 5,
                    reviewCount: 98,
                    badges: ['sale'],
                    inStock: true,
                    isNew: false,
                    isSale: true
                },
                {
                    id: 6,
                    name: {
                        ar: 'جلابية سودانية حديثة',
                        en: 'Modern Sudanese Jalabiya'
                    },
                    category: 'men',
                    categoryName: {
                        ar: 'رجالي',
                        en: 'Men'
                    },
                    price: 150,
                    oldPrice: null,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-2.webp',
                    rating: 5,
                    reviewCount: 203,
                    badges: ['new', 'bestseller'],
                    inStock: true,
                    isNew: true,
                    isSale: false
                },
                {
                    id: 7,
                    name: {
                        ar: 'عباية نسائية',
                        en: 'Embroidered Women Ebaya'
                    },
                    category: 'women',
                    categoryName: {
                        ar: 'نسائي',
                        en: 'Women'
                    },
                    price: 110,
                    oldPrice: 150,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-1.webp',
                    rating: 4,
                    reviewCount: 142,
                    badges: ['sale'],
                    inStock: true,
                    isNew: false,
                    isSale: true
                },
                {
                    id: 8,
                    name: {
                        ar: 'عمة تراثية فاخرة',
                        en: 'Luxury Traditional Emma'
                    },
                    category: 'traditional',
                    categoryName: {
                        ar: 'تراثي',
                        en: 'Traditional'
                    },
                    price: 40,
                    oldPrice: null,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-6.webp',
                    rating: 5.0,
                    reviewCount: 78,
                    badges: ['limited'],
                    inStock: true,
                    isNew: false,
                    isSale: false
                },
                {
                    id: 9,
                    name: {
                        ar: 'جلابية أطفال',
                        en: 'Kids Jalabiya'
                    },
                    category: 'kids',
                    categoryName: {
                        ar: 'أطفال',
                        en: 'Kids'
                    },
                    price: 85,
                    oldPrice: 100,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-1.webp',
                    rating: 4,
                    reviewCount: 89,
                    badges: ['sale'],
                    inStock: true,
                    isNew: false,
                    isSale: true
                },
                {
                    id: 10,
                    name: {
                        ar: 'جلابية سودانية',
                        en: 'Modern Sudanese Jalabiya'
                    },
                    category: 'men',
                    categoryName: {
                        ar: 'رجالي',
                        en: 'Men'
                    },
                    price: 120,
                    oldPrice: null,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-2.webp',
                    rating: 4,
                    reviewCount: 167,
                    badges: ['new'],
                    inStock: true,
                    isNew: true,
                    isSale: false
                },
                {
                    id: 11,
                    name: {
                        ar: 'جلابية رجالية بيضاء',
                        en: 'White Men Jalabiya'
                    },
                    category: 'men',
                    categoryName: {
                        ar: 'رجالي',
                        en: 'Men'
                    },
                    price: 115,
                    oldPrice: null,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-3.webp',
                    rating: 5,
                    reviewCount: 112,
                    badges: [],
                    inStock: true,
                    isNew: false,
                    isSale: false
                },
                {
                    id: 12,
                    name: {
                        ar: 'عمة سودانية ',
                        en: 'Sudanese Emma'
                    },
                    category: 'traditional',
                    categoryName: {
                        ar: 'تراثي',
                        en: 'Traditional'
                    },
                    price: 50,
                    oldPrice: 80,
                    currency: {
                        ar: 'ريال',
                        en: 'SAR'
                    },
                    image: 'imgs/product-6.webp',
                    rating: 5.0,
                    reviewCount: 45,
                    badges: ['sale', 'limited'],
                    inStock: true,
                    isNew: false,
                    isSale: true
                }
            ];
        
            // ============================================
            // TRANSLATIONS
            // ============================================
            const productTranslations = {
                ar: {
                    'products.subtitle': 'تشكيلتنا المميزة',
                    'products.title': 'منتجاتنا',
                    'products.description': 'اكتشف مجموعتنا الواسعة من الجلابيات السودانية الأصيلة بتصاميم عصرية وخامات فاخرة',
                    'products.filter.all': 'الكل',
                    'products.filter.men': 'رجالي',
                    'products.filter.women': 'نسائي',
                    'products.filter.kids': 'أطفال',
                    'products.filter.traditional': 'تراثي',
                    'products.count': 'منتج',
                    'products.addToCart': 'أضف للسلة',
                    'products.added': 'تمت الإضافة',
                    'products.loadMore': 'عرض المزيد',
                    'products.empty.title': 'لا توجد منتجات',
                    'products.empty.text': 'لم نجد منتجات في هذه الفئة',
                    'products.badge.new': 'جديد',
                    'products.badge.sale': 'خصم',
                    'products.badge.bestseller': 'الأكثر مبيعاً',
                    'products.badge.limited': 'محدود',
                    'products.reviews': 'تقييم',
                    'toast.addedToCart': 'تمت إضافة المنتج إلى السلة',
                    'toast.addedToWishlist': 'تمت إضافة المنتج إلى المفضلة',
                    'toast.removedFromWishlist': 'تمت إزالة المنتج من المفضلة',
                    'aria.wishlist': 'إضافة إلى المفضلة',
                    'aria.quickview': 'عرض سريع',
                    'aria.compare': 'مقارنة'
                },
                en: {
                    'products.subtitle': 'Our Collection',
                    'products.title': 'Our Products',
                    'products.description': 'Discover our wide range of authentic Sudanese Jalabiyas with modern designs and premium fabrics',
                    'products.filter.all': 'All',
                    'products.filter.men': 'Men',
                    'products.filter.women': 'Women',
                    'products.filter.kids': 'Kids',
                    'products.filter.traditional': 'Traditional',
                    'products.count': 'Products',
                    'products.addToCart': 'Add to Cart',
                    'products.added': 'Added',
                    'products.loadMore': 'Load More',
                    'products.empty.title': 'No Products',
                    'products.empty.text': 'No products found in this category',
                    'products.badge.new': 'New',
                    'products.badge.sale': 'Sale',
                    'products.badge.bestseller': 'Bestseller',
                    'products.badge.limited': 'Limited',
                    'products.reviews': 'reviews',
                    'toast.addedToCart': 'Product added to cart',
                    'toast.addedToWishlist': 'Product added to wishlist',
                    'toast.removedFromWishlist': 'Product removed from wishlist',
                    'aria.wishlist': 'Add to wishlist',
                    'aria.quickview': 'Quick view',
                    'aria.compare': 'Compare'
                }
            };
        
            // ============================================
            // STATE
            // ============================================
            const state = {
                products: [...productsData],
                filteredProducts: [...productsData],
                currentFilter: 'all',
                currentLang: localStorage.getItem('preferredLanguage') || 'ar',
                displayedCount: 8,
                itemsPerLoad: 4,
                wishlist: new Set(JSON.parse(localStorage.getItem('wishlist') || '[]')),
                cart: JSON.parse(localStorage.getItem('cart') || '[]')
            };
        
            // ============================================
            // DOM ELEMENTS
            // ============================================
            const elements = {
                productsGrid: document.getElementById('products-grid'),
                productsCount: document.getElementById('products-count'),
                productsEmpty: document.getElementById('products-empty'),
                productsLoading: document.getElementById('products-loading'),
                loadMoreBtn: document.getElementById('load-more-btn'),
                filterBtns: document.querySelectorAll('.products__filter-btn'),
                cardTemplate: document.getElementById('product-card-template'),
                quickviewModal: document.getElementById('quickview-modal'),
                toastContainer: document.getElementById('toast-container')
            };
        
            // ============================================
            // UTILITY FUNCTIONS
            // ============================================
            const Utils = {
                /**
                 * Get translated text
                 * @param {string} key - Translation key
                 * @returns {string} - Translated text
                 */
                t(key) {
                    return productTranslations[state.currentLang]?.[key] || key;
                },
        
                /**
                 * Format price with currency
                 * @param {number} price - Price value
                 * @param {object} currency - Currency object with ar/en
                 * @returns {string} - Formatted price
                 */
                formatPrice(price, currency) {
                    const currencySymbol = currency[state.currentLang];
                    return `${price.toLocaleString(state.currentLang === 'ar' ? 'ar-SD' : 'en-US')} ${currencySymbol}`;
                },
        
        
        
        
                /**
                 * Debounce function
                 * @param {Function} func - Function to debounce
                 * @param {number} wait - Wait time in ms
                 * @returns {Function} - Debounced function
                 */
                debounce(func, wait) {
                    let timeout;
                    return function executedFunction(...args) {
                        const later = () => {
                            clearTimeout(timeout);
                            func(...args);
                        };
                        clearTimeout(timeout);
                        timeout = setTimeout(later, wait);
                    };
                },
        
                /**
                 * Generate star rating HTML
                 * @param {number} rating - Rating value (0-5)
                 * @returns {string} - HTML string for stars
                 */
                generateStars(rating) {
                    const fullStars = Math.floor(rating);
                    const hasHalfStar = rating % 1 >= 0.5;
                    const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
                    
                    let starsHTML = '';
                    
                    // Full stars
                    for (let i = 0; i < fullStars; i++) {
                        starsHTML += `
                            <svg class="product-card__star product-card__star--filled" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                        `;
                    }
                    
                    // Half star
                    if (hasHalfStar) {
                        starsHTML += `
                            <svg class="product-card__star product-card__star--half" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true">
                                <defs>
                                    <linearGradient id="halfGradient">
                                        <stop offset="50%" stop-color="currentColor"/>
                                        <stop offset="50%" stop-color="transparent"/>
                                    </linearGradient>
                                </defs>
                                <path fill="url(#halfGradient)" stroke="currentColor" stroke-width="1" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                        `;
                    }
                    
                    // Empty stars
                    for (let i = 0; i < emptyStars; i++) {
                        starsHTML += `
                            <svg class="product-card__star" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                            </svg>
                        `;
                    }
                    
                    return starsHTML;
                },
        
                /**
                 * Generate unique ID
                 * @returns {string} - Unique ID
                 */
                generateId() {
                    return `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
                }
            };
        
            // ============================================
            // PRODUCT CARD RENDERER
            // ============================================
            const ProductCard = {
                /**
                 * Create a product card element
                 * @param {Object} product - Product data
                 * @param {number} index - Index for animation delay
                 * @returns {HTMLElement} - Product card element
                 */
                create(product, index = 0) {
                    const card = document.createElement('article');
                    card.className = 'product-card entering';
                    card.setAttribute('data-product-id', product.id);
                    card.setAttribute('data-category', product.category);
                    
                    // Calculate discount percentage if there's an old price
                    let discountPercent = 0;
                    if (product.oldPrice && product.oldPrice > product.price) {
                        discountPercent = Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
                    }
        
                    // Generate badges HTML
                    const badgesHTML = this.generateBadges(product, discountPercent);
                    
                    // Check if product is in wishlist
                    const isInWishlist = state.wishlist.has(product.id);
        
                    card.innerHTML = `
                        <!-- Product Image Container -->
                        <div class="product-card__image-container">
                            <!-- Product Badges -->
                            <div class="product-card__badges">
                                ${badgesHTML}
                            </div>
        
                            <!-- Product Image -->
                            <div class="product-card__image-wrapper">
                                <img 
                                    class="product-card__image" 
                                    src="${product.image}" 
                                    alt="${product.name[state.currentLang]}"
                                    loading="lazy"
                                    decoding="async"
                                    onerror="this.style.display='none'"
                                    onload="this.classList.add('loaded')"
                                >
                                <!-- Image Placeholder -->
                                <div class="product-card__image-placeholder" aria-hidden="true">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/>
                                    </svg>
                                </div>
                            </div>
        
                            <!-- Hover Actions -->
                            <div class="product-card__actions">
                                <button 
                                    type="button" 
                                    class="product-card__action product-card__action--wishlist ${isInWishlist ? 'active' : ''}"
                                    aria-label="${Utils.t('aria.wishlist')}"
                                    data-action="wishlist"
                                    data-product-id="${product.id}"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="${isInWishlist ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                                    </svg>
                                </button>
                                <button 
                                    type="button" 
                                    class="product-card__action product-card__action--quickview"
                                    aria-label="${Utils.t('aria.quickview')}"
                                    data-action="quickview"
                                    data-product-id="${product.id}"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/>
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                                    </svg>
                                </button>
                                <button 
                                    type="button" 
                                    class="product-card__action product-card__action--compare"
                                    aria-label="${Utils.t('aria.compare')}"
                                    data-action="compare"
                                    data-product-id="${product.id}"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                                    </svg>
                                </button>
                            </div>
                        </div>
        
                        <!-- Product Info -->
                        <div class="product-card__info">
                            <!-- Category -->
                            <span class="product-card__category">${product.categoryName[state.currentLang]}</span>
        
                            <!-- Product Name -->
                            <h3 class="product-card__name">
                                <a href="#product-${product.id}" class="product-card__link">${product.name[state.currentLang]}</a>
                            </h3>
        
                            <!-- Rating -->
                            <div class="product-card__rating" aria-label="${product.rating} ${Utils.t('products.reviews')}">
                                <div class="product-card__stars">
                                    ${Utils.generateStars(product.rating)}
                                </div>
                                <span class="product-card__rating-count">(${product.reviewCount})</span>
                            </div>
        
                            <!-- Price -->
                            <div class="product-card__price-container">
                                <span class="product-card__price">${Utils.formatPrice(product.price, product.currency)}</span>
                                ${product.oldPrice ? `<span class="product-card__price-old">${Utils.formatPrice(product.oldPrice, product.currency)}</span>` : ''}
                            </div>
        
                            <!-- Add to Cart Button -->
                            <button 
                                type="button" 
                                class="product-card__cart-btn"
                                data-action="add-to-cart"
                                data-product-id="${product.id}"
                            >
                                <svg class="product-card__cart-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                                </svg>
                                <span class="product-card__cart-text">${Utils.t('products.addToCart')}</span>
                            </button>
                        </div>
                    `;
        
                    // Add entrance animation with staggered delay
                    setTimeout(() => {
                        card.classList.remove('entering');
                        card.classList.add('entered');
                    }, index * 100);
        
                    return card;
                },
        
                /**
                 * Generate badges HTML
                 * @param {Object} product - Product data
                 * @param {number} discountPercent - Discount percentage
                 * @returns {string} - Badges HTML
                 */
                generateBadges(product, discountPercent) {
                    let badges = '';
        
                    if (product.isNew) {
                        badges += `<span class="product-card__badge product-card__badge--new">${Utils.t('products.badge.new')}</span>`;
                    }
        
                    if (product.isSale && discountPercent > 0) {
                        badges += `<span class="product-card__badge product-card__badge--sale">-${discountPercent}%</span>`;
                    }
        
                    if (product.badges.includes('bestseller')) {
                        badges += `<span class="product-card__badge product-card__badge--bestseller">${Utils.t('products.badge.bestseller')}</span>`;
                    }
        
                    if (product.badges.includes('limited')) {
                        badges += `<span class="product-card__badge product-card__badge--limited">${Utils.t('products.badge.limited')}</span>`;
                    }
        
                    return badges;
                }
            };
        
            // ============================================
            // PRODUCTS GRID MANAGER
            // ============================================
            const ProductsGrid = {
                /**
                 * Initialize products grid
                 */
                init() {
                    this.render();
                    this.bindEvents();
                },
        
                /**
                 * Render products to grid
                 * @param {boolean} append - Whether to append or replace
                 */
                render(append = false) {
                    if (!elements.productsGrid) return;
        
                    const productsToShow = state.filteredProducts.slice(0, state.displayedCount);
        
                    if (!append) {
                        elements.productsGrid.innerHTML = '';
                    }
        
                    if (productsToShow.length === 0) {
                        this.showEmptyState();
                        return;
                    }
        
                    this.hideEmptyState();
        
                    const startIndex = append ? elements.productsGrid.children.length : 0;
        
                    productsToShow.slice(startIndex).forEach((product, index) => {
                        const card = ProductCard.create(product, index);
                        elements.productsGrid.appendChild(card);
                    });
        
                    this.updateCount();
                    this.updateLoadMoreButton();
                },
        
                /**
                 * Update products count display
                 */
                updateCount() {
                    if (elements.productsCount) {
                        const count = state.filteredProducts.length;
                        elements.productsCount.textContent = count;
                        elements.productsCount.parentElement.setAttribute(
                            'aria-label',
                            `${count} ${Utils.t('products.count')}`
                        );
                    }
                },
        
                /**
                 * Update load more button visibility
                 */
                updateLoadMoreButton() {
                    if (elements.loadMoreBtn) {
                        const hasMore = state.displayedCount < state.filteredProducts.length;
                        elements.loadMoreBtn.hidden = !hasMore;
                    }
                },
        
                /**
                 * Show empty state
                 */
                showEmptyState() {
                    if (elements.productsEmpty) {
                        elements.productsEmpty.hidden = false;
                    }
                    if (elements.loadMoreBtn) {
                        elements.loadMoreBtn.hidden = true;
                    }
                },
        
                /**
                 * Hide empty state
                 */
                hideEmptyState() {
                    if (elements.productsEmpty) {
                        elements.productsEmpty.hidden = true;
                    }
                },
        
                /**
                 * Show loading state
                 */
                showLoading() {
                    if (elements.productsLoading) {
                        elements.productsLoading.hidden = false;
                    }
                },
        
                /**
                 * Hide loading state
                 */
                hideLoading() {
                    if (elements.productsLoading) {
                        elements.productsLoading.hidden = true;
                    }
                },
        
                /**
                 * Bind grid events
                 */
                bindEvents() {
                    // Event delegation for product cards
                    if (elements.productsGrid) {
                        elements.productsGrid.addEventListener('click', (e) => {
                            const target = e.target.closest('[data-action]');
                            if (!target) return;
        
                            const action = target.getAttribute('data-action');
                            const productId = parseInt(target.getAttribute('data-product-id'));
        
                            switch (action) {
                                case 'add-to-cart':
                                    Cart.addItem(productId, target);
                                    break;
                                case 'wishlist':
                                    Wishlist.toggle(productId, target);
                                    break;
                                case 'quickview':
                                    QuickView.open(productId);
                                    break;
                                case 'compare':
                                    Compare.add(productId);
                                    break;
                            }
                        });
                    }
                }
            };
        
            // ============================================
            // FILTER MODULE
            // ============================================
            const Filter = {
                /**
                 * Initialize filter functionality
                 */
                init() {
                    this.bindEvents();
                },
        
                /**
                 * Bind filter events
                 */
                bindEvents() {
                    elements.filterBtns.forEach(btn => {
                        btn.addEventListener('click', () => {
                            const filter = btn.getAttribute('data-filter');
                            this.apply(filter);
                            this.updateActiveButton(btn);
                        });
                    });
                },
        
                /**
                 * Apply filter
                 * @param {string} category - Category to filter by
                 */
                apply(category) {
                    state.currentFilter = category;
                    state.displayedCount = 8; // Reset displayed count
        
                    // Animate out current cards
                    const currentCards = elements.productsGrid.querySelectorAll('.product-card');
                    currentCards.forEach(card => card.classList.add('filtering-out'));
        
                    setTimeout(() => {
                        // Filter products
                        if (category === 'all') {
                            state.filteredProducts = [...state.products];
                        } else {
                            state.filteredProducts = state.products.filter(
                                product => product.category === category
                            );
                        }
        
                        // Re-render grid
                        ProductsGrid.render();
        
                        // Animate in new cards
                        const newCards = elements.productsGrid.querySelectorAll('.product-card');
                        newCards.forEach((card, index) => {
                            setTimeout(() => {
                                card.classList.add('filtering-in');
                            }, index * 50);
                        });
                    }, 300);
                },
        
                /**
                 * Update active filter button
                 * @param {HTMLElement} activeBtn - Active button element
                 */
                updateActiveButton(activeBtn) {
                    elements.filterBtns.forEach(btn => {
                        btn.classList.remove('active');
                        btn.setAttribute('aria-selected', 'false');
                    });
                    activeBtn.classList.add('active');
                    activeBtn.setAttribute('aria-selected', 'true');
                }
            };
        
            // ============================================
            // LOAD MORE MODULE
            // ============================================
            const LoadMore = {
                /**
                 * Initialize load more functionality
                 */
                init() {
                    this.bindEvents();
                },
        
                /**
                 * Bind load more events
                 */
                bindEvents() {
                    if (elements.loadMoreBtn) {
                        elements.loadMoreBtn.addEventListener('click', () => this.load());
                    }
                },
        
                /**
                 * Load more products
                 */
                load() {
                    const btn = elements.loadMoreBtn;
                    btn.classList.add('loading');
        
                    // Simulate loading delay
                    setTimeout(() => {
                        state.displayedCount += state.itemsPerLoad;
                        
                        // Get new products to append
                        const startIndex = state.displayedCount - state.itemsPerLoad;
                        const newProducts = state.filteredProducts.slice(startIndex, state.displayedCount);
        
                        newProducts.forEach((product, index) => {
                            const card = ProductCard.create(product, index);
                            elements.productsGrid.appendChild(card);
                        });
        
                        ProductsGrid.updateLoadMoreButton();
                        btn.classList.remove('loading');
        
                        // Announce to screen readers
                        this.announceLoaded(newProducts.length);
                    }, 500);
                },
        
                /**
                 * Announce loaded products to screen readers
                 * @param {number} count - Number of products loaded
                 */
                announceLoaded(count) {
                    const announcement = document.createElement('div');
                    announcement.setAttribute('role', 'status');
                    announcement.setAttribute('aria-live', 'polite');
                    announcement.className = 'visually-hidden';
                    announcement.textContent = state.currentLang === 'ar' 
                        ? `تم تحميل ${count} منتجات إضافية`
                        : `${count} more products loaded`;
                    
                    document.body.appendChild(announcement);
                    setTimeout(() => announcement.remove(), 1000);
                }
            };
        
            // ============================================
            // CART MODULE
            // ============================================
            const Cart = {
                /**
                 * Add item to cart
                 * @param {number} productId - Product ID
                 * @param {HTMLElement} button - Add to cart button
                 */
                addItem(productId, button) {
                    const product = state.products.find(p => p.id === productId);
                    if (!product) return;
        
                    // Update button state
                    button.classList.add('adding');
        
                    setTimeout(() => {
                        // Add to cart state
                        const existingItem = state.cart.find(item => item.id === productId);
                        if (existingItem) {
                            existingItem.quantity++;
                        } else {
                            state.cart.push({ id: productId, quantity: 1 });
                        }
        
                        // Save to localStorage
                        localStorage.setItem('cart', JSON.stringify(state.cart));
        
                        // Update button
                        button.classList.remove('adding');
                        button.classList.add('added');
                        button.querySelector('.product-card__cart-text').textContent = Utils.t('products.added');
        
                        // Update cart count in header
                        this.updateHeaderCart();
        
                        // Show toast notification
                        Toast.show(Utils.t('toast.addedToCart'), 'success');
        
                        // Reset button after delay
                        setTimeout(() => {
                            button.classList.remove('added');
                            button.querySelector('.product-card__cart-text').textContent = Utils.t('products.addToCart');
                        }, 2000);
                    }, 500);
                },
        
                /**
                 * Update cart count in header
                 */
                updateHeaderCart() {
                    const totalItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
                    const cartCount = document.getElementById('cart-count');
                    
                    if (cartCount) {
                        cartCount.textContent = totalItems;
                        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
                        
                        // Animate badge
                        cartCount.style.animation = 'none';
                        cartCount.offsetHeight; // Trigger reflow
                        cartCount.style.animation = 'cartBadgePop 0.3s ease';
                    }
        
                    // Update global cart state if available
                    if (window.SudaneseJalabiyasShop?.Cart) {
                        window.SudaneseJalabiyasShop.Cart.updateCount(totalItems);
                    }
                },
        
                /**
                 * Get cart total
                 * @returns {number} - Total price
                 */
                getTotal() {
                    return state.cart.reduce((total, item) => {
                        const product = state.products.find(p => p.id === item.id);
                        return total + (product ? product.price * item.quantity : 0);
                    }, 0);
                }
            };
        
            // ============================================
            // WISHLIST MODULE
            // ============================================
            const Wishlist = {
                /**
                 * Toggle product in wishlist
                 * @param {number} productId - Product ID
                 * @param {HTMLElement} button - Wishlist button
                 */
                toggle(productId, button) {
                    const isInWishlist = state.wishlist.has(productId);
        
                    if (isInWishlist) {
                        state.wishlist.delete(productId);
                        button.classList.remove('active');
                        button.querySelector('svg').setAttribute('fill', 'none');
                        Toast.show(Utils.t('toast.removedFromWishlist'), 'info');
                    } else {
                        state.wishlist.add(productId);
                        button.classList.add('active');
                        button.querySelector('svg').setAttribute('fill', 'currentColor');
                        Toast.show(Utils.t('toast.addedToWishlist'), 'success');
                    }
        
                    // Save to localStorage
                    localStorage.setItem('wishlist', JSON.stringify([...state.wishlist]));
        
                    // Animate button
                    button.style.transform = 'scale(1.2)';
                    setTimeout(() => {
                        button.style.transform = '';
                    }, 200);
                }
            };
        
            // ============================================
            // QUICK VIEW MODULE
            // ============================================
            const QuickView = {
                /**
                 * Open quick view modal
                 * @param {number} productId - Product ID
                 */
                open(productId) {
                    const product = state.products.find(p => p.id === productId);
                    if (!product || !elements.quickviewModal) return;
        
                    const modalBody = elements.quickviewModal.querySelector('.quickview-modal__body');
                    if (!modalBody) return;
        
                    // Generate modal content
                    modalBody.innerHTML = this.generateContent(product);
        
                    // Show modal
                    elements.quickviewModal.hidden = false;
                    document.body.style.overflow = 'hidden';
        
                    // Bind close events
                    this.bindCloseEvents();
        
                    // Focus management
                    const closeBtn = elements.quickviewModal.querySelector('.quickview-modal__close');
                    if (closeBtn) closeBtn.focus();
        
                    // Trap focus inside modal
                    this.trapFocus();
                },
        
                /**
                 * Generate quick view content
                 * @param {Object} product - Product data
                 * @returns {string} - HTML content
                 */
                generateContent(product) {
                    const discountPercent = product.oldPrice 
                        ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
                        : 0;
        
                    return `
                        <!-- Product Image -->
                        <div class="quickview-modal__image">
                            <img 
                                src="${product.image}" 
                                alt="${product.name[state.currentLang]}"
                                loading="lazy"
                            >
                            ${discountPercent > 0 ? `
                                <span class="quickview-modal__discount">-${discountPercent}%</span>
                            ` : ''}
                        </div>
        
                        <!-- Product Details -->
                        <div class="quickview-modal__details">
                            <span class="quickview-modal__category">${product.categoryName[state.currentLang]}</span>
                            
                            <h2 class="quickview-modal__title" id="quickview-title">
                                ${product.name[state.currentLang]}
                            </h2>
        
                            <div class="quickview-modal__rating">
                                <div class="quickview-modal__stars">
                                    ${Utils.generateStars(product.rating)}
                                </div>
                                <span class="quickview-modal__reviews">
                                    (${product.reviewCount} ${Utils.t('products.reviews')})
                                </span>
                            </div>
        
                            <div class="quickview-modal__price">
                                <span class="quickview-modal__price-current">
                                    ${Utils.formatPrice(product.price, product.currency)}
                                </span>
                                ${product.oldPrice ? `
                                    <span class="quickview-modal__price-old">
                                        ${Utils.formatPrice(product.oldPrice, product.currency)}
                                    </span>
                                ` : ''}
                            </div>
        
                            <p class="quickview-modal__description">
                                ${state.currentLang === 'ar' 
                                    ? 'جلابية سودانية أصيلة مصنوعة من أجود أنواع القطن، تتميز بتطريز يدوي فاخر وتصميم عصري يجمع بين الأصالة والأناقة. مناسبة للمناسبات الخاصة والاستخدام اليومي.'
                                    : 'Authentic Sudanese Jalabiya made from the finest cotton, featuring luxurious hand embroidery and a modern design that combines authenticity with elegance. Suitable for special occasions and daily use.'
                                }
                            </p>
        
                            <div class="quickview-modal__actions">
                                <div class="quickview-modal__quantity">
                                    <button type="button" class="quickview-modal__quantity-btn" data-action="decrease">-</button>
                                    <input type="number" class="quickview-modal__quantity-input" value="1" min="1" max="10">
                                    <button type="button" class="quickview-modal__quantity-btn" data-action="increase">+</button>
                                </div>
        
                                <button 
                                    type="button" 
                                    class="quickview-modal__add-btn btn btn--primary"
                                    data-action="add-to-cart"
                                    data-product-id="${product.id}"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                                    </svg>
                                    <span>${Utils.t('products.addToCart')}</span>
                                </button>
                            </div>
        
                            <div class="quickview-modal__meta">
                                <div class="quickview-modal__meta-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                                    </svg>
                                    <span>${state.currentLang === 'ar' ? 'متوفر في المخزون' : 'In Stock'}</span>
                                </div>
                                <div class="quickview-modal__meta-item">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" width="20" height="20">
                                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                    </svg>
                                    <span>${state.currentLang === 'ar' ? 'توصيل خلال 24 ساعة' : 'Delivery within 24 hours'}</span>
                                </div>
                            </div>
                        </div>
                    `;
                },
        
                /**
                 * Bind close events for modal
                 */
                bindCloseEvents() {
                    const closeElements = elements.quickviewModal.querySelectorAll('[data-action="close-modal"]');
                    closeElements.forEach(el => {
                        el.addEventListener('click', () => this.close());
                    });
        
                    // Close on Escape key
                    const handleEscape = (e) => {
                        if (e.key === 'Escape') {
                            this.close();
                            document.removeEventListener('keydown', handleEscape);
                        }
                    };
                    document.addEventListener('keydown', handleEscape);
        
                    // Quantity buttons
                    const quantityBtns = elements.quickviewModal.querySelectorAll('.quickview-modal__quantity-btn');
                    const quantityInput = elements.quickviewModal.querySelector('.quickview-modal__quantity-input');
                    
                    quantityBtns.forEach(btn => {
                        btn.addEventListener('click', () => {
                            const action = btn.getAttribute('data-action');
                            let value = parseInt(quantityInput.value);
                            
                            if (action === 'increase' && value < 10) {
                                quantityInput.value = value + 1;
                            } else if (action === 'decrease' && value > 1) {
                                quantityInput.value = value - 1;
                            }
                        });
                    });
        
                    // Add to cart from modal
                    const addBtn = elements.quickviewModal.querySelector('[data-action="add-to-cart"]');
                    if (addBtn) {
                        addBtn.addEventListener('click', () => {
                            const productId = parseInt(addBtn.getAttribute('data-product-id'));
                            const quantity = parseInt(quantityInput?.value || 1);
                            
                            for (let i = 0; i < quantity; i++) {
                                Cart.addItem(productId, addBtn);
                            }
                            
                            setTimeout(() => this.close(), 500);
                        });
                    }
                },
        
                /**
                 * Trap focus inside modal
                 */
                trapFocus() {
                    const focusableElements = elements.quickviewModal.querySelectorAll(
                        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                    );
                    const firstElement = focusableElements[0];
                    const lastElement = focusableElements[focusableElements.length - 1];
        
                    const handleTab = (e) => {
                        if (e.key !== 'Tab') return;
        
                        if (e.shiftKey) {
                            if (document.activeElement === firstElement) {
                                e.preventDefault();
                                lastElement.focus();
                            }
                        } else {
                            if (document.activeElement === lastElement) {
                                e.preventDefault();
                                firstElement.focus();
                            }
                        }
                    };
        
                    elements.quickviewModal.addEventListener('keydown', handleTab);
                },
        
                /**
                 * Close quick view modal
                 */
                close() {
                    if (!elements.quickviewModal) return;
        
                    elements.quickviewModal.hidden = true;
                    document.body.style.overflow = '';
        
                    // Return focus to trigger element
                    const lastFocused = document.querySelector('[data-action="quickview"]:focus');
                    if (lastFocused) lastFocused.focus();
                }
            };
        
            // ============================================
            // COMPARE MODULE
            // ============================================
            const Compare = {
                items: [],
                maxItems: 4,
        
                /**
                 * Add product to compare list
                 * @param {number} productId - Product ID
                 */
                add(productId) {
                    if (this.items.includes(productId)) {
                        Toast.show(
                            state.currentLang === 'ar' 
                                ? 'المنتج موجود بالفعل في المقارنة' 
                                : 'Product already in compare list',
                            'warning'
                        );
                        return;
                    }
        
                    if (this.items.length >= this.maxItems) {
                        Toast.show(
                            state.currentLang === 'ar'
                                ? `يمكنك مقارنة ${this.maxItems} منتجات كحد أقصى`
                                : `You can compare up to ${this.maxItems} products`,
                            'warning'
                        );
                        return;
                    }
        
                    this.items.push(productId);
                    Toast.show(
                        state.currentLang === 'ar'
                            ? 'تمت إضافة المنتج للمقارنة'
                            : 'Product added to compare',
                        'success'
                    );
                }
            };
        
            // ============================================
            // TOAST NOTIFICATION MODULE
            // ============================================
            const Toast = {
                /**
                 * Show toast notification
                 * @param {string} message - Toast message
                 * @param {string} type - Toast type (success, error, warning, info)
                 * @param {number} duration - Duration in ms
                 */
                show(message, type = 'info', duration = 3000) {
                    if (!elements.toastContainer) return;
        
                    const toast = document.createElement('div');
                    toast.className = `toast toast--${type}`;
                    toast.setAttribute('role', 'alert');
        
                    const icon = this.getIcon(type);
        
                    toast.innerHTML = `
                        ${icon}
                        <span class="toast__message">${message}</span>
                        <button type="button" class="toast__close" aria-label="${state.currentLang === 'ar' ? 'إغلاق' : 'Close'}">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                            </svg>
                        </button>
                    `;
        
                    // Add close functionality
                    toast.querySelector('.toast__close').addEventListener('click', () => {
                        this.hide(toast);
                    });
        
                    elements.toastContainer.appendChild(toast);
        
                    // Auto hide
                    setTimeout(() => {
                        this.hide(toast);
                    }, duration);
                },
        
                /**
                 * Hide toast notification
                 * @param {HTMLElement} toast - Toast element
                 */
                hide(toast) {
                    toast.classList.add('hiding');
                    setTimeout(() => {
                        toast.remove();
                    }, 300);
                },
        
                /**
                 * Get icon SVG for toast type
                 * @param {string} type - Toast type
                 * @returns {string} - SVG HTML
                 */
                getIcon(type) {
                    const icons = {
                        success: `
                            <svg class="toast__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                            </svg>
                        `,
                        error: `
                            <svg class="toast__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                            </svg>
                        `,
                        warning: `
                            <svg class="toast__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                            </svg>
                        `,
                        info: `
                            <svg class="toast__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                            </svg>
                        `
                    };
                    return icons[type] || icons.info;
                }
            };
        
            // ============================================
            // LANGUAGE SYNC MODULE
            // ============================================
            const LanguageSync = {
                /**
                 * Initialize language sync
                 */
                init() {
                    // Listen for language changes from main module
                    window.addEventListener('languageChange', (e) => {
                        state.currentLang = e.detail.lang;
                        this.updateProducts();
                    });
        
                    // Check for language changes periodically
                    this.watchLanguage();
                },
        
                /**
                 * Watch for language attribute changes
                 */
                watchLanguage() {
                    const observer = new MutationObserver((mutations) => {
                        mutations.forEach((mutation) => {
                            if (mutation.attributeName === 'lang') {
                                const newLang = document.documentElement.lang;
                                if (newLang !== state.currentLang) {
                                    state.currentLang = newLang;
                                    this.updateProducts();
                                }
                            }
                        });
                    });
        
                    observer.observe(document.documentElement, {
                        attributes: true,
                        attributeFilter: ['lang']
                    });
                },
        
                /**
                 * Update products display for new language
                 */
                updateProducts() {
                    // Update filter buttons
                    elements.filterBtns.forEach(btn => {
                        const key = btn.getAttribute('data-i18n');
                        if (key) {
                            const iconHTML = btn.querySelector('svg')?.outerHTML || '';
                            btn.innerHTML = iconHTML + Utils.t(key);
                        }
                    });
        
                    // Update section texts
                    this.updateSectionTexts();
        
                    // Re-render products
                    ProductsGrid.render();
                },
        
                /**
                 * Update section header texts
                 */
                updateSectionTexts() {
                    const textsToUpdate = [
                        { selector: '.products__subtitle', key: 'products.subtitle' },
                        { selector: '.products__title', key: 'products.title' },
                        { selector: '.products__description', key: 'products.description' },
                        { selector: '.products__count-text', key: 'products.count' },
                        { selector: '.products__empty-title', key: 'products.empty.title' },
                        { selector: '.products__empty-text', key: 'products.empty.text' },
                        { selector: '#load-more-btn .btn__text', key: 'products.loadMore' }
                    ];
        
                    textsToUpdate.forEach(({ selector, key }) => {
                        const element = document.querySelector(selector);
                        if (element) {
                            element.textContent = Utils.t(key);
                        }
                    });
                }
            };
        
            // ============================================
            // INTERSECTION OBSERVER FOR ANIMATIONS
            // ============================================
            const ScrollAnimations = {
                /**
                 * Initialize scroll-based animations
                 */
                init() {
                    if (!('IntersectionObserver' in window)) return;
        
                    const options = {
                        root: null,
                        rootMargin: '0px',
                        threshold: 0.1
                    };
        
                    this.observer = new IntersectionObserver((entries) => {
                        entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                entry.target.classList.add('in-view');
                                this.observer.unobserve(entry.target);
                            }
                        });
                    }, options);
        
                    // Observe section header
                    const header = document.querySelector('.products__header');
                    if (header) {
                        header.classList.add('animate-on-scroll');
                        this.observer.observe(header);
                    }
        
                    // Observe filter
                    const filter = document.querySelector('.products__filter');
                    if (filter) {
                        filter.classList.add('animate-on-scroll');
                        this.observer.observe(filter);
                    }
                }
            };
        
            // ============================================
            // INITIALIZATION
            // ============================================
            function init() {
                // Check if products section exists
                if (!elements.productsGrid) {
                    console.warn('Products section not found');
                    return;
                }
        
                // Initialize all modules
                ProductsGrid.init();
                Filter.init();
                LoadMore.init();
                LanguageSync.init();
                ScrollAnimations.init();
        
                console.log('📦 Products Section initialized successfully!');
            }
        
            // Run initialization when DOM is ready
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', init);
            } else {
                init();
            }
        
            // Expose modules for external access
            window.ProductsSection = {
                Cart,
                Wishlist,
                Filter,
                QuickView,
                Toast,
                state,
                refresh: () => ProductsGrid.render()
            };
        
        })();
        
  
  


/**
 * ============================================
 * BEST SELLER SECTION MODULE
 * ============================================
 * 
 * This module handles all functionality for the Best Seller section including:
 * - Carousel/slider functionality
 * - Touch/swipe support
 * - Navigation arrows
 * - Pagination dots
 * - Auto-play with progress bar
 * - Product card rendering
 * - Add to cart & wishlist functionality
 * 
 * @author Senior Front-End Engineer
 * @version 1.0.0
 */

(function() {
    'use strict';

    // ============================================
    // BEST SELLER PRODUCTS DATA
    // ============================================
    const bestSellerData = [
        {
            id: 101,
            name: {
                ar: 'جلابية الأمير الفاخرة',
                en: 'Luxury Prince Jalabiya'
            },
            category: 'men',
            categoryName: {
                ar: 'رجالي',
                en: 'Men'
            },
            price: 750,
            oldPrice: 950,
            currency: {
                ar: 'ج.س',
                en: 'SDG'
            },
            image: 'https://via.placeholder.com/400x500/2f3b8f/ffffff?text=Best+Seller+1',
            rating: 4.9,
            reviewCount: 324,
            salesCount: 1250,
            stock: 'in-stock',
            stockCount: 45
        },
        {
            id: 102,
            name: {
                ar: 'جلابية العروس المطرزة',
                en: 'Embroidered Bride Jalabiya'
            },
            category: 'women',
            categoryName: {
                ar: 'نسائي',
                en: 'Women'
            },
            price: 1200,
            oldPrice: 1500,
            currency: {
                ar: 'ج.س',
                en: 'SDG'
            },
            image: 'https://via.placeholder.com/400x500/4a5aa8/ffffff?text=Best+Seller+2',
            rating: 5.0,
            reviewCount: 189,
            salesCount: 890,
            stock: 'in-stock',
            stockCount: 23
        },
        {
            id: 103,
            name: {
                ar: 'جلابية العيد للأطفال',
                en: 'Kids Eid Jalabiya'
            },
            category: 'kids',
            categoryName: {
                ar: 'أطفال',
                en: 'Kids'
            },
            price: 350,
            oldPrice: 450,
            currency: {
                ar: 'ج.س',
                en: 'SDG'
            },
            image: 'https://via.placeholder.com/400x500/232d6e/ffffff?text=Best+Seller+3',
            rating: 4.8,
            reviewCount: 267,
            salesCount: 1560,
            stock: 'low-stock',
            stockCount: 8
        },
        {
            id: 104,
            name: {
                ar: 'جلابية التراث السوداني',
                en: 'Sudanese Heritage Jalabiya'
            },
            category: 'traditional',
            categoryName: {
                ar: 'تراثي',
                en: 'Traditional'
            },
            price: 980,
            oldPrice: 1200,
            currency: {
                ar: 'ج.س',
                en: 'SDG'
            },
            image: 'https://via.placeholder.com/400x500/5c6bc0/ffffff?text=Best+Seller+4',
            rating: 4.9,
            reviewCount: 156,
            salesCount: 678,
            stock: 'in-stock',
            stockCount: 34
        },
        {
            id: 105,
            name: {
                ar: 'جلابية السهرة الأنيقة',
                en: 'Elegant Evening Jalabiya'
            },
            category: 'women',
            categoryName: {
                ar: 'نسائي',
                en: 'Women'
            },
            price: 850,
            oldPrice: 1100,
            currency: {
                ar: 'ج.س',
                en: 'SDG'
            },
            image: 'https://via.placeholder.com/400x500/3949ab/ffffff?text=Best+Seller+5',
            rating: 4.7,
            reviewCount: 234,
            salesCount: 945,
            stock: 'in-stock',
            stockCount: 56
        },
        {
            id: 106,
            name: {
                ar: 'جلابية الكلاسيكية البيضاء',
                en: 'Classic White Jalabiya'
            },
            category: 'men',
            categoryName: {
                ar: 'رجالي',
                en: 'Men'
            },
            price: 550,
            oldPrice: 700,
            currency: {
                ar: 'ج.س',
                en: 'SDG'
            },
            image: 'https://via.placeholder.com/400x500/1a237e/ffffff?text=Best+Seller+6',
            rating: 4.8,
            reviewCount: 412,
            salesCount: 2100,
            stock: 'in-stock',
            stockCount: 78
        }
    ];

    // ============================================
    // TRANSLATIONS
    // ============================================
    const bestSellerTranslations = {
        ar: {
            'bestseller.subtitle': 'الأكثر مبيعاً',
            'bestseller.title': 'منتجاتنا المميزة',
            'bestseller.description': 'اكتشف الجلابيات الأكثر طلباً من عملائنا الكرام',
            'bestseller.viewAll': 'عرض الكل',
            'bestseller.ribbon': 'الأكثر مبيعاً',
            'bestseller.discount': 'خصم',
            'bestseller.quickView': 'عرض سريع',
            'bestseller.addToCart': 'أضف للسلة',
            'bestseller.added': 'تمت الإضافة ✓',
            'bestseller.nav.prev': 'المنتج السابق',
            'bestseller.nav.next': 'المنتج التالي',
            'bestseller.reviews': 'تقييم',
            'bestseller.sold': 'تم بيعه',
            'bestseller.savings': 'وفر',
            'bestseller.stock.in': 'متوفر',
            'bestseller.stock.low': 'كمية محدودة',
            'bestseller.stock.out': 'نفذت الكمية',
            'toast.addedToCart': 'تمت إضافة المنتج إلى السلة',
            'toast.addedToWishlist': 'تمت إضافة المنتج إلى المفضلة',
            'toast.removedFromWishlist': 'تمت إزالة المنتج من المفضلة'
        },
        en: {
            'bestseller.subtitle': 'Best Sellers',
            'bestseller.title': 'Our Featured Products',
            'bestseller.description': 'Discover the most requested Jalabiyas by our valued customers',
            'bestseller.viewAll': 'View All',
            'bestseller.ribbon': 'Best Seller',
            'bestseller.discount': 'OFF',
            'bestseller.quickView': 'Quick View',
            'bestseller.addToCart': 'Add to Cart',
            'bestseller.added': 'Added ✓',
            'bestseller.nav.prev': 'Previous product',
            'bestseller.nav.next': 'Next product',
            'bestseller.reviews': 'reviews',
            'bestseller.sold': 'Sold',
            'bestseller.savings': 'Save',
            'bestseller.stock.in': 'In Stock',
            'bestseller.stock.low': 'Low Stock',
            'bestseller.stock.out': 'Out of Stock',
            'toast.addedToCart': 'Product added to cart',
            'toast.addedToWishlist': 'Product added to wishlist',
            'toast.removedFromWishlist': 'Product removed from wishlist'
        }
    };

    // ============================================
    // STATE
    // ============================================
    const state = {
        products: [...bestSellerData],
        currentLang: document.documentElement.lang || 'ar',
        currentSlide: 0,
        slidesToShow: 4,
        autoPlay: true,
        autoPlayInterval: 5000,
        autoPlayTimer: null,
        progressTimer: null,
        isDragging: false,
        startX: 0,
        currentTranslate: 0,
        prevTranslate: 0,
        animationID: null,
        wishlist: new Set(JSON.parse(localStorage.getItem('wishlist') || '[]'))
    };

    // ============================================
    // DOM ELEMENTS
    // ============================================
    const elements = {
        section: document.getElementById('bestseller'),
        carousel: document.getElementById('bestseller-carousel'),
        track: document.getElementById('bestseller-track'),
        prevBtn: document.getElementById('bestseller-prev'),
        nextBtn: document.getElementById('bestseller-next'),
        pagination: document.getElementById('bestseller-pagination'),
        progress: document.getElementById('bestseller-progress'),
        progressBar: document.querySelector('.bestseller__progress-bar')
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    const Utils = {
        /**
         * Get translated text
         * @param {string} key - Translation key
         * @returns {string} - Translated text
         */
        t(key) {
            return bestSellerTranslations[state.currentLang]?.[key] || key;
        },

        /**
         * Format price with currency
         * @param {number} price - Price value
         * @param {object} currency - Currency object with ar/en
         * @returns {string} - Formatted price
         */
        formatPrice(price, currency) {
            const currencySymbol = currency[state.currentLang];
            return `${price.toLocaleString(state.currentLang === 'ar' ? 'ar-SD' : 'en-US')} ${currencySymbol}`;
        },

        /**
         * Format number with locale
         * @param {number} num - Number to format
         * @returns {string} - Formatted number
         */
        formatNumber(num) {
            return num.toLocaleString(state.currentLang === 'ar' ? 'ar-SD' : 'en-US');
        },

        /**
         * Generate star rating HTML
         * @param {number} rating - Rating value (0-5)
         * @returns {string} - HTML string for stars
         */
        generateStars(rating) {
            const fullStars = Math.floor(rating);
            const hasHalfStar = rating % 1 >= 0.5;
            const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
            
            let starsHTML = '';
            
            for (let i = 0; i < fullStars; i++) {
                starsHTML += `
                    <svg class="bestseller-card__star bestseller-card__star--filled" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                `;
            }
            
            if (hasHalfStar) {
                starsHTML += `
                    <svg class="bestseller-card__star bestseller-card__star--filled" viewBox="0 0 24 24" fill="currentColor" style="clip-path: inset(0 50% 0 0);">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                `;
            }
            
            for (let i = 0; i < emptyStars; i++) {
                starsHTML += `
                    <svg class="bestseller-card__star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                `;
            }
            
            return starsHTML;
        },

        /**
         * Debounce function
         * @param {Function} func - Function to debounce
         * @param {number} wait - Wait time in ms
         * @returns {Function} - Debounced function
         */
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }
    };

    // ============================================
    // BEST SELLER CARD RENDERER
    // ============================================
    const BestSellerCard = {
        /**
         * Create a best seller card element
         * @param {Object} product - Product data
         * @param {number} index - Index for animation delay
         * @returns {HTMLElement} - Card element
         */
        create(product, index = 0) {
            const card = document.createElement('article');
            card.className = 'bestseller-card';
            card.setAttribute('data-product-id', product.id);
            card.setAttribute('data-index', index);

            // Calculate discount
            const discountPercent = product.oldPrice 
                ? Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)
                : 0;

            const savings = product.oldPrice ? product.oldPrice - product.price : 0;

            // Check wishlist
            const isInWishlist = state.wishlist.has(product.id);

            // Stock status
            const stockStatus = this.getStockStatus(product);

            card.innerHTML = `
                <!-- Ribbon Badge -->
                <div class="bestseller-card__ribbon">
                    <span>${Utils.t('bestseller.ribbon')}</span>
                </div>

                <!-- Discount Badge -->
                ${discountPercent > 0 ? `
                    <div class="bestseller-card__discount">
                        <span class="bestseller-card__discount-value">${discountPercent}%</span>
                        <span class="bestseller-card__discount-label">${Utils.t('bestseller.discount')}</span>
                    </div>
                ` : ''}

                <!-- Product Image -->
                <div class="bestseller-card__image-container">
                    <a href="#product-${product.id}" class="bestseller-card__image-link" tabindex="-1">
                        <img 
                            class="bestseller-card__image" 
                            src="${product.image}" 
                            alt="${product.name[state.currentLang]}"
                            loading="lazy"
                            decoding="async"
                        >
                        <div class="bestseller-card__image-overlay">
                            <span class="bestseller-card__quick-view">${Utils.t('bestseller.quickView')}</span>
                        </div>
                    </a>

                    <!-- Wishlist Button -->
                    <button 
                        type="button" 
                        class="bestseller-card__wishlist ${isInWishlist ? 'active' : ''}"
                        aria-label="${Utils.t('aria.wishlist')}"
                        data-action="wishlist"
                        data-product-id="${product.id}"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" fill="${isInWishlist ? 'currentColor' : 'none'}" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
                        </svg>
                    </button>

                    <!-- Sales Count Badge -->
                    <div class="bestseller-card__sales">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
                        </svg>
                        <span class="bestseller-card__sales-count">${Utils.formatNumber(product.salesCount)} ${Utils.t('bestseller.sold')}</span>
                    </div>
                </div>

                <!-- Product Info -->
                <div class="bestseller-card__info">
                    <!-- Category -->
                    <span class="bestseller-card__category">${product.categoryName[state.currentLang]}</span>

                    <!-- Product Name -->
                    <h3 class="bestseller-card__name">
                        <a href="#product-${product.id}" class="bestseller-card__link">${product.name[state.currentLang]}</a>
                    </h3>

                    <!-- Rating -->
                    <div class="bestseller-card__rating">
                        <div class="bestseller-card__stars" aria-label="${product.rating} ${Utils.t('bestseller.reviews')}">
                            ${Utils.generateStars(product.rating)}
                        </div>
                        <span class="bestseller-card__rating-value">${product.rating}</span>
                        <span class="bestseller-card__rating-count">(${Utils.formatNumber(product.reviewCount)})</span>
                    </div>

                    <!-- Price -->
                    <div class="bestseller-card__price-wrapper">
                        <div class="bestseller-card__price-container">
                            <span class="bestseller-card__price">${Utils.formatPrice(product.price, product.currency)}</span>
                            ${product.oldPrice ? `
                                <span class="bestseller-card__price-old">${Utils.formatPrice(product.oldPrice, product.currency)}</span>
                            ` : ''}
                        </div>
                        ${savings > 0 ? `
                            <span class="bestseller-card__savings">
                                ${Utils.t('bestseller.savings')} ${Utils.formatPrice(savings, product.currency)}
                            </span>
                        ` : ''}
                    </div>

                    <!-- Add to Cart Button -->
                    <button 
                        type="button" 
                        class="bestseller-card__cart-btn"
                        data-action="add-to-cart"
                        data-product-id="${product.id}"
                        ${product.stock === 'out-of-stock' ? 'disabled' : ''}
                    >
                        <span class="bestseller-card__cart-btn-bg"></span>
                        <svg class="bestseller-card__cart-icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                        </svg>
                        <span class="bestseller-card__cart-text">${Utils.t('bestseller.addToCart')}</span>
                        <span class="bestseller-card__cart-added">${Utils.t('bestseller.added')}</span>
                    </button>

                    <!-- Stock Status -->
                    <div class="bestseller-card__stock ${stockStatus.class}">
                        <span class="bestseller-card__stock-indicator"></span>
                        <span class="bestseller-card__stock-text">${stockStatus.text}</span>
                    </div>
                </div>
            `;

            return card;
        },

        /**
         * Get stock status info
         * @param {Object} product - Product data
         * @returns {Object} - Stock status info
         */
        getStockStatus(product) {
            switch (product.stock) {
                case 'in-stock':
                    return {
                        class: '',
                        text: `${Utils.t('bestseller.stock.in')} (${product.stockCount})`
                    };
                case 'low-stock':
                    return {
                        class: 'bestseller-card__stock--low',
                        text: `${Utils.t('bestseller.stock.low')} (${product.stockCount})`
                    };
                case 'out-of-stock':
                    return {
                        class: 'bestseller-card__stock--out',
                        text: Utils.t('bestseller.stock.out')
                    };
                default:
                    return {
                        class: '',
                        text: Utils.t('bestseller.stock.in')
                    };
            }
        }
    };

    // ============================================
    // CAROUSEL MODULE
    // ============================================
    const Carousel = {
        /**
         * Initialize carousel
         */
        init() {
            if (!elements.track) return;

            this.renderCards();
            this.calculateSlidesToShow();
            this.createPagination();
            this.bindEvents();
            this.observeCards();
            
            if (state.autoPlay) {
                this.startAutoPlay();
            }

            // Initial position
            this.goToSlide(0, false);
        },

        /**
         * Render product cards
         */
        renderCards() {
            elements.track.innerHTML = '';
            
            state.products.forEach((product, index) => {
                const card = BestSellerCard.create(product, index);
                elements.track.appendChild(card);
            });
        },

        /**
         * Calculate slides to show based on viewport
         */
        calculateSlidesToShow() {
            const width = window.innerWidth;
            
            if (width < 480) {
                state.slidesToShow = 1;
            } else if (width < 768) {
                state.slidesToShow = 2;
            } else if (width < 1024) {
                state.slidesToShow = 3;
            } else {
                state.slidesToShow = 4;
            }
        },

        /**
         * Get card width including gap
         * @returns {number} - Card width with gap
         */
        getCardWidth() {
            const card = elements.track.querySelector('.bestseller-card');
            if (!card) return 300;
            
            const style = window.getComputedStyle(card);
            const width = card.offsetWidth;
            const gap = parseInt(window.getComputedStyle(elements.track).gap) || 24;
            
            return width + gap;
        },

        /**
         * Get maximum slide index
         * @returns {number} - Max slide index
         */
        getMaxSlide() {
            return Math.max(0, state.products.length - state.slidesToShow);
        },

        /**
         * Go to specific slide
         * @param {number} index - Slide index
         * @param {boolean} animate - Whether to animate
         */
        goToSlide(index, animate = true) {
            const maxSlide = this.getMaxSlide();
            
            // Clamp index
            state.currentSlide = Math.max(0, Math.min(index, maxSlide));
            
            const cardWidth = this.getCardWidth();
            const translateX = state.currentSlide * cardWidth;
            
            // RTL support
            const direction = document.documentElement.dir === 'rtl' ? 1 : -1;
            
            if (animate) {
                elements.track.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            } else {
                elements.track.style.transition = 'none';
            }
            
            elements.track.style.transform = `translateX(${direction * translateX}px)`;
            
            this.updateNavigation();
            this.updatePagination();
            
            // Reset auto-play timer
            if (state.autoPlay) {
                this.resetAutoPlay();
            }
        },

        /**
         * Go to next slide
         */
        nextSlide() {
            const maxSlide = this.getMaxSlide();
            
            if (state.currentSlide >= maxSlide) {
                // Loop back to start
                this.goToSlide(0);
            } else {
                this.goToSlide(state.currentSlide + 1);
            }
        },

        /**
         * Go to previous slide
         */
        prevSlide() {
            if (state.currentSlide <= 0) {
                // Loop to end
                this.goToSlide(this.getMaxSlide());
            } else {
                this.goToSlide(state.currentSlide - 1);
            }
        },

        /**
         * Update navigation buttons state
         */
        updateNavigation() {
            if (!elements.prevBtn || !elements.nextBtn) return;
            
            const maxSlide = this.getMaxSlide();
            
            // Disable/enable buttons (or keep enabled for infinite loop)
            // For infinite loop, we keep them always enabled
            elements.prevBtn.disabled = false;
            elements.nextBtn.disabled = false;
        },

        /**
         * Create pagination dots
         */
        createPagination() {
            if (!elements.pagination) return;
            
            elements.pagination.innerHTML = '';
            
            const totalDots = this.getMaxSlide() + 1;
            
            for (let i = 0; i < totalDots; i++) {
                const dot = document.createElement('button');
                dot.className = `bestseller__dot ${i === 0 ? 'active' : ''}`;
                dot.setAttribute('type', 'button');
                dot.setAttribute('role', 'tab');
                dot.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
                dot.setAttribute('aria-label', `${state.currentLang === 'ar' ? 'الشريحة' : 'Slide'} ${i + 1}`);
                dot.setAttribute('data-slide', i);
                
                elements.pagination.appendChild(dot);
            }
        },

        /**
         * Update pagination dots
         */
        updatePagination() {
            if (!elements.pagination) return;
            
            const dots = elements.pagination.querySelectorAll('.bestseller__dot');
            
            dots.forEach((dot, index) => {
                const isActive = index === state.currentSlide;
                dot.classList.toggle('active', isActive);
                dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
            });
        },

        /**
         * Start auto-play
         */
        startAutoPlay() {
            this.stopAutoPlay();
            
            state.autoPlayTimer = setInterval(() => {
                this.nextSlide();
            }, state.autoPlayInterval);
            
            this.startProgress();
        },

        /**
         * Stop auto-play
         */
        stopAutoPlay() {
            if (state.autoPlayTimer) {
                clearInterval(state.autoPlayTimer);
                state.autoPlayTimer = null;
            }
            this.stopProgress();
        },

        /**
         * Reset auto-play timer
         */
        resetAutoPlay() {
            if (state.autoPlay) {
                this.stopAutoPlay();
                this.startAutoPlay();
            }
        },

        /**
         * Start progress bar animation
         */
        startProgress() {
            if (!elements.progressBar) return;
            
            elements.progressBar.style.transition = 'none';
            elements.progressBar.style.width = '0%';
            
            // Force reflow
            elements.progressBar.offsetHeight;
            
            elements.progressBar.style.transition = `width ${state.autoPlayInterval}ms linear`;
            elements.progressBar.style.width = '100%';
        },

        /**
         * Stop progress bar
         */
        stopProgress() {
            if (!elements.progressBar) return;
            
            const computedStyle = window.getComputedStyle(elements.progressBar);
            const currentWidth = computedStyle.width;
            
            elements.progressBar.style.transition = 'none';
            elements.progressBar.style.width = currentWidth;
        },

        /**
         * Resume progress bar
         */
        resumeProgress() {
            if (!elements.progressBar || !state.autoPlay) return;
            
            const computedStyle = window.getComputedStyle(elements.progressBar);
            const currentWidth = parseFloat(computedStyle.width);
            const totalWidth = elements.progress.offsetWidth;
            const percentage = (currentWidth / totalWidth) * 100;
            const remainingTime = ((100 - percentage) / 100) * state.autoPlayInterval;
            
            elements.progressBar.style.transition = `width ${remainingTime}ms linear`;
            elements.progressBar.style.width = '100%';
        },

        /**
         * Bind all events
         */
        bindEvents() {
            // Navigation buttons
            if (elements.prevBtn) {
                elements.prevBtn.addEventListener('click', () => this.prevSlide());
            }
            
            if (elements.nextBtn) {
                elements.nextBtn.addEventListener('click', () => this.nextSlide());
            }

            // Pagination dots
            if (elements.pagination) {
                elements.pagination.addEventListener('click', (e) => {
                    const dot = e.target.closest('.bestseller__dot');
                    if (dot) {
                        const slideIndex = parseInt(dot.getAttribute('data-slide'));
                        this.goToSlide(slideIndex);
                    }
                });
            }

            // Touch/Drag events
            this.bindDragEvents();

            // Keyboard navigation
            if (elements.carousel) {
                elements.carousel.addEventListener('keydown', (e) => {
                    if (e.key === 'ArrowLeft') {
                        document.documentElement.dir === 'rtl' ? this.nextSlide() : this.prevSlide();
                    } else if (e.key === 'ArrowRight') {
                        document.documentElement.dir === 'rtl' ? this.prevSlide() : this.nextSlide();
                    }
                });
            }

            // Pause auto-play on hover
            if (elements.carousel && state.autoPlay) {
                elements.carousel.addEventListener('mouseenter', () => {
                    this.stopAutoPlay();
                    if (elements.progress) {
                        elements.progress.classList.add('paused');
                    }
                });

                elements.carousel.addEventListener('mouseleave', () => {
                    this.startAutoPlay();
                    if (elements.progress) {
                        elements.progress.classList.remove('paused');
                    }
                });

                // Touch pause
                elements.carousel.addEventListener('touchstart', () => {
                    this.stopAutoPlay();
                }, { passive: true });

                elements.carousel.addEventListener('touchend', () => {
                    this.startAutoPlay();
                }, { passive: true });
            }

            // Window resize
            window.addEventListener('resize', Utils.debounce(() => {
                this.calculateSlidesToShow();
                this.createPagination();
                this.goToSlide(Math.min(state.currentSlide, this.getMaxSlide()), false);
            }, 250));

            // Card actions (event delegation)
            if (elements.track) {
                elements.track.addEventListener('click', (e) => {
                    const target = e.target.closest('[data-action]');
                    if (!target) return;

                    const action = target.getAttribute('data-action');
                    const productId = parseInt(target.getAttribute('data-product-id'));

                    switch (action) {
                        case 'add-to-cart':
                            e.preventDefault();
                            Cart.addItem(productId, target);
                            break;
                        case 'wishlist':
                            e.preventDefault();
                            Wishlist.toggle(productId, target);
                            break;
                    }
                });
            }
        },

        /**
         * Bind touch/drag events
         */
        bindDragEvents() {
            if (!elements.track) return;

            let startX = 0;
            let currentX = 0;
            let isDragging = false;

            const getPositionX = (e) => {
                return e.type.includes('mouse') ? e.pageX : e.touches[0].clientX;
            };

            const dragStart = (e) => {
                if (e.type === 'mousedown') {
                    e.preventDefault();
                }
                
                isDragging = true;
                startX = getPositionX(e);
                elements.track.classList.add('dragging');
                
                // Get current translate value
                const style = window.getComputedStyle(elements.track);
                const matrix = new DOMMatrix(style.transform);
                state.prevTranslate = matrix.m41;
            };

            const drag = (e) => {
                if (!isDragging) return;
                
                currentX = getPositionX(e);
                const diff = currentX - startX;
                const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
                
                state.currentTranslate = state.prevTranslate + (diff * direction);
                
                elements.track.style.transform = `translateX(${state.currentTranslate}px)`;
            };

            const dragEnd = () => {
                if (!isDragging) return;
                
                isDragging = false;
                elements.track.classList.remove('dragging');
                
                const diff = currentX - startX;
                const threshold = 50;
                const direction = document.documentElement.dir === 'rtl' ? -1 : 1;
                
                if (Math.abs(diff) > threshold) {
                    if (diff * direction > 0) {
                        this.prevSlide();
                    } else {
                        this.nextSlide();
                    }
                } else {
                    // Snap back to current slide
                    this.goToSlide(state.currentSlide);
                }
            };

            // Mouse events
            elements.carousel.addEventListener('mousedown', dragStart);
            elements.carousel.addEventListener('mousemove', drag);
            elements.carousel.addEventListener('mouseup', dragEnd);
            elements.carousel.addEventListener('mouseleave', dragEnd);

            // Touch events
            elements.carousel.addEventListener('touchstart', dragStart, { passive: true });
            elements.carousel.addEventListener('touchmove', drag, { passive: true });
            elements.carousel.addEventListener('touchend', dragEnd);

            // Prevent context menu on long press
            elements.carousel.addEventListener('contextmenu', (e) => {
                if (isDragging) e.preventDefault();
            });
        },

        /**
         * Observe cards for visibility animation
         */
        observeCards() {
            if (!('IntersectionObserver' in window)) {
                // Fallback: show all cards immediately
                elements.track.querySelectorAll('.bestseller-card').forEach(card => {
                    card.classList.add('visible');
                });
                return;
            }

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('visible');
                    }
                });
            }, {
                root: null,
                rootMargin: '0px',
                threshold: 0.1
            });

            elements.track.querySelectorAll('.bestseller-card').forEach(card => {
                observer.observe(card);
            });
        }
    };

    // ============================================
    // CART MODULE
    // ============================================
    const Cart = {
        /**
         * Add item to cart
         * @param {number} productId - Product ID
         * @param {HTMLElement} button - Add to cart button
         */
        addItem(productId, button) {
            const product = state.products.find(p => p.id === productId);
            if (!product || product.stock === 'out-of-stock') return;

            // Update button state
            button.classList.add('adding');

            setTimeout(() => {
                // Get existing cart from localStorage
                let cart = JSON.parse(localStorage.getItem('cart') || '[]');
                
                // Add or update item
                const existingItem = cart.find(item => item.id === productId);
                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({ id: productId, quantity: 1 });
                }

                // Save to localStorage
                localStorage.setItem('cart', JSON.stringify(cart));

                // Update button
                button.classList.remove('adding');
                button.classList.add('added');

                // Update cart count in header
                this.updateHeaderCart(cart);

                // Show toast notification
                Toast.show(Utils.t('toast.addedToCart'), 'success');

                // Reset button after delay
                setTimeout(() => {
                    button.classList.remove('added');
                }, 2000);
            }, 500);
        },

        /**
         * Update cart count in header
         * @param {Array} cart - Cart items array
         */
        updateHeaderCart(cart) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const cartCount = document.getElementById('cart-count');
            
            if (cartCount) {
                cartCount.textContent = totalItems;
                cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
                
                // Animate badge
                cartCount.style.animation = 'none';
                cartCount.offsetHeight;
                cartCount.style.animation = 'cartBadgePop 0.3s ease';
            }

            // Sync with global cart if available
            if (window.SudaneseJalabiyasShop?.Cart) {
                window.SudaneseJalabiyasShop.Cart.updateCount(totalItems);
            }

            // Sync with products section if available
            if (window.ProductsSection?.Cart) {
                window.ProductsSection.state.cart = cart;
            }
        }
    };

    // ============================================
    // WISHLIST MODULE
    // ============================================
    const Wishlist = {
        /**
         * Toggle product in wishlist
         * @param {number} productId - Product ID
         * @param {HTMLElement} button - Wishlist button
         */
        toggle(productId, button) {
            const isInWishlist = state.wishlist.has(productId);

            if (isInWishlist) {
                state.wishlist.delete(productId);
                button.classList.remove('active');
                button.querySelector('svg').setAttribute('fill', 'none');
                Toast.show(Utils.t('toast.removedFromWishlist'), 'info');
            } else {
                state.wishlist.add(productId);
                button.classList.add('active');
                button.querySelector('svg').setAttribute('fill', 'currentColor');
                Toast.show(Utils.t('toast.addedToWishlist'), 'success');
            }

            // Save to localStorage
            localStorage.setItem('wishlist', JSON.stringify([...state.wishlist]));

            // Animate button
            button.style.transform = 'scale(1.3)';
            setTimeout(() => {
                button.style.transform = '';
            }, 200);

            // Sync with products section if available
            if (window.ProductsSection?.state) {
                window.ProductsSection.state.wishlist = state.wishlist;
            }
        }
    };

    // ============================================
    // TOAST MODULE
    // ============================================
    const Toast = {
        /**
         * Show toast notification
         * @param {string} message - Toast message
         * @param {string} type - Toast type (success, error, warning, info)
         * @param {number} duration - Duration in ms
         */
        show(message, type = 'info', duration = 3000) {
            // Use existing toast container or create one
            let container = document.getElementById('toast-container');
            
            if (!container) {
                container = document.createElement('div');
                container.id = 'toast-container';
                container.className = 'toast-container';
                container.setAttribute('aria-live', 'polite');
                container.setAttribute('aria-atomic', 'true');
                document.body.appendChild(container);
            }

            const toast = document.createElement('div');
            toast.className = `toast toast--${type}`;
            toast.setAttribute('role', 'alert');

            const icon = this.getIcon(type);

            toast.innerHTML = `
                ${icon}
                <span class="toast__message">${message}</span>
                <button type="button" class="toast__close" aria-label="${state.currentLang === 'ar' ? 'إغلاق' : 'Close'}">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            `;

            // Add close functionality
            toast.querySelector('.toast__close').addEventListener('click', () => {
                this.hide(toast);
            });

            container.appendChild(toast);

            // Auto hide
            setTimeout(() => {
                this.hide(toast);
            }, duration);
        },

        /**
         * Hide toast notification
         * @param {HTMLElement} toast - Toast element
         */
        hide(toast) {
            if (!toast || !toast.parentNode) return;
            
            toast.classList.add('hiding');
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.remove();
                }
            }, 300);
        },

        /**
         * Get icon SVG for toast type
         * @param {string} type - Toast type
         * @returns {string} - SVG HTML
         */
        getIcon(type) {
            const icons = {
                success: `
                    <svg class="toast__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
                    </svg>
                `,
                error: `
                    <svg class="toast__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                `,
                warning: `
                    <svg class="toast__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
                    </svg>
                `,
                info: `
                    <svg class="toast__icon" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                    </svg>
                `
            };
            return icons[type] || icons.info;
        }
    };

    // ============================================
    // LANGUAGE SYNC MODULE
    // ============================================
    const LanguageSync = {
        /**
         * Initialize language sync
         */
        init() {
            // Watch for language changes
            this.watchLanguage();
        },

        /**
         * Watch for language attribute changes
         */
        watchLanguage() {
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.attributeName === 'lang') {
                        const newLang = document.documentElement.lang;
                        if (newLang !== state.currentLang) {
                            state.currentLang = newLang;
                            this.updateSection();
                        }
                    }
                    if (mutation.attributeName === 'dir') {
                        // Recalculate carousel position for RTL/LTR switch
                        Carousel.goToSlide(state.currentSlide, false);
                    }
                });
            });

            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['lang', 'dir']
            });
        },

        /**
         * Update section for new language
         */
        updateSection() {
            // Update header texts
            this.updateHeaderTexts();
            
            // Re-render carousel cards
            Carousel.renderCards();
            Carousel.createPagination();
            Carousel.goToSlide(state.currentSlide, false);
            Carousel.observeCards();
        },

        /**
         * Update header texts
         */
        updateHeaderTexts() {
            const textsToUpdate = [
                { selector: '.bestseller__subtitle', key: 'bestseller.subtitle', hasIcon: true },
                { selector: '.bestseller__title', key: 'bestseller.title' },
                { selector: '.bestseller__description', key: 'bestseller.description' },
                { selector: '.bestseller__view-all', key: 'bestseller.viewAll', hasIcon: true }
            ];

            textsToUpdate.forEach(({ selector, key, hasIcon }) => {
                const element = document.querySelector(selector);
                if (element) {
                    if (hasIcon) {
                        const icon = element.querySelector('svg');
                        const iconHTML = icon ? icon.outerHTML : '';
                        element.innerHTML = iconHTML + Utils.t(key);
                    } else {
                        element.textContent = Utils.t(key);
                    }
                }
            });

            // Update navigation aria labels
            if (elements.prevBtn) {
                elements.prevBtn.setAttribute('aria-label', Utils.t('bestseller.nav.prev'));
            }
            if (elements.nextBtn) {
                elements.nextBtn.setAttribute('aria-label', Utils.t('bestseller.nav.next'));
            }
        }
    };

    // ============================================
    // SCROLL ANIMATIONS
    // ============================================
    const ScrollAnimations = {
        /**
         * Initialize scroll-based animations
         */
        init() {
            if (!('IntersectionObserver' in window)) return;

            const options = {
                root: null,
                rootMargin: '0px 0px -100px 0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        observer.unobserve(entry.target);
                    }
                });
            }, options);

            // Observe section header
            const header = document.querySelector('.bestseller__header');
            if (header) {
                header.classList.add('animate-on-scroll');
                observer.observe(header);
            }
        }
    };

    // ============================================
    // ACCESSIBILITY ENHANCEMENTS
    // ============================================
    const Accessibility = {
        /**
         * Initialize accessibility features
         */
        init() {
            this.setupKeyboardNavigation();
            this.setupScreenReaderAnnouncements();
        },

        /**
         * Setup keyboard navigation
         */
        setupKeyboardNavigation() {
            if (!elements.carousel) return;

            elements.carousel.setAttribute('tabindex', '0');
            elements.carousel.setAttribute('role', 'region');
            elements.carousel.setAttribute('aria-roledescription', state.currentLang === 'ar' ? 'معرض المنتجات' : 'Product carousel');
        },

        /**
         * Setup screen reader announcements
         */
        setupScreenReaderAnnouncements() {
            // Create live region for announcements
            const liveRegion = document.createElement('div');
            liveRegion.setAttribute('aria-live', 'polite');
            liveRegion.setAttribute('aria-atomic', 'true');
            liveRegion.className = 'visually-hidden';
            liveRegion.id = 'bestseller-announcer';
            
            if (elements.section) {
                elements.section.appendChild(liveRegion);
            }
        },

        /**
         * Announce slide change to screen readers
         * @param {number} slideIndex - Current slide index
         */
        announceSlide(slideIndex) {
            const announcer = document.getElementById('bestseller-announcer');
            if (announcer) {
                const message = state.currentLang === 'ar'
                    ? `الشريحة ${slideIndex + 1} من ${Carousel.getMaxSlide() + 1}`
                    : `Slide ${slideIndex + 1} of ${Carousel.getMaxSlide() + 1}`;
                
                announcer.textContent = message;
            }
        }
    };

    // ============================================
    // INITIALIZATION
    // ============================================
    function init() {
        // Check if section exists
        if (!elements.section) {
            console.warn('Best Seller section not found');
            return;
        }

        // Initialize all modules
        Carousel.init();
        LanguageSync.init();
        ScrollAnimations.init();
        Accessibility.init();

        console.log('⭐ Best Seller Section initialized successfully!');
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Expose module for external access
    window.BestSellerSection = {
        Carousel,
        Cart,
        Wishlist,
        Toast,
        state,
        refresh: () => {
            Carousel.renderCards();
            Carousel.observeCards();
        }
    };

})();




/**
 * ============================================
 * OFFER SECTION MODULE
 * ============================================
 * 
 * This module handles all functionality for the Offer section including:
 * - Countdown timers (main and per-card)
 * - Add to cart functionality
 * - Copy promo code
 * - Newsletter subscription
 * - Scroll animations
 * - Language synchronization
 * 
 * @author Senior Front-End Engineer
 * @version 1.0.0
 */

(function() {
    'use strict';

    // ============================================
    // CONFIGURATION
    // ============================================
    const CONFIG = {
        // Main countdown end date (7 days from now for demo)
        mainOfferEndDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        
        // Flash sale duration in hours
        flashSaleHours: 6,
        
        // Update interval for countdowns (1 second)
        countdownInterval: 1000,
        
        // Urgent threshold (show urgency when less than this many hours)
        urgentThresholdHours: 2,
        
        // Animation duration
        animationDuration: 600
    };

    // ============================================
    // TRANSLATIONS
    // ============================================
    const translations = {
        ar: {
            'offers.badge': 'عروض حصرية',
            'offers.title': 'عروض لا تُفوَّت',
            'offers.description': 'استمتع بأفضل العروض والخصومات على تشكيلتنا المميزة من الجلابيات السودانية الأصيلة',
            'offers.discountLabel': 'خصم',
            'offers.limitedTime': 'عرض لفترة محدودة',
            'offers.bannerTitle': 'تخفيضات نهاية الموسم',
            'offers.bannerText': 'خصم يصل إلى 50% على جميع الجلابيات الرجالية والنسائية',
            'offers.days': 'يوم',
            'offers.hours': 'ساعة',
            'offers.minutes': 'دقيقة',
            'offers.seconds': 'ثانية',
            'offers.shopNow': 'تسوق الآن',
            'offers.claimed': 'تم الحجز',
            'offers.hurry': 'أسرع! الكمية محدودة',
            'offers.flashSale': 'تخفيض سريع',
            'offers.bogo': 'اشتر 1 واحصل على 1',
            'offers.freeShipping': 'شحن مجاني',
            'offers.bundleDeal': 'عرض الباقة',
            'offers.off': 'خصم',
            'offers.free': 'مجاناً',
            'offers.endsIn': 'ينتهي خلال:',
            'offers.addToCart': 'أضف للسلة',
            'offers.grabDeal': 'احصل على العرض',
            'offers.startShopping': 'ابدأ التسوق',
            'offers.getBundle': 'احصل على الباقة',
            'offers.remaining': 'المتبقي:',
            'offers.pieces': 'قطعة',
            'offers.forTwo': 'للقطعتين',
            'offers.validUntil': 'صالح حتى:',
            'offers.useCode': 'استخدم الكود:',
            'offers.feature1': 'توصيل سريع',
            'offers.feature2': 'تغليف فاخر',
            'offers.feature3': 'تتبع الشحنة',
            'offers.products': 'منتجات',
            'offers.normalPrice': 'السعر العادي:',
            'offers.bundlePrice': 'سعر الباقة:',
            'offers.youSave': 'توفير',
            'offers.expired': 'انتهى العرض',
            'offers.newsletter.title': 'احصل على خصم 15% على أول طلب',
            'offers.newsletter.subtitle': 'اشترك في نشرتنا البريدية لتصلك أحدث العروض',
            'offers.newsletter.placeholder': 'بريدك الإلكتروني',
            'offers.newsletter.subscribe': 'اشترك',
            'offers.newsletter.note': 'نحترم خصوصيتك. يمكنك إلغاء الاشتراك في أي وقت.',
            'offers.newsletter.success': 'شكراً لاشتراكك! تم إرسال كود الخصم إلى بريدك.',
            'offers.newsletter.error': 'حدث خطأ. يرجى المحاولة مرة أخرى.',
            'offers.codeCopied': 'تم نسخ الكود!',
            'offers.addedToCart': 'تمت إضافة العرض إلى السلة',
            'offers.card1.title': 'جلابية العيد الفاخرة',
            'offers.card2.title': 'جلابيات الأطفال',
            'offers.card2.subtitle': 'اشترِ جلابية واحصل على الثانية مجاناً',
            'offers.card3.title': 'شحن مجاني',
            'offers.card3.subtitle': 'على جميع الطلبات فوق 500 ج.س',
            'offers.card4.title': 'باقة العائلة',
            'offers.card4.subtitle': '3 جلابيات بسعر خاص'
        },
        en: {
            'offers.badge': 'Exclusive Offers',
            'offers.title': "Offers You Can't Miss",
            'offers.description': 'Enjoy the best offers and discounts on our exclusive collection of authentic Sudanese Jalabiyas',
            'offers.discountLabel': 'OFF',
            'offers.limitedTime': 'Limited Time Offer',
            'offers.bannerTitle': 'End of Season Sale',
            'offers.bannerText': 'Up to 50% off on all men and women Jalabiyas',
            'offers.days': 'Days',
            'offers.hours': 'Hours',
            'offers.minutes': 'Minutes',
            'offers.seconds': 'Seconds',
            'offers.shopNow': 'Shop Now',
            'offers.claimed': 'Claimed',
            'offers.hurry': 'Hurry! Limited quantity',
            'offers.flashSale': 'Flash Sale',
            'offers.bogo': 'Buy 1 Get 1',
            'offers.freeShipping': 'Free Shipping',
            'offers.bundleDeal': 'Bundle Deal',
            'offers.off': 'OFF',
            'offers.free': 'FREE',
            'offers.endsIn': 'Ends in:',
            'offers.addToCart': 'Add to Cart',
            'offers.grabDeal': 'Grab Deal',
            'offers.startShopping': 'Start Shopping',
            'offers.getBundle': 'Get Bundle',
            'offers.remaining': 'Remaining:',
            'offers.pieces': 'pieces',
            'offers.forTwo': 'for both',
            'offers.validUntil': 'Valid until:',
            'offers.useCode': 'Use code:',
            'offers.feature1': 'Fast Delivery',
            'offers.feature2': 'Premium Packaging',
            'offers.feature3': 'Track Shipment',
            'offers.products': 'Products',
            'offers.normalPrice': 'Normal Price:',
            'offers.bundlePrice': 'Bundle Price:',
            'offers.youSave': 'You Save',
            'offers.expired': 'Offer Expired',
            'offers.newsletter.title': 'Get 15% off your first order',
            'offers.newsletter.subtitle': 'Subscribe to our newsletter for latest offers',
            'offers.newsletter.placeholder': 'Your email address',
            'offers.newsletter.subscribe': 'Subscribe',
            'offers.newsletter.note': 'We respect your privacy. Unsubscribe anytime.',
            'offers.newsletter.success': 'Thanks for subscribing! Discount code sent to your email.',
            'offers.newsletter.error': 'Something went wrong. Please try again.',
            'offers.codeCopied': 'Code copied!',
            'offers.addedToCart': 'Offer added to cart',
            'offers.card1.title': 'Luxury Eid Jalabiya',
            'offers.card2.title': 'Kids Jalabiyas',
            'offers.card2.subtitle': 'Buy one jalabiya and get the second free',
            'offers.card3.title': 'Free Shipping',
            'offers.card3.subtitle': 'On all orders over 500 SDG',
            'offers.card4.title': 'Family Bundle',
            'offers.card4.subtitle': '3 Jalabiyas at a special price'
        }
    };

    // ============================================
    // STATE
    // ============================================
    const state = {
        currentLang: document.documentElement.lang || 'ar',
        countdownTimers: [],
        isVisible: false
    };

    // ============================================
    // DOM ELEMENTS
    // ============================================
    const elements = {
        section: document.getElementById('offers'),
        mainCountdown: document.getElementById('main-countdown'),
        claimedPercentage: document.getElementById('claimed-percentage'),
        newsletterForm: document.getElementById('newsletter-form'),
        offerCards: document.querySelectorAll('.offer-card'),
        header: document.querySelector('.offers__header'),
        mainBanner: document.getElementById('main-offer-banner'),
        newsletter: document.querySelector('.offers__newsletter')
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    const Utils = {
        /**
         * Get translated text
         * @param {string} key - Translation key
         * @returns {string} - Translated text
         */
        t(key) {
            return translations[state.currentLang]?.[key] || key;
        },

        /**
         * Format number with leading zero
         * @param {number} num - Number to format
         * @returns {string} - Formatted number
         */
        padZero(num) {
            return String(num).padStart(2, '0');
        },

        /**
         * Calculate time remaining
         * @param {Date} endDate - End date
         * @returns {Object} - Time remaining object
         */
        getTimeRemaining(endDate) {
            const total = endDate - new Date();
            
            if (total <= 0) {
                return { total: 0, days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
            }

            const seconds = Math.floor((total / 1000) % 60);
            const minutes = Math.floor((total / 1000 / 60) % 60);
            const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
            const days = Math.floor(total / (1000 * 60 * 60 * 24));

            return { total, days, hours, minutes, seconds, expired: false };
        },

        /**
         * Create end date from hours
         * @param {number} hours - Hours from now
         * @returns {Date} - End date
         */
        createEndDateFromHours(hours) {
            return new Date(Date.now() + hours * 60 * 60 * 1000);
        },

        /**
         * Debounce function
         * @param {Function} func - Function to debounce
         * @param {number} wait - Wait time in ms
         * @returns {Function} - Debounced function
         */
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        }
    };

    // ============================================
    // COUNTDOWN TIMER MODULE
    // ============================================
    const Countdown = {
        /**
         * Initialize all countdown timers
         */
        init() {
            this.initMainCountdown();
            this.initCardCountdowns();
        },

        /**
         * Initialize main countdown timer
         */
        initMainCountdown() {
            if (!elements.mainCountdown) return;

            const updateMainCountdown = () => {
                const time = Utils.getTimeRemaining(CONFIG.mainOfferEndDate);

                if (time.expired) {
                    this.handleExpired(elements.mainCountdown);
                    return;
                }

                // Update values
                this.updateCountdownElement(elements.mainCountdown, 'days', time.days);
                this.updateCountdownElement(elements.mainCountdown, 'hours', time.hours);
                this.updateCountdownElement(elements.mainCountdown, 'minutes', time.minutes);
                this.updateCountdownElement(elements.mainCountdown, 'seconds', time.seconds);

                // Add urgent class if less than threshold
                const totalHours = time.days * 24 + time.hours;
                if (totalHours < CONFIG.urgentThresholdHours) {
                    elements.mainCountdown.classList.add('urgent');
                }
            };

            // Initial update
            updateMainCountdown();

            // Set interval
            const timerId = setInterval(updateMainCountdown, CONFIG.countdownInterval);
            state.countdownTimers.push(timerId);
        },

        /**
         * Initialize card countdown timers
         */
        initCardCountdowns() {
            const cardCountdowns = document.querySelectorAll('.offer-card__countdown');

            cardCountdowns.forEach(countdown => {
                const hours = parseInt(countdown.dataset.endHours) || CONFIG.flashSaleHours;
                const endDate = Utils.createEndDateFromHours(hours);

                const updateCardCountdown = () => {
                    const time = Utils.getTimeRemaining(endDate);

                    if (time.expired) {
                        this.handleCardExpired(countdown);
                        return;
                    }

                    // Update values
                    const hoursEl = countdown.querySelector('[data-unit="hours"]');
                    const minutesEl = countdown.querySelector('[data-unit="minutes"]');
                    const secondsEl = countdown.querySelector('[data-unit="seconds"]');

                    if (hoursEl) hoursEl.textContent = Utils.padZero(time.hours);
                    if (minutesEl) minutesEl.textContent = Utils.padZero(time.minutes);
                    if (secondsEl) secondsEl.textContent = Utils.padZero(time.seconds);

                    // Add pulsing effect on last hour
                    if (time.hours === 0 && time.minutes < 60) {
                        countdown.classList.add('urgent');
                    }
                };

                // Initial update
                updateCardCountdown();

                // Set interval
                const timerId = setInterval(updateCardCountdown, CONFIG.countdownInterval);
                state.countdownTimers.push(timerId);
            });
        },

        /**
         * Update countdown element value with animation
         * @param {HTMLElement} container - Container element
         * @param {string} unit - Time unit (days, hours, minutes, seconds)
         * @param {number} value - New value
         */
        updateCountdownElement(container, unit, value) {
            const element = container.querySelector(`[data-unit="${unit}"]`);
            if (!element) return;

            const formattedValue = Utils.padZero(value);
            
            if (element.textContent !== formattedValue) {
                // Add animation class
                element.classList.add('updating');
                element.textContent = formattedValue;
                
                // Remove animation class after animation completes
                setTimeout(() => {
                    element.classList.remove('updating');
                }, 300);
            }
        },

        /**
         * Handle expired main countdown
         * @param {HTMLElement} countdown - Countdown element
         */
        handleExpired(countdown) {
            countdown.innerHTML = `
                <div class="offers__countdown-expired">
                    <span>${Utils.t('offers.expired')}</span>
                </div>
            `;
        },

        /**
         * Handle expired card countdown
         * @param {HTMLElement} countdown - Countdown element
         */
        handleCardExpired(countdown) {
            const card = countdown.closest('.offer-card');
            if (card) {
                card.classList.add('offer-card--expired');
                const btn = card.querySelector('.offer-card__btn');
                if (btn) {
                    btn.disabled = true;
                    btn.textContent = Utils.t('offers.expired');
                }
            }
        },

        /**
         * Clear all countdown timers
         */
        clearAll() {
            state.countdownTimers.forEach(timerId => {
                clearInterval(timerId);
            });
            state.countdownTimers = [];
        }
    };

    // ============================================
    // CART MODULE
    // ============================================
    const Cart = {
        /**
         * Add offer to cart
         * @param {number} productId - Product ID
         * @param {HTMLElement} button - Button element
         */
        addToCart(productId, button) {
            // Prevent double clicks
            if (button.classList.contains('loading') || button.classList.contains('added')) {
                return;
            }

            // Add loading state
            button.classList.add('loading');
            const originalText = button.textContent;

            // Simulate API call
            setTimeout(() => {
                // Get existing cart
                let cart = JSON.parse(localStorage.getItem('cart') || '[]');
                
                // Add item
                const existingItem = cart.find(item => item.id === productId);
                if (existingItem) {
                    existingItem.quantity++;
                } else {
                    cart.push({ id: productId, quantity: 1, type: 'offer' });
                }

                // Save cart
                localStorage.setItem('cart', JSON.stringify(cart));

                // Update button state
                button.classList.remove('loading');
                button.classList.add('added');
                button.innerHTML = `<span>✓ ${Utils.t('offers.addedToCart')}</span>`;

                // Update header cart
                this.updateHeaderCart(cart);

                // Show toast
                Toast.show(Utils.t('offers.addedToCart'), 'success');

                // Reset button after delay
                setTimeout(() => {
                    button.classList.remove('added');
                    button.innerHTML = `<span>${originalText}</span>`;
                }, 2500);
            }, 800);
        },

        /**
         * Update header cart count
         * @param {Array} cart - Cart array
         */
        updateHeaderCart(cart) {
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            const cartCount = document.getElementById('cart-count');
            
            if (cartCount) {
                cartCount.textContent = totalItems;
                cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
                
                // Animate
                cartCount.style.animation = 'none';
                cartCount.offsetHeight;
                cartCount.style.animation = 'cartBadgePop 0.3s ease';
            }

            // Sync with other modules
            if (window.SudaneseJalabiyasShop?.Cart) {
                window.SudaneseJalabiyasShop.Cart.updateCount(totalItems);
            }
        }
    };

    // ============================================
    // PROMO CODE MODULE
    // ============================================
    const PromoCode = {
        /**
         * Copy promo code to clipboard
         * @param {HTMLElement} button - Copy button
         */
        async copy(button) {
            const codeElement = button.previousElementSibling;
            if (!codeElement) return;

            const code = codeElement.textContent.trim();

            try {
                await navigator.clipboard.writeText(code);
                
                // Visual feedback
                button.classList.add('copied');
                
                // Show toast
                Toast.show(Utils.t('offers.codeCopied'), 'success');

                // Reset after delay
                setTimeout(() => {
                    button.classList.remove('copied');
                }, 2000);
            } catch (err) {
                // Fallback for older browsers
                this.fallbackCopy(code, button);
            }
        },

        /**
         * Fallback copy method for older browsers
         * @param {string} text - Text to copy
         * @param {HTMLElement} button - Copy button
         */
        fallbackCopy(text, button) {
            const textarea = document.createElement('textarea');
            textarea.value = text;
            textarea.style.position = 'fixed';
            textarea.style.opacity = '0';
            document.body.appendChild(textarea);
            textarea.select();
            
            try {
                document.execCommand('copy');
                button.classList.add('copied');
                Toast.show(Utils.t('offers.codeCopied'), 'success');
                
                setTimeout(() => {
                    button.classList.remove('copied');
                }, 2000);
            } catch (err) {
                console.error('Failed to copy:', err);
            }
            
            document.body.removeChild(textarea);
        }
    };

    // ============================================
    // NEWSLETTER MODULE
    // ============================================
    const Newsletter = {
        /**
         * Initialize newsletter form
         */
        init() {
            if (!elements.newsletterForm) return;

            elements.newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit(e.target);
            });
        },

        /**
         * Handle form submission
         * @param {HTMLFormElement} form - Form element
         */
        handleSubmit(form) {
            const emailInput = form.querySelector('input[type="email"]');
            const submitBtn = form.querySelector('button[type="submit"]');
            
            if (!emailInput || !submitBtn) return;

            const email = emailInput.value.trim();
            
            // Validate email
            if (!this.validateEmail(email)) {
                this.showError(emailInput);
                return;
            }

            // Add loading state
            submitBtn.classList.add('loading');
            const originalHTML = submitBtn.innerHTML;

            // Simulate API call
            setTimeout(() => {
                // Store email (in real app, send to server)
                const subscribers = JSON.parse(localStorage.getItem('newsletter_subscribers') || '[]');
                
                if (!subscribers.includes(email)) {
                    subscribers.push(email);
                    localStorage.setItem('newsletter_subscribers', JSON.stringify(subscribers));
                }

                // Success state
                submitBtn.classList.remove('loading');
                submitBtn.classList.add('success');
                submitBtn.innerHTML = `<span>✓</span>`;

                // Show success message
                Toast.show(Utils.t('offers.newsletter.success'), 'success', 5000);

                // Clear form
                emailInput.value = '';

                // Reset button after delay
                setTimeout(() => {
                    submitBtn.classList.remove('success');
                    submitBtn.innerHTML = originalHTML;
                }, 3000);
            }, 1500);
        },

        /**
         * Validate email format
         * @param {string} email - Email to validate
         * @returns {boolean} - Is valid
         */
        validateEmail(email) {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(email);
        },

        /**
         * Show error state on input
         * @param {HTMLInputElement} input - Input element
         */
        showError(input) {
            input.classList.add('error');
            input.focus();

            // Remove error class on input
            const removeError = () => {
                input.classList.remove('error');
                input.removeEventListener('input', removeError);
            };
            input.addEventListener('input', removeError);

            Toast.show(Utils.t('offers.newsletter.error'), 'error');
        }
    };

    // ============================================
    // TOAST MODULE
    // ============================================
    const Toast = {
        /**
         * Show toast notification
         * @param {string} message - Message to show
         * @param {string} type - Toast type (success, error, warning, info)
         * @param {number} duration - Duration in ms
         */
        show(message, type = 'info', duration = 3000) {
            let container = document.getElementById('toast-container');
            
            if (!container) {
                container = document.createElement('div');
                container.id = 'toast-container';
                container.className = 'toast-container';
                container.setAttribute('aria-live', 'polite');
                document.body.appendChild(container);
            }

            const toast = document.createElement('div');
            toast.className = `toast toast--${type}`;
            toast.setAttribute('role', 'alert');

            toast.innerHTML = `
                ${this.getIcon(type)}
                <span class="toast__message">${message}</span>
                <button type="button" class="toast__close" aria-label="Close">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
            `;

            toast.querySelector('.toast__close').addEventListener('click', () => {
                this.hide(toast);
            });

            container.appendChild(toast);

            setTimeout(() => this.hide(toast), duration);
        },

        /**
         * Hide toast
         * @param {HTMLElement} toast - Toast element
         */
        hide(toast) {
            if (!toast || !toast.parentNode) return;
            toast.classList.add('hiding');
            setTimeout(() => toast.remove(), 300);
        },

        /**
         * Get icon for toast type
         * @param {string} type - Toast type
         * @returns {string} - SVG icon HTML
         */
        getIcon(type) {
            const icons = {
                success: `<svg class="toast__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>`,
                error: `<svg class="toast__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/></svg>`,
                warning: `<svg class="toast__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/></svg>`,
                info: `<svg class="toast__icon" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>`
            };
            return icons[type] || icons.info;
        }
    };

    // ============================================
    // CLAIMED PROGRESS MODULE
    // ============================================
    const ClaimedProgress = {
        /**
         * Initialize claimed progress animation
         */
        init() {
            if (!elements.claimedPercentage) return;

            // Simulate real-time updates
            this.startSimulation();
        },

        /**
         * Start progress simulation
         */
        startSimulation() {
            // Get initial value
            let currentValue = parseInt(elements.claimedPercentage.textContent) || 78;
            
            // Periodically increase (simulating real purchases)
            setInterval(() => {
                if (currentValue < 95 && Math.random() > 0.7) {
                    currentValue++;
                    this.updateProgress(currentValue);
                }
            }, 30000); // Every 30 seconds
        },

        /**
         * Update progress bar
         * @param {number} value - New percentage value
         */
        updateProgress(value) {
            elements.claimedPercentage.textContent = `${value}%`;
            
            const progressBar = document.querySelector('.offers__claimed-progress');
            if (progressBar) {
                progressBar.style.width = `${value}%`;
            }
        }
    };

    // ============================================
    // SCROLL ANIMATIONS MODULE
    // ============================================
    const ScrollAnimations = {
        /**
         * Initialize scroll-based animations
         */
        init() {
            if (!('IntersectionObserver' in window)) {
                // Fallback: show all elements
                this.showAll();
                return;
            }

            const options = {
                root: null,
                rootMargin: '0px 0px -50px 0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        observer.unobserve(entry.target);
                    }
                });
            }, options);

            // Observe elements
            const elementsToAnimate = [
                elements.header,
                elements.mainBanner,
                ...elements.offerCards,
                elements.newsletter
            ].filter(Boolean);

            elementsToAnimate.forEach(el => {
                el.classList.add('animate-on-scroll');
                observer.observe(el);
            });
        },

        /**
         * Show all elements (fallback)
         */
        showAll() {
            [
                elements.header,
                elements.mainBanner,
                ...elements.offerCards,
                elements.newsletter
            ].filter(Boolean).forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
        }
    };

    // ============================================
    // LANGUAGE SYNC MODULE
    // ============================================
    const LanguageSync = {
        /**
         * Initialize language synchronization
         */
        init() {
            this.watchLanguage();
        },

        /**
         * Watch for language changes
         */
        watchLanguage() {
            const observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.attributeName === 'lang') {
                        const newLang = document.documentElement.lang;
                        if (newLang !== state.currentLang) {
                            state.currentLang = newLang;
                            this.updateSection();
                        }
                    }
                });
            });

            observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['lang']
            });
        },

        /**
         * Update section for new language
         */
        updateSection() {
            // Update all translatable elements
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[state.currentLang]?.[key]) {
                    el.textContent = translations[state.currentLang][key];
                }
            });

            // Update placeholders
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (translations[state.currentLang]?.[key]) {
                    el.placeholder = translations[state.currentLang][key];
                }
            });
        }
    };

    // ============================================
    // EVENT HANDLERS
    // ============================================
    const EventHandlers = {
        /**
         * Initialize event handlers
         */
        init() {
            // Event delegation for offer cards
            if (elements.section) {
                elements.section.addEventListener('click', (e) => {
                    const target = e.target.closest('[data-action]');
                    if (!target) return;

                    const action = target.getAttribute('data-action');

                    switch (action) {
                        case 'add-to-cart':
                            e.preventDefault();
                            const productId = parseInt(target.getAttribute('data-product-id'));
                            Cart.addToCart(productId, target);
                            break;
                        
                        case 'copy-code':
                            e.preventDefault();
                            PromoCode.copy(target);
                            break;
                    }
                });
            }

            // Handle visibility change (pause/resume countdowns)
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible') {
                    // Reinitialize countdowns when page becomes visible
                    Countdown.clearAll();
                    Countdown.init();
                }
            });
        }
    };

    // ============================================
    // ACCESSIBILITY
    // ============================================
    const Accessibility = {
        /**
         * Initialize accessibility features
         */
        init() {
            // Make countdown timer accessible
            if (elements.mainCountdown) {
                elements.mainCountdown.setAttribute('role', 'timer');
                elements.mainCountdown.setAttribute('aria-live', 'polite');
                elements.mainCountdown.setAttribute('aria-atomic', 'true');
            }

            // Ensure all interactive elements are keyboard accessible
            elements.offerCards.forEach(card => {
                const buttons = card.querySelectorAll('button, a');
                buttons.forEach(btn => {
                    if (!btn.getAttribute('tabindex')) {
                        btn.setAttribute('tabindex', '0');
                    }
                });
            });
        }
    };

    // ============================================
    // INITIALIZATION
    // ============================================
    function init() {
        if (!elements.section) {
            console.warn('Offer section not found');
            return;
        }

        // Initialize all modules
        Countdown.init();
        Newsletter.init();
        ClaimedProgress.init();
        ScrollAnimations.init();
        LanguageSync.init();
        EventHandlers.init();
        Accessibility.init();

        console.log('🎁 Offer Section initialized successfully!');
    }

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    // Cleanup on page unload
    window.addEventListener('beforeunload', () => {
        Countdown.clearAll();
    });

    // Expose module for external access
    window.OfferSection = {
        Countdown,
        Cart,
        PromoCode,
        Newsletter,
        Toast,
        state,
        refresh: () => {
            Countdown.clearAll();
            Countdown.init();
        }
    };

})();



/**
 * ============================================
 * FEATURES SECTION MODULE
 * ============================================
 * 
 * This module handles all functionality for the Features section including:
 * - Scroll-triggered animations
 * - Counter animations for statistics
 * - Intersection Observer for lazy loading effects
 * - Language synchronization
 */

(function() {
    'use strict';

    // ============================================
    // TRANSLATIONS
    // ============================================
    const translations = {
        ar: {
            'features.subtitle': 'لماذا تختارنا',
            'features.title': 'مميزات تجعلنا الخيار الأفضل',
            'features.description': 'نلتزم بتقديم أفضل تجربة تسوق لعملائنا الكرام من خلال خدمات متميزة ومنتجات عالية الجودة',
            
            'features.quality.title': 'جودة عالية',
            'features.quality.text': 'نختار أجود أنواع الأقمشة والخامات لضمان منتجات تدوم طويلاً وتحافظ على رونقها',
            'features.quality.badge': '100% قطن طبيعي',
            
            'features.delivery.title': 'توصيل سريع',
            'features.delivery.text': 'نوصل طلبك إلى باب منزلك خلال 24-48 ساعة',
            'features.delivery.badge': 'توصيل مجاني +500',
            
            'features.payment.title': 'دفع آمن',
            'features.payment.text': 'نوفر طرق دفع متعددة وآمنة تشمل الدفع عند الاستلام والتحويل البنكي والمحافظ الإلكترونية',
            'features.payment.badge': 'دفع عند الاستلام',
            
            'features.returns.title': 'استرجاع سهل',
            'features.returns.text': 'سياسة استرجاع مرنة خلال 14 يوماً من الشراء مع استرداد كامل المبلغ دون أي تعقيدات',
            'features.returns.badge': '14 يوم ضمان',
            
            'features.support.title': 'دعم متواصل',
            'features.support.text': 'فريق خدمة العملاء متاح على مدار الساعة للإجابة على استفساراتكم ومساعدتكم',
            'features.support.badge': '24/7 متاح',
            
            'features.authentic.title': 'منتجات أصيلة',
            'features.authentic.text': 'تصاميم سودانية أصيلة تجمع بين التراث العريق والأناقة العصرية بلمسات فنية مميزة',
            'features.authentic.badge': 'صناعة محلية',
            
            'features.stats.customers': 'عميل سعيد',
            'features.stats.products': 'منتج متنوع',
            'features.stats.orders': 'طلب مكتمل',
            'features.stats.rating': 'تقييم العملاء',
            
            'features.trust.secure': 'تسوق آمن %100',
            'features.trust.payment': 'طرق دفع متعددة',
            'features.trust.guarantee': 'ضمان استرداد المال',
            'features.trust.local': 'منتجات ممتازة'
        },
        en: {
            'features.subtitle': 'Why Choose Us',
            'features.title': 'Features That Make Us the Best Choice',
            'features.description': 'We are committed to providing the best shopping experience for our valued customers through excellent services and high-quality products',
            
            'features.quality.title': 'High Quality',
            'features.quality.text': 'We select the finest fabrics and materials to ensure long-lasting products that maintain their elegance',
            'features.quality.badge': '100% Natural Cotton',
            
            'features.delivery.title': 'Fast Delivery',
            'features.delivery.text': 'We deliver to your doorstep within 24-48 hours in Khartoum and 3-5 days for other states',
            'features.delivery.badge': 'Free Shipping 500+',
            
            'features.payment.title': 'Secure Payment',
            'features.payment.text': 'We offer multiple secure payment methods including cash on delivery, bank transfer, and e-wallets',
            'features.payment.badge': 'Cash on Delivery',
            
            'features.returns.title': 'Easy Returns',
            'features.returns.text': 'Flexible return policy within 14 days of purchase with full refund without any complications',
            'features.returns.badge': '14 Day Guarantee',
            
            'features.support.title': 'Continuous Support',
            'features.support.text': 'Our customer service team is available around the clock to answer your inquiries and assist you',
            'features.support.badge': '24/7 Available',
            
            'features.authentic.title': 'Authentic Products',
            'features.authentic.text': 'Authentic Sudanese designs that combine rich heritage with modern elegance and distinctive artistic touches',
            'features.authentic.badge': 'Local Made',
            
            'features.stats.customers': 'Happy Customers',
            'features.stats.products': 'Diverse Products',
            'features.stats.orders': 'Completed Orders',
            'features.stats.rating': 'Customer Rating',
            
            'features.trust.secure': '100% Secure Shopping',
            'features.trust.payment': 'Multiple Payment Methods',
            'features.trust.guarantee': 'Money Back Guarantee',
            'features.trust.local': 'Authentic Sudanese Product'
        }
    };

    // ============================================
    // STATE
    // ============================================
    const state = {
        currentLang: document.documentElement.lang || 'ar',
        countersAnimated: false,
        observerInitialized: false
    };

    // ============================================
    // DOM ELEMENTS
    // ============================================
    const elements = {
        section: document.getElementById('features'),
        featureCards: document.querySelectorAll('.feature-card'),
        statsSection: document.querySelector('.features__stats'),
        statValues: document.querySelectorAll('.features__stat-value'),
        trustSection: document.querySelector('.features__trust'),
        header: document.querySelector('.features__header')
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    const Utils = {
        /**
         * Get translated text
         * @param {string} key - Translation key
         * @returns {string} - Translated text
         */
        t(key) {
            return translations[state.currentLang]?.[key] || key;
        },

        /**
         * Format number with locale
         * @param {number} num - Number to format
         * @returns {string} - Formatted number
         */
        formatNumber(num) {
            return num.toLocaleString(state.currentLang === 'ar' ? 'ar-SD' : 'en-US');
        },

        /**
         * Debounce function
         * @param {Function} func - Function to debounce
         * @param {number} wait - Wait time in ms
         * @returns {Function} - Debounced function
         */
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        /**
         * Easing function for smooth animations
         * @param {number} t - Current time
         * @param {number} b - Start value
         * @param {number} c - Change in value
         * @param {number} d - Duration
         * @returns {number} - Eased value
         */
        easeOutQuart(t, b, c, d) {
            t /= d;
            t--;
            return -c * (t * t * t * t - 1) + b;
        }
    };

    // ============================================
    // COUNTER ANIMATION MODULE
    // ============================================
    const CounterAnimation = {
        /**
         * Initialize counter animations
         */
        init() {
            if (!elements.statsSection || state.countersAnimated) return;

            // Set up Intersection Observer for stats section
            this.observeStats();
        },

        /**
         * Observe stats section for visibility
         */
        observeStats() {
            if (!('IntersectionObserver' in window)) {
                // Fallback: animate immediately
                this.animateAllCounters();
                return;
            }

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting && !state.countersAnimated) {
                        state.countersAnimated = true;
                        elements.statsSection.classList.add('in-view');
                        this.animateAllCounters();
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                root: null,
                rootMargin: '0px',
                threshold: 0.3
            });

            observer.observe(elements.statsSection);
        },

        /**
         * Animate all counter elements
         */
        animateAllCounters() {
            elements.statValues.forEach((element, index) => {
                // Stagger the animations
                setTimeout(() => {
                    this.animateCounter(element);
                }, index * 150);
            });
        },

        /**
         * Animate a single counter
         * @param {HTMLElement} element - Counter element
         */
        animateCounter(element) {
            const target = parseFloat(element.dataset.target) || 0;
            const suffix = element.dataset.suffix || '';
            const isDecimal = element.dataset.decimal === 'true';
            const duration = 2000; // 2 seconds
            const startTime = performance.now();
            const startValue = 0;

            const updateCounter = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                
                // Use easing function for smooth animation
                const easedProgress = Utils.easeOutQuart(progress, 0, 1, 1);
                const currentValue = startValue + (target - startValue) * easedProgress;

                // Format the value
                let displayValue;
                if (isDecimal) {
                    displayValue = currentValue.toFixed(1);
                } else {
                    displayValue = Math.floor(currentValue);
                    // Format with locale for large numbers
                    if (displayValue >= 1000) {
                        displayValue = Utils.formatNumber(displayValue);
                    }
                }

                element.textContent = displayValue + suffix;
                element.classList.add('counting');

                // Continue animation if not complete
                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    element.classList.remove('counting');
                    // Ensure final value is exact
                    if (isDecimal) {
                        element.textContent = target.toFixed(1) + suffix;
                    } else {
                        element.textContent = Utils.formatNumber(target) + suffix;
                    }
                }
            };

            requestAnimationFrame(updateCounter);
        }
    };

    // ============================================
    // SCROLL ANIMATIONS MODULE
    // ============================================
    const ScrollAnimations = {
        /**
         * Initialize scroll-triggered animations
         */
        init() {
            if (state.observerInitialized) return;
            state.observerInitialized = true;

            if (!('IntersectionObserver' in window)) {
                this.showAllElements();
                return;
            }

            const options = {
                root: null,
                rootMargin: '0px 0px -50px 0px',
                threshold: 0.1
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        observer.unobserve(entry.target);
                    }
                });
            }, options);

            // Observe feature cards
            elements.featureCards.forEach(card => {
                observer.observe(card);
            });

            // Observe trust section
            if (elements.trustSection) {
                observer.observe(elements.trustSection);
            }

            // Observe header
            if (elements.header) {
                this.animateHeader();
            }
        },

        /**
         * Animate header on load
         */
        animateHeader() {
            const header = elements.header;
            if (!header) return;

            // Check if header is already in view
            const rect = header.getBoundingClientRect();
            const isInView = rect.top < window.innerHeight && rect.bottom > 0;

            if (isInView) {
                header.style.opacity = '1';
                header.style.transform = 'translateY(0)';
            } else {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            header.style.opacity = '1';
                            header.style.transform = 'translateY(0)';
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.1 });

                observer.observe(header);
            }
        },

        /**
         * Show all elements (fallback for no IntersectionObserver)
         */
        showAllElements() {
            elements.featureCards.forEach(card => {
                card.style.opacity = '1';
                card.style.transform = 'none';
            });

            if (elements.statsSection) {
                elements.statsSection.style.opacity = '1';
                elements.statsSection.style.transform = 'none';
            }

            if (elements.trustSection) {
                elements.trustSection.style.opacity = '1';
                elements.trustSection.style.transform = 'none';
            }

            // Animate counters immediately
            CounterAnimation.animateAllCounters();
        }
    };

    // ============================================
    // HOVER EFFECTS MODULE
    // ============================================
    const HoverEffects = {
        /**
         * Initialize hover effects
         */
        init() {
            this.setupCardHover();
            this.setupTrustBadgeHover();
        },

                /**
         * Set up feature card hover effects
         */
                setupCardHover() {
                    elements.featureCards.forEach(card => {
                        card.addEventListener('mouseenter', (e) => {
                            this.handleCardEnter(e.currentTarget);
                        });
        
                        card.addEventListener('mouseleave', (e) => {
                            this.handleCardLeave(e.currentTarget);
                        });
        
                        // Add keyboard focus support
                        card.addEventListener('focus', (e) => {
                            this.handleCardEnter(e.currentTarget);
                        }, true);
        
                        card.addEventListener('blur', (e) => {
                            this.handleCardLeave(e.currentTarget);
                        }, true);
                    });
                },
        
                /**
                 * Handle card mouse enter
                 * @param {HTMLElement} card - Card element
                 */
                handleCardEnter(card) {
                    // Add active class for additional styling
                    card.classList.add('is-hovered');
        
                    // Animate icon
                    const iconBg = card.querySelector('.feature-card__icon-bg');
                    if (iconBg) {
                        iconBg.style.transform = 'rotate(45deg) scale(1.1)';
                    }
                },
        
                /**
                 * Handle card mouse leave
                 * @param {HTMLElement} card - Card element
                 */
                handleCardLeave(card) {
                    card.classList.remove('is-hovered');
        
                    const iconBg = card.querySelector('.feature-card__icon-bg');
                    if (iconBg) {
                        iconBg.style.transform = 'rotate(45deg) scale(1)';
                    }
                },
        
                /**
                 * Set up trust badge hover effects
                 */
                setupTrustBadgeHover() {
                    const trustItems = document.querySelectorAll('.features__trust-item');
                    
                    trustItems.forEach(item => {
                        item.addEventListener('mouseenter', () => {
                            item.classList.add('is-hovered');
                        });
        
                        item.addEventListener('mouseleave', () => {
                            item.classList.remove('is-hovered');
                        });
                    });
                }
            };
        
            // ============================================
            // PARALLAX EFFECTS MODULE
            // ============================================
            const ParallaxEffects = {
                /**
                 * Initialize parallax effects
                 */
                init() {
                    // Only enable on desktop and if reduced motion is not preferred
                    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
                        return;
                    }
        
                    if (window.innerWidth < 768) {
                        return;
                    }
        
                    this.setupParallax();
                },
        
                /**
                 * Set up parallax scroll effects
                 */
                setupParallax() {
                    const decorationCircles = document.querySelectorAll('.features__decoration-circle');
                    
                    if (decorationCircles.length === 0) return;
        
                    let ticking = false;
        
                    const updateParallax = () => {
                        if (!elements.section) return;
        
                        const rect = elements.section.getBoundingClientRect();
                        const scrollProgress = -rect.top / (rect.height + window.innerHeight);
                        
                        // Only apply effect when section is in view
                        if (rect.top < window.innerHeight && rect.bottom > 0) {
                            decorationCircles.forEach((circle, index) => {
                                const speed = (index + 1) * 30;
                                const yOffset = scrollProgress * speed;
                                circle.style.transform = `translate(0, ${yOffset}px) scale(${1 + scrollProgress * 0.1})`;
                            });
                        }
        
                        ticking = false;
                    };
        
                    window.addEventListener('scroll', () => {
                        if (!ticking) {
                            requestAnimationFrame(updateParallax);
                            ticking = true;
                        }
                    }, { passive: true });
                }
            };
        
            // ============================================
            // LANGUAGE SYNC MODULE
            // ============================================
            const LanguageSync = {
                /**
                 * Initialize language synchronization
                 */
                init() {
                    this.watchLanguage();
                },
        
                /**
                 * Watch for language changes
                 */
                watchLanguage() {
                    const observer = new MutationObserver((mutations) => {
                        mutations.forEach((mutation) => {
                            if (mutation.attributeName === 'lang') {
                                const newLang = document.documentElement.lang;
                                if (newLang !== state.currentLang) {
                                    state.currentLang = newLang;
                                    this.updateSection();
                                }
                            }
                        });
                    });
        
                    observer.observe(document.documentElement, {
                        attributes: true,
                        attributeFilter: ['lang']
                    });
                },
        
                /**
                 * Update section content for new language
                 */
                updateSection() {
                    // Update all elements with data-i18n attribute
                    const translatableElements = elements.section?.querySelectorAll('[data-i18n]');
                    
                    translatableElements?.forEach(element => {
                        const key = element.getAttribute('data-i18n');
                        const translation = Utils.t(key);
                        
                        if (translation && translation !== key) {
                            // Check if element contains an SVG that should be preserved
                            const svg = element.querySelector('svg');
                            if (svg) {
                                const svgHTML = svg.outerHTML;
                                element.innerHTML = svgHTML + ' ' + translation;
                            } else {
                                element.textContent = translation;
                            }
                        }
                    });
        
                    // Re-format stat values with new locale
                    elements.statValues.forEach(element => {
                        const target = parseFloat(element.dataset.target) || 0;
                        const suffix = element.dataset.suffix || '';
                        const isDecimal = element.dataset.decimal === 'true';
        
                        if (state.countersAnimated) {
                            if (isDecimal) {
                                element.textContent = target.toFixed(1) + suffix;
                            } else {
                                element.textContent = Utils.formatNumber(target) + suffix;
                            }
                        }
                    });
                }
            };
        
            // ============================================
            // ACCESSIBILITY MODULE
            // ============================================
            const Accessibility = {
                /**
                 * Initialize accessibility features
                 */
                init() {
                    this.setupKeyboardNavigation();
                    this.setupReducedMotion();
                    this.addAriaLabels();
                },
        
                /**
                 * Set up keyboard navigation for feature cards
                 */
                setupKeyboardNavigation() {
                    elements.featureCards.forEach((card, index) => {
                        // Make cards focusable
                        card.setAttribute('tabindex', '0');
                        card.setAttribute('role', 'article');
        
                        // Handle keyboard events
                        card.addEventListener('keydown', (e) => {
                            this.handleCardKeydown(e, index);
                        });
                    });
                },
        
                /**
                 * Handle keyboard events on cards
                 * @param {KeyboardEvent} e - Keyboard event
                 * @param {number} currentIndex - Current card index
                 */
                handleCardKeydown(e, currentIndex) {
                    const cards = Array.from(elements.featureCards);
                    let targetIndex = currentIndex;
        
                    switch (e.key) {
                        case 'ArrowRight':
                            targetIndex = document.documentElement.dir === 'rtl' 
                                ? currentIndex - 1 
                                : currentIndex + 1;
                            break;
                        case 'ArrowLeft':
                            targetIndex = document.documentElement.dir === 'rtl' 
                                ? currentIndex + 1 
                                : currentIndex - 1;
                            break;
                        case 'ArrowDown':
                            // Move to next row (assuming 3 columns on desktop)
                            targetIndex = currentIndex + 3;
                            break;
                        case 'ArrowUp':
                            targetIndex = currentIndex - 3;
                            break;
                        case 'Home':
                            targetIndex = 0;
                            break;
                        case 'End':
                            targetIndex = cards.length - 1;
                            break;
                        default:
                            return;
                    }
        
                    // Clamp index to valid range
                    targetIndex = Math.max(0, Math.min(targetIndex, cards.length - 1));
        
                    if (targetIndex !== currentIndex) {
                        e.preventDefault();
                        cards[targetIndex].focus();
                    }
                },
        
                /**
                 * Set up reduced motion support
                 */
                setupReducedMotion() {
                    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        
                    const handleReducedMotion = (e) => {
                        if (e.matches) {
                            // Disable animations
                            document.documentElement.style.setProperty('--transition-base', '0ms');
                            document.documentElement.style.setProperty('--transition-slow', '0ms');
                            
                            // Show all elements immediately
                            ScrollAnimations.showAllElements();
                        } else {
                            // Re-enable animations
                            document.documentElement.style.setProperty('--transition-base', '250ms');
                            document.documentElement.style.setProperty('--transition-slow', '350ms');
                        }
                    };
        
                    handleReducedMotion(mediaQuery);
                    mediaQuery.addEventListener('change', handleReducedMotion);
                },
        
                /**
                 * Add ARIA labels for better accessibility
                 */
                addAriaLabels() {
                    // Add label to stats section
                    if (elements.statsSection) {
                        elements.statsSection.setAttribute('role', 'region');
                        elements.statsSection.setAttribute('aria-label', 
                            state.currentLang === 'ar' ? 'إحصائيات المتجر' : 'Store Statistics'
                        );
                    }
        
                    // Add label to trust badges
                    if (elements.trustSection) {
                        elements.trustSection.setAttribute('role', 'region');
                        elements.trustSection.setAttribute('aria-label',
                            state.currentLang === 'ar' ? 'شارات الثقة' : 'Trust Badges'
                        );
                    }
        
                    // Add labels to individual stats
                    document.querySelectorAll('.features__stat').forEach(stat => {
                        const label = stat.querySelector('.features__stat-label');
                        const value = stat.querySelector('.features__stat-value');
                        
                        if (label && value) {
                            stat.setAttribute('role', 'figure');
                            stat.setAttribute('aria-label', `${label.textContent}: ${value.textContent}`);
                        }
                    });
                }
            };
        
            // ============================================
            // PERFORMANCE OPTIMIZATION MODULE
            // ============================================
            const Performance = {
                /**
                 * Initialize performance optimizations
                 */
                init() {
                    this.lazyLoadIcons();
                    this.optimizeAnimations();
                },
        
                /**
                 * Lazy load SVG icons (if using external source)
                 */
                lazyLoadIcons() {
                    // Icons are inline SVGs, no lazy loading needed
                    // This method is a placeholder for future icon loading optimization
                },
        
                /**
                 * Optimize animations based on device capabilities
                 */
                optimizeAnimations() {
                    // Check if device supports smooth animations
                    const supportsAnimation = CSS.supports('animation', 'name 1s');
                    
                    if (!supportsAnimation) {
                        // Fallback for older browsers
                        elements.featureCards.forEach(card => {
                            card.style.opacity = '1';
                            card.style.transform = 'none';
                        });
                    }
        
                    // Reduce animation complexity on lower-end devices
                    if (this.isLowEndDevice()) {
                        document.documentElement.classList.add('reduce-animations');
                    }
                },
        
                /**
                 * Detect if device is low-end
                 * @returns {boolean} - True if low-end device
                 */
                isLowEndDevice() {
                    // Check for low memory
                    if (navigator.deviceMemory && navigator.deviceMemory < 4) {
                        return true;
                    }
        
                    // Check for low CPU cores
                    if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
                        return true;
                    }
        
                    return false;
                }
            };
        
            // ============================================
            // DYNAMIC CONTENT MODULE
            // ============================================
            const DynamicContent = {
                /**
                 * Initialize dynamic content features
                 */
                init() {
                    this.updateStatsInRealtime();
                },
        
                /**
                 * Simulate real-time stat updates (for demo purposes)
                 */
                updateStatsInRealtime() {
                    // This would normally connect to a real API
                    // For demo, we'll randomly increment customers occasionally
                    
                    const customersElement = document.querySelector('[data-stat="customers"] .features__stat-value');
                    if (!customersElement) return;
        
                    let currentValue = parseInt(customersElement.dataset.target) || 10000;
        
                    setInterval(() => {
                        // 10% chance to increment
                        if (Math.random() > 0.9) {
                            currentValue++;
                            customersElement.dataset.target = currentValue;
                            
                            if (state.countersAnimated) {
                                // Animate the increment
                                const suffix = customersElement.dataset.suffix || '';
                                customersElement.textContent = Utils.formatNumber(currentValue) + suffix;
                                
                                // Add pulse effect
                                customersElement.classList.add('counting');
                                setTimeout(() => {
                                    customersElement.classList.remove('counting');
                                }, 200);
                            }
                        }
                    }, 30000); // Check every 30 seconds
                }
            };
        
            // ============================================
            // TOOLTIP MODULE (Optional Enhancement)
            // ============================================
            const Tooltips = {
                /**
                 * Initialize tooltips for feature badges
                 */
                init() {
                    const badges = document.querySelectorAll('.feature-card__badge');
                    
                    badges.forEach(badge => {
                        this.createTooltip(badge);
                    });
                },
        
                /**
                 * Create tooltip for an element
                 * @param {HTMLElement} element - Element to add tooltip to
                 */
                createTooltip(element) {
                    // Get the parent card's title for context
                    const card = element.closest('.feature-card');
                    const title = card?.querySelector('.feature-card__title')?.textContent || '';
                    
                    element.setAttribute('title', title);
                    element.style.cursor = 'help';
                }
            };
        
            // ============================================
            // EVENT HANDLERS
            // ============================================
            const EventHandlers = {
                /**
                 * Initialize event handlers
                 */
                init() {
                    this.handleResize();
                    this.handleVisibilityChange();
                },
        
                /**
                 * Handle window resize
                 */
                handleResize() {
                    let resizeTimeout;
        
                    window.addEventListener('resize', () => {
                        clearTimeout(resizeTimeout);
                        resizeTimeout = setTimeout(() => {
                            // Recalculate layouts if needed
                            this.onResize();
                        }, 250);
                    }, { passive: true });
                },
        
                /**
                 * Callback for resize event
                 */
                onResize() {
                    // Re-initialize parallax based on new viewport
                    if (window.innerWidth >= 768) {
                        ParallaxEffects.init();
                    }
                },
        
                /**
                 * Handle page visibility changes
                 */
                handleVisibilityChange() {
                    document.addEventListener('visibilitychange', () => {
                        if (document.visibilityState === 'visible') {
                            // Resume any paused animations
                            this.resumeAnimations();
                        } else {
                            // Pause animations to save resources
                            this.pauseAnimations();
                        }
                    });
                },
        
                /**
                 * Resume paused animations
                 */
                resumeAnimations() {
                    elements.featureCards.forEach(card => {
                        card.style.animationPlayState = 'running';
                    });
                },
        
                /**
                 * Pause animations
                 */
                pauseAnimations() {
                    elements.featureCards.forEach(card => {
                        card.style.animationPlayState = 'paused';
                    });
                }
            };
        
            // ============================================
            // INITIALIZATION
            // ============================================
            function init() {
                // Check if section exists
                if (!elements.section) {
                    console.warn('Features section not found');
                    return;
                }
        
                // Initialize all modules
                ScrollAnimations.init();
                CounterAnimation.init();
                HoverEffects.init();
                ParallaxEffects.init();
                LanguageSync.init();
                Accessibility.init();
                Performance.init();
                DynamicContent.init();
                Tooltips.init();
                EventHandlers.init();
        
                console.log('✨ Features Section initialized successfully!');
            }
        
            // Run when DOM is ready
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', init);
            } else {
                init();
            }
        
            // Expose module for external access
            window.FeaturesSection = {
                state,
                CounterAnimation,
                ScrollAnimations,
                refresh: () => {
                    state.countersAnimated = false;
                    state.observerInitialized = false;
                    ScrollAnimations.init();
                    CounterAnimation.init();
                },
                updateLanguage: () => {
                    LanguageSync.updateSection();
                }
            };
        
})();



/**
 * ============================================
 * RATINGS & REVIEWS SECTION MODULE
 * ============================================
 * 
 * This module handles all functionality for the Reviews section including:
 * - Review data management and rendering
 * - Star ratings display
 * - Filtering and sorting
 * - Grid/Carousel view toggle
 * - Carousel navigation with touch/swipe support
 * - Image lightbox viewer
 * - Helpful votes
 * - Write review modal with validation
 * - Image uploads with drag & drop
 * - Scroll animations
 * - Language synchronization (AR/EN)
 * - Full accessibility support
 * 
 * @author Senior Front-End Engineer
 * @version 2.0.0
 */

(function() {
    'use strict';

    // ============================================
    // REVIEWS DATA
    // ============================================
    const reviewsData = [
        {
            id: 1,
            author: {
                name: { ar: 'أحمد محمد', en: 'Ahmed Mohamed' },
                avatar: 'https://i.pravatar.cc/100?img=11',
                verified: true
            },
            rating: 5,
            title: { 
                ar: 'جودة ممتازة وتوصيل سريع', 
                en: 'Excellent quality and fast delivery' 
            },
            content: {
                ar: 'تجربة رائعة مع المتجر! الجلابية وصلت في الوقت المحدد والجودة تفوق التوقعات. القماش ممتاز والتطريز دقيق جداً. أنصح الجميع بالشراء من هذا المتجر.',
                en: 'Amazing experience with the store! The jalabiya arrived on time and the quality exceeds expectations. The fabric is excellent and the embroidery is very precise. I recommend everyone to buy from this store.'
            },
            images: [
                'https://via.placeholder.com/200x200/2f3b8f/ffffff?text=Review+1',
                'https://via.placeholder.com/200x200/4a5aa8/ffffff?text=Review+2'
            ],
            product: {
                name: { ar: 'جلابية الأمير', en: 'Prince Jalabiya' },
                category: { ar: 'رجالي', en: 'Men' },
                image: 'https://via.placeholder.com/80x80/2f3b8f/ffffff?text=Product'
            },
            date: '2024-01-15',
            helpful: 124,
            isHelpful: false
        },
        {
            id: 2,
            author: {
                name: { ar: 'فاطمة علي', en: 'Fatima Ali' },
                avatar: 'https://i.pravatar.cc/100?img=5',
                verified: true
            },
            rating: 5,
            title: { 
                ar: 'أجمل جلابية اشتريتها', 
                en: 'The most beautiful jalabiya I bought' 
            },
            content: {
                ar: 'سعيدة جداً بهذه الجلابية! التصميم أنيق والخامة فاخرة. لبستها في مناسبة عائلية وحصلت على إعجاب الجميع. شكراً لكم على هذا المنتج الرائع.',
                en: 'Very happy with this jalabiya! The design is elegant and the material is luxurious. I wore it to a family event and everyone loved it. Thank you for this wonderful product.'
            },
            images: [],
            product: {
                name: { ar: 'جلابية السهرة', en: 'Evening Jalabiya' },
                category: { ar: 'نسائي', en: 'Women' },
                image: 'https://via.placeholder.com/80x80/4a5aa8/ffffff?text=Product'
            },
            date: '2024-01-12',
            helpful: 89,
            isHelpful: false
        },
        {
            id: 3,
            author: {
                name: { ar: 'محمود إبراهيم', en: 'Mahmoud Ibrahim' },
                avatar: null,
                verified: true
            },
            rating: 4,
            title: { 
                ar: 'منتج جيد مع بعض الملاحظات', 
                en: 'Good product with some notes' 
            },
            content: {
                ar: 'الجلابية جميلة والقماش ممتاز. فقط لاحظت أن المقاس أكبر قليلاً من المتوقع. أنصح بطلب مقاس أصغر. التوصيل كان سريعاً والتغليف ممتاز.',
                en: 'The jalabiya is beautiful and the fabric is excellent. I just noticed that the size is slightly larger than expected. I recommend ordering a smaller size. Delivery was fast and packaging was excellent.'
            },
            images: [
                'https://via.placeholder.com/200x200/232d6e/ffffff?text=Review+3'
            ],
            product: {
                name: { ar: 'جلابية كلاسيكية', en: 'Classic Jalabiya' },
                category: { ar: 'رجالي', en: 'Men' },
                image: 'https://via.placeholder.com/80x80/232d6e/ffffff?text=Product'
            },
            date: '2024-01-10',
            helpful: 56,
            isHelpful: false
        },
        {
            id: 4,
            author: {
                name: { ar: 'سارة أحمد', en: 'Sara Ahmed' },
                avatar: 'https://i.pravatar.cc/100?img=9',
                verified: true
            },
            rating: 5,
            title: { 
                ar: 'هدية مثالية', 
                en: 'Perfect gift' 
            },
            content: {
                ar: 'اشتريتها كهدية لوالدي وكان سعيداً جداً بها. الجودة عالية والتطريز رائع. خدمة العملاء كانت متعاونة جداً في اختيار المقاس المناسب.',
                en: 'I bought it as a gift for my father and he was very happy with it. High quality and wonderful embroidery. Customer service was very helpful in choosing the right size.'
            },
            images: [],
            product: {
                name: { ar: 'جلابية تراثية', en: 'Heritage Jalabiya' },
                category: { ar: 'رجالي', en: 'Men' },
                image: 'https://via.placeholder.com/80x80/5c6bc0/ffffff?text=Product'
            },
            date: '2024-01-08',
            helpful: 78,
            isHelpful: false
        },
        {
            id: 5,
            author: {
                name: { ar: 'عمر حسن', en: 'Omar Hassan' },
                avatar: 'https://i.pravatar.cc/100?img=12',
                verified: true
            },
            rating: 5,
            title: { 
                ar: 'أفضل متجر للجلابيات', 
                en: 'Best store for jalabiyas' 
            },
            content: {
                ar: 'هذا ثالث طلب لي من المتجر وكل مرة أكون راضياً تماماً. الجلابيات أصلية سودانية بكل معنى الكلمة. أنصح الجميع بتجربة منتجاتهم.',
                en: 'This is my third order from the store and every time I am completely satisfied. The jalabiyas are authentically Sudanese in every sense of the word. I recommend everyone to try their products.'
            },
            images: [
                'https://via.placeholder.com/200x200/3949ab/ffffff?text=Review+4',
                'https://via.placeholder.com/200x200/1a237e/ffffff?text=Review+5',
                'https://via.placeholder.com/200x200/283593/ffffff?text=Review+6'
            ],
            product: {
                name: { ar: 'جلابية العيد', en: 'Eid Jalabiya' },
                category: { ar: 'رجالي', en: 'Men' },
                image: 'https://via.placeholder.com/80x80/3949ab/ffffff?text=Product'
            },
            date: '2024-01-05',
            helpful: 145,
            isHelpful: false
        },
        {
            id: 6,
            author: {
                name: { ar: 'نورا محمد', en: 'Noura Mohamed' },
                avatar: 'https://i.pravatar.cc/100?img=16',
                verified: true
            },
            rating: 4,
            title: { 
                ar: 'جلابية جميلة لطفلي', 
                en: 'Beautiful jalabiya for my child' 
            },
            content: {
                ar: 'اشتريت جلابية لابني للعيد وكانت رائعة. القماش ناعم ومريح للأطفال. التصميم جميل والألوان زاهية. سأشتري المزيد إن شاء الله.',
                en: 'I bought a jalabiya for my son for Eid and it was wonderful. The fabric is soft and comfortable for children. Beautiful design and bright colors. I will buy more, God willing.'
            },
            images: [],
            product: {
                name: { ar: 'جلابية أطفال', en: 'Kids Jalabiya' },
                category: { ar: 'أطفال', en: 'Kids' },
                image: 'https://via.placeholder.com/80x80/7986cb/ffffff?text=Product'
            },
            date: '2024-01-03',
            helpful: 67,
            isHelpful: false
        },
        {
            id: 7,
            author: {
                name: { ar: 'خالد عبدالله', en: 'Khaled Abdullah' },
                avatar: 'https://i.pravatar.cc/100?img=15',
                verified: true
            },
            rating: 3,
            title: { 
                ar: 'جيد ولكن يحتاج تحسين', 
                en: 'Good but needs improvement' 
            },
            content: {
                ar: 'الجلابية جيدة بشكل عام لكن كنت أتوقع جودة أعلى بالنسبة للسعر. التطريز جميل لكن القماش متوسط. التوصيل كان ممتازاً.',
                en: 'The jalabiya is good overall but I expected higher quality for the price. The embroidery is beautiful but the fabric is average. Delivery was excellent.'
            },
            images: [],
            product: {
                name: { ar: 'جلابية يومية', en: 'Daily Jalabiya' },
                category: { ar: 'رجالي', en: 'Men' },
                image: 'https://via.placeholder.com/80x80/9fa8da/ffffff?text=Product'
            },
            date: '2024-01-01',
            helpful: 34,
            isHelpful: false
        },
        {
            id: 8,
            author: {
                name: { ar: 'ليلى حسين', en: 'Layla Hussein' },
                avatar: 'https://i.pravatar.cc/100?img=20',
                verified: true
            },
            rating: 5,
            title: { 
                ar: 'تجربة شراء رائعة', 
                en: 'Wonderful shopping experience' 
            },
            content: {
                ar: 'من أفضل المتاجر التي تعاملت معها! المنتج وصل مغلف بشكل جميل والجودة ممتازة. سأكرر الشراء بالتأكيد.',
                en: 'One of the best stores I have dealt with! The product arrived beautifully wrapped and the quality is excellent. I will definitely buy again.'
            },
            images: [
                'https://via.placeholder.com/200x200/5c6bc0/ffffff?text=Review+7'
            ],
            product: {
                name: { ar: 'جلابية فاخرة', en: 'Luxury Jalabiya' },
                category: { ar: 'نسائي', en: 'Women' },
                image: 'https://via.placeholder.com/80x80/5c6bc0/ffffff?text=Product'
            },
            date: '2023-12-28',
            helpful: 92,
            isHelpful: false
        },
        {
            id: 9,
            author: {
                name: { ar: 'يوسف إدريس', en: 'Youssef Idris' },
                avatar: null,
                verified: false
            },
            rating: 4,
            title: { 
                ar: 'منتج ممتاز', 
                en: 'Excellent product' 
            },
            content: {
                ar: 'جلابية جميلة جداً وخامة ممتازة. أنصح بها لمن يبحث عن جلابية أنيقة للمناسبات.',
                en: 'Very beautiful jalabiya and excellent material. I recommend it for those looking for an elegant jalabiya for occasions.'
            },
            images: [],
            product: {
                name: { ar: 'جلابية المناسبات', en: 'Occasions Jalabiya' },
                category: { ar: 'رجالي', en: 'Men' },
                image: 'https://via.placeholder.com/80x80/3f51b5/ffffff?text=Product'
            },
            date: '2023-12-25',
            helpful: 45,
            isHelpful: false
        }
    ];

    // ============================================
    // TRANSLATIONS
    // ============================================
    const translations = {
        ar: {
            'reviews.subtitle': 'آراء العملاء',
            'reviews.title': 'ماذا يقول عملاؤنا',
            'reviews.description': 'نفخر بثقة عملائنا الكرام وآرائهم الإيجابية التي تدفعنا للتميز دائماً',
            'reviews.writeReview': 'اكتب تقييمك',
            'reviews.basedOn': 'بناءً على',
            'reviews.reviewsCount': 'تقييم',
            'reviews.verified': 'تقييمات موثوقة',
            'reviews.breakdown': 'توزيع التقييمات',
            'reviews.highlights': 'أبرز الملاحظات',
            'reviews.highlight1': 'جودة ممتازة',
            'reviews.highlight2': 'توصيل سريع',
            'reviews.highlight3': 'سعر مناسب',
            'reviews.highlight4': 'تصاميم جميلة',
            'reviews.sortBy': 'ترتيب حسب:',
            'reviews.filterBy': 'تصفية:',
            'reviews.sort.newest': 'الأحدث',
            'reviews.sort.highest': 'الأعلى تقييماً',
            'reviews.sort.lowest': 'الأقل تقييماً',
            'reviews.sort.helpful': 'الأكثر فائدة',
            'reviews.filter.all': 'جميع التقييمات',
            'reviews.filter.5stars': '5 نجوم',
            'reviews.filter.4stars': '4 نجوم',
            'reviews.filter.3stars': '3 نجوم',
            'reviews.filter.2stars': '2 نجوم',
            'reviews.filter.1star': '1 نجمة',
            'reviews.filter.withImages': 'مع صور',
            'reviews.loadMore': 'عرض المزيد من التقييمات',
            'reviews.socialProof': 'عميل راضٍ عن تجربة التسوق',
            'reviews.badge.verified': 'تقييمات موثقة',
            'reviews.badge.secure': 'مشتريات آمنة',
            'reviews.helpful': 'هل كان هذا التقييم مفيداً؟',
            'reviews.helpfulCount': 'شخص وجد هذا مفيداً',
            'reviews.report': 'إبلاغ',
            'reviews.readMore': 'اقرأ المزيد',
            'reviews.readLess': 'اقرأ أقل',
            'reviews.verifiedPurchase': 'مشتري موثق',
            'reviews.modal.title': 'شاركنا رأيك',
            'reviews.modal.subtitle': 'نقدر تقييمك ورأيك في منتجاتنا',
            'reviews.modal.rating': 'تقييمك',
            'reviews.modal.titleLabel': 'عنوان التقييم',
            'reviews.modal.titlePlaceholder': 'مثال: منتج رائع وجودة ممتازة',
            'reviews.modal.contentLabel': 'تفاصيل التقييم',
            'reviews.modal.contentPlaceholder': 'شاركنا تجربتك مع المنتج...',
            'reviews.modal.images': 'إضافة صور (اختياري)',
            'reviews.modal.uploadText': 'اضغط لإضافة صور',
            'reviews.modal.name': 'اسمك',
            'reviews.modal.namePlaceholder': 'الاسم الذي سيظهر مع التقييم',
            'reviews.modal.email': 'البريد الإلكتروني',
            'reviews.modal.emailPlaceholder': 'لن يتم نشره',
            'reviews.modal.submit': 'إرسال التقييم',
            'reviews.modal.success': 'شكراً لك! تم إرسال تقييمك بنجاح',
            'reviews.modal.error': 'حدث خطأ. يرجى المحاولة مرة أخرى',
            'reviews.rating.1': 'سيء',
            'reviews.rating.2': 'مقبول',
            'reviews.rating.3': 'جيد',
            'reviews.rating.4': 'جيد جداً',
            'reviews.rating.5': 'ممتاز',
            'reviews.validation.required': 'هذا الحقل مطلوب',
            'reviews.validation.email': 'بريد إلكتروني غير صالح',
            'reviews.validation.minLength': 'يجب أن يكون على الأقل {min} حرف',
            'reviews.validation.rating': 'يرجى اختيار التقييم',
            'reviews.lightbox.close': 'إغلاق',
            'reviews.lightbox.prev': 'السابق',
            'reviews.lightbox.next': 'التالي',
            'reviews.carousel.prev': 'التقييم السابق',
            'reviews.carousel.next': 'التقييم التالي',
            'reviews.carousel.goTo': 'الانتقال للتقييم',
            'reviews.report.success': 'تم إرسال البلاغ',
            'reviews.noResults': 'لا توجد تقييمات مطابقة للبحث'
        },
        en: {
            'reviews.subtitle': 'Customer Reviews',
            'reviews.title': 'What Our Customers Say',
            'reviews.description': 'We are proud of our valued customers\' trust and positive feedback that drives us to excel',
            'reviews.writeReview': 'Write a Review',
            'reviews.basedOn': 'Based on',
            'reviews.reviewsCount': 'reviews',
            'reviews.verified': 'Verified Reviews',
            'reviews.breakdown': 'Rating Breakdown',
            'reviews.highlights': 'Top Mentions',
            'reviews.highlight1': 'Excellent Quality',
            'reviews.highlight2': 'Fast Delivery',
            'reviews.highlight3': 'Good Price',
            'reviews.highlight4': 'Beautiful Designs',
            'reviews.sortBy': 'Sort by:',
            'reviews.filterBy': 'Filter:',
            'reviews.sort.newest': 'Newest',
            'reviews.sort.highest': 'Highest Rated',
            'reviews.sort.lowest': 'Lowest Rated',
            'reviews.sort.helpful': 'Most Helpful',
            'reviews.filter.all': 'All Reviews',
            'reviews.filter.5stars': '5 Stars',
            'reviews.filter.4stars': '4 Stars',
            'reviews.filter.3stars': '3 Stars',
            'reviews.filter.2stars': '2 Stars',
            'reviews.filter.1star': '1 Star',
            'reviews.filter.withImages': 'With Images',
            'reviews.loadMore': 'Load More Reviews',
            'reviews.socialProof': 'satisfied customers with their shopping experience',
            'reviews.badge.verified': 'Verified Reviews',
            'reviews.badge.secure': 'Secure Purchases',
            'reviews.helpful': 'Was this review helpful?',
            'reviews.helpfulCount': 'people found this helpful',
            'reviews.report': 'Report',
            'reviews.readMore': 'Read more',
            'reviews.readLess': 'Read less',
            'reviews.verifiedPurchase': 'Verified Purchase',
            'reviews.modal.title': 'Share Your Feedback',
            'reviews.modal.subtitle': 'We appreciate your rating and opinion on our products',
            'reviews.modal.rating': 'Your Rating',
            'reviews.modal.titleLabel': 'Review Title',
            'reviews.modal.titlePlaceholder': 'Example: Great product and excellent quality',
            'reviews.modal.contentLabel': 'Review Details',
            'reviews.modal.contentPlaceholder': 'Share your experience with the product...',
            'reviews.modal.images': 'Add Images (Optional)',
            'reviews.modal.uploadText': 'Click to add images',
            'reviews.modal.name': 'Your Name',
            'reviews.modal.namePlaceholder': 'Name that will appear with the review',
            'reviews.modal.email': 'Email Address',
            'reviews.modal.emailPlaceholder': 'Will not be published',
            'reviews.modal.submit': 'Submit Review',
            'reviews.modal.success': 'Thank you! Your review has been submitted successfully',
            'reviews.modal.error': 'Something went wrong. Please try again',
            'reviews.rating.1': 'Poor',
            'reviews.rating.2': 'Fair',
            'reviews.rating.3': 'Good',
            'reviews.rating.4': 'Very Good',
            'reviews.rating.5': 'Excellent',
            'reviews.validation.required': 'This field is required',
            'reviews.validation.email': 'Invalid email address',
            'reviews.validation.minLength': 'Must be at least {min} characters',
            'reviews.validation.rating': 'Please select a rating',
            'reviews.lightbox.close': 'Close',
            'reviews.lightbox.prev': 'Previous',
            'reviews.lightbox.next': 'Next',
            'reviews.carousel.prev': 'Previous review',
            'reviews.carousel.next': 'Next review',
            'reviews.carousel.goTo': 'Go to review',
            'reviews.report.success': 'Report submitted',
            'reviews.noResults': 'No reviews match your search'
        }
    };

    // ============================================
    // STATE MANAGEMENT
    // ============================================
    const state = {
        reviews: [...reviewsData],
        filteredReviews: [...reviewsData],
        currentLang: localStorage.getItem('preferredLanguage') || 'ar',
        currentView: 'grid',
        currentSort: 'newest',
        currentFilter: 'all',
        displayedCount: 6,
        itemsPerLoad: 3,
        selectedRating: 0,
        uploadedImages: [],
        isLoading: false
    };

    // ============================================
    // DOM ELEMENTS
    // ============================================
    const elements = {
        section: document.getElementById('reviews'),
        content: document.getElementById('reviews-content'),
        sortSelect: document.getElementById('reviews-sort'),
        filterSelect: document.getElementById('reviews-filter-rating'),
        viewButtons: document.querySelectorAll('.reviews__view-btn'),
        loadMoreBtn: document.getElementById('reviews-load-more'),
        navigation: document.getElementById('reviews-navigation'),
        pagination: document.getElementById('reviews-pagination'),
        prevBtn: document.getElementById('reviews-prev'),
        nextBtn: document.getElementById('reviews-next'),
        summary: document.querySelector('.reviews__summary'),
        socialProof: document.querySelector('.reviews__social-proof'),
        overallStars: document.querySelector('.reviews__overall-stars'),
        modal: document.getElementById('review-modal'),
        reviewForm: document.getElementById('review-form'),
        ratingStars: document.getElementById('rating-stars'),
        ratingText: document.getElementById('rating-text'),
        ratingValue: document.getElementById('rating-value'),
        charCount: document.getElementById('char-count'),
        imageUpload: document.getElementById('review-images'),
        imagePreview: document.getElementById('image-preview'),
        uploadArea: document.getElementById('image-upload-area'),
        breakdownRows: document.querySelectorAll('.reviews__breakdown-row')
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    const Utils = {
        /**
         * Get translated text
         * @param {string} key - Translation key
         * @param {Object} params - Optional parameters for interpolation
         * @returns {string} Translated text
         */
        t(key, params = {}) {
            let text = translations[state.currentLang]?.[key] || key;
            
            // Handle parameter interpolation
            Object.keys(params).forEach(param => {
                text = text.replace(`{${param}}`, params[param]);
            });
            
            return text;
        },

        /**
         * Format date based on locale
         * @param {string} dateString - ISO date string
         * @returns {string} Formatted date
         */
        formatDate(dateString) {
            const date = new Date(dateString);
            const options = { year: 'numeric', month: 'long', day: 'numeric' };
            return date.toLocaleDateString(state.currentLang === 'ar' ? 'ar-SD' : 'en-US', options);
        },

        /**
         * Format number with locale
         * @param {number} num - Number to format
         * @returns {string} Formatted number
         */
        formatNumber(num) {
            return num.toLocaleString(state.currentLang === 'ar' ? 'ar-SD' : 'en-US');
        },

        /**
         * Generate star rating HTML
         * @param {number} rating - Rating value (1-5)
         * @param {number} size - Star size in pixels
         * @returns {string} HTML string
         */
        generateStars(rating, size = 16) {
            let starsHTML = '';
            for (let i = 1; i <= 5; i++) {
                const fillClass = i <= rating ? 'star--filled' : 'star--empty';
                starsHTML += `
                    <svg class="${fillClass}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                    </svg>
                `;
            }
            return starsHTML;
        },

        /**
         * Get initials from name
         * @param {string} name - Full name
         * @returns {string} Initials (max 2 characters)
         */
        getInitials(name) {
            if (!name) return 'U';
            return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
        },

        /**
         * Debounce function
         * @param {Function} func - Function to debounce
         * @param {number} wait - Wait time in milliseconds
         * @returns {Function} Debounced function
         */
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        /**
         * Throttle function
         * @param {Function} func - Function to throttle
         * @param {number} limit - Time limit in milliseconds
         * @returns {Function} Throttled function
         */
        throttle(func, limit) {
            let inThrottle;
            return function(...args) {
                if (!inThrottle) {
                    func.apply(this, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        /**
         * Check if element is in viewport
         * @param {HTMLElement} el - Element to check
         * @returns {boolean} Is in viewport
         */
        isInViewport(el) {
            const rect = el.getBoundingClientRect();
            return (
                rect.top >= 0 &&
                rect.left >= 0 &&
                rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
                rect.right <= (window.innerWidth || document.documentElement.clientWidth)
            );
        },

        /**
         * Check if reduced motion is preferred
         * @returns {boolean} Prefers reduced motion
         */
        prefersReducedMotion() {
            return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        },

        /**
         * Get RTL direction
         * @returns {boolean} Is RTL
         */
        isRTL() {
            return document.documentElement.dir === 'rtl' || state.currentLang === 'ar';
        },

        /**
         * Generate unique ID
         * @returns {string} Unique ID
         */
        generateId() {
            return `review-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
        },

        /**
         * Escape HTML to prevent XSS
         * @param {string} str - String to escape
         * @returns {string} Escaped string
         */
        escapeHTML(str) {
            const div = document.createElement('div');
            div.textContent = str;
            return div.innerHTML;
        }
    };

    // ============================================
    // TOAST NOTIFICATION MODULE
    // ============================================
    const Toast = {
        container: null,

        /**
         * Initialize toast container
         */
        init() {
            this.container = document.getElementById('toast-container');
            if (!this.container) {
                this.container = document.createElement('div');
                this.container.id = 'toast-container';
                this.container.className = 'toast-container';
                this.container.setAttribute('aria-live', 'polite');
                this.container.setAttribute('aria-atomic', 'true');
                document.body.appendChild(this.container);
            }
        },

        /**
         * Show toast notification
         * @param {string} message - Toast message
         * @param {string} type - Toast type (success, error, info, warning)
         * @param {number} duration - Duration in milliseconds
         */
        show(message, type = 'info', duration = 3000) {
            if (!this.container) this.init();

            const toast = document.createElement('div');
            toast.className = `toast toast--${type}`;
            toast.setAttribute('role', 'alert');

            const icons = {
                success: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z"/></svg>',
                error: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/></svg>',
                warning: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z"/></svg>',
                info: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>'
            };

            toast.innerHTML = `
                <span class="toast__icon">${icons[type] || icons.info}</span>
                <span class="toast__message">${Utils.escapeHTML(message)}</span>
                <button type="button" class="toast__close" aria-label="${Utils.t('reviews.lightbox.close')}">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12 19 6.41z"/>
                    </svg>
                </button>
            `;

            toast.querySelector('.toast__close').addEventListener('click', () => {
                this.hide(toast);
            });

            this.container.appendChild(toast);

            // Trigger animation
            requestAnimationFrame(() => {
                toast.classList.add('toast--visible');
            });

            // Auto hide
            if (duration > 0) {
                setTimeout(() => this.hide(toast), duration);
            }

            return toast;
        },

        /**
         * Hide toast
         * @param {HTMLElement} toast - Toast element
         */
        hide(toast) {
            if (!toast || !toast.parentNode) return;
            
            toast.classList.add('toast--hiding');
            toast.classList.remove('toast--visible');
            
            setTimeout(() => {
                if (toast.parentNode) {
                    toast.remove();
                }
            }, 300);
        }
    };

    // ============================================
    // LIGHTBOX MODULE
    // ============================================
    const Lightbox = {
        currentIndex: 0,
        images: [],
        element: null,
        keydownHandler: null,

        /**
         * Open lightbox
         * @param {string[]} images - Array of image URLs
         * @param {number} startIndex - Starting index
         */
        open(images, startIndex = 0) {
            this.images = images;
            this.currentIndex = startIndex;
            this.render();
            document.body.style.overflow = 'hidden';
        },

        /**
         * Close lightbox
         */
        close() {
            if (this.element) {
                this.element.classList.add('lightbox--closing');
                setTimeout(() => {
                    if (this.element && this.element.parentNode) {
                        this.element.remove();
                    }
                    this.element = null;
                }, 300);
            }
            document.body.style.overflow = '';
            
            // Remove keyboard listener
            if (this.keydownHandler) {
                document.removeEventListener('keydown', this.keydownHandler);
                this.keydownHandler = null;
            }
        },

        /**
         * Render lightbox
         */
        render() {
            // Remove existing
            this.element?.remove();

            const lightbox = document.createElement('div');
            lightbox.id = 'lightbox';
            lightbox.className = 'lightbox';
            lightbox.setAttribute('role', 'dialog');
            lightbox.setAttribute('aria-modal', 'true');
            lightbox.setAttribute('aria-label', Utils.t('reviews.lightbox.close'));

            const showNav = this.images.length > 1;

            lightbox.innerHTML = `
                <div class="lightbox__overlay" data-action="close-lightbox"></div>
                <button type="button" class="lightbox__close" data-action="close-lightbox" aria-label="${Utils.t('reviews.lightbox.close')}">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
                    </svg>
                </button>
                ${showNav ? `
                    <button type="button" class="lightbox__nav lightbox__nav--prev" data-action="lightbox-prev" aria-label="${Utils.t('reviews.lightbox.prev')}">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
                        </svg>
                    </button>
                    <button type="button" class="lightbox__nav lightbox__nav--next" data-action="lightbox-next" aria-label="${Utils.t('reviews.lightbox.next')}">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
                        </svg>
                    </button>
                ` : ''}
                <div class="lightbox__content">
                    <img src="${this.images[this.currentIndex]}" alt="" class="lightbox__image" loading="eager">
                </div>
                ${showNav ? `
                    <div class="lightbox__counter">${this.currentIndex + 1} / ${this.images.length}</div>
                ` : ''}
            `;

            document.body.appendChild(lightbox);
            this.element = lightbox;
            this.bindEvents();

            // Animate in
            requestAnimationFrame(() => {
                lightbox.classList.add('lightbox--active');
            });
        },

        /**
         * Bind events
         */
        bindEvents() {
            // Click events
            this.element?.addEventListener('click', (e) => {
                const action = e.target.closest('[data-action]')?.getAttribute('data-action');
                
                switch (action) {
                    case 'close-lightbox':
                        this.close();
                        break;
                    case 'lightbox-prev':
                        this.navigate(-1);
                        break;
                    case 'lightbox-next':
                        this.navigate(1);
                        break;
                }
            });

            // Keyboard navigation
            this.keydownHandler = (e) => {
                switch (e.key) {
                    case 'Escape':
                        e.preventDefault();
                        this.close();
                        break;
                    case 'ArrowLeft':
                        e.preventDefault();
                        this.navigate(Utils.isRTL() ? 1 : -1);
                        break;
                    case 'ArrowRight':
                        e.preventDefault();
                        this.navigate(Utils.isRTL() ? -1 : 1);
                        break;
                }
            };
            document.addEventListener('keydown', this.keydownHandler);

            // Touch/swipe support
            this.initTouchEvents();
        },

        /**
         * Initialize touch events for swipe
         */
        initTouchEvents() {
            if (!this.element) return;

            let touchStartX = 0;
            let touchEndX = 0;

            this.element.addEventListener('touchstart', (e) => {
                touchStartX = e.changedTouches[0].screenX;
            }, { passive: true });

            this.element.addEventListener('touchend', (e) => {
                touchEndX = e.changedTouches[0].screenX;
                const diff = touchStartX - touchEndX;
                const threshold = 50;

                if (Math.abs(diff) > threshold) {
                    const direction = Utils.isRTL()
                        ? (diff > 0 ? -1 : 1)
                        : (diff > 0 ? 1 : -1);
                    this.navigate(direction);
                }
            }, { passive: true });
        },

        /**
         * Navigate through images
         * @param {number} direction - Direction (-1 or 1)
         */
        navigate(direction) {
            if (this.images.length <= 1) return;

            this.currentIndex += direction;
            
            if (this.currentIndex < 0) {
                this.currentIndex = this.images.length - 1;
            } else if (this.currentIndex >= this.images.length) {
                this.currentIndex = 0;
            }

            const img = this.element?.querySelector('.lightbox__image');
            const counter = this.element?.querySelector('.lightbox__counter');
            
            if (img) {
                img.style.opacity = '0';
                img.style.transform = 'scale(0.9)';
                
                setTimeout(() => {
                    img.src = this.images[this.currentIndex];
                    img.onload = () => {
                        img.style.opacity = '1';
                        img.style.transform = 'scale(1)';
                    };
                }, 150);
            }
            
            if (counter) {
                counter.textContent = `${this.currentIndex + 1} / ${this.images.length}`;
            }
        }
    };

    // ============================================
    // CAROUSEL MODULE
    // ============================================
    const Carousel = {
        currentSlide: 0,
        totalSlides: 0,
        autoPlayInterval: null,
        autoPlayDelay: 5000,
        touchStartX: 0,
        touchEndX: 0,

        /**
         * Initialize carousel
         */
        init() {
            this.bindEvents();
        },

        /**
         * Bind events
         */
        bindEvents() {
            // Previous button
            elements.prevBtn?.addEventListener('click', () => {
                this.goToSlide(this.currentSlide - 1);
            });

            // Next button
            elements.nextBtn?.addEventListener('click', () => {
                this.goToSlide(this.currentSlide + 1);
            });

            // Keyboard navigation
            elements.content?.addEventListener('keydown', (e) => {
                if (state.currentView !== 'carousel') return;
                
                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                    e.preventDefault();
                    const direction = Utils.isRTL()
                        ? (e.key === 'ArrowLeft' ? 1 : -1)
                        : (e.key === 'ArrowRight' ? 1 : -1);
                    this.goToSlide(this.currentSlide + direction);
                }
            });

            // Touch/Swipe support
            this.initTouchEvents();

            // Pause on hover
            elements.content?.addEventListener('mouseenter', () => this.stopAutoPlay());
            elements.content?.addEventListener('mouseleave', () => {
                if (state.currentView === 'carousel') {
                    this.startAutoPlay();
                }
            });

            // Focus management
            elements.content?.addEventListener('focusin', () => this.stopAutoPlay());
            elements.content?.addEventListener('focusout', () => {
                if (state.currentView === 'carousel') {
                    this.startAutoPlay();
                }
            });
        },

        /**
         * Initialize touch events for mobile swipe
         */
        initTouchEvents() {
            if (!elements.content) return;

            elements.content.addEventListener('touchstart', (e) => {
                this.touchStartX = e.changedTouches[0].screenX;
                this.stopAutoPlay();
            }, { passive: true });

            elements.content.addEventListener('touchmove', (e) => {
                if (state.currentView !== 'carousel') return;
                // Optional: Add visual feedback during swipe
            }, { passive: true });

            elements.content.addEventListener('touchend', (e) => {
                if (state.currentView !== 'carousel') return;
                
                this.touchEndX = e.changedTouches[0].screenX;
                const diff = this.touchStartX - this.touchEndX;
                const threshold = 50;

                if (Math.abs(diff) > threshold) {
                    const direction = Utils.isRTL()
                        ? (diff > 0 ? -1 : 1)
                        : (diff > 0 ? 1 : -1);
                    this.goToSlide(this.currentSlide + direction);
                }

                this.startAutoPlay();
            }, { passive: true });
        },

        /**
         * Go to specific slide
         * @param {number} index - Slide index
         */
        goToSlide(index) {
            const cards = elements.content?.querySelectorAll('.review-card');
            if (!cards || cards.length === 0) return;

            this.totalSlides = cards.length;

            // Handle boundaries (loop)
            if (index < 0) {
                this.currentSlide = this.totalSlides - 1;
            } else if (index >= this.totalSlides) {
                this.currentSlide = 0;
            } else {
                this.currentSlide = index;
            }

            // Update slide position
            this.updateSlidePosition();
            
            // Update pagination
            this.updatePagination();
            
            // Update button states
            this.updateNavButtons();

            // Announce for screen readers
            this.announceSlide();
        },

        /**
         * Update slide position with smooth transition
         */
        updateSlidePosition() {
            if (!elements.content) return;

            const cards = elements.content.querySelectorAll('.review-card');
            if (cards.length === 0) return;

            // Get computed styles for accurate measurement
            const cardStyle = getComputedStyle(cards[0]);
            const cardWidth = cards[0].offsetWidth;
            const gap = parseFloat(getComputedStyle(elements.content).gap) || 24;
            const offset = this.currentSlide * (cardWidth + gap);

            // RTL support
            const direction = Utils.isRTL() ? 1 : -1;
            
            if (!Utils.prefersReducedMotion()) {
                elements.content.style.transition = 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
            }
            
            elements.content.style.transform = `translateX(${direction * offset}px)`;

            // Update active card
            cards.forEach((card, i) => {
                card.classList.toggle('active', i === this.currentSlide);
                card.setAttribute('aria-hidden', i !== this.currentSlide);
            });
        },

        /**
         * Generate and update pagination dots
         */
        updatePagination() {
            if (!elements.pagination) return;

            const cards = elements.content?.querySelectorAll('.review-card');
            if (!cards) return;

            this.totalSlides = cards.length;

            // Limit dots for large collections
            const maxDots = 7;
            const showDots = Math.min(this.totalSlides, maxDots);

            // Generate dots if needed
            if (elements.pagination.children.length !== this.totalSlides) {
                let dotsHTML = '';
                
                for (let i = 0; i < this.totalSlides; i++) {
                    dotsHTML += `
                        <button type="button" 
                                class="reviews__pagination-dot ${i === 0 ? 'active' : ''}" 
                                data-slide="${i}" 
                                aria-label="${Utils.t('reviews.carousel.goTo')} ${i + 1}"
                                aria-current="${i === 0 ? 'true' : 'false'}">
                        </button>
                    `;
                }
                
                elements.pagination.innerHTML = dotsHTML;

                // Bind dot clicks
                elements.pagination.querySelectorAll('.reviews__pagination-dot').forEach(dot => {
                    dot.addEventListener('click', () => {
                        const slideIndex = parseInt(dot.getAttribute('data-slide'));
                        this.goToSlide(slideIndex);
                    });
                });
            }

            // Update active dot
            elements.pagination.querySelectorAll('.reviews__pagination-dot').forEach((dot, index) => {
                const isActive = index === this.currentSlide;
                dot.classList.toggle('active', isActive);
                dot.setAttribute('aria-current', isActive ? 'true' : 'false');
            });
        },

        /**
         * Update navigation buttons state
         */
        updateNavButtons() {
            // Visual feedback on click
            if (elements.prevBtn) {
                elements.prevBtn.classList.remove('clicked');
            }
            if (elements.nextBtn) {
                elements.nextBtn.classList.remove('clicked');
            }
        },

        /**
         * Announce current slide for screen readers
         */
        announceSlide() {
            // Create or update live region
            let liveRegion = document.getElementById('carousel-live-region');
            if (!liveRegion) {
                liveRegion = document.createElement('div');
                liveRegion.id = 'carousel-live-region';
                liveRegion.className = 'visually-hidden';
                liveRegion.setAttribute('aria-live', 'polite');
                liveRegion.setAttribute('aria-atomic', 'true');
                document.body.appendChild(liveRegion);
            }

            const announcement = state.currentLang === 'ar'
                ? `التقييم ${this.currentSlide + 1} من ${this.totalSlides}`
                : `Review ${this.currentSlide + 1} of ${this.totalSlides}`;
            
            liveRegion.textContent = announcement;
        },

        /**
         * Start auto-play
         */
        startAutoPlay() {
            if (state.currentView !== 'carousel') return;
            if (Utils.prefersReducedMotion()) return;

            this.stopAutoPlay();
            this.autoPlayInterval = setInterval(() => {
                this.goToSlide(this.currentSlide + 1);
            }, this.autoPlayDelay);
        },

        /**
         * Stop auto-play
         */
        stopAutoPlay() {
            if (this.autoPlayInterval) {
                clearInterval(this.autoPlayInterval);
                this.autoPlayInterval = null;
            }
        },

        /**
         * Reset carousel
         */
        reset() {
            this.currentSlide = 0;
            this.stopAutoPlay();
            
            if (elements.content) {
                elements.content.style.transition = 'none';
                elements.content.style.transform = '';
                
                // Force reflow
                elements.content.offsetHeight;
                
                elements.content.style.transition = '';
            }
            
            this.updatePagination();
        }
    };

    // ============================================
    // REVIEW CARD RENDERER
    // ============================================
    const ReviewCard = {
        /**
         * Create review card HTML
         * @param {Object} review - Review data object
         * @param {number} index - Card index
         * @returns {HTMLElement} Review card element
         */
        create(review, index = 0) {
            const lang = state.currentLang;
            const authorName = review.author.name[lang] || review.author.name.ar;
            const title = review.title[lang] || review.title.ar;
            const content = review.content[lang] || review.content.ar;
            const productName = review.product.name[lang] || review.product.name.ar;
            const productCategory = review.product.category[lang] || review.product.category.ar;
            const isLongContent = content.length > 200;

            const avatarHTML = review.author.avatar 
                ? `<img src="${review.author.avatar}" alt="${Utils.escapeHTML(authorName)}" class="review-card__avatar" loading="lazy" onerror="this.onerror=null;this.parentNode.innerHTML='<div class=\\'review-card__avatar-placeholder\\'>${Utils.getInitials(authorName)}</div>';">`
                : `<div class="review-card__avatar-placeholder">${Utils.getInitials(authorName)}</div>`;

            const verifiedHTML = review.author.verified 
                ? `<svg class="review-card__verified" viewBox="0 0 24 24" fill="currentColor" aria-label="${Utils.t('reviews.verifiedPurchase')}"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>`
                : '';

            const imagesHTML = review.images.length > 0 
                ? `<div class="review-card__images">
                    ${review.images.map((img, imgIndex) => 
                        `<button type="button" class="review-card__image-btn" data-action="view-image" data-images='${JSON.stringify(review.images)}' data-index="${imgIndex}" aria-label="${state.currentLang === 'ar' ? 'عرض الصورة' : 'View image'}">
                            <img src="${img}" alt="${state.currentLang === 'ar' ? 'صورة التقييم' : 'Review image'} ${imgIndex + 1}" class="review-card__image" loading="lazy">
                        </button>`
                    ).join('')}
                </div>`
                : '';

            const truncatedContent = isLongContent ? content.substring(0, 200) + '...' : content;

            const card = document.createElement('article');
            card.className = 'review-card';
            card.setAttribute('data-review-id', review.id);
            card.setAttribute('data-rating', review.rating);
            card.setAttribute('tabindex', '0');

            card.innerHTML = `
                <!-- Header -->
                <header class="review-card__header">
                    <div class="review-card__avatar-wrapper">
                        ${avatarHTML}
                    </div>
                    <div class="review-card__author">
                        <h4 class="review-card__name">
                            ${Utils.escapeHTML(authorName)}
                            ${verifiedHTML}
                        </h4>
                        <time class="review-card__date" datetime="${review.date}">${Utils.formatDate(review.date)}</time>
                    </div>
                </header>

                <!-- Rating -->
                <div class="review-card__rating">
                    <div class="review-card__stars" aria-label="${state.currentLang === 'ar' ? `تقييم ${review.rating} من 5` : `Rating ${review.rating} out of 5`}">
                        ${Utils.generateStars(review.rating)}
                    </div>
                    <span class="review-card__rating-value">${review.rating}.0</span>
                </div>

                <!-- Title -->
                <h5 class="review-card__title">${Utils.escapeHTML(title)}</h5>

                <!-- Content -->
                <div class="review-card__content ${isLongContent ? 'review-card__content--truncated' : ''}" data-full-content="${Utils.escapeHTML(content)}" data-truncated-content="${Utils.escapeHTML(truncatedContent)}">
                    ${Utils.escapeHTML(isLongContent ? truncatedContent : content)}
                </div>
                ${isLongContent ? `
                    <button type="button" class="review-card__read-more" data-action="toggle-content" data-expanded="false">
                        ${Utils.t('reviews.readMore')}
                    </button>
                ` : ''}

                <!-- Images -->
                ${imagesHTML}

                <!-- Product -->
                <div class="review-card__product">
                    <img src="${review.product.image}" alt="${Utils.escapeHTML(productName)}" class="review-card__product-image" loading="lazy" onerror="this.src='https://via.placeholder.com/80x80/e0e0e0/999999?text=No+Image';">
                    <div class="review-card__product-info">
                        <span class="review-card__product-name">${Utils.escapeHTML(productName)}</span>
                        <span class="review-card__product-category">${Utils.escapeHTML(productCategory)}</span>
                    </div>
                </div>

                <!-- Footer -->
                <footer class="review-card__footer">
                    <div class="review-card__helpful">
                        <button type="button" class="review-card__helpful-btn ${review.isHelpful ? 'review-card__helpful-btn--active' : ''}" data-action="helpful" data-review-id="${review.id}" aria-pressed="${review.isHelpful}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                                <path d="M14 9V5a3 3 0 00-3-3l-4 9v11h11.28a2 2 0 002-1.7l1.38-9a2 2 0 00-2-2.3zM7 22H4a2 2 0 01-2-2v-7a2 2 0 012-2h3"/>
                            </svg>
                            <span class="review-card__helpful-count">${Utils.formatNumber(review.helpful)}</span>
                        </button>
                    </div>
                    <button type="button" class="review-card__report" data-action="report" data-review-id="${review.id}">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                            <path d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6h-8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9"/>
                        </svg>
                        <span>${Utils.t('reviews.report')}</span>
                    </button>
                </footer>
            `;

            // Add entrance animation delay
            if (!Utils.prefersReducedMotion()) {
                card.style.animationDelay = `${index * 0.1}s`;
            }

            return card;
        }
    };

    // ============================================
    // REVIEWS GRID MODULE
    // ============================================
    // const ReviewsGrid = {
    //     /**
    //      * Initialize reviews grid
    //      */
    //     init() {
    //         this.renderOverallStars();
    //         this.render();
    //         this.bindEvents();
    //     },

    //     /**
    //      * Render overall rating stars
    //      */
    //     renderOverallStars() {
    //         if (elements.overallStars) {
    //             elements.overallStars.innerHTML = Utils.generateStars(5, 24);
    //         }
    //     },

    //     /**
    //      * Render reviews
    //      * @param {boolean} append - Append to existing or replace
    //      */
    //     render(append = false) {
    //         if (!elements.content) return;

    //         const reviewsToShow = state.filteredReviews.slice(0, state.displayedCount);

    //         if (!append) {
    //             elements.content.innerHTML = '';
    //         }

    //         // Check if no results
    //         if (reviewsToShow.length === 0) {
    //             elements.content.innerHTML = `
    //                 <div class="reviews__no-results">
    //                     <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
    //                         <circle cx="11" cy="11"                             r="8"></circle>
    //                         <path d="M21 21l-4.35-4.35"></path>
    //                     </svg>
    //                     <p>${Utils.t('reviews.noResults')}</p>
    //                 </div>
    //             `;
    //             this.updateLoadMoreButton();
    //             return;
    //         }

    //         const startIndex = append ? elements.content.children.length : 0;

    //         const fragment = document.createDocumentFragment();
    //         reviewsToShow.slice(startIndex).forEach((review, index) => {
    //             const card = ReviewCard.create(review, startIndex + index);
    //             fragment.appendChild(card);
    //         });

    //         elements.content.appendChild(fragment);

    //         this.updateLoadMoreButton();
    //         this.observeCards();

    //         // Reset carousel if in carousel mode
    //         if (state.currentView === 'carousel') {
    //             Carousel.reset();
    //             Carousel.updatePagination();
    //         }
    //     },

    //     /**
    //      * Update load more button visibility
    //      */
    //     updateLoadMoreButton() {
    //         if (elements.loadMoreBtn) {
    //             const hasMore = state.displayedCount < state.filteredReviews.length;
    //             const shouldShow = hasMore && state.currentView !== 'carousel';
    //             elements.loadMoreBtn.style.display = shouldShow ? 'inline-flex' : 'none';
    //             elements.loadMoreBtn.disabled = state.isLoading;
    //         }
    //     },

    //     /**
    //      * Observe cards for entrance animation
    //      */
    //     observeCards() {
    //         if (!('IntersectionObserver' in window) || Utils.prefersReducedMotion()) {
    //             elements.content?.querySelectorAll('.review-card').forEach(card => {
    //                 card.classList.add('in-view');
    //             });
    //             return;
    //         }

    //         const observer = new IntersectionObserver((entries) => {
    //             entries.forEach(entry => {
    //                 if (entry.isIntersecting) {
    //                     entry.target.classList.add('in-view');
    //                     observer.unobserve(entry.target);
    //                 }
    //             });
    //         }, { 
    //             threshold: 0.1,
    //             rootMargin: '50px'
    //         });

    //         elements.content?.querySelectorAll('.review-card:not(.in-view)').forEach(card => {
    //             observer.observe(card);
    //         });
    //     },

    //     /**
    //      * Bind events
    //      */
    //     bindEvents() {
    //         // Event delegation for review cards
    //         elements.content?.addEventListener('click', (e) => {
    //             const target = e.target.closest('[data-action]');
    //             if (!target) return;

    //             const action = target.getAttribute('data-action');
    //             const reviewId = parseInt(target.getAttribute('data-review-id'));

    //             switch (action) {
    //                 case 'helpful':
    //                     this.handleHelpful(reviewId, target);
    //                     break;
    //                 case 'toggle-content':
    //                     this.handleToggleContent(target);
    //                     break;
    //                 case 'report':
    //                     this.handleReport(reviewId);
    //                     break;
    //                 case 'view-image':
    //                     this.handleViewImage(target);
    //                     break;
    //             }
    //         });

    //         // Keyboard support for cards
    //         elements.content?.addEventListener('keydown', (e) => {
    //             if (e.key === 'Enter' || e.key === ' ') {
    //                 const target = e.target.closest('[data-action]');
    //                 if (target) {
    //                     e.preventDefault();
    //                     target.click();
    //                 }
    //             }
    //         });
    //     },

    //     /**
    //      * Handle helpful vote
    //      * @param {number} reviewId - Review ID
    //      * @param {HTMLElement} button - Button element
    //      */
    //     handleHelpful(reviewId, button) {
    //         const review = state.reviews.find(r => r.id === reviewId);
    //         if (!review) return;

    //         review.isHelpful = !review.isHelpful;
    //         review.helpful += review.isHelpful ? 1 : -1;

    //         button.classList.toggle('review-card__helpful-btn--active', review.isHelpful);
    //         button.setAttribute('aria-pressed', review.isHelpful);
            
    //         const countSpan = button.querySelector('.review-card__helpful-count');
    //         if (countSpan) {
    //             countSpan.textContent = Utils.formatNumber(review.helpful);
    //         }

    //         // Animate button
    //         if (!Utils.prefersReducedMotion()) {
    //             button.style.transform = 'scale(1.2)';
    //             setTimeout(() => {
    //                 button.style.transform = '';
    //             }, 200);
    //         }

    //         // Show feedback
    //         const message = review.isHelpful 
    //             ? (state.currentLang === 'ar' ? 'شكراً لك!' : 'Thank you!')
    //             : (state.currentLang === 'ar' ? 'تم إلغاء التقييم' : 'Vote removed');
    //         Toast.show(message, 'success', 2000);
    //     },

    //     /**
    //      * Handle content toggle (read more/less)
    //      * @param {HTMLElement} button - Button element
    //      */
    //     handleToggleContent(button) {
    //         const card = button.closest('.review-card');
    //         const content = card?.querySelector('.review-card__content');
    //         if (!content) return;
            
    //         const isExpanded = button.getAttribute('data-expanded') === 'true';
    //         const fullContent = content.getAttribute('data-full-content');
    //         const truncatedContent = content.getAttribute('data-truncated-content');

    //         if (isExpanded) {
    //             // Collapse
    //             content.textContent = truncatedContent;
    //             content.classList.add('review-card__content--truncated');
    //             button.textContent = Utils.t('reviews.readMore');
    //             button.setAttribute('data-expanded', 'false');
    //         } else {
    //             // Expand
    //             content.textContent = fullContent;
    //             content.classList.remove('review-card__content--truncated');
    //             button.textContent = Utils.t('reviews.readLess');
    //             button.setAttribute('data-expanded', 'true');
    //         }
    //     },

    //     /**
    //      * Handle report
    //      * @param {number} reviewId - Review ID
    //      */
    //     handleReport(reviewId) {
    //         // In real app, this would open a report modal or send to API
    //         Toast.show(Utils.t('reviews.report.success'), 'info');
    //     },

    //     /**
    //      * Handle view image (open lightbox)
    //      * @param {HTMLElement} target - Clicked element
    //      */
    //     handleViewImage(target) {
    //         try {
    //             const imagesAttr = target.getAttribute('data-images');
    //             const index = parseInt(target.getAttribute('data-index')) || 0;
                
    //             if (imagesAttr) {
    //                 const images = JSON.parse(imagesAttr);
    //                 Lightbox.open(images, index);
    //             }
    //         } catch (error) {
    //             console.error('Error opening lightbox:', error);
    //             // Fallback: open image in new tab
    //             const img = target.querySelector('img');
    //             if (img?.src) {
    //                 window.open(img.src, '_blank');
    //             }
    //         }
    //     }
    // };

    // ============================================
    // FILTER & SORT MODULE
    // ============================================
    // const FilterSort = {
    //     /**
    //      * Initialize filter and sort
    //      */
    //     init() {
    //         this.bindEvents();
    //     },

    //     /**
    //      * Bind events
    //      */
    //     bindEvents() {
    //         // Sort select
    //         elements.sortSelect?.addEventListener('change', (e) => {
    //             state.currentSort = e.target.value;
    //             this.applyFiltersAndSort();
    //         });

    //         // Filter select
    //         elements.filterSelect?.addEventListener('change', (e) => {
    //             state.currentFilter = e.target.value;
    //             this.updateBreakdownActiveState();
    //             this.applyFiltersAndSort();
    //         });

    //         // Breakdown rows (filter by clicking)
    //         elements.breakdownRows?.forEach(row => {
    //             row.style.cursor = 'pointer';
    //             row.setAttribute('role', 'button');
    //             row.setAttribute('tabindex', '0');
                
    //             const handleClick = () => {
    //                 const rating = row.getAttribute('data-rating');
                    
    //                 // Toggle: if already selected, reset to all
    //                 if (state.currentFilter === rating) {
    //                     state.currentFilter = 'all';
    //                     if (elements.filterSelect) {
    //                         elements.filterSelect.value = 'all';
    //                     }
    //                 } else {
    //                     state.currentFilter = rating;
    //                     if (elements.filterSelect) {
    //                         elements.filterSelect.value = rating;
    //                     }
    //                 }
                    
    //                 this.updateBreakdownActiveState();
    //                 this.applyFiltersAndSort();
    //             };

    //             row.addEventListener('click', handleClick);
    //             row.addEventListener('keydown', (e) => {
    //                 if (e.key === 'Enter' || e.key === ' ') {
    //                     e.preventDefault();
    //                     handleClick();
    //                 }
    //             });
    //         });
    //     },

    //     /**
    //      * Update breakdown rows active state
    //      */
    //     updateBreakdownActiveState() {
    //         elements.breakdownRows?.forEach(row => {
    //             const rating = row.getAttribute('data-rating');
    //             const isActive = rating === state.currentFilter;
    //             row.classList.toggle('active', isActive);
    //             row.setAttribute('aria-pressed', isActive);
    //         });
    //     },

    //     /**
    //      * Apply filters and sort
    //      */
    //     applyFiltersAndSort() {
    //         // Show loading state
    //         state.isLoading = true;
    //         elements.content?.classList.add('loading');

    //         // Small delay for UX
    //         setTimeout(() => {
    //             // Filter
    //             let filtered = [...state.reviews];

    //             if (state.currentFilter !== 'all') {
    //                 if (state.currentFilter === 'with-images') {
    //                     filtered = filtered.filter(r => r.images.length > 0);
    //                 } else {
    //                     const rating = parseInt(state.currentFilter);
    //                     filtered = filtered.filter(r => r.rating === rating);
    //                 }
    //             }

    //             // Sort
    //             switch (state.currentSort) {
    //                 case 'newest':
    //                     filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
    //                     break;
    //                 case 'highest':
    //                     filtered.sort((a, b) => b.rating - a.rating || new Date(b.date) - new Date(a.date));
    //                     break;
    //                 case 'lowest':
    //                     filtered.sort((a, b) => a.rating - b.rating || new Date(b.date) - new Date(a.date));
    //                     break;
    //                 case 'helpful':
    //                     filtered.sort((a, b) => b.helpful - a.helpful || new Date(b.date) - new Date(a.date));
    //                     break;
    //             }

    //             state.filteredReviews = filtered;
    //             state.displayedCount = 6;
                
    //             // Re-render
    //             ReviewsGrid.render();
                
    //             // Reset loading state
    //             state.isLoading = false;
    //             elements.content?.classList.remove('loading');

    //             // Announce results for screen readers
    //             this.announceResults(filtered.length);
    //         }, 300);
    //     },

    //     /**
    //      * Announce filter results for screen readers
    //      * @param {number} count - Number of results
    //      */
    //     announceResults(count) {
    //         let liveRegion = document.getElementById('filter-live-region');
    //         if (!liveRegion) {
    //             liveRegion = document.createElement('div');
    //             liveRegion.id = 'filter-live-region';
    //             liveRegion.className = 'visually-hidden';
    //             liveRegion.setAttribute('aria-live', 'polite');
    //             document.body.appendChild(liveRegion);
    //         }

    //         const announcement = state.currentLang === 'ar'
    //             ? `تم العثور على ${count} تقييم`
    //             : `Found ${count} reviews`;
            
    //         liveRegion.textContent = announcement;
    //     }
    // };

    // ============================================
    // VIEW TOGGLE MODULE
    // ============================================
    const ViewToggle = {
        /**
         * Initialize view toggle
         */
        init() {
            this.bindEvents();
        },

        /**
         * Bind events
         */
        bindEvents() {
            elements.viewButtons?.forEach(btn => {
                btn.addEventListener('click', () => {
                    const view = btn.getAttribute('data-view');
                    this.setView(view);
                });
            });
        },

        /**
         * Set view mode
         * @param {string} view - View mode ('grid' or 'carousel')
         */
        setView(view) {
            if (state.currentView === view) return;
            
            state.currentView = view;

            // Update buttons
            elements.viewButtons?.forEach(btn => {
                const isActive = btn.getAttribute('data-view') === view;
                btn.classList.toggle('active', isActive);
                btn.setAttribute('aria-pressed', isActive);
            });

            // Update content class
            if (elements.content) {
                elements.content.classList.toggle('reviews__content--grid', view === 'grid');
                elements.content.classList.toggle('reviews__content--carousel', view === 'carousel');
                
                // Reset transform when switching views
                elements.content.style.transform = '';
            }

            // Show/hide navigation
            if (elements.navigation) {
                elements.navigation.hidden = view !== 'carousel';
            }

            // Handle carousel mode
            if (view === 'carousel') {
                Carousel.reset();
                Carousel.updatePagination();
                Carousel.startAutoPlay();
            } else {
                Carousel.stopAutoPlay();
            }

            // Update load more button visibility
            ReviewsGrid.updateLoadMoreButton();

            // Announce view change
            const announcement = state.currentLang === 'ar'
                ? (view === 'grid' ? 'عرض شبكي' : 'عرض متتابع')
                : (view === 'grid' ? 'Grid view' : 'Carousel view');
            
            Toast.show(announcement, 'info', 1500);
        }
    };

    // ============================================
    // LOAD MORE MODULE
    // ============================================
    const LoadMore = {
        /**
         * Initialize load more
         */
        init() {
            this.bindEvents();
        },

        /**
         * Bind events
         */
        bindEvents() {
            elements.loadMoreBtn?.addEventListener('click', () => {
                this.load();
            });
        },

        /**
         * Load more reviews
         */
        load() {
            if (state.isLoading) return;
            
            const btn = elements.loadMoreBtn;
            if (!btn) return;

            state.isLoading = true;
            btn.classList.add('loading');
            btn.disabled = true;

            // Simulate API delay
            setTimeout(() => {
                const previousCount = state.displayedCount;
                state.displayedCount = Math.min(
                    state.displayedCount + state.itemsPerLoad,
                    state.filteredReviews.length
                );
                
                // Only append new cards
                if (state.displayedCount > previousCount) {
                    ReviewsGrid.render(true);
                }
                
                state.isLoading = false;
                btn.classList.remove('loading');
                btn.disabled = false;

                // Scroll to first new item
                const cards = elements.content?.querySelectorAll('.review-card');
                if (cards && cards[previousCount]) {
                    cards[previousCount].scrollIntoView({ 
                        behavior: 'smooth', 
                        block: 'nearest' 
                    });
                }
            }, 500);
        }
    };

    // ============================================
    // WRITE REVIEW MODAL MODULE
    // ============================================
    const ReviewModal = {
        focusTrap: null,
        lastFocusedElement: null,

        /**
         * Initialize modal
         */
        init() {
            this.bindEvents();
            this.initStarRating();
            this.initCharCount();
            this.initImageUpload();
            this.initValidation();
        },

        /**
         * Bind events
         */
        bindEvents() {
            // Open modal
            document.querySelectorAll('[data-action="write-review"]').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.open();
                });
            });

            // Close modal - overlay and close button
            elements.modal?.querySelectorAll('[data-action="close-modal"]').forEach(el => {
                el.addEventListener('click', () => this.close());
            });

            // Close on escape
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && !elements.modal?.hidden) {
                    this.close();
                }
            });

            // Form submission
            elements.reviewForm?.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });
        },

        /**
         * Open modal
         */
        open() {
            if (!elements.modal) return;
            
            // Store last focused element
            this.lastFocusedElement = document.activeElement;
            
            elements.modal.hidden = false;
            document.body.style.overflow = 'hidden';
            
            // Focus first focusable element
            setTimeout(() => {
                const firstFocusable = elements.modal.querySelector(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                firstFocusable?.focus();
            }, 100);

            // Initialize focus trap
            this.initFocusTrap();

            // Animate in
            requestAnimationFrame(() => {
                elements.modal.classList.add('review-modal--active');
            });
        },

        /**
         * Close modal
         */
        close() {
            if (!elements.modal) return;
            
            elements.modal.classList.remove('review-modal--active');
            
            setTimeout(() => {
                elements.modal.hidden = true;
                document.body.style.overflow = '';
                this.resetForm();
                
                // Restore focus
                this.lastFocusedElement?.focus();
            }, 300);
        },

        /**
         * Initialize focus trap for accessibility
         */
        initFocusTrap() {
            if (!elements.modal) return;

            const focusableElements = elements.modal.querySelectorAll(
                'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );
            
            const firstFocusable = focusableElements[0];
            const lastFocusable = focusableElements[focusableElements.length - 1];

            elements.modal.addEventListener('keydown', (e) => {
                if (e.key !== 'Tab') return;

                if (e.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        e.preventDefault();
                        lastFocusable?.focus();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        e.preventDefault();
                        firstFocusable?.focus();
                    }
                }
            });
        },

        /**
         * Reset form
         */
        resetForm() {
            elements.reviewForm?.reset();
            state.selectedRating = 0;
            state.uploadedImages = [];
            
            // Reset stars
            elements.ratingStars?.querySelectorAll('.review-modal__star').forEach(star => {
                star.classList.remove('active', 'hover');
                star.setAttribute('aria-checked', 'false');
            });
            
            if (elements.ratingText) elements.ratingText.textContent = '';
            if (elements.ratingValue) elements.ratingValue.value = '';
            if (elements.charCount) elements.charCount.textContent = '0';
            if (elements.imagePreview) elements.imagePreview.innerHTML = '';

            // Reset validation states
            elements.reviewForm?.querySelectorAll('.is-valid, .is-invalid').forEach(field => {
                field.classList.remove('is-valid', 'is-invalid');
            });
            elements.reviewForm?.querySelectorAll('.field-error').forEach(error => {
                error.remove();
            });
        },

        /**
         * Initialize star rating
         */
        initStarRating() {
            const stars = elements.ratingStars?.querySelectorAll('.review-modal__star');
            if (!stars || stars.length === 0) return;

            // Set up ARIA attributes
            stars.forEach((star, index) => {
                star.setAttribute('tabindex', index === 0 ? '0' : '-1');
                star.setAttribute('role', 'radio');
                star.setAttribute('aria-checked', 'false');
            });

            stars.forEach((star, index) => {
                const rating = parseInt(star.getAttribute('data-rating'));

                // Mouse events
                star.addEventListener('mouseenter', () => {
                    this.highlightStars(rating, 'hover');
                });

                star.addEventListener('mouseleave', () => {
                    this.highlightStars(state.selectedRating, 'active');
                });

                star.addEventListener('click', () => {
                    this.selectRating(rating, stars);
                });

                // Keyboard events
                star.addEventListener('keydown', (e) => {
                    let newIndex = index;

                    switch (e.key) {
                        case 'ArrowRight':
                        case 'ArrowUp':
                            e.preventDefault();
                            newIndex = Math.min(index + 1, stars.length - 1);
                            break;
                        case 'ArrowLeft':
                        case 'ArrowDown':
                            e.preventDefault();
                            newIndex = Math.max(index - 1, 0);
                            break;
                        case 'Enter':
                        case ' ':
                            e.preventDefault();
                            this.selectRating(rating, stars);
                            return;
                        case 'Home':
                            e.preventDefault();
                            newIndex = 0;
                            break;
                        case 'End':
                            e.preventDefault();
                            newIndex = stars.length - 1;
                            break;
                        default:
                            return;
                    }

                    // Move focus
                    stars[newIndex].focus();
                    stars.forEach((s, i) => {
                        s.setAttribute('tabindex', i === newIndex ? '0' : '-1');
                    });

                    // Preview the rating
                    this.highlightStars(newIndex + 1, 'hover');
                });

                star.addEventListener('focus', () => {
                    this.highlightStars(rating, 'hover');
                });

                star.addEventListener('blur', () => {
                    this.highlightStars(state.selectedRating, 'active');
                });
            });
        },

        /**
         * Highlight stars up to rating
         * @param {number} rating - Rating value
         * @param {string} className - Class to apply ('hover' or 'active')
         */
        highlightStars(rating, className) {
            const stars = elements.ratingStars?.querySelectorAll('.review-modal__star');
            if (!stars) return;

            stars.forEach(star => {
                const starRating = parseInt(star.getAttribute('data-rating'));
                star.classList.remove('active', 'hover');
                if (starRating <= rating) {
                    star.classList.add(className);
                }
            });
        },

        /**
         * Select rating
         * @param {number} rating - Selected rating
         * @param {NodeList} stars - Star elements
         */
        selectRating(rating, stars) {
            state.selectedRating = rating;
            this.highlightStars(rating, 'active');
            
            if (elements.ratingValue) {
                elements.ratingValue.value = rating;
            }
            
            if (elements.ratingText) {
                elements.ratingText.textContent = Utils.t(`reviews.rating.${rating}`);
            }

            // Update ARIA states
            stars.forEach(s => {
                const starRating = parseInt(s.getAttribute('data-rating'));
                s.setAttribute('aria-checked', starRating === rating ? 'true' : 'false');
            });

            // Remove validation error if exists
            const ratingField = elements.ratingStars?.closest('.review-modal__field');
            ratingField?.querySelector('.field-error')?.remove();
        },

        /**
         * Initialize character count
         */
        initCharCount() {
            const textarea = document.getElementById('review-content');
            if (!textarea || !elements.charCount) return;

            const maxLength = parseInt(textarea.getAttribute('maxlength')) || 500;

            textarea.addEventListener('input', () => {
                const currentLength = textarea.value.length;
                elements.charCount.textContent = currentLength;

                // Update color based on length
                const charCountContainer = elements.charCount.parentElement;
                if (charCountContainer) {
                    charCountContainer.classList.toggle('warning', currentLength > maxLength * 0.8);
                    charCountContainer.classList.toggle('danger', currentLength >= maxLength);
                }
            });
        },

        /**
         * Initialize image upload
         */
        initImageUpload() {
            if (!elements.imageUpload || !elements.uploadArea) return;

            const maxFiles = 5;
            const maxSize = 5 * 1024 * 1024; // 5MB

            // Drag and drop
            ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
                elements.uploadArea.addEventListener(eventName, (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                });
            });

            ['dragenter', 'dragover'].forEach(eventName => {
                elements.uploadArea.addEventListener(eventName, () => {
                    elements.uploadArea.classList.add('dragover');
                });
            });

            ['dragleave', 'drop'].forEach(eventName => {
                elements.uploadArea.addEventListener(eventName, () => {
                    elements.uploadArea.classList.remove('dragover');
                });
            });

            elements.uploadArea.addEventListener('drop', (e) => {
                const files = e.dataTransfer.files;
                this.handleFiles(files, maxFiles, maxSize);
            });

            // File input change
            elements.imageUpload.addEventListener('change', (e) => {
                this.handleFiles(e.target.files, maxFiles, maxSize);
                // Reset input to allow selecting same file again
                e.target.value = '';
            });
        },

        /**
         * Handle uploaded files
         * @param {FileList} files - Files to handle
         * @param {number} maxFiles - Maximum number of files
         * @param {number} maxSize - Maximum file size in bytes
         */
        handleFiles(files, maxFiles, maxSize) {
            Array.from(files).forEach(file => {
                // Validate file type
                if (!file.type.startsWith('image/')) {
                    Toast.show(
                        state.currentLang === 'ar' 
                            ? 'يرجى اختيار صور فقط' 
                            : 'Please select images only',
                        'error'
                    );
                    return;
                }

                // Validate file size
                if (file.size > maxSize) {
                    Toast.show(
                        state.currentLang === 'ar' 
                            ? 'حجم الصورة يجب أن يكون أقل من 5 ميجابايت' 
                            : 'Image size must be less than 5MB',
                        'error'
                    );
                    return;
                }

                // Check max files
                if (state.uploadedImages.length >= maxFiles) {
                    Toast.show(
                        state.currentLang === 'ar' 
                            ? `يمكنك رفع ${maxFiles} صور كحد أقصى` 
                            : `You can upload maximum ${maxFiles} images`,
                        'warning'
                    );
                    return;
                }

                // Read file
                const reader = new FileReader();
                reader.onload = (e) => {
                    state.uploadedImages.push({
                        data: e.target.result,
                        name: file.name,
                        size: file.size
                    });
                    this.renderImagePreviews();
                };
                reader.onerror = () => {
                    Toast.show(
                        state.currentLang === 'ar' 
                            ? 'حدث خطأ في قراءة الصورة' 
                            : 'Error reading image',
                        'error'
                    );
                };
                reader.readAsDataURL(file);
            });
        },

        /**
         * Render image previews
         */
        renderImagePreviews() {
            if (!elements.imagePreview) return;

            elements.imagePreview.innerHTML = state.uploadedImages.map((img, index) => `
                <div class="review-modal__preview-item" data-index="${index}">
                    <img src="${img.data}" alt="${Utils.escapeHTML(img.name)}" class="review-modal__preview-img">
                    <button type="button" 
                            class="review-modal__preview-remove" 
                            data-index="${index}"
                            aria-label="${state.currentLang === 'ar' ? 'إزالة الصورة' : 'Remove image'}">
                        ×
                    </button>
                </div>
            `).join('');

            // Bind remove buttons
            elements.imagePreview.querySelectorAll('.review-modal__preview-remove').forEach(btn => {
                btn.addEventListener('click', () => {
                    const index = parseInt(btn.getAttribute('data-index'));
                    state.uploadedImages.splice(index, 1);
                    this.renderImagePreviews();
                });
            });
        },

        /**
         * Initialize real-time validation
         */
        initValidation() {
            const fields = elements.reviewForm?.querySelectorAll('input[required], textarea[required]');
            
            fields?.forEach(field => {
                field.addEventListener('blur', () => {
                    this.validateField(field);
                });

                field.addEventListener('input', Utils.debounce(() => {
                    if (field.classList.contains('is-invalid')) {
                        this.validateField(field);
                    }
                }, 300));
            });
        },

        /**
         * Validate form field
         * @param {HTMLElement} field - Field to validate
         * @returns {boolean} Is valid
         */
        validateField(field) {
            const value = field.value.trim();
            const isValid = field.checkValidity() && value.length > 0;
            
            // Remove previous states
            field.classList.remove('is-valid', 'is-invalid');
            
            // Add appropriate state
            field.classList.add(isValid ? 'is-valid' : 'is-invalid');
            
            // Show/hide error message
            let errorEl = field.parentElement?.querySelector('.field-error');
            
            if (!isValid) {
                if (!errorEl) {
                    errorEl = document.createElement('span');
                    errorEl.className = 'field-error';
                    errorEl.setAttribute('role', 'alert');
                    field.parentElement?.appendChild(errorEl);
                }
                
                if (value.length === 0) {
                    errorEl.textContent = Utils.t('reviews.validation.required');
                } else if (field.type === 'email' && !field.validity.valid) {
                    errorEl.textContent = Utils.t('reviews.validation.email');
                } else if (field.minLength && value.length < field.minLength) {
                    errorEl.textContent = Utils.t('reviews.validation.minLength', { min: field.minLength });
                }
            } else if (errorEl) {
                errorEl.remove();
            }
            
            return isValid;
        },

        /**
         * Validate entire form
         * @returns {boolean} Is form valid
         */
        validateForm() {
            let isValid = true;

            // Validate rating
            if (!state.selectedRating) {
                const ratingField = elements.ratingStars?.closest('.review-modal__field');
                let errorEl = ratingField?.querySelector('.field-error');
                
                if (!errorEl && ratingField) {
                    errorEl = document.createElement('span');
                    errorEl.className = 'field-error';
                    errorEl.setAttribute('role', 'alert');
                    ratingField.appendChild(errorEl);
                }
                
                if (errorEl) {
                    errorEl.textContent = Utils.t('reviews.validation.rating');
                }
                
                isValid = false;
            }

            // Validate other fields
            const fields = elements.reviewForm?.querySelectorAll('input[required], textarea[required]');
            fields?.forEach(field => {
                if (!this.validateField(field)) {
                    isValid = false;
                }
            });

            return isValid;
        },

        /**
         * Handle form submission
         */
        handleSubmit() {
            // Validate form
            if (!this.validateForm()) {
                Toast.show(
                    state.currentLang === 'ar' 
                        ? 'يرجى ملء جميع الحقول المطلوبة' 
                        : 'Please fill all required fields',
                    'error'
                );
                return;
            }

            const formData = new FormData(elements.reviewForm);
            const submitBtn = elements.reviewForm?.querySelector('.review-modal__submit');

            if (submitBtn) {
                submitBtn.classList.add('loading');
                submitBtn.disabled = true;
            }

            // Simulate API call
            setTimeout(() => {
                try {
                    // Create new review
                    const newReview = {
                        id: Date.now(),
                        author: {
                            name: { 
                                ar: formData.get('name'), 
                                en: formData.get('name') 
                            },
                            avatar: null,
                            verified: false
                        },
                        rating: state.selectedRating,
                        title: { 
                            ar: formData.get('title'), 
                            en: formData.get('title') 
                        },
                        content: { 
                            ar: formData.get('content'), 
                            en: formData.get('content') 
                        },
                        images: state.uploadedImages.map(img => img.data),
                        product: {
                            name: { ar: 'منتج جديد', en: 'New Product' },
                            category: { ar: 'جلابيات', en: 'Jalabiyas' },
                            image: 'https://via.placeholder.com/80x80/2f3b8f/ffffff?text=New'
                        },
                        date: new Date().toISOString().split('T')[0],
                        helpful: 0,
                        isHelpful: false
                    };

                    // Add to reviews
                    state.reviews.unshift(newReview);
                    state.filteredReviews.unshift(newReview);

                    // Re-render
                    ReviewsGrid.render();

                    // Close modal
                    this.close();

                    // Show success
                    Toast.show(Utils.t('reviews.modal.success'), 'success');

                    // Scroll to reviews section
                    elements.section?.scrollIntoView({ behavior: 'smooth', block: 'start' });

                } catch (error) {
                    console.error('Error submitting review:', error);
                    Toast.show(Utils.t('reviews.modal.error'), 'error');
                } finally {
                    if (submitBtn) {
                        submitBtn.classList.remove('loading');
                        submitBtn.disabled = false;
                    }
                }
            }, 1500);
        }
    };

    // ============================================
    // SCROLL ANIMATIONS MODULE
    // ============================================
    const ScrollAnimations = {
        observer: null,

        /**
         * Initialize scroll animations
         */
        init() {
            if (!('IntersectionObserver' in window) || Utils.prefersReducedMotion()) {
                this.showAll();
                return;
            }

            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        this.observer.unobserve(entry.target);
                    }
                });
            }, { 
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            // Observe elements
            this.observeElements();
        },

        /**
         * Observe animatable elements
         */
        observeElements() {
            const elementsToObserve = [
                elements.summary,
                elements.socialProof,
                ...document.querySelectorAll('.reviews__header'),
                ...document.querySelectorAll('.reviews__filter'),
                ...document.querySelectorAll('.reviews__highlights')
            ].filter(Boolean);

            elementsToObserve.forEach(el => {
                if (this.observer) {
                    this.observer.observe(el);
                }
            });
        },

        /**
         * Show all elements (fallback for no JS or reduced motion)
         */
        showAll() {
            const elements = document.querySelectorAll(
                '.reviews__summary, .reviews__social-proof, .reviews__header, .reviews__filter, .reviews__highlights'
            );
            
            elements.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
                el.classList.add('in-view');
            });
        },

        /**
         * Destroy observer
         */
        destroy() {
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
            }
        }
    };

    // ============================================
    // LANGUAGE SYNC MODULE
    // ============================================
    const LanguageSync = {
        observer: null,

        /**
         * Initialize language sync
         */
        init() {
            // Watch for language changes on html element
            this.observer = new MutationObserver((mutations) => {
                mutations.forEach((mutation) => {
                    if (mutation.attributeName === 'lang') {
                        const newLang = document.documentElement.lang;
                        if (newLang !== state.currentLang) {
                            state.currentLang = newLang;
                            this.updateSection();
                        }
                    }
                    if (mutation.attributeName === 'dir') {
                        // Handle RTL/LTR change
                        this.handleDirectionChange();
                    }
                });
            });

            this.observer.observe(document.documentElement, {
                attributes: true,
                attributeFilter: ['lang', 'dir']
            });

            // Initial sync
            state.currentLang = document.documentElement.lang || 'ar';
        },

        /**
         * Update section with new language
         */
        updateSection() {
            // Update text content elements
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[state.currentLang]?.[key]) {
                    // Preserve child elements (like icons)
                    const childElements = Array.from(el.children);
                    el.textContent = translations[state.currentLang][key];
                    childElements.forEach(child => el.prepend(child));
                }
            });

            // Update placeholder translations
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (translations[state.currentLang]?.[key]) {
                    el.placeholder = translations[state.currentLang][key];
                }
            });

            // Update select options
            document.querySelectorAll('select option[data-i18n]').forEach(option => {
                const key = option.getAttribute('data-i18n');
                if (translations[state.currentLang]?.[key]) {
                    option.textContent = translations[state.currentLang][key];
                }
            });

            // Update aria-labels
            document.querySelectorAll('[data-i18n-aria]').forEach(el => {
                const key = el.getAttribute('data-i18n-aria');
                if (translations[state.currentLang]?.[key]) {
                    el.setAttribute('aria-label', translations[state.currentLang][key]);
                }
            });

            // Re-render reviews with new language
            ReviewsGrid.render();
            
            // Re-render overall stars
            ReviewsGrid.renderOverallStars();

            // Update carousel pagination labels
            if (state.currentView === 'carousel') {
                Carousel.updatePagination();
            }
        },

        /**
         * Handle direction change (RTL/LTR)
         */
        handleDirectionChange() {
            // Reset carousel position for proper RTL/LTR handling
            if (state.currentView === 'carousel') {
                Carousel.reset();
            }
        },

        /**
         * Destroy observer
         */
        destroy() {
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
            }
        }
    };

    // ============================================
    // ACCESSIBILITY ENHANCEMENTS
    // ============================================
    const Accessibility = {
        /**
         * Initialize accessibility features
         */
        init() {
            this.setupSkipLinks();
            this.setupReducedMotion();
            this.setupHighContrast();
        },

        /**
         * Setup skip links for keyboard navigation
         */
        setupSkipLinks() {
            // Add skip link to reviews section if not exists
            const existingSkip = document.querySelector('a[href="#reviews"]');
            if (!existingSkip && elements.section) {
                elements.section.setAttribute('tabindex', '-1');
            }
        },

        /**
         * Handle reduced motion preference
         */
        setupReducedMotion() {
            const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
            
            const handleChange = (e) => {
                if (e.matches) {
                    Carousel.stopAutoPlay();
                    document.documentElement.classList.add('reduced-motion');
                } else {
                    if (state.currentView === 'carousel') {
                        Carousel.startAutoPlay();
                    }
                    document.documentElement.classList.remove('reduced-motion');
                }
            };

            mediaQuery.addEventListener('change', handleChange);
            handleChange(mediaQuery);
        },

        /**
         * Handle high contrast mode
         */
        setupHighContrast() {
            const mediaQuery = window.matchMedia('(prefers-contrast: high)');
            
            const handleChange = (e) => {
                document.documentElement.classList.toggle('high-contrast', e.matches);
            };

            mediaQuery.addEventListener('change', handleChange);
            handleChange(mediaQuery);
        }
    };

    // ============================================
    // INITIALIZATION
    // ============================================
    function init() {
        // Check if section exists
        if (!elements.section) {
            console.warn('⚠️ Reviews section not found');
            return;
        }

        // Initialize all modules
        Toast.init();
        ReviewsGrid.init();
        FilterSort.init();
        ViewToggle.init();
        LoadMore.init();
        Carousel.init();
        ReviewModal.init();
        ScrollAnimations.init();
        LanguageSync.init();
        Accessibility.init();

        // Log success
        console.log('⭐ Reviews Section initialized successfully!');

        // Expose API for external use (optional)
        window.ReviewsSection = {
            getState: () => ({ ...state }),
            setLanguage: (lang) => {
                document.documentElement.lang = lang;
            },
            refresh: () => {
                ReviewsGrid.render();
            },
            openWriteReview: () => {
                ReviewModal.open();
            }
        };
    }

    // ============================================
    // CLEANUP (for SPA navigation)
    // ============================================
    function cleanup() {
        Carousel.stopAutoPlay();
        ScrollAnimations.destroy();
        LanguageSync.destroy();
        Lightbox.close();
    }

    // Handle page unload
    window.addEventListener('beforeunload', cleanup);

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();


/**
 * ============================================
 * FOOTER SECTION MODULE
 * ============================================
 * 
 * This module handles all functionality for the Footer section including:
 * - Newsletter subscription form
 * - Language switcher
 * - Back to top button
 * - Scroll animations
 * - Social links tracking
 * - Accessibility features
 */

(function() {
    'use strict';

    // ============================================
    // TRANSLATIONS
    // ============================================
    const translations = {
        ar: {
            'footer.newsletter.title': 'اشترك في نشرتنا البريدية',
            'footer.newsletter.desc': 'احصل على أحدث العروض والمنتجات الجديدة مباشرة في بريدك',
            'footer.newsletter.placeholder': 'أدخل بريدك الإلكتروني',
            'footer.newsletter.btn': 'اشترك الآن',
            'footer.newsletter.success': 'شكراً لاشتراكك!',
            'footer.newsletter.error.required': 'يرجى إدخال البريد الإلكتروني',
            'footer.newsletter.error.invalid': 'يرجى إدخال بريد إلكتروني صحيح',
            'footer.newsletter.error.exists': 'هذا البريد مسجل مسبقاً',
            'footer.brand.name': 'اللبيس السوداني',
            'footer.brand.tagline': 'أصالة وأناقة',
            'footer.brand.desc': 'متجرك المفضل للجلاليب السودانية. نقدم أجود أنواع الأقمشة والتصاميم التراثية والعصرية بأسعار منافسة.',
            'footer.social.follow': 'تابعنا على:',
            'footer.quickLinks.title': 'روابط سريعة',
            'footer.quickLinks.home': 'الرئيسية',
            'footer.quickLinks.products': 'المنتجات',
            'footer.quickLinks.offers': 'العروض',
            'footer.quickLinks.about': 'من نحن',
            'footer.quickLinks.contact': 'اتصل بنا',
            'footer.categories.title': 'التصنيفات',
            'footer.categories.men': 'جلاليب رجالية',
            'footer.categories.women': 'عبايات نسائية',
            'footer.categories.kids': 'جلاليب أطفال',
            'footer.categories.accessories': 'الإكسسوارات',
            'footer.categories.new': 'وصل حديثاً',
            'footer.service.title': 'خدمة العملاء',
            'footer.service.faq': 'الأسئلة الشائعة',
            'footer.service.shipping': 'الشحن والتوصيل',
            'footer.service.returns': 'الإرجاع والاستبدال',
            'footer.service.sizeGuide': 'دليل المقاسات',
            'footer.service.privacy': 'سياسة الخصوصية',
            'footer.service.terms': 'الشروط والأحكام',
            'footer.contact.title': 'تواصل معنا',
            'footer.contact.address': 'العنوان:',
            'footer.contact.addressValue': ' الرياض - شارع غبيرا العام',
            'footer.contact.phone': 'الهاتف:',
            'footer.contact.email': 'البريد:',
            'footer.contact.hours': 'ساعات العمل:',
            'footer.contact.hoursValue': 'السبت - الخميس: 9 ص - 9 م',
            'footer.payment.label': 'طرق الدفع:',
            'footer.copyright.text': '© 2026 اللبيس السوداني. جميع الحقوق محفوظة.',
            'footer.language.label': 'اللغة:',
            'footer.language.ar': 'العربية',
            'footer.language.en': 'English',
            'footer.backToTop': 'العودة للأعلى'
        },
        en: {
            'footer.newsletter.title': 'Subscribe to Our Newsletter',
            'footer.newsletter.desc': 'Get the latest offers and new products directly in your inbox',
            'footer.newsletter.placeholder': 'Enter your email address',
            'footer.newsletter.btn': 'Subscribe Now',
            'footer.newsletter.success': 'Thank you for subscribing!',
            'footer.newsletter.error.required': 'Please enter your email',
            'footer.newsletter.error.invalid': 'Please enter a valid email',
            'footer.newsletter.error.exists': 'This email is already registered',
            'footer.brand.name': 'Sudanese Elegante',
            'footer.brand.tagline': 'Authenticity & Elegance',
            'footer.brand.desc': 'Your favorite store for authentic Sudanese jalabiyas. We offer the finest fabrics and traditional and modern designs at competitive prices.',
            'footer.social.follow': 'Follow us:',
            'footer.quickLinks.title': 'Quick Links',
            'footer.quickLinks.home': 'Home',
            'footer.quickLinks.products': 'Products',
            'footer.quickLinks.offers': 'Offers',
            'footer.quickLinks.about': 'About Us',
            'footer.quickLinks.contact': 'Contact Us',
            'footer.categories.title': 'Categories',
            'footer.categories.men': 'Men\'s Jalabiyas',
            'footer.categories.women': 'Women\'s Ebaya',
            'footer.categories.kids': 'Kids\' Jalabiyas',
            'footer.categories.accessories': 'Accessories',
            'footer.categories.new': 'New Arrivals',
            'footer.service.title': 'Customer Service',
            'footer.service.faq': 'FAQ',
            'footer.service.shipping': 'Shipping & Delivery',
            'footer.service.returns': 'Returns & Exchange',
            'footer.service.sizeGuide': 'Size Guide',
            'footer.service.privacy': 'Privacy Policy',
            'footer.service.terms': 'Terms & Conditions',
            'footer.contact.title': 'Contact Us',
            'footer.contact.address': 'Address:',
            'footer.contact.addressValue': 'Khartoum, Sudan - Nile Street',
            'footer.contact.phone': 'Phone:',
            'footer.contact.email': 'Email:',
            'footer.contact.hours': 'Working Hours:',
            'footer.contact.hoursValue': 'Sat - Thu: 9 AM - 9 PM',
            'footer.payment.label': 'Payment Methods:',
            'footer.copyright.text': '© 2024 Sudan Jalabiyas. All rights reserved.',
            'footer.language.label': 'Language:',
            'footer.language.ar': 'العربية',
            'footer.language.en': 'English',
            'footer.backToTop': 'Back to Top'
        }
    };

    // ============================================
    // STATE
    // ============================================
    const state = {
        currentLang: document.documentElement.lang || 'ar',
        isLanguageDropdownOpen: false,
        newsletterSubmitting: false
    };

    // ============================================
    // DOM ELEMENTS
    // ============================================
    const elements = {
        footer: document.getElementById('footer'),
        newsletterForm: document.getElementById('newsletter-form'),
        newsletterEmail: document.getElementById('newsletter-email'),
        newsletterError: document.getElementById('newsletter-error'),
        newsletterSuccess: document.getElementById('newsletter-success'),
        langToggle: document.getElementById('footer-lang-toggle'),
        langDropdown: document.getElementById('footer-lang-dropdown'),
        currentLangDisplay: document.getElementById('footer-current-lang'),
        backToTop: document.getElementById('back-to-top'),
        animatedElements: null // Will be populated on init
    };

    // ============================================
    // UTILITY FUNCTIONS
    // ============================================
    const Utils = {
        /**
         * Get translated text
         * @param {string} key - Translation key
         * @returns {string} Translated text
         */
        t(key) {
            return translations[state.currentLang]?.[key] || key;
        },

        /**
         * Validate email format
         * @param {string} email - Email to validate
         * @returns {boolean} Is valid
         */
        isValidEmail(email) {
            const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return regex.test(email);
        },

        /**
         * Debounce function
         * @param {Function} func - Function to debounce
         * @param {number} wait - Wait time in ms
         * @returns {Function} Debounced function
         */
        debounce(func, wait) {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        },

        /**
         * Throttle function
         * @param {Function} func - Function to throttle
         * @param {number} limit - Time limit in ms
         * @returns {Function} Throttled function
         */
        throttle(func, limit) {
            let inThrottle;
            return function(...args) {
                if (!inThrottle) {
                    func.apply(this, args);
                    inThrottle = true;
                    setTimeout(() => inThrottle = false, limit);
                }
            };
        },

        /**
         * Check if reduced motion is preferred
         * @returns {boolean} Prefers reduced motion
         */
        prefersReducedMotion() {
            return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        },

        /**
         * Escape HTML to prevent XSS
         * @param {string} str - String to escape
         * @returns {string} Escaped string
         */
        escapeHTML(str) {
            const div = document.createElement('div');
            div.textContent = str;
            return div.innerHTML;
        }
    };

    // ============================================
    // NEWSLETTER MODULE
    // ============================================
    const Newsletter = {
        /**
         * Initialize newsletter functionality
         */
        init() {
            if (!elements.newsletterForm) return;
            this.bindEvents();
        },

        /**
         * Bind events
         */
        bindEvents() {
            // Form submission
            elements.newsletterForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleSubmit();
            });

            // Real-time validation on input
            elements.newsletterEmail?.addEventListener('input', Utils.debounce(() => {
                this.clearMessages();
            }, 300));

            // Clear error on focus
            elements.newsletterEmail?.addEventListener('focus', () => {
                this.clearMessages();
            });
        },

        /**
         * Handle form submission
         */
        async handleSubmit() {
            if (state.newsletterSubmitting) return;

            const email = elements.newsletterEmail?.value.trim();

            // Validate
            if (!email) {
                this.showError(Utils.t('footer.newsletter.error.required'));
                return;
            }

            if (!Utils.isValidEmail(email)) {
                this.showError(Utils.t('footer.newsletter.error.invalid'));
                return;
            }

            // Submit
            state.newsletterSubmitting = true;
            this.setLoading(true);

            try {
                // Simulate API call
                await this.submitToAPI(email);
                
                // Success
                this.showSuccess();
                elements.newsletterForm.reset();

                // Track event (for analytics)
                this.trackSubscription(email);

            } catch (error) {
                console.error('Newsletter subscription error:', error);
                this.showError(error.message || Utils.t('footer.newsletter.error.invalid'));
            } finally {
                state.newsletterSubmitting = false;
                this.setLoading(false);
            }
        },

        /**
         * Simulate API submission
         * @param {string} email - Email to submit
         * @returns {Promise} API response
         */
        submitToAPI(email) {
            return new Promise((resolve, reject) => {
                setTimeout(() => {
                    // Simulate random success/failure for demo
                    const success = Math.random() > 0.1;
                    if (success) {
                        resolve({ success: true });
                    } else {
                        reject(new Error(Utils.t('footer.newsletter.error.exists')));
                    }
                }, 1500);
            });
        },

        /**
         * Set loading state
         * @param {boolean} isLoading - Is loading
         */
        setLoading(isLoading) {
            const btn = elements.newsletterForm.querySelector('.footer__newsletter-btn');
            if (!btn) return;

            btn.disabled = isLoading;
            btn.classList.toggle('loading', isLoading);

            if (isLoading) {
                btn.dataset.originalText = btn.innerHTML;
                btn.innerHTML = `
                    <svg class="spinner" viewBox="0 0 24 24" width="20" height="20">
                        <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="31.4" stroke-linecap="round">
                            <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite"/>
                        </circle>
                    </svg>
                    <span>${state.currentLang === 'ar' ? 'جاري الإرسال...' : 'Sending...'}</span>
                `;
            } else if (btn.dataset.originalText) {
                btn.innerHTML = btn.dataset.originalText;
            }
        },

        /**
         * Show error message
         * @param {string} message - Error message
         */
        showError(message) {
            if (!elements.newsletterError) return;

            elements.newsletterSuccess.hidden = true;
            elements.newsletterError.textContent = message;
            elements.newsletterError.hidden = false;

            // Add shake animation
            elements.newsletterEmail?.classList.add('shake');
            setTimeout(() => {
                elements.newsletterEmail?.classList.remove('shake');
            }, 500);

            // Focus on input
            elements.newsletterEmail?.focus();
        },

        /**
         * Show success message
         */
        showSuccess() {
            if (!elements.newsletterSuccess) return;

            elements.newsletterError.hidden = true;
            elements.newsletterSuccess.hidden = false;

            // Hide after delay
            setTimeout(() => {
                elements.newsletterSuccess.hidden = true;
            }, 5000);
        },

        /**
         * Clear all messages
         */
        clearMessages() {
            if (elements.newsletterError) elements.newsletterError.hidden = true;
            if (elements.newsletterSuccess) elements.newsletterSuccess.hidden = true;
        },

        /**
         * Track subscription for analytics
         * @param {string} email - Subscribed email
         */
        trackSubscription(email) {
            // Send to analytics (Google Analytics, etc.)
            if (typeof gtag === 'function') {
                gtag('event', 'newsletter_signup', {
                    event_category: 'engagement',
                    event_label: 'footer_newsletter'
                });
            }

            console.log('📧 Newsletter subscription tracked:', email.replace(/(.{3}).*(@.*)/, '$1***$2'));
        }
    };

    // ============================================
    // LANGUAGE SWITCHER MODULE
    // ============================================
    const LanguageSwitcher = {
        /**
         * Initialize language switcher
         */
        init() {
            if (!elements.langToggle || !elements.langDropdown) return;
            this.bindEvents();
            this.updateDisplay();
        },

        /**
         * Bind events
         */
        bindEvents() {
            // Toggle dropdown
            elements.langToggle.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleDropdown();
            });

            // Language options
            elements.langDropdown.querySelectorAll('.footer__language-option').forEach(option => {
                option.addEventListener('click', () => {
                    const lang = option.getAttribute('data-lang');
                    this.setLanguage(lang);
                });
            });

            // Close on outside click
            document.addEventListener('click', (e) => {
                if (!elements.langToggle.contains(e.target) && !elements.langDropdown.contains(e.target)) {
                    this.closeDropdown();
                }
            });

            // Keyboard navigation
            elements.langToggle.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.toggleDropdown();
                } else if (e.key === 'Escape') {
                    this.closeDropdown();
                }
            });

            elements.langDropdown.addEventListener('keydown', (e) => {
                if (e.key === 'Escape') {
                    this.closeDropdown();
                    elements.langToggle.focus();
                }
            });
        },

        /**
         * Toggle dropdown
         */
        toggleDropdown() {
            state.isLanguageDropdownOpen = !state.isLanguageDropdownOpen;
            elements.langDropdown.hidden = !state.isLanguageDropdownOpen;
            elements.langToggle.setAttribute('aria-expanded', state.isLanguageDropdownOpen);

            if (state.isLanguageDropdownOpen) {
                // Focus first option
                const firstOption = elements.langDropdown.querySelector('.footer__language-option');
                firstOption?.focus();
            }
        },

        /**
         * Close dropdown
         */
        closeDropdown() {
            state.isLanguageDropdownOpen = false;
            elements.langDropdown.hidden = true;
            elements.langToggle.setAttribute('aria-expanded', 'false');
        },

        /**
         * Set language
         * @param {string} lang - Language code (ar/en)
         */
        setLanguage(lang) {
            if (lang === state.currentLang) {
                this.closeDropdown();
                return;
            }

            state.currentLang = lang;

            // Update HTML attributes
            document.documentElement.lang = lang;
            document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

            // Update display
            this.updateDisplay();

            // Update active state
            elements.langDropdown.querySelectorAll('.footer__language-option').forEach(option => {
                const isActive = option.getAttribute('data-lang') === lang;
                option.classList.toggle('active', isActive);
                option.querySelector('.footer__language-check')?.toggleAttribute('hidden', !isActive);
            });

            // Update all translatable elements
            this.updateTranslations();

            // Close dropdown
            this.closeDropdown();

            // Dispatch custom event for other modules
            document.dispatchEvent(new CustomEvent('languageChanged', { 
                detail: { language: lang } 
            }));

            // Track event
            this.trackLanguageChange(lang);
        },

        /**
         * Update current language display
         */
        updateDisplay() {
            if (elements.currentLangDisplay) {
                elements.currentLangDisplay.textContent = state.currentLang === 'ar' ? 'العربية' : 'English';
            }
        },

        /**
         * Update all translatable elements
         */
        updateTranslations() {
            // Update text content
            document.querySelectorAll('[data-i18n]').forEach(el => {
                const key = el.getAttribute('data-i18n');
                if (translations[state.currentLang]?.[key]) {
                    // Preserve SVG children
                    const svgChild = el.querySelector('svg');
                    el.textContent = translations[state.currentLang][key];
                    if (svgChild) {
                        el.prepend(svgChild);
                    }
                }
            });

            // Update placeholders
            document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
                const key = el.getAttribute('data-i18n-placeholder');
                if (translations[state.currentLang]?.[key]) {
                    el.placeholder = translations[state.currentLang][key];
                }
            });

            // Update aria-labels
            document.querySelectorAll('[data-i18n-aria]').forEach(el => {
                const key = el.getAttribute('data-i18n-aria');
                if (translations[state.currentLang]?.[key]) {
                    el.setAttribute('aria-label', translations[state.currentLang][key]);
                }
            });
        },

        /**
         * Track language change
         * @param {string} lang - New language
         */
        trackLanguageChange(lang) {
            if (typeof gtag === 'function') {
                gtag('event', 'language_change', {
                    event_category: 'engagement',
                    event_label: lang
                });
            }
            console.log('🌐 Language changed to:', lang);
        }
    };

    // ============================================
    // BACK TO TOP MODULE
    // ============================================
    const BackToTop = {
        /**
         * Initialize back to top button
         */
        init() {
            if (!elements.backToTop) return;
            this.bindEvents();
            this.checkVisibility();
        },

        /**
         * Bind events
         */
        bindEvents() {
            // Click to scroll
            elements.backToTop.addEventListener('click', () => {
                this.scrollToTop();
            });

            // Keyboard support
            elements.backToTop.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    this.scrollToTop();
                }
            });

            // Show/hide on scroll
            window.addEventListener('scroll', Utils.throttle(() => {
                this.checkVisibility();
            }, 100));
        },

        /**
         * Scroll to top
         */
        scrollToTop() {
            const scrollBehavior = Utils.prefersReducedMotion() ? 'auto' : 'smooth';
            
            window.scrollTo({
                top: 0,
                behavior: scrollBehavior
            });

            // Focus on main content or skip link
            const mainContent = document.querySelector('main') || document.querySelector('#main');
            if (mainContent) {
                mainContent.setAttribute('tabindex', '-1');
                mainContent.focus();
                mainContent.removeAttribute('tabindex');
            }
        },

        /**
         * Check visibility based on scroll position
         */
        checkVisibility() {
            const scrollY = window.scrollY || window.pageYOffset;
            const showThreshold = 300;
            
            if (scrollY > showThreshold) {
                elements.backToTop.classList.add('visible');
                elements.backToTop.removeAttribute('hidden');
            } else {
                elements.backToTop.classList.remove('visible');
            }
        }
    };

    // ============================================
    // SCROLL ANIMATIONS MODULE
    // ============================================
    const ScrollAnimations = {
        observer: null,

        /**
         * Initialize scroll animations
         */
        init() {
            if (Utils.prefersReducedMotion()) {
                this.showAll();
                return;
            }

            if (!('IntersectionObserver' in window)) {
                this.showAll();
                return;
            }

            this.createObserver();
            this.observeElements();
        },

        /**
         * Create intersection observer
         */
        createObserver() {
            this.observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in-view');
                        this.observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });
        },

        /**
         * Observe animatable elements
         */
        observeElements() {
            elements.animatedElements = elements.footer?.querySelectorAll(
                '.footer__newsletter, .footer__brand, .footer__links, .footer__contact'
            );

            elements.animatedElements?.forEach(el => {
                this.observer.observe(el);
            });
        },

        /**
         * Show all elements (fallback)
         */
        showAll() {
            const animatedElements = elements.footer?.querySelectorAll(
                '.footer__newsletter, .footer__brand, .footer__links, .footer__contact'
            );

            animatedElements?.forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
                el.classList.add('in-view');
            });
        },

        /**
         * Destroy observer
         */
        destroy() {
            if (this.observer) {
                this.observer.disconnect();
                this.observer = null;
            }
        }
    };

    // ============================================
    // SOCIAL LINKS MODULE
    // ============================================
    const SocialLinks = {
        /**
         * Initialize social links tracking
         */
        init() {
            this.bindEvents();
        },

        /**
         * Bind events
         */
        bindEvents() {
            const socialLinks = elements.footer?.querySelectorAll('.footer__social-link');
            
            socialLinks?.forEach(link => {
                link.addEventListener('click', (e) => {
                    this.trackClick(link);
                });
            });
        },

        /**
         * Track social link click
         * @param {HTMLElement} link - Clicked link
         */
        trackClick(link) {
            const platform = link.getAttribute('aria-label') || 'unknown';
            
            if (typeof gtag === 'function') {
                gtag('event', 'social_click', {
                    event_category: 'engagement',
                    event_label: platform
                });
            }

            console.log('📱 Social link clicked:', platform);
        }
    };

    // ============================================
    // FOOTER LINKS MODULE
    // ============================================
    const FooterLinks = {
        /**
         * Initialize footer links
         */
        init() {
            this.bindEvents();
        },

        /**
         * Bind events
         */
        bindEvents() {
            const footerLinks = elements.footer?.querySelectorAll('.footer__link');
            
            footerLinks?.forEach(link => {
                // Add smooth scroll for anchor links
                if (link.getAttribute('href')?.startsWith('#')) {
                    link.addEventListener('click', (e) => {
                        this.handleAnchorClick(e, link);
                    });
                }

                // Track clicks
                link.addEventListener('click', () => {
                    this.trackClick(link);
                });
            });
        },

        /**
         * Handle anchor link click
         * @param {Event} e - Click event
         * @param {HTMLElement} link - Clicked link
         */
        handleAnchorClick(e, link) {
            const targetId = link.getAttribute('href');
            if (!targetId || targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (!targetElement) return;

            e.preventDefault();

            const scrollBehavior = Utils.prefersReducedMotion() ? 'auto' : 'smooth';
            const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
            const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: scrollBehavior
            });

            // Update URL without scrolling
            history.pushState(null, '', targetId);

            // Focus on target
            targetElement.setAttribute('tabindex', '-1');
            targetElement.focus();
        },

        /**
         * Track link click
         * @param {HTMLElement} link - Clicked link
         */
        trackClick(link) {
            const linkText = link.textContent?.trim() || 'unknown';
            
            if (typeof gtag === 'function') {
                gtag('event', 'footer_link_click', {
                    event_category: 'navigation',
                    event_label: linkText
                });
            }
        }
    };

    // ============================================
    // ACCESSIBILITY MODULE
    // ============================================
    const Accessibility = {
        /**
         * Initialize accessibility features
         */
        init() {
            this.setupKeyboardNav();
            this.setupAriaLive();
        },

        /**
         * Setup keyboard navigation
         */
        setupKeyboardNav() {
            // Make footer sections focusable
            const sections = elements.footer?.querySelectorAll('.footer__brand, .footer__links, .footer__contact');
            
            sections?.forEach(section => {
                section.setAttribute('role', 'region');
            });
        },

        /**
         * Setup aria-live regions
         */
        setupAriaLive() {
            // Newsletter error/success messages already have role="alert" and role="status"
        }
    };

    // ============================================
    // INITIALIZATION
    // ============================================
    function init() {
        // Check if footer exists
        if (!elements.footer) {
            console.warn('⚠️ Footer section not found');
            return;
        }

        // Initialize all modules
        Newsletter.init();
        LanguageSwitcher.init();
        BackToTop.init();
        ScrollAnimations.init();
        SocialLinks.init();
        FooterLinks.init();
        Accessibility.init();

        // Log success
        console.log('🦶 Footer Section initialized successfully!');

        // Expose API for external use
        window.FooterSection = {
            getState: () => ({ ...state }),
            setLanguage: (lang) => LanguageSwitcher.setLanguage(lang),
            scrollToTop: () => BackToTop.scrollToTop(),
            subscribeNewsletter: (email) => Newsletter.handleSubmit(email)
        };
    }

    // ============================================
    // CLEANUP
    // ============================================
    function cleanup() {
        ScrollAnimations.destroy();
    }

    // Handle page unload
    window.addEventListener('beforeunload', cleanup);

    // Run when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();