import type { PaymentProvider, SupportedGateway } from '@/domain/payments/types'
import { CodPaymentAdapter } from './cod.adapter'
import { SafepayPaymentAdapter } from './safepay.adapter'
import { StripePaymentAdapter } from './stripe.adapter'

export function getPaymentProvider(gateway: SupportedGateway): PaymentProvider {
  switch (gateway) {
    case 'safepay':
      return new SafepayPaymentAdapter()
    case 'stripe':
      return new StripePaymentAdapter()
    case 'cod':
    case 'bank_transfer':
    default:
      return new CodPaymentAdapter()
  }
}
