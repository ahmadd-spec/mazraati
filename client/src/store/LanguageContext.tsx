import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type Lang = 'ar' | 'en';

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  t: (key: string) => string;
  isRTL: boolean;
  dir: 'rtl' | 'ltr';
}

const translations: Record<string, Record<Lang, string>> = {
  // Header
  'header.freeShipping': {
    ar: 'شحن مجاني للطلبات فوق 250 ر.ق',
    en: 'Free shipping for orders over QAR 250',
  },
  'header.home': { ar: 'الرئيسية', en: 'HOME' },
  'header.allProducts': { ar: 'جميع المنتجات', en: 'ALL PRODUCTS' },
  'header.yogurt': { ar: 'زبادي', en: 'YOGURT' },
  'header.milk': { ar: 'حليب', en: 'MILK' },
  'header.laban': { ar: 'لبن', en: 'LABAN' },
  'header.juice': { ar: 'عصائر', en: 'JUICE' },
  'header.chicken': { ar: 'دجاج', en: 'CHICKEN' },
  'header.cheese': { ar: 'أجبان', en: 'CHEESE' },
  'header.eggs': { ar: 'بيض', en: 'EGGS' },
  'header.butter': { ar: 'زبدة', en: 'BUTTER' },
  'header.ghee': { ar: 'سمنة', en: 'GHEE' },
  'header.labneh': { ar: 'لبنة', en: 'LABNEH' },
  'header.desserts': { ar: 'حلويات', en: 'DESSERTS' },
  'header.vegetables': { ar: 'خضار', en: 'VEGETABLES' },
  'header.fruits': { ar: 'فواكه', en: 'FRUITS' },
  'header.herbs': { ar: 'أعشاب', en: 'HERBS' },
  'header.water': { ar: 'مياه معدنية', en: 'MINERAL WATER' },
  'header.milkPowder': { ar: 'حليب مجفف', en: 'MILK POWDER' },
  'header.kefir': { ar: 'كفير', en: 'KEFIR' },
  'header.greekYogurt': { ar: 'زبادي يوناني', en: 'GREEK YOGURT' },
  'header.highProtein': { ar: 'بروتين عالي', en: 'HIGH PROTEIN' },
  'header.searchPlaceholder': { ar: 'بحث...', en: 'Search...' },
  'header.cart': { ar: 'السلة', en: 'CART' },
  'header.signIn': { ar: 'تسجيل دخول', en: 'SIGN IN' },

  // Store Page
  'store.title': { ar: 'مزرعتي', en: 'MAZZRATY' },
  'store.subtitle': {
    ar: 'مزرعتي : مجموعة من منتجات الألبان القطرية الموثوقة طبيعياً',
    en: "MAZZRATY : A Range of Qatar's Naturally Trusted Dairy Products",
  },
  'store.description': {
    ar: 'تسوق مجموعة متنوعة من الحليب الطازج واللذيذ والزبادي والعصائر واللبن عبر الإنترنت.',
    en: 'Shop for a quality range of fresh and tasty milk, yoghurt, juice and laban online.',
  },
  'store.viewAs': { ar: 'عرض كـ', en: 'VIEW AS' },
  'store.show': { ar: 'عرض', en: 'SHOW' },
  'store.itemsPerPage': { ar: 'منتج في الصفحة', en: 'items per page' },
  'store.sortBy': { ar: 'ترتيب حسب', en: 'BY TYPE' },
  'store.featured': { ar: 'مميز', en: 'Featured' },
  'store.priceLow': { ar: 'السعر: من الأقل', en: 'Price: Low to High' },
  'store.priceHigh': { ar: 'السعر: من الأعلى', en: 'Price: High to Low' },
  'store.nameAZ': { ar: 'الاسم: أ - ي', en: 'Name: A - Z' },
  'store.nameZA': { ar: 'الاسم: ي - أ', en: 'Name: Z - A' },
  'store.loading': { ar: 'جاري التحميل...', en: 'Loading...' },
  'store.showMore': { ar: 'عرض المزيد', en: 'SHOW MORE' },
  'store.noProducts': { ar: 'لا توجد منتجات', en: 'No products found' },

  // Product
  'product.addToCart': { ar: 'أضف للسلة', en: 'Add to Cart' },
  'product.added': { ar: 'تمت الإضافة', en: 'Added' },
  'product.soldOut': { ar: 'نفذت الكمية', en: 'SOLD OUT' },
  'product.unavailable': { ar: 'غير متوفر', en: 'UNAVAILABLE' },
  'product.quickView': { ar: 'عرض سريع', en: 'Quick View' },
  'product.quantity': { ar: 'الكمية', en: 'Quantity' },
  'product.description': { ar: 'الوصف', en: 'Description' },
  'product.relatedProducts': { ar: 'منتجات ذات صلة', en: 'Related Products' },
  'product.backToStore': { ar: 'العودة للمتجر', en: 'Back to Store' },
  'product.selectOptions': { ar: 'اختر الخيارات', en: 'SELECT OPTIONS' },
  'product.from': { ar: 'من', en: 'from' },

  // Cart
  'cart.title': { ar: 'سلة المشتريات', en: 'Shopping Cart' },
  'cart.empty': { ar: 'سلتك فارغة', en: 'Your cart is empty' },
  'cart.total': { ar: 'المجموع', en: 'Total' },
  'cart.checkout': { ar: 'إتمام الشراء', en: 'Checkout' },
  'cart.continueShopping': { ar: 'متابعة التسوق', en: 'Continue Shopping' },
  'cart.remove': { ar: 'حذف', en: 'Remove' },
  'cart.myCart': { ar: 'سلتي', en: 'My Cart' },
  'cart.subtotal': { ar: 'المجموع الفرعي', en: 'Subtotal' },

  // Search
  'search.resultsFor': { ar: 'نتائج البحث عن', en: 'Search results for' },
  'search.noResults': { ar: 'لا توجد نتائج', en: 'No results found' },
  'search.tryDifferent': { ar: 'حاول البحث بكلمات مختلفة', en: 'Try different keywords' },

  // Footer
  'footer.brandName': { ar: 'مزرعتي قطر', en: 'Mazzraty Qatar' },
  'footer.about': {
    ar: 'مزرعتي - منتجات ألبان قطرية طبيعية موثوقة. نوفر لك أجود أنواع الحليب والزبادي واللبن والعصائر الطازجة.',
    en: "Mazzraty - Qatar's naturally trusted dairy products. We provide the finest milk, yoghurt, laban and fresh juices.",
  },
  'footer.quickLinks': { ar: 'روابط سريعة', en: 'Quick Links' },
  'footer.categories': { ar: 'التصنيفات', en: 'Categories' },
  'footer.contactUs': { ar: 'تواصل معنا', en: 'Contact Us' },
  'footer.copyright': {
    ar: '© {year} مزرعتي قطر. جميع الحقوق محفوظة.',
    en: '© {year} Mazzraty Qatar. All rights reserved.',
  },
  'footer.paymentMethods': { ar: 'طرق الدفع', en: 'Payment Methods' },
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem('mazzraty-lang');
      return (saved === 'en' || saved === 'ar') ? saved : 'en';
    } catch {
      return 'en';
    }
  });

  useEffect(() => {
    localStorage.setItem('mazzraty-lang', lang);
    document.documentElement.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.documentElement.setAttribute('lang', lang);
  }, [lang]);

  const setLang = useCallback((newLang: Lang) => setLangState(newLang), []);
  const toggleLang = useCallback(() => setLangState(prev => prev === 'ar' ? 'en' : 'ar'), []);

  const t = useCallback((key: string): string => {
    const entry = translations[key];
    if (!entry) return key;
    return entry[lang] || entry['en'] || key;
  }, [lang]);

  const isRTL = lang === 'ar';
  const dir = isRTL ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, isRTL, dir }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within LanguageProvider');
  return ctx;
}
