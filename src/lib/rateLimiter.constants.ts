export interface RateLimitConfig {
  readonly windowMs: number;
  readonly maxRequests: number;
}

export const LEADS_RATE_LIMIT: RateLimitConfig = {
  windowMs: 60_000,
  maxRequests: 10,
} as const;

export const VIEWINGS_RATE_LIMIT: RateLimitConfig = {
  windowMs: 60_000,
  maxRequests: 8,
} as const;

export const RATE_LIMIT_ERROR_MESSAGE =
  'Too many requests. Please wait a moment before submitting again.';
