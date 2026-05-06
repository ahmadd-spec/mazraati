import React, { useState, useRef, useEffect } from 'react';
import { useLocation } from 'wouter';
import { useLang } from './LanguageContext';
import { useStore } from './StoreContext';

const categories = [
  { handle: 'all', labelKey: 'header.allProducts' },
  { handle: 'yogurt', labelKey: 'header.yogurt' },
  { handle: 'milk', labelKey: 'header.milk' },
  { handle: 'laban', labelKey: 'header.laban' },
  { handle: 'cheese', labelKey: 'header.cheese' },
  { handle: 'juice', labelKey: 'header.juice' },
  { handle: 'chicken', labelKey: 'header.chicken' },
  { handle: 'eggs', labelKey: 'header.eggs' },
  { handle: 'butter', labelKey: 'header.butter' },
  { handle: 'ghee', labelKey: 'header.ghee' },
  { handle: 'labneh', labelKey: 'header.labneh' },
  { handle: 'desserts', labelKey: 'header.desserts' },
  { handle: 'vegetables', labelKey: 'header.vegetables' },
  { handle: 'fruits', labelKey: 'header.fruits' },
  { handle: 'herbs', labelKey: 'header.herbs' },
  { handle: 'water', labelKey: 'header.water' },
];

export default function StoreHeader() {
  const { t, lang, toggleLang, isRTL, dir } = useLang();
  const { getCartCount, setCartDrawerOpen, searchQuery, setSearchQuery } = useStore();
  const [, navigate] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const mobileSearchRef = useRef<HTMLInputElement>(null);
  const cartCount = getCartCount();

  useEffect(() => {
    if (searchOpen && mobileSearchRef.current) {
      mobileSearchRef.current.focus();
    }
  }, [searchOpen]);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/store/search?q=${encodeURIComponent(searchQuery)}`);
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  const handleCategoryClick = (handle: string) => {
    if (handle === 'all') {
      navigate('/store');
    } else {
      navigate(`/store/collection/${handle}`);
    }
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-white shadow-sm" dir={dir}>
        {/* Top announcement bar */}
        <div className="bg-[#2d7a4f] text-white text-center text-[10px] sm:text-xs py-1 sm:py-1.5 px-3">
          <span>{t('header.freeShipping')}</span>
        </div>

        {/* Main header row */}
        <div className="border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-2 sm:px-4 py-1.5 sm:py-3 flex items-center justify-between gap-1.5 sm:gap-3">
            {/* Mobile: hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-gray-600 hover:text-gray-900 flex-shrink-0"
              aria-label="Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>

            {/* Logo */}
            <div
              className="flex items-center cursor-pointer flex-shrink-0"
              onClick={() => navigate('/')}
            >
              <img
                src="/mazzraty-logo.png"
                alt="مزرعتي"
                className="logo-img w-auto object-contain"
              />
            </div>

            {/* Desktop Search */}
            <form onSubmit={handleSearch} className="hidden lg:flex flex-1 max-w-xl mx-4">
              <div className="relative w-full">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t('header.searchPlaceholder')}
                  className="w-full border border-gray-300 rounded-full py-2 px-4 text-sm focus:outline-none focus:border-[#2d7a4f] focus:ring-1 focus:ring-[#2d7a4f]"
                  style={{ paddingInlineEnd: '40px' }}
                />
                <button type="submit" className="absolute top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#2d7a4f]" style={{ insetInlineEnd: '12px' }}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
            </form>

            {/* Right actions */}
            <div className="flex items-center gap-0.5 sm:gap-2 flex-shrink-0">
              {/* Language toggle */}
              <button
                onClick={toggleLang}
                className="text-[9px] sm:text-xs font-medium text-gray-600 hover:text-[#2d7a4f] border border-gray-300 rounded-full px-1.5 sm:px-3 py-0.5 sm:py-1.5 transition-colors"
              >
                {lang === 'ar' ? 'EN' : 'عربي'}
              </button>

              {/* Mobile search toggle */}
              <button
                onClick={() => setSearchOpen(!searchOpen)}
                className="lg:hidden p-1.5 text-gray-600 hover:text-[#2d7a4f]"
                aria-label="Search"
              >
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Cart button */}
              <button
                onClick={() => setCartDrawerOpen(true)}
                className="relative p-1.5 text-gray-600 hover:text-[#2d7a4f] transition-colors"
                aria-label="Cart"
              >
                <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 bg-red-500 text-white text-[8px] sm:text-[10px] font-bold rounded-full w-3.5 h-3.5 sm:w-5 sm:h-5 flex items-center justify-center" style={{ insetInlineEnd: '-1px' }}>
                    {cartCount > 99 ? '99+' : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden lg:block border-b border-gray-100 bg-white">
          <div className="max-w-7xl mx-auto px-4">
            <ul className="flex items-center gap-1">
              <li>
                <button
                  onClick={() => navigate('/')}
                  className="px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#2d7a4f] hover:bg-green-50 rounded-t transition-colors"
                >
                  {t('header.home')}
                </button>
              </li>
              {categories.map(cat => (
                <li key={cat.handle}>
                  <button
                    onClick={() => handleCategoryClick(cat.handle)}
                    className="px-4 py-3 text-sm font-medium text-gray-700 hover:text-[#2d7a4f] hover:bg-green-50 rounded-t transition-colors"
                  >
                    {t(cat.labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        {/* Mobile: Horizontal scrollable categories bar */}
        <div className="lg:hidden border-b border-gray-100 bg-white">
          <div className="flex items-center gap-0 px-1 overflow-x-auto mobile-scrollbar-hide" style={{ WebkitOverflowScrolling: 'touch' }}>
            <button
              onClick={() => navigate('/')}
              className="px-2 py-2 text-[11px] font-medium text-gray-600 hover:text-[#2d7a4f] whitespace-nowrap flex-shrink-0"
            >
              {t('header.home')}
            </button>
            {categories.map(cat => (
              <button
                key={cat.handle}
                onClick={() => handleCategoryClick(cat.handle)}
                className="px-2 py-2 text-[11px] font-medium text-gray-600 hover:text-[#2d7a4f] whitespace-nowrap flex-shrink-0"
              >
                {t(cat.labelKey)}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile search bar (expandable) */}
        {searchOpen && (
          <div className="lg:hidden border-b border-gray-100 bg-white p-2">
            <form onSubmit={handleSearch} className="relative">
              <input
                ref={mobileSearchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('header.searchPlaceholder')}
                className="w-full border border-gray-300 rounded-full py-2 px-3 text-sm focus:outline-none focus:border-[#2d7a4f]"
                style={{ paddingInlineEnd: '36px' }}
              />
              <button type="submit" className="absolute top-1/2 -translate-y-1/2 text-gray-400" style={{ insetInlineEnd: '10px' }}>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>
            </form>
          </div>
        )}

        {/* Mobile menu overlay + slide-out drawer */}
        {mobileMenuOpen && (
          <>
            <div className="fixed inset-0 bg-black/40 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
            <div className={`fixed top-0 ${isRTL ? 'right-0' : 'left-0'} bottom-0 w-[260px] bg-white shadow-2xl z-50 lg:hidden`} style={{ overflowY: 'auto', overflowX: 'hidden', touchAction: 'pan-y', overscrollBehavior: 'contain' }}>
              {/* Menu header */}
              <div className="flex items-center justify-between p-3 border-b border-gray-100">
                <img src="/mazzraty-logo.png" alt="مزرعتي" style={{ height: '36px', maxHeight: '36px', width: 'auto' }} />
                <button onClick={() => setMobileMenuOpen(false)} className="p-1 text-gray-500 hover:text-gray-800">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Menu items */}
              <nav className="p-2">
                <button
                  onClick={() => { navigate('/'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2.5 w-full px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-[#2d7a4f] rounded-lg transition-colors ${isRTL ? 'text-right' : 'text-left'}`}
                >
                  <svg className="w-4 h-4 text-[#2d7a4f] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  {t('header.home')}
                </button>

                <div className="my-1.5 border-t border-gray-100" />
                <p className={`px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider ${isRTL ? 'text-right' : 'text-left'}`}>
                  {lang === 'ar' ? 'الأقسام' : 'Categories'}
                </p>

                {categories.map(cat => (
                  <button
                    key={cat.handle}
                    onClick={() => handleCategoryClick(cat.handle)}
                    className={`block w-full px-3 py-2 text-[13px] font-medium text-gray-600 hover:bg-green-50 hover:text-[#2d7a4f] rounded-lg transition-colors ${isRTL ? 'text-right' : 'text-left'}`}
                  >
                    {t(cat.labelKey)}
                  </button>
                ))}

                <div className="my-1.5 border-t border-gray-100" />
                <button
                  onClick={() => { navigate('/store/cart'); setMobileMenuOpen(false); }}
                  className={`flex items-center gap-2.5 w-full px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-green-50 hover:text-[#2d7a4f] rounded-lg transition-colors ${isRTL ? 'text-right' : 'text-left'}`}
                >
                  <svg className="w-4 h-4 text-[#2d7a4f] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                  </svg>
                  {lang === 'ar' ? 'سلة التسوق' : 'Cart'}
                  {cartCount > 0 && (
                    <span className="bg-red-500 text-white text-[10px] font-bold rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                      {cartCount}
                    </span>
                  )}
                </button>
              </nav>
            </div>
          </>
        )}

        {/* Hide scrollbar CSS */}
        <style>{`
          .logo-img { height: 28px; max-height: 28px; }
          @media (min-width: 640px) { .logo-img { height: 40px; max-height: 40px; } }
          @media (min-width: 768px) { .logo-img { height: 48px; max-height: 48px; } }
          .mobile-scrollbar-hide::-webkit-scrollbar { display: none; }
          .mobile-scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
        `}</style>
      </header>
    </>
  );
}
