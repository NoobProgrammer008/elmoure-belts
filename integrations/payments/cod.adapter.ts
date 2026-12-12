import type {
  PaymentInitInput,
  PaymentInitResult,
  PaymentProvider,
  WebhookVerificationResult,
} from '@/domain/payments/types'

export class CodPaymentAdapter implements PaymentProvider {
  readonly name = 'cod' as const

  async initializePayment(input: PaymentInitInput): Promise<PaymentInitResult> {
    return {
      gateway: 'cod',
      status: 'pending',
      externalTransactionId: `COD-${input.orderNumber}`,
    }
  }

  async verifyWebhook(): Promise<WebhookVerificationResult> {
    return { valid: false, eventType: 'unknown' }
  }
}
