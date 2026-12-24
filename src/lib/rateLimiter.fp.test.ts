import { describe, expect, it } from 'vitest';
import { checkSlidingWindowRateLimit, type RateLimitStore } from './rateLimiter.fp';

describe('checkSlidingWindowRateLimit', () => {
  const config = { windowMs: 10_000, maxRequests: 3 };

  it('allows requests within the limit and tracks remaining count', () => {
    const store: RateLimitStore = new Map();
    const r1 = checkSlidingWindowRateLimit(store, 'ip-1', config, 1_000);
    const r2 = checkSlidingWindowRateLimit(store, 'ip-1', config, 2_000);
    const r3 = checkSlidingWindowRateLimit(store, 'ip-1', config, 3_000);

    expect(r1).toMatchObject({ allowed: true, remaining: 2 });
    expect(r2).toMatchObject({ allowed: true, remaining: 1 });
    expect(r3).toMatchObject({ allowed: true, remaining: 0 });
  });

  it('blocks requests exceeding maxRequests within window and returns retryAfterSeconds', () => {
    const store: RateLimitStore = new Map();
    checkSlidingWindowRateLimit(store, 'ip-1', config, 1_000);
    checkSlidingWindowRateLimit(store, 'ip-1', config, 2_000);
    checkSlidingWindowRateLimit(store, 'ip-1', config, 3_000);

    const blocked = checkSlidingWindowRateLimit(store, 'ip-1', config, 4_000);
    expect(blocked.allowed).toBe(false);
    expect(blocked.remaining).toBe(0);
    expect(blocked.retryAfterSeconds).toBe(7);
  });

  it('allows requests again after the sliding window expires', () => {
    const store: RateLimitStore = new Map();
    checkSlidingWindowRateLimit(store, 'ip-1', config, 1_000);
    checkSlidingWindowRateLimit(store, 'ip-1', config, 2_000);
    checkSlidingWindowRateLimit(store, 'ip-1', config, 3_000);

    const afterExpiry = checkSlidingWindowRateLimit(store, 'ip-1', config, 13_500);
    expect(afterExpiry.allowed).toBe(true);
    expect(afterExpiry.remaining).toBe(2);
  });

  it('isolates rate limits per key', () => {
    const store: RateLimitStore = new Map();
    checkSlidingWindowRateLimit(store, 'ip-a', config, 1_000);
    checkSlidingWindowRateLimit(store, 'ip-a', config, 1_000);
    checkSlidingWindowRateLimit(store, 'ip-a', config, 1_000);

    const otherKey = checkSlidingWindowRateLimit(store, 'ip-b', config, 1_000);
    expect(otherKey.allowed).toBe(true);
    expect(otherKey.remaining).toBe(2);
  });
});
