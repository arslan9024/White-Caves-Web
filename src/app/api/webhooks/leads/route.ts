import { NextRequest, NextResponse } from 'next/server';
import { maskPhone, normalizeUaePhone } from '../../../../lib/leadProxy';
import {
  checkSlidingWindowRateLimit,
  extractClientIp,
  type RateLimitStore,
} from '../../../../lib/rateLimiter.fp';
import {
  LEADS_RATE_LIMIT,
  RATE_LIMIT_ERROR_MESSAGE,
} from '../../../../lib/rateLimiter.constants';

const webhookLeadsRateLimitStore: RateLimitStore = new Map();

export interface LeadCapturePayload {
  name: string;
  phone: string;
  email?: string;
  cluster?: string;
  layout?: string;
  source?: string;
  notes?: string;
}

interface LeadCaptureResult {
  ok: boolean;
  leadId: string;
  syncedToCrm: boolean;
  timestamp: string;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export async function POST(request: NextRequest): Promise<NextResponse> {
  const ip = extractClientIp(request.headers);
  const rate = checkSlidingWindowRateLimit(
    webhookLeadsRateLimitStore,
    `webhook-leads:${ip}`,
    LEADS_RATE_LIMIT,
  );
  if (!rate.allowed) {
    return NextResponse.json(
      { ok: false, error: RATE_LIMIT_ERROR_MESSAGE },
      { status: 429, headers: { 'Retry-After': String(Math.ceil((rate.resetAtMs - Date.now()) / 1000)) } }
    );
  }
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload' }, { status: 400 });
  }

  if (typeof body !== 'object' || body === null) {
    return NextResponse.json({ ok: false, error: 'Request body must be an object' }, { status: 400 });
  }

  const record = body as Record<string, unknown>;
  if (!isNonEmptyString(record.name) || !isNonEmptyString(record.phone)) {
    return NextResponse.json(
      { ok: false, error: 'Both name and phone are required' },
      { status: 400 }
    );
  }

  const expectedSecret = process.env.LEAD_WEBHOOK_SECRET;
  if (expectedSecret) {
    const providedSecret = request.headers.get('x-whitecaves-webhook-secret');
    if (!providedSecret || providedSecret !== expectedSecret) {
      return NextResponse.json({ ok: false, error: 'Invalid webhook secret' }, { status: 401 });
    }
  }

  const payload: LeadCapturePayload = {
    name: record.name.trim(),
    phone: normalizeUaePhone(record.phone),
    email: isNonEmptyString(record.email) ? record.email.trim() : undefined,
    cluster: isNonEmptyString(record.cluster) ? record.cluster.trim() : undefined,
    layout: isNonEmptyString(record.layout) ? record.layout.trim() : undefined,
    source: isNonEmptyString(record.source) ? record.source.trim() : 'white-caves-web-dh2',
    notes: isNonEmptyString(record.notes) ? record.notes.trim() : undefined,
  };

  const leadId = `wc-lead-${Date.now()}`;
  const defaultServerUrl =
    process.env.NODE_ENV === 'production'
      ? 'https://server.whitecaves.com'
      : 'http://127.0.0.1:' + (process.env.PORT || process.env.API_PORT || 5000);
  const serverUrl = (
    process.env.WHITE_CAVES_SERVER_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    defaultServerUrl
  ).replace(/\/+$/, '');
  let syncedToCrm = false;

  try {
    const crmRes = await fetch(`${serverUrl}/api/leads`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, externalLeadId: leadId }),
      signal: AbortSignal.timeout(1500),
    });
    syncedToCrm = crmRes.ok;
    if (!crmRes.ok) {
      console.error(
        JSON.stringify({
          level: 'error',
          event: 'webhook_lead_backend_error',
          leadId,
          status: crmRes.status,
          maskedPhone: maskPhone(payload.phone),
          timestamp: new Date().toISOString(),
        })
      );
    }
  } catch (error) {
    syncedToCrm = false;
    console.error(
      JSON.stringify({
        level: 'error',
        event: 'webhook_lead_unreachable',
        leadId,
        reason: error instanceof Error ? error.message : 'Unknown network error',
        maskedPhone: maskPhone(payload.phone),
        timestamp: new Date().toISOString(),
      })
    );
  }

  const result: LeadCaptureResult = {
    ok: true,
    leadId,
    syncedToCrm,
    timestamp: new Date().toISOString(),
  };

  return NextResponse.json(result, { status: 201 });
}
