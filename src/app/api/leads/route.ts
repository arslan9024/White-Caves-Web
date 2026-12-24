import { NextRequest, NextResponse } from 'next/server';
import { proxyLeadRequest } from '../../../lib/leadProxy';
import {
  LEADS_RATE_LIMIT,
  RATE_LIMIT_ERROR_MESSAGE,
} from '../../../lib/rateLimiter.constants';
import {
  checkSlidingWindowRateLimit,
  extractClientIp,
  type RateLimitStore,
} from '../../../lib/rateLimiter.fp';

const leadsRateLimitStore: RateLimitStore = new Map();

export async function POST(request: NextRequest): Promise<NextResponse> {
  const clientIp = extractClientIp(request.headers);
  const limit = checkSlidingWindowRateLimit(
    leadsRateLimitStore,
    `leads:${clientIp}`,
    LEADS_RATE_LIMIT,
  );

  if (!limit.allowed) {
    return NextResponse.json(
      { ok: false, error: RATE_LIMIT_ERROR_MESSAGE },
      {
        status: 429,
        headers: {
          'Retry-After': String(limit.retryAfterSeconds),
          'X-RateLimit-Remaining': '0',
        },
      },
    );
  }

  return proxyLeadRequest(request, '/api/leads', 'white-caves-web-leads');
}
