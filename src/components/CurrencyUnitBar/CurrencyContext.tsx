'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import {
  SUPPORTED_CURRENCIES,
  type SupportedCurrency,
  type SupportedUnit,
} from './currencyUnit.data';

interface CurrencyContextValue {
  currency: SupportedCurrency;
  unit: SupportedUnit;
  setCurrency: (currency: SupportedCurrency) => void;
  setUnit: (unit: SupportedUnit) => void;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

export function CurrencyProvider({ children }: { children: ReactNode }) {
  const [currency, setCurrencyState] = useState<SupportedCurrency>('AED');
  const [unit, setUnitState] = useState<SupportedUnit>('SqFt');

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const saved = window.localStorage.getItem('wc_currency') as SupportedCurrency | null;
        if (saved && SUPPORTED_CURRENCIES.includes(saved)) {
          setCurrencyState(saved);
        }
        const savedUnit = window.localStorage.getItem('wc_unit') as SupportedUnit | null;
        if (savedUnit === 'SqFt' || savedUnit === 'SqM') {
          setUnitState(savedUnit);
        }
      } catch {
        // Ignore storage access errors
      }
    });

    const onPrefsChange = (e: Event) => {
      const detail = (e as CustomEvent<{ currency?: SupportedCurrency; unit?: SupportedUnit }>).detail;
      if (detail?.currency && SUPPORTED_CURRENCIES.includes(detail.currency)) {
        setCurrencyState(detail.currency);
      }
      if (detail?.unit === 'SqFt' || detail?.unit === 'SqM') {
        setUnitState(detail.unit);
      }
    };

    window.addEventListener('wc:preferences-change', onPrefsChange);
    return () => window.removeEventListener('wc:preferences-change', onPrefsChange);
  }, []);

  const setCurrency = (next: SupportedCurrency) => {
    setCurrencyState(next);
    try {
      window.localStorage.setItem('wc_currency', next);
      window.dispatchEvent(new CustomEvent('wc:preferences-change', { detail: { currency: next, unit } }));
    } catch {
      // Ignore storage access errors
    }
  };

  const setUnit = (next: SupportedUnit) => {
    setUnitState(next);
    try {
      window.localStorage.setItem('wc_unit', next);
      window.dispatchEvent(new CustomEvent('wc:preferences-change', { detail: { currency, unit: next } }));
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <CurrencyContext.Provider value={{ currency, unit, setCurrency, setUnit }}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency(): CurrencyContextValue {
  const ctx = useContext(CurrencyContext);
  if (!ctx) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return ctx;
}
