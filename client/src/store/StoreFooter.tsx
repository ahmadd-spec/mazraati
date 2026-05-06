import React from 'react';
import { useLocation } from 'wouter';
import { useLang } from './LanguageContext';

const categories = [
  { handle: 'yogurt', labelKey: 'header.yogurt' },
  { handle: 'milk', labelKey: 'header.milk' },
  { handle: 'laban', labelKey: 'header.laban' },
  { handle: 'juice', labelKey: 'header.juice' },
  { handle: 'chicken', labelKey: 'header.chicken' },
];

export default function StoreFooter() {
  const { t, lang, dir } = useLang();
  const [, navigate] = useLocation();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#2d7a4f] text-white" dir={dir}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 py-8 sm:py-12">
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Brand */}
          <div className="col-span-2 sm:col-span-2 md:col-span-1">
            <div className="mb-3 sm:mb-4">
              <img src="/mazzraty-logo.png" alt="مزرعتي - Mazzraty Qatar" className="w-auto object-contain" style={{ height: '32px', maxHeight: '32px' }} />
            </div>
            <p className="text-xs sm:text-sm text-green-200 leading-relaxed">
              {t('footer.about')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-2 sm:mb-4">{t('footer.quickLinks')}</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              <li>
                <button onClick={() => navigate('/store')} className="text-xs sm:text-sm text-green-200 hover:text-white transition-colors">
                  {t('header.home')}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/store')} className="text-xs sm:text-sm text-green-200 hover:text-white transition-colors">
                  {t('header.allProducts')}
                </button>
              </li>
              <li>
                <button onClick={() => navigate('/store/cart')} className="text-xs sm:text-sm text-green-200 hover:text-white transition-colors">
                  {t('cart.title')}
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm sm:text-base font-bold mb-2 sm:mb-4">{t('footer.categories')}</h3>
            <ul className="space-y-1.5 sm:space-y-2">
              {categories.map(cat => (
                <li key={cat.handle}>
                  <button
                    onClick={() => navigate(`/store/collection/${cat.handle}`)}
                    className="text-xs sm:text-sm text-green-200 hover:text-white transition-colors"
                  >
                    {t(cat.labelKey)}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-white/10">
          <p className="text-[10px] sm:text-xs text-green-300 text-center mb-2 sm:mb-3">{t('footer.paymentMethods')}</p>
          <div className="flex items-center justify-center gap-2 sm:gap-3">
            <div className="bg-white rounded-md sm:rounded-lg shadow-sm" style={{ padding: '6px' }}>
              <img src="/visa-logo.png" alt="Visa" className="object-contain" style={{ height: '20px', maxHeight: '20px', width: 'auto' }} />
            </div>
            <div className="bg-white rounded-md sm:rounded-lg shadow-sm" style={{ padding: '6px' }}>
              <img src="/mastercard-logo.png" alt="Mastercard" className="object-contain" style={{ height: '20px', maxHeight: '20px', width: 'auto' }} />
            </div>
            <div className="bg-white rounded-md sm:rounded-lg shadow-sm" style={{ padding: '6px' }}>
              <img src="/applepay-logo.png" alt="Apple Pay" className="object-contain" style={{ height: '20px', maxHeight: '20px', width: 'auto' }} />
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-4 sm:mt-6 text-center">
          <p className="text-[10px] sm:text-xs text-green-300">
            {t('footer.copyright').replace('{year}', String(year))}
          </p>
        </div>
      </div>
    </footer>
  );
}
