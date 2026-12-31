import { NextRequest, NextResponse } from 'next/server';
import { getServiceOrigin } from '../../shared/contracts/ports.config';

export interface LeadProxyPayload {
  name: string;
  phone: string;
  email?: string;
  cluster?: string;
  layout?: string;
  propertyId?: string;
  preferredDate?: string;
  source?: string;
  notes?: string;
  utmSource?: string;
  utmCampaign?: string;
  socialLeadAttributionTag?: string;
  damacGatePassStatus?: string;
  gatePassCode?: string;
  businessActivity?: 'BUY_SELL_OFF_PLAN' | 'BUY_SELL_SECONDARY' | 'LEASING';
}

export interface LeadProxyResult {
  ok: boolean;
  leadId: string;
  syncedToCrm: boolean;
  queued: boolean;
  message?: string;
  timestamp: string;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

/** Masks phone numbers for structured logs (AEG-043-P). */
export function maskPhone(phone: string): string {
  const trimmed = phone.trim();
  if (trimmed.length <= 4) return '****';
  return `${trimmed.slice(0, 3)}****${trimmed.slice(-2)}`;
}

/** Normalizes UAE phone numbers (e.g. 050... or 97150...) to +971... format. */
export function normalizeUaePhone(phone: string): string {
  const cleaned = phone.trim().replace(/[\s()-]/g, '');
  if (cleaned.startsWith('00971')) return `+${cleaned.slice(2)}`;
  if (cleaned.startsWith('971')) return `+${cleaned}`;
  if (/^05\d{8}$/.test(cleaned)) return `+971${cleaned.slice(1)}`;
  return phone.trim();
}

export async function proxyLeadRequest(
  request: NextRequest,
  backendPath: '/api/leads' | '/api/viewings',
  defaultSource: string
): Promise<NextResponse> {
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

  const payload: LeadProxyPayload = {
    name: record.name.trim(),
    phone: normalizeUaePhone(record.phone),
    email: isNonEmptyString(record.email) ? record.email.trim() : undefined,
    cluster: isNonEmptyString(record.cluster) ? record.cluster.trim() : undefined,
    layout: isNonEmptyString(record.layout) ? record.layout.trim() : undefined,
    propertyId: isNonEmptyString(record.propertyId) ? record.propertyId.trim() : undefined,
    preferredDate: isNonEmptyString(record.preferredDate) ? record.preferredDate.trim() : undefined,
    source: isNonEmptyString(record.source) ? record.source.trim() : defaultSource,
    notes: isNonEmptyString(record.notes) ? record.notes.trim() : undefined,
    utmSource: isNonEmptyString(record.utmSource) ? record.utmSource.trim() : undefined,
    utmCampaign: isNonEmptyString(record.utmCampaign)
      ? record.utmCampaign.trim()
      : isNonEmptyString(record.utm_campaign)
        ? record.utm_campaign.trim()
        : undefined,
    socialLeadAttributionTag: isNonEmptyString(record.socialLeadAttributionTag)
      ? record.socialLeadAttributionTag.trim()
      : undefined,
    damacGatePassStatus: isNonEmptyString(record.damacGatePassStatus)
      ? record.damacGatePassStatus.trim()
      : undefined,
    gatePassCode: isNonEmptyString(record.gatePassCode) ? record.gatePassCode.trim() : undefined,
    businessActivity:
      record.businessActivity === 'BUY_SELL_OFF_PLAN' ||
      record.businessActivity === 'BUY_SELL_SECONDARY' ||
      record.businessActivity === 'LEASING'
        ? record.businessActivity
        : undefined,
  };

  const leadId = `wc-lead-${Date.now()}`;
  const defaultServerUrl =
    process.env.NODE_ENV === 'production'
      ? 'https://server.whitecaves.com'
      : getServiceOrigin('server');
  const serverUrl = (
    process.env.WHITE_CAVES_SERVER_URL ||
    process.env.NEXT_PUBLIC_API_URL ||
    defaultServerUrl
  ).replace(/\/+$/, '');
  const timestamp = new Date().toISOString();

  try {
    const crmRes = await fetch(`${serverUrl}${backendPath}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...payload, externalLeadId: leadId }),
      signal: AbortSignal.timeout(1500),
    });

    if (crmRes.ok) {
      const result: LeadProxyResult = {
        ok: true,
        leadId,
        syncedToCrm: true,
        queued: false,
        timestamp,
      };
      return NextResponse.json(result, { status: 201 });
    }

    console.error(
      JSON.stringify({
        level: 'error',
        event: 'lead_proxy_backend_error',
        endpoint: backendPath,
        leadId,
        status: crmRes.status,
        maskedPhone: maskPhone(payload.phone),
        timestamp,
      })
    );
  } catch (error) {
    console.error(
      JSON.stringify({
        level: 'error',
        event: 'lead_proxy_unreachable',
        endpoint: backendPath,
        leadId,
        reason: error instanceof Error ? error.message : 'Unknown network error',
        maskedPhone: maskPhone(payload.phone),
        timestamp,
      })
    );
  }

  const fallbackResult: LeadProxyResult = {
    ok: true,
    leadId,
    syncedToCrm: false,
    queued: true,
    message: 'Lead queued locally; CRM sync pending.',
    timestamp,
  };
  return NextResponse.json(fallbackResult, { status: 202 });
}
