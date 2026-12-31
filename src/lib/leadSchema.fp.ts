import type { LeadProxyPayload } from './leadProxy';
import { normalizeUaePhone } from './leadProxy';

export interface ValidationSuccess<T> {
  ok: true;
  data: T;
}

export interface ValidationFailure {
  ok: false;
  error: string;
}

export type ValidationResult<T> = ValidationSuccess<T> | ValidationFailure;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_REGEX = /^\+?\d{7,15}$/;
const ALLOWED_ACTIVITIES = new Set(['BUY_SELL_OFF_PLAN', 'BUY_SELL_SECONDARY', 'LEASING']);

function cleanOptionalString(value: unknown, maxLen: number): string | undefined {
  if (typeof value !== 'string') return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLen);
}

/**
 * 1.1 Strict schema validator for `/api/leads`, `/api/viewings`, and `/api/webhooks/leads`.
 */
export function validateLeadPayload(
  body: unknown,
  defaultSource: string,
): ValidationResult<LeadProxyPayload> {
  if (typeof body !== 'object' || body === null || Array.isArray(body)) {
    return { ok: false, error: 'Request body must be a JSON object' };
  }

  const record = body as Record<string, unknown>;

  const rawName = cleanOptionalString(record.name, 120);
  if (!rawName || rawName.length < 2) {
    return { ok: false, error: 'Name must be at least 2 characters' };
  }

  const rawPhone = cleanOptionalString(record.phone, 32);
  if (!rawPhone) {
    return { ok: false, error: 'Phone number is required' };
  }
  const normalizedPhone = normalizeUaePhone(rawPhone);
  const compactPhone = normalizedPhone.replace(/[\s()-]/g, '');
  if (!PHONE_DIGITS_REGEX.test(compactPhone)) {
    return { ok: false, error: 'Phone number format is invalid' };
  }

  const email = cleanOptionalString(record.email, 160);
  if (email && !EMAIL_REGEX.test(email)) {
    return { ok: false, error: 'Email address format is invalid' };
  }

  const rawActivity = cleanOptionalString(record.businessActivity, 40);
  if (rawActivity && !ALLOWED_ACTIVITIES.has(rawActivity)) {
    return { ok: false, error: 'Invalid businessActivity value' };
  }

  return {
    ok: true,
    data: {
      name: rawName,
      phone: normalizedPhone,
      email,
      cluster: cleanOptionalString(record.cluster, 120),
      layout: cleanOptionalString(record.layout, 120),
      propertyId: cleanOptionalString(record.propertyId, 120),
      preferredDate: cleanOptionalString(record.preferredDate, 64),
      source: cleanOptionalString(record.source, 80) ?? defaultSource,
      notes: cleanOptionalString(record.notes, 1000),
      utmSource: cleanOptionalString(record.utmSource, 120),
      utmCampaign:
        cleanOptionalString(record.utmCampaign, 120) ??
        cleanOptionalString(record.utm_campaign, 120),
      socialLeadAttributionTag: cleanOptionalString(record.socialLeadAttributionTag, 120),
      damacGatePassStatus: cleanOptionalString(record.damacGatePassStatus, 60),
      gatePassCode: cleanOptionalString(record.gatePassCode, 60),
      businessActivity: rawActivity as LeadProxyPayload['businessActivity'],
    },
  };
}
