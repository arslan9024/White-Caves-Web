import type { RateLimitConfig } from './rateLimiter.constants';

export interface RateLimitResult {
  readonly allowed: boolean;
  readonly remaining: number;
  readonly retryAfterSeconds: number;
  readonly resetAtMs: number;
}

export type RateLimitStore = Map<string, readonly number[]>;

/**
 * Pure sliding-window rate limiter.
 * Prunes timestamps outside `[nowMs - windowMs, nowMs]` and records the new
 * request timestamp in `store` when allowed.
 */
export function checkSlidingWindowRateLimit(
  store: RateLimitStore,
  key: string,
  config: RateLimitConfig,
  nowMs: number = Date.now(),
): RateLimitResult {
  const windowStart = nowMs - config.windowMs;
  const existing = store.get(key) ?? [];
  const active = existing.filter((ts) => ts > windowStart);

  if (active.length >= config.maxRequests) {
    const oldest = active[0] ?? nowMs;
    const resetAtMs = oldest + config.windowMs;
    const retryAfterSeconds = Math.max(1, Math.ceil((resetAtMs - nowMs) / 1000));
    store.set(key, active);
    return {
      allowed: false,
      remaining: 0,
      retryAfterSeconds,
      resetAtMs,
    };
  }

  const updated = [...active, nowMs];
  store.set(key, updated);

  return {
    allowed: true,
    remaining: Math.max(0, config.maxRequests - updated.length),
    retryAfterSeconds: 0,
    resetAtMs: nowMs + config.windowMs,
  };
}

/**
 * Extracts client IP from standard proxy headers for rate-limit keying.
 */
export function extractClientIp(headers: Headers): string {
  const forwarded = headers.get('x-forwarded-for');
  if (forwarded) {
    const first = forwarded.split(',')[0]?.trim();
    if (first) return first;
  }
  const realIp = headers.get('x-real-ip')?.trim();
  if (realIp) return realIp;
  return 'unknown';
}
