import { describe, expect, it } from 'vitest';
import {
  buildAuthTeaserRedirect,
  MASKED_TEASER_PLACEHOLDER,
  TEASER_ROLE_OPTIONS,
} from './buildAuthTeaserRedirect.fp';

describe('buildAuthTeaserRedirect.fp', () => {
  it('1. builds production auth.whitecaves.com teaser redirect with intent, propertyId, and returnPath', () => {
    const url = buildAuthTeaserRedirect({
      intent: 'tenant',
      propertyId: 'prop-101',
    });
    expect(url).toBe(
      'https://auth.whitecaves.com/signin?intent=tenant&propertyId=prop-101&returnPath=%2Fdashboard%2Fproperties%2Fprop-101',
    );
  });

  it('2. builds dev auth.localhost:5173 teaser redirect when isDev is true', () => {
    const url = buildAuthTeaserRedirect({
      intent: 'buyer',
      propertyId: 'prop-202',
      isDev: true,
    });
    expect(url).toBe(
      'http://auth.localhost:5173/signin?intent=buyer&propertyId=prop-202&returnPath=%2Fdashboard%2Fproperties%2Fprop-202',
    );
  });

  it('3. exposes 5 role-intent options and masked placeholder', () => {
    expect(TEASER_ROLE_OPTIONS).toHaveLength(5);
    expect(MASKED_TEASER_PLACEHOLDER).toContain('••••');
  });
});
