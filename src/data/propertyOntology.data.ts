/**
 * 1.1 Public Property & Sales Ontology Data (TURING-SSOT-021)
 * Explains the 4 orthogonal axes and every valid market combination
 * for White-Caves-Web public pages.
 */

import {
  CONSTRUCTION_STATUSES,
  PROPERTY_USAGE_CATEGORIES,
  SALE_MARKET_TYPES,
  TRANSACTION_PURPOSES,
} from '../../../shared/contracts/propertyOntology.constants';

export interface OntologyCombinationCase {
  readonly id: string;
  readonly title: string;
  readonly purpose: string;
  readonly usageCategory: string;
  readonly constructionStatus: string;
  readonly saleMarketType: string | null;
  readonly summary: string;
  readonly governanceNote: string;
  readonly href: string;
}

export const ONTOLOGY_COMBINATION_CASES: readonly OntologyCombinationCase[] = [
  {
    id: 'sale-res-offplan-primary',
    title: 'Primary Off-Plan Residential',
    purpose: TRANSACTION_PURPOSES.SALE,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
    constructionStatus: CONSTRUCTION_STATUSES.OFF_PLAN,
    saleMarketType: SALE_MARKET_TYPES.PRIMARY,
    summary: 'First-time developer allocation under construction with milestone payment plans.',
    governanceNote: 'DLD Oqood registration & RERA escrow-protected installments.',
    href: '/off-plan',
  },
  {
    id: 'sale-res-ready-primary',
    title: 'Primary Ready Residential',
    purpose: TRANSACTION_PURPOSES.SALE,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
    saleMarketType: SALE_MARKET_TYPES.PRIMARY,
    summary: 'Completed residential unit sold for the first time directly by the developer.',
    governanceNote: 'Immediate handover with first-issue DLD Title Deed.',
    href: '/properties?purpose=SALE&usage=RESIDENTIAL&construction=READY&market=PRIMARY',
  },
  {
    id: 'sale-res-ready-secondary',
    title: 'Secondary Ready Residential',
    purpose: TRANSACTION_PURPOSES.SALE,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
    saleMarketType: SALE_MARKET_TYPES.SECONDARY,
    summary: 'Resale of a ready residential property (2nd+ ownership transfer).',
    governanceNote: 'RERA Form F (MOU), Developer NOC, and DLD Trustee transfer.',
    href: '/properties?purpose=SALE&usage=RESIDENTIAL&construction=READY&market=SECONDARY',
  },
  {
    id: 'sale-com-offplan-primary',
    title: 'Primary Off-Plan Commercial',
    purpose: TRANSACTION_PURPOSES.SALE,
    usageCategory: PROPERTY_USAGE_CATEGORIES.COMMERCIAL,
    constructionStatus: CONSTRUCTION_STATUSES.OFF_PLAN,
    saleMarketType: SALE_MARKET_TYPES.PRIMARY,
    summary: 'First-time developer sale of under-construction offices or retail units.',
    governanceNote: 'Commercial Oqood registration & 5% UAE VAT structuring.',
    href: '/commercial?construction=OFF_PLAN&market=PRIMARY',
  },
  {
    id: 'sale-com-ready-primary',
    title: 'Primary Ready Commercial',
    purpose: TRANSACTION_PURPOSES.SALE,
    usageCategory: PROPERTY_USAGE_CATEGORIES.COMMERCIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
    saleMarketType: SALE_MARKET_TYPES.PRIMARY,
    summary: 'Completed commercial space sold for the first time by the developer.',
    governanceNote: 'Immediate commercial Title Deed & fit-out readiness.',
    href: '/commercial?construction=READY&market=PRIMARY',
  },
  {
    id: 'sale-com-ready-secondary',
    title: 'Secondary Ready Commercial',
    purpose: TRANSACTION_PURPOSES.SALE,
    usageCategory: PROPERTY_USAGE_CATEGORIES.COMMERCIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
    saleMarketType: SALE_MARKET_TYPES.SECONDARY,
    summary: 'Resale of an existing ready office, retail shop, or warehouse (2nd+ sale).',
    governanceNote: 'DLD Trustee transfer with commercial tenancy/yield verification.',
    href: '/commercial?construction=READY&market=SECONDARY',
  },
  {
    id: 'rent-res-ready',
    title: 'Residential Leasing (Ejari)',
    purpose: TRANSACTION_PURPOSES.RENT,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
    saleMarketType: null,
    summary: 'Annual residential tenancy for ready villas, townhouses, and apartments.',
    governanceNote: 'Mandatory RERA Ejari registration & 1–12 cheque structuring.',
    href: '/properties?purpose=RENT&usage=RESIDENTIAL',
  },
  {
    id: 'rent-res-holiday',
    title: 'Holiday Homes & Short-Term',
    purpose: TRANSACTION_PURPOSES.RENT,
    usageCategory: PROPERTY_USAGE_CATEGORIES.RESIDENTIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
    saleMarketType: null,
    summary: 'Turnkey short-stay residential rentals managed for maximum seasonal yield.',
    governanceNote: 'Dubai DET Holiday Home permit & Tourism Dirham compliance.',
    href: '/holiday-homes',
  },
  {
    id: 'rent-com-ready',
    title: 'Commercial Leasing',
    purpose: TRANSACTION_PURPOSES.RENT,
    usageCategory: PROPERTY_USAGE_CATEGORIES.COMMERCIAL,
    constructionStatus: CONSTRUCTION_STATUSES.READY,
    saleMarketType: null,
    summary: 'Leasing of ready Grade-A offices, retail, and industrial spaces.',
    governanceNote: 'Commercial Ejari, DED licensing alignment & 5% UAE VAT.',
    href: '/commercial?purpose=RENT',
  },
] as const;
