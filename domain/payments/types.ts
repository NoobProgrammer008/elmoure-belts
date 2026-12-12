export type SupportedGateway = 'cod' | 'safepay' | 'stripe' | 'bank_transfer'

export type PaymentInitInput = {
  orderId: string
  orderNumber: string
  amountCents: number
  currency: string
  customerEmail: string
  idempotencyKey: string
}

export type PaymentInitResult = {
  gateway: SupportedGateway
  status: 'pending' | 'captured'
  externalTransactionId: string
  redirectUrl?: string
}

export type WebhookVerificationResult = {
  valid: boolean
  eventType: 'payment.succeeded' | 'payment.failed' | 'unknown'
  externalTransactionId?: string
  orderId?: string
}

export interface PaymentProvider {
  readonly name: SupportedGateway
  initializePayment(input: PaymentInitInput): Promise<PaymentInitResult>
  verifyWebhook(
    rawBody: string,
    signatureHeader: string | null,
  ): Promise<WebhookVerificationResult>
}
