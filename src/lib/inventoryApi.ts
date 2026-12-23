/**
 * Live Inventory & Linda WhatsApp Lead Capture Service — White Caves Web (:3001)
 * Connects the Next.js Public Portal to White-Caves-Server (:5001) verified inventory
 * and routes direct WhatsApp property inquiries to Linda AI Agent.
 */

import { Property } from '@/types/property.types';
import { ALL_PROPERTIES } from '@/data/all-properties.data';
import { FEATURED_PROPERTIES } from '@/data/properties.data';
import { FALLBACK_WEB_RENTALS, type PublicRentalDto } from '@/data/publicRentals.data';
import { getServiceOrigin } from '../../shared/contracts/ports.config';

export { FALLBACK_WEB_RENTALS, type PublicRentalDto };

export const DEFAULT_SERVER_API_BASE_URL =
  process.env.NODE_ENV === 'production'
    ? 'https://server.whitecaves.com'
    : getServiceOrigin('server');

export const SERVER_API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.WHITE_CAVES_SERVER_URL ||
  DEFAULT_SERVER_API_BASE_URL
).replace(/\/+$/, '');

interface ServerPropertyRecord {
  id?: string;
  title?: string;
  price?: number;
  currency?: string;
  location?: string;
  area?: string;
  bedrooms?: number;
  bathrooms?: number;
  sqft?: number;
  type?: string;
  status?: string;
  featured?: boolean;
  buildingPermitNumber?: string | null;
  images?: string[];
}

export function mapServerPropertyToWebProperty(raw: ServerPropertyRecord, idx = 0): Property {
  const rawStatus = String(raw.status || '').toLowerCase();
  const status: Property['status'] =
    rawStatus === 'off-plan' || rawStatus === 'off_plan' || rawStatus === 'draft_collected'
      ? 'Off-Plan'
      : rawStatus === 'resale'
        ? 'Resale'
        : 'Ready';

  const images =
    Array.isArray(raw.images) && raw.images.length > 0
      ? raw.images
      : ['/images/dubai-skyline.jpg'];

  return {
    id: String(raw.id || `srv-prop-${idx + 1}`),
    title: String(raw.title || 'Dubai Prime Residence'),
    price: Number(raw.price || 15000000),
    currency: String(raw.currency || 'AED'),
    location: String(raw.location || raw.area || 'Dubai, UAE'),
    bedrooms: Number(raw.bedrooms ?? 4),
    bathrooms: Number(raw.bathrooms ?? 5),
    sqft: Number(raw.sqft ?? 4200),
    type: String(raw.type || 'Luxury Villa'),
    status,
    featured: Boolean(raw.featured ?? true),
    dldValidated: raw.buildingPermitNumber !== null,
    images,
  };
}

export interface DubaiAreaDto {
  id: string;
  slug: string;
  name: string;
  nameAr?: string | null;
  zone?: string | null;
}

export async function fetchDubaiAreas(): Promise<DubaiAreaDto[]> {
  try {
    const res = await fetch(`${SERVER_API_BASE_URL}/api/dubai-areas`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(1500),
      next: { revalidate: 300 },
    });
    if (!res.ok) return [];
    const json = await res.json();
    return Array.isArray(json?.data) ? json.data : [];
  } catch {
    return [];
  }
}

export async function fetchVerifiedInventory(options?: {
  featuredOnly?: boolean;
  areaId?: string;
}): Promise<Property[]> {
  const fallback = options?.featuredOnly ? FEATURED_PROPERTIES : ALL_PROPERTIES;
  try {
    const areaParam = options?.areaId ? `&areaId=${encodeURIComponent(options.areaId)}` : '';
    const endpoint = options?.featuredOnly
      ? `${SERVER_API_BASE_URL}/api/homepage/data`
      : `${SERVER_API_BASE_URL}/api/properties?pageSize=50${areaParam}`;

    const res = await fetch(endpoint, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(1500),
      next: { revalidate: 60 },
    });

    if (!res.ok) return fallback;
    const json = await res.json();

    const list: ServerPropertyRecord[] = options?.featuredOnly
      ? json?.data?.featuredProperties || []
      : Array.isArray(json?.data)
        ? json.data
        : json?.data?.featuredProperties || [];

    if (!Array.isArray(list) || list.length === 0) {
      return fallback;
    }

    return list.map((item, idx) => mapServerPropertyToWebProperty(item, idx));
  } catch {
    return fallback;
  }
}

