/**
 * Seasonal Theme Toggle for ELMOURE.
 *
 * HOW TO REVERT:
 * 1) Quickest (no code edit): Set NEXT_PUBLIC_SEASONAL_THEME=default in Vercel / .env.local
 * 2) In code: Change 'winter-christmas' below to 'default' and push.
 */
export type SeasonalTheme = 'default' | 'winter-christmas'

export const SEASONAL_THEME: SeasonalTheme =
  process.env.NEXT_PUBLIC_SEASONAL_THEME === 'winter-christmas'
    ? 'winter-christmas'
    : 'default'

export const isWinterChristmas = SEASONAL_THEME === 'winter-christmas'
