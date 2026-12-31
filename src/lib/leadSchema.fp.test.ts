import { describe, expect, it } from 'vitest';
import { validateLeadPayload } from './leadSchema.fp';

describe('validateLeadPayload', () => {
  it('accepts valid lead payload and normalizes UAE phone', () => {
    const res = validateLeadPayload(
      {
        name: '  Arslan Malik ',
        phone: '0501234567',
        email: 'arslan@whitecaves.com',
        businessActivity: 'BUY_SELL_OFF_PLAN',
      },
      'white-caves-web-leads',
    );
    expect(res.ok).toBe(true);
    if (res.ok) {
      expect(res.data.name).toBe('Arslan Malik');
      expect(res.data.phone).toBe('+971501234567');
      expect(res.data.source).toBe('white-caves-web-leads');
    }
  });

  it('rejects missing or short name', () => {
    const res = validateLeadPayload({ name: 'A', phone: '0501234567' }, 'test');
    expect(res.ok).toBe(false);
  });

  it('rejects invalid email or phone', () => {
    expect(validateLeadPayload({ name: 'Test User', phone: 'abc' }, 'test').ok).toBe(false);
    expect(
      validateLeadPayload({ name: 'Test User', phone: '0501234567', email: 'bad-email' }, 'test')
        .ok,
    ).toBe(false);
  });

  it('rejects invalid businessActivity', () => {
    const res = validateLeadPayload(
      { name: 'Test User', phone: '0501234567', businessActivity: 'UNKNOWN' },
      'test',
    );
    expect(res.ok).toBe(false);
  });
});
