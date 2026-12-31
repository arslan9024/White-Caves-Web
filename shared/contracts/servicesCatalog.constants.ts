/**
 * 1.2 White Caves Services Catalog — Single Source of Truth (TURING-SSOT-021)
 * Maps every White Caves service to its canonical slug, department, and
 * 4-axis Property & Sales Ontology filters.
 */

import {
  CONSTRUCTION_STATUSES,
  PROPERTY_USAGE_CATEGORIES,
  SALE_MARKET_TYPES,
  TRANSACTION_PURPOSES,
  type ConstructionStatus,
  type PropertyUsageCategory,
  type SaleMarketType,
  type TransactionPurpose,
} from './propertyOntology.constants';

export interface WhiteCavesServiceItem {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly subtitle: string;
  readonly category: 'SALES' | 'LEASING' | 'ADVISORY' | 'PARTNER';
  readonly purpose?: TransactionPurpose;
  readonly usageCategory?: PropertyUsageCategory;
  readonly constructionStatus?: ConstructionStatus;
  readonly saleMarketType?: SaleMarketType;
}

export const WHITE_CAVES_SERVICES_CATALOG: readonly WhiteCavesServiceItem[] = [
  {
    id: 'svc-primary-offplan-residential',
    slug: 'off-plan',
    title: 'Primary Off-Plan Residential Sales',
    subtitle: 'Direct developer allocations & pre-launch tranches',
    category: 'SALES',
    purpose: TRANSACTION_PURPOSES.SALE,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
    constructionStatus: CONSTRUCTION_STATUSES.OFF_PLAN,
    saleMarketType: SALE_MARKET_TYPES.PRIMARY,
  },
  {
    id: 'svc-primary-ready-residential',
    slug: 'properties',
    title: 'Primary Ready Residential Sales',
    subtitle: 'First-time developer handover & ready inventory',
    category: 'SALES',
    purpose: TRANSACTION_PURPOSES.SALE,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
    saleMarketType: SALE_MARKET_TYPES.PRIMARY,
  },
  {
    id: 'svc-secondary-ready-residential',
    slug: 'properties',
    title: 'Secondary Ready Residential Sales',
    subtitle: 'Verified resale villas, penthouses & apartments',
    category: 'SALES',
    purpose: TRANSACTION_PURPOSES.SALE,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
    saleMarketType: SALE_MARKET_TYPES.SECONDARY,
  },
  {
    id: 'svc-commercial-sales-leasing',
    slug: 'commercial',
    title: 'Commercial Sales & Leasing',
    subtitle: 'Grade-A offices, retail & industrial mandates',
    category: 'SALES',
    usageCategory: PROPERTY_USAGE_CATEGORIES.COMMERCIAL,
  },
  {
    id: 'svc-residential-leasing-ejari',
    slug: 'list-your-property',
    title: 'Residential Leasing & Ejari Management',
    subtitle: 'Turnkey landlord representation & RERA Ejari',
    category: 'LEASING',
    purpose: TRANSACTION_PURPOSES.RENT,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
  },
  {
    id: 'svc-holiday-homes',
    slug: 'holiday-homes',
    title: 'Holiday Homes & Short-Term Rentals',
    subtitle: 'DET-licensed short-stay yield optimization',
    category: 'LEASING',
    purpose: TRANSACTION_PURPOSES.RENT,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
  },
  {
    id: 'svc-golden-visa',
    slug: 'golden-visa',
    title: 'UAE Golden Visa Advisory',
    subtitle: 'AED 2M+ DLD-registered property residency structuring',
    category: 'ADVISORY',
  },
  {
    id: 'svc-family-office',
    slug: 'family-office',
    title: 'Family Office & Institutional Advisory',
    subtitle: 'Bulk residential blocks & private wealth mandates',
    category: 'ADVISORY',
  },
  {
    id: 'svc-co-brokering',
    slug: 'co-brokering',
    title: 'RERA Form I Co-Brokering',
    subtitle: 'Structured agent-to-agent mandate sharing',
    category: 'PARTNER',
  },
  {
    id: 'svc-referral',
    slug: 'referral',
    title: 'Client Referral Program',
    subtitle: 'Verified investor & landlord referral incentives',
    category: 'PARTNER',
  },
] as const;
