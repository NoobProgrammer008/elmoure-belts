export type CurrencyCode = 'PKR' | 'USD' | 'EUR' | 'GBP' | 'AED'

export const DEFAULT_CURRENCY: CurrencyCode = 'PKR'

export const CURRENCIES: Record<
  CurrencyCode,
  { code: CurrencyCode; symbol: string; rateFromUsd: number; label: string }
> = {
  PKR: { code: 'PKR', symbol: 'Rs ', rateFromUsd: 278, label: 'PKR (Rs)' },
  USD: { code: 'USD', symbol: '$', rateFromUsd: 1, label: 'USD ($)' },
  EUR: { code: 'EUR', symbol: '€', rateFromUsd: 0.92, label: 'EUR (€)' },
  GBP: { code: 'GBP', symbol: '£', rateFromUsd: 0.79, label: 'GBP (£)' },
  AED: { code: 'AED', symbol: 'AED ', rateFromUsd: 3.67, label: 'AED' },
}

export const SUPPORTED_CURRENCIES = Object.keys(CURRENCIES) as CurrencyCode[]

export function convertFromUsd(usdAmount: number, currency: CurrencyCode): number {
  const rate = CURRENCIES[currency]?.rateFromUsd ?? 1
  return Math.round(usdAmount * rate)
}

export function formatCurrencyAmount(
  amountInCurrency: number,
  currency: CurrencyCode,
): string {
  const cfg = CURRENCIES[currency] ?? CURRENCIES.PKR
  return `${cfg.symbol}${Math.round(amountInCurrency).toLocaleString('en-US')}`
}

export function formatUsdInCurrency(
  usdAmount: number,
  currency: CurrencyCode = DEFAULT_CURRENCY,
): string {
  return formatCurrencyAmount(convertFromUsd(usdAmount, currency), currency)
}
