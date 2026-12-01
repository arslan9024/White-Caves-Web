/**
 * Pure FP Currency Conversion, PDC/Ejari/VAT Breakdown & Linda WhatsApp Link Builder (Fixes 75-78)
 * Zero I/O imports (AEG-046).
 */

export type SupportedCurrency = 'AED' | 'USD' | 'EUR' | 'INR' | 'PKR';

const RATES_FROM_AED: Record<SupportedCurrency, number> = {
  AED: 1,
  USD: 0.27229,
  EUR: 0.2515,
  INR: 22.85,
  PKR: 75.8,
};

export function convertFromAed(amountAed: number, target: SupportedCurrency): number {
  const rate = RATES_FROM_AED[target] ?? 1;
  return Number((Math.max(0, amountAed) * rate).toFixed(2));
}

export interface PdcEjariBreakdown {
  annualRentAed: number;
  chequesCount: number;
  perChequeAed: number;
  securityDepositAed: number;
  ejariFeeAed: number;
  agencyFeeAed: number;
  vatOnAgencyFeeAed: number;
  totalMoveInAed: number;
}

export function computePdcEjariBreakdown(
  annualRentAed: number,
  chequesCount: 1 | 2 | 4 | 6 | 12 = 4,
  furnished = false
): PdcEjariBreakdown {
  const rent = Math.max(0, annualRentAed);
  const perChequeAed = Number((rent / chequesCount).toFixed(2));
  const securityDepositAed = Number((rent * (furnished ? 0.1 : 0.05)).toFixed(2));
  const ejariFeeAed = 220;
  const agencyFeeAed = Number((rent * 0.05).toFixed(2));
  const vatOnAgencyFeeAed = Number((agencyFeeAed * 0.05).toFixed(2));
  const totalMoveInAed = Number(
    (perChequeAed + securityDepositAed + ejariFeeAed + agencyFeeAed + vatOnAgencyFeeAed).toFixed(2)
  );

  return {
    annualRentAed: rent,
    chequesCount,
    perChequeAed,
    securityDepositAed,
    ejariFeeAed,
    agencyFeeAed,
    vatOnAgencyFeeAed,
    totalMoveInAed,
  };
}

export function buildLindaWhatsAppUrl(params: {
  cluster: string;
  layout: string;
  annualRentAed: number;
  phone?: string;
}): string {
  const targetPhone = (params.phone ?? '971505760056').replace(/\D/g, '');
  const text = `Hi Linda, I'm interested in the ${params.layout} in ${params.cluster} (DAMAC Hills 2) at AED ${params.annualRentAed.toLocaleString('en-US')}/yr. Can we schedule a viewing?`;
  return `https://wa.me/${targetPhone}?text=${encodeURIComponent(text)}`;
}
