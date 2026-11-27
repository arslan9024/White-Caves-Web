import { describe, expect, it } from 'vitest';
import { DICTIONARY, getDirection, SUPPORTED_LOCALES, translate } from './dictionary';

describe('White-Caves-Web i18n smoke test', () => {
  it('supports EN (ltr) and AR (rtl)', () => {
    expect(SUPPORTED_LOCALES).toEqual(['en', 'ar']);
    expect(getDirection('en')).toBe('ltr');
    expect(getDirection('ar')).toBe('rtl');
  });

  it('provides matching translation keys for EN and AR', () => {
    const enKeys = Object.keys(DICTIONARY.en);
    const arKeys = Object.keys(DICTIONARY.ar);
    expect(arKeys).toEqual(enKeys);
    expect(translate('en', 'brandName')).toBe('White Caves Real Estate');
    expect(translate('ar', 'brandName')).toBe('وايت كيفز للعقارات');
  });
});
