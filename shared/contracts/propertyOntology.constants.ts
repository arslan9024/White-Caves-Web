/**
 * 1.1 Property & Sales Ontology — Single Source of Truth (TURING-SSOT-021)
 * Orthogonal axes prevent overlapping categories:
 *   1.1.1 TransactionPurpose: RENT | SALE
 *   1.1.2 PropertyUsageCategory: RESIDENTIAL | COMMERCIAL
 *   1.1.3 ConstructionStatus: OFF_PLAN | READY
 *   1.1.4 SaleMarketType: PRIMARY (1st sale) | SECONDARY (2nd+ resale)
 */

// 1.1.1 Transaction Purpose
export const TRANSACTION_PURPOSES = {
  RENT: 'RENT',
  SALE: 'SALE',
} as const;

export type TransactionPurpose =
  (typeof TRANSACTION_PURPOSES)[keyof typeof TRANSACTION_PURPOSES];

// 1.1.2 Property Usage / Purpose Category
export const PROPERTY_USAGE_CATEGORIES = {
  RESIDENTIAL: 'RESIDENTIAL',
  COMMERCIAL: 'COMMERCIAL',
} as const;

export type PropertyUsageCategory =
  (typeof PROPERTY_USAGE_CATEGORIES)[keyof typeof PROPERTY_USAGE_CATEGORIES];

// 1.1.3 Construction-Wise Status
export const CONSTRUCTION_STATUSES = {
  OFF_PLAN: 'OFF_PLAN',
  READY: 'READY',
} as const;

export type ConstructionStatus =
  (typeof CONSTRUCTION_STATUSES)[keyof typeof CONSTRUCTION_STATUSES];

// 1.1.4 Sale Market Type (applies when purpose === SALE)
export const SALE_MARKET_TYPES = {
  PRIMARY: 'PRIMARY',
  SECONDARY: 'SECONDARY',
} as const;

export type SaleMarketType =
  (typeof SALE_MARKET_TYPES)[keyof typeof SALE_MARKET_TYPES];
