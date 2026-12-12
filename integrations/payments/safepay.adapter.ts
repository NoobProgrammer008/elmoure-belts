import crypto from 'crypto'
import type {
  PaymentInitInput,
  PaymentInitResult,
  PaymentProvider,
  WebhookVerificationResult,
} from '@/domain/payments/types'

/**
 * Safepay adapter for Pakistan domestic cards & bank accounts.
 * Requires SAFEPAY_API_KEY and SAFEPAY_WEBHOOK_SECRET in production.
 */
export class SafepayPaymentAdapter implements PaymentProvider {
  readonly name = 'safepay' as const

  async initializePayment(input: PaymentInitInput): Promise<PaymentInitResult> {
    const apiKey = process.env.SAFEPAY_API_KEY
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

    if (!apiKey) {
      // Graceful sandbox simulation when credentials are not yet configured
      return {
        gateway: 'safepay',
        status: 'pending',
        externalTransactionId: `SFP-SANDBOX-${input.orderNumber}`,
      }
    }

    const env = process.env.SAFEPAY_ENV === 'production'
      ? 'https://api.getsafepay.com'
      : 'https://sandbox.api.getsafepay.com'

    const res = await fetch(`${env}/order/v1/init`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        client: apiKey,
        amount: input.amountCents / 100,
        currency: input.currency,
        environment: process.env.SAFEPAY_ENV === 'production' ? 'production' : 'sandbox',
      }),
    })

    if (!res.ok) {
      throw new Error(`Safepay initialization failed with status ${res.status}`)
    }

    const data = (await res.json()) as { data?: { token?: string } }
    const token = data.data?.token || `SFP-${input.orderNumber}`

    return {
      gateway: 'safepay',
      status: 'pending',
      externalTransactionId: token,
      redirectUrl: `${env}/checkout/pay?tracker=${token}&redirect_url=${encodeURIComponent(`${baseUrl}/checkout?order=${input.orderNumber}`)}`,
    }
  }

  async verifyWebhook(
    rawBody: string,
    signatureHeader: string | null,
  ): Promise<WebhookVerificationResult> {
    const secret = process.env.SAFEPAY_WEBHOOK_SECRET
    if (!secret || !signatureHeader) {
      return { valid: false, eventType: 'unknown' }
    }

    const expected = crypto
      .createHmac('sha256', secret)
      .update(rawBody)
      .digest('hex')

    const valid = crypto.timingSafeEqual(
      Buffer.from(expected),
      Buffer.from(signatureHeader),
    )

    if (!valid) {
      return { valid: false, eventType: 'unknown' }
    }

    const payload = JSON.parse(rawBody) as {
      type?: string
      data?: { tracker?: string; metadata?: { orderId?: string } }
    }

    return {
      valid: true,
      eventType:
        payload.type === 'payment.succeeded' ? 'payment.succeeded' : 'payment.failed',
      externalTransactionId: payload.data?.tracker,
      orderId: payload.data?.metadata?.orderId,
    }
  }
}
