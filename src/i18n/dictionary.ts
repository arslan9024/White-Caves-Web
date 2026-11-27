export type Locale = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

export const SUPPORTED_LOCALES: readonly Locale[] = ['en', 'ar'] as const;

export function getDirection(locale: Locale): Direction {
  return locale === 'ar' ? 'rtl' : 'ltr';
}

export const DICTIONARY = {
  en: {
    brandName: 'White Caves Real Estate',
    navBuy: 'Buy',
    navRent: 'Rent',
    navOffPlan: 'Off-Plan',
    navCareers: 'Careers',
    navContact: 'Contact',
    searchPlaceholder: 'Search Dubai communities, towers, or villas...',
    currencyAed: 'AED',
    currencyUsd: 'USD',
  },
  ar: {
    brandName: 'وايت كيفز للعقارات',
    navBuy: 'شراء',
    navRent: 'إيجار',
    navOffPlan: 'على الخارطة',
    navCareers: 'الوظائف',
    navContact: 'اتصل بنا',
    searchPlaceholder: 'ابحث في مجتمعات دبي أو الأبراج أو الفلل...',
    currencyAed: 'درهم',
    currencyUsd: 'دولار',
  },
} as const;

export type TranslationKey = keyof typeof DICTIONARY.en;

export function translate(locale: Locale, key: TranslationKey): string {
  return DICTIONARY[locale][key];
}
