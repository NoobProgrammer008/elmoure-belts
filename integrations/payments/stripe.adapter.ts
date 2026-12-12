import crypto from 'crypto'
import type {
  PaymentInitInput,
  PaymentInitResult,
  PaymentProvider,
  WebhookVerificationResult,
} from '@/domain/payments/types'

/**
 * Stripe adapter for international cards, Apple Pay, and Google Pay.
 * Uses direct REST API so no heavy SDK lock-in is required.
 */
export class StripePaymentAdapter implements PaymentProvider {
  readonly name = 'stripe' as const

  async initializePayment(input: PaymentInitInput): Promise<PaymentInitResult> {
    const secretKey = process.env.STRIPE_SECRET_KEY
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'

    if (!secretKey) {
      return {
        gateway: 'stripe',
        status: 'pending',
        externalTransactionId: `STR-SANDBOX-${input.orderNumber}`,
      }
    }

    const params = new URLSearchParams({
      mode: 'payment',
      'success_url': `${baseUrl}/checkout?order=${input.orderNumber}&status=paid`,
      'cancel_url': `${baseUrl}/checkout?order=${input.orderNumber}&status=cancelled`,
      'customer_email': input.customerEmail,
      'line_items[0][price_data][currency]': input.currency.toLowerCase(),
      'line_items[0][price_data][unit_amount]': String(input.amountCents),
      'line_items[0][price_data][product_data][name]': `ELMOURE Order ${input.orderNumber}`,
      'line_items[0][quantity]': '1',
      'metadata[orderId]': input.orderId,
      'metadata[orderNumber]': input.orderNumber,
    })

    const res = await fetch('https://api.stripe.com/v1/checkout/sessions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${secretKey}`,
        'Content-Type': 'application/x-www-form-urlencoded',
        'Idempotency-Key': input.idempotencyKey,
      },
      body: params.toString(),
    })

    if (!res.ok) {
      throw new Error(`Stripe session creation failed with status ${res.status}`)
    }

    const session = (await res.json()) as { id: string; url?: string }
    return {
      gateway: 'stripe',
      status: 'pending',
      externalTransactionId: session.id,
      redirectUrl: session.url,
    }
  }

  async verifyWebhook(
    rawBody: string,
    signatureHeader: string | null,
  ): Promise<WebhookVerificationResult> {
    const secret = process.env.STRIPE_WEBHOOK_SECRET
    if (!secret || !signatureHeader) {
      return { valid: false, eventType: 'unknown' }
    }

    const parts = Object.fromEntries(
      signatureHeader.split(',').map((p) => p.split('=') as [string, string]),
    )
    if (!parts.t || !parts.v1) {
      return { valid: false, eventType: 'unknown' }
    }

    const expected = crypto
      .createHmac('sha256', secret)
      .update(`${parts.t}.${rawBody}`)
      .digest('hex')

    const valid =
      expected.length === parts.v1.length &&
      crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(parts.v1))

    if (!valid) {
      return { valid: false, eventType: 'unknown' }
    }

    const event = JSON.parse(rawBody) as {
      type?: string
      data?: { object?: { id?: string; metadata?: { orderId?: string } } }
    }

    return {
      valid: true,
      eventType:
        event.type === 'checkout.session.completed'
          ? 'payment.succeeded'
          : 'unknown',
      externalTransactionId: event.data?.object?.id,
      orderId: event.data?.object?.metadata?.orderId,
    }
  }
}
