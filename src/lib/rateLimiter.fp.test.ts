import { describe, expect, it } from 'vitest';
import {
  checkSlidingWindowRateLimit,
  extractClientIp,
  type RateLimitStore,
} from './rateLimiter.fp';

describe('rateLimiter.fp', () => {
  it('allows requests within the sliding window and blocks when exceeded', () => {
    const store: RateLimitStore = new Map();
    const config = { maxRequests: 2, windowMs: 10_000 };

    const first = checkSlidingWindowRateLimit(store, 'ip:1', config, 1_000);
    expect(first.allowed).toBe(true);
    expect(first.remaining).toBe(1);

    const second = checkSlidingWindowRateLimit(store, 'ip:1', config, 2_000);
    expect(second.allowed).toBe(true);
    expect(second.remaining).toBe(0);

    const third = checkSlidingWindowRateLimit(store, 'ip:1', config, 3_000);
    expect(third.allowed).toBe(false);
    expect(third.remaining).toBe(0);
    expect(third.retryAfterSeconds).toBeGreaterThanOrEqual(1);
  });

  it('prunes expired timestamps after the window elapses', () => {
    const store: RateLimitStore = new Map();
    const config = { maxRequests: 1, windowMs: 5_000 };

    expect(checkSlidingWindowRateLimit(store, 'ip:2', config, 1_000).allowed).toBe(true);
    expect(checkSlidingWindowRateLimit(store, 'ip:2', config, 2_000).allowed).toBe(false);
    expect(checkSlidingWindowRateLimit(store, 'ip:2', config, 6_500).allowed).toBe(true);
  });

  it('extracts client IP from x-forwarded-for or x-real-ip', () => {
    const h1 = new Headers({ 'x-forwarded-for': '203.0.113.1, 10.0.0.1' });
    expect(extractClientIp(h1)).toBe('203.0.113.1');

    const h2 = new Headers({ 'x-real-ip': '198.51.100.2' });
    expect(extractClientIp(h2)).toBe('198.51.100.2');
  });
});
