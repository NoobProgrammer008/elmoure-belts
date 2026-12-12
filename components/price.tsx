'use client'

import { useCurrency } from '@/components/currency-context'

export function Price({ amount }: { amount: number }) {
  const { format } = useCurrency()
  return <>{format(amount)}</>
}
