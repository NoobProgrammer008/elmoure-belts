import { NextResponse } from 'next/server'
import { eq } from 'drizzle-orm'
import { getDb, orders, payments } from '@/database'
import type { SupportedGateway } from '@/domain/payments/types'
import { getPaymentProvider } from '@/integrations/payments'

export async function POST(
  req: Request,
  { params }: { params: Promise<{ provider: string }> },
) {
  const { provider } = await params
  const gateway = provider as SupportedGateway

  if (!['safepay', 'stripe'].includes(gateway)) {
    return NextResponse.json({ error: 'Unsupported provider' }, { status: 400 })
  }

  const rawBody = await req.text()
  const signatureHeader =
    req.headers.get('stripe-signature') ||
    req.headers.get('x-sfpy-signature')

  const adapter = getPaymentProvider(gateway)
  const verification = await adapter.verifyWebhook(rawBody, signatureHeader)

  if (!verification.valid) {
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 })
  }

  const db = getDb()
  if (db && verification.orderId) {
    if (verification.eventType === 'payment.succeeded') {
      await db
        .update(payments)
        .set({ status: 'captured', updatedAt: new Date() })
        .where(eq(payments.orderId, verification.orderId))

      await db
        .update(orders)
        .set({ status: 'payment_confirmed', updatedAt: new Date() })
        .where(eq(orders.id, verification.orderId))
    } else if (verification.eventType === 'payment.failed') {
      await db
        .update(payments)
        .set({ status: 'failed', updatedAt: new Date() })
        .where(eq(payments.orderId, verification.orderId))
    }
  }

  return NextResponse.json({ received: true })
}