export async function fetchPublicRentals(filters?: {
  q?: string;
  community?: string;
  propertyType?: string;
  minRent?: number;
  maxRent?: number;
  bedrooms?: number;
  cheques?: number;
  furnished?: boolean;
  sort?: string;
}): Promise<PublicRentalDto[]> {
  try {
    const qs = new URLSearchParams();
    if (filters?.q) qs.set('q', filters.q);
    if (filters?.community) qs.set('community', filters.community);
    if (filters?.propertyType) qs.set('propertyType', filters.propertyType);
    if (filters?.minRent) qs.set('minRent', String(filters.minRent));
    if (filters?.maxRent) qs.set('maxRent', String(filters.maxRent));
    if (filters?.bedrooms) qs.set('bedrooms', String(filters.bedrooms));
    if (filters?.cheques) qs.set('cheques', String(filters.cheques));
    if (filters?.furnished !== undefined) qs.set('furnished', String(filters.furnished));
    if (filters?.sort) qs.set('sort', filters.sort);

    const url = `${SERVER_API_BASE_URL}/api/public/properties/rent${qs.toString() ? `?${qs.toString()}` : ''}`;
    const res = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(2000),
      next: { revalidate: 30 },
    });
    if (res.ok) {
      const json = await res.json();
      if (Array.isArray(json?.data) && json.data.length > 0) {
        return json.data as PublicRentalDto[];
      }
    }
  } catch {
    // fallback below
  }

  let list = [...FALLBACK_WEB_RENTALS];
  if (filters?.q) {
    const query = filters.q.toLowerCase();
    list = list.filter(
      p =>
        p.title.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.community.toLowerCase().includes(query) ||
        p.subCommunity.toLowerCase().includes(query) ||
        p.location.toLowerCase().includes(query)
    );
  }
  if (filters?.community) {
    const comm = filters.community.toLowerCase();
    list = list.filter(
      p => p.community.toLowerCase().includes(comm) || p.subCommunity.toLowerCase().includes(comm)
    );
  }
  if (filters?.propertyType) {
    list = list.filter(p => p.type.toLowerCase() === filters.propertyType!.toLowerCase());
  }
  if (filters?.minRent) list = list.filter(p => p.annualRentAed >= filters.minRent!);
  if (filters?.maxRent) list = list.filter(p => p.annualRentAed <= filters.maxRent!);
  if (filters?.bedrooms) list = list.filter(p => p.bedrooms === filters.bedrooms!);
  if (filters?.cheques) list = list.filter(p => p.chequesCount >= filters.cheques!);
  if (filters?.furnished !== undefined) list = list.filter(p => p.furnished === filters.furnished);

  if (filters?.sort === 'price_asc') {
    list.sort((a, b) => a.annualRentAed - b.annualRentAed);
  } else if (filters?.sort === 'price_desc') {
    list.sort((a, b) => b.annualRentAed - a.annualRentAed);
  }
  return list;
}

export async function fetchPublicRentalBySlug(slug: string): Promise<PublicRentalDto | null> {
  try {
    const res = await fetch(
      `${SERVER_API_BASE_URL}/api/public/properties/${encodeURIComponent(slug)}`,
      {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: AbortSignal.timeout(2000),
        next: { revalidate: 30 },
      }
    );
    if (res.ok) {
      const json = await res.json();
      if (json?.data) return json.data as PublicRentalDto;
    }
  } catch {
    // fallback below
  }
  return (
    FALLBACK_WEB_RENTALS.find(
      p => p.slug.toLowerCase() === slug.toLowerCase() || p.id.toLowerCase() === slug.toLowerCase()
    ) || null
  );
}

export async function captureWhatsAppLeadToLinda(payload: {
  name?: string;
  phone?: string;
  email?: string;
  propertyId?: string;
  propertyTitle?: string;
  location?: string;
  price?: number;
  inquiryText: string;
  category?: string;
}): Promise<{ success: boolean; leadId?: string }> {
  try {
    const idempotencyKey = `wc-lead-${payload.propertyId || 'general'}-${Date.now()}`;
    const res = await fetch(`${SERVER_API_BASE_URL}/api/v1/webhooks/linda/lead`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Idempotency-Key': idempotencyKey,
      },
      signal: AbortSignal.timeout(1500),
      body: JSON.stringify({
        event: 'HOT_LEAD',
        name: payload.name || 'Web Portal VIP Visitor',
        phone: payload.phone || '+971585919024',
        category: payload.category || 'BUYER',
        project: payload.location || payload.propertyTitle || 'DUBAI_PRIME',
        unit: payload.propertyId || '',
        inquiry: payload.inquiryText,
        confidence: 0.92,
        source: 'white_caves_web_portal',
      }),
    });
    if (!res.ok) return { success: false };
    const data = await res.json();
    return { success: true, leadId: data?.leadId };
  } catch {
    return { success: false };
  }
}
