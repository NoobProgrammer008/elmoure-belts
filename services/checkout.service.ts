import crypto from 'crypto'
import { and, eq, sql } from 'drizzle-orm'
import {
  getDb,
  customers,
  orders,
  orderItems,
  payments,
  products,
  productVariants,
  inventoryLevels,
} from '@/database'
import type { SupportedGateway } from '@/domain/payments/types'
import { getPaymentProvider } from '@/integrations/payments'
import {
  buildOrderConfirmationEmail,
  sendTransactionalEmail,
} from '@/integrations/messaging/resend.adapter'
import { findProductBySlug } from '@/repositories/product.repository'
import {
  convertFromUsd,
  DEFAULT_CURRENCY,
  formatCurrencyAmount,
  type CurrencyCode,
} from '@/lib/currency'

export type CheckoutLineInput = {
  slug: string
  size: string
  quantity: number
}

export type CheckoutRequestInput = {
  email: string
  phone: string
  firstName: string
  lastName: string
  address: string
  city: string
  postalCode: string
  country: string
  gateway: SupportedGateway
  currency?: CurrencyCode
  items: CheckoutLineInput[]
}

export type CheckoutResult = {
  orderNumber: string
  status: string
  grandTotalCents: number
  currency: string
  gateway: SupportedGateway
  redirectUrl?: string
  persistedToDb: boolean
}

function generateOrderNumber(): string {
  const year = new Date().getFullYear()
  const rand = crypto.randomInt(1000, 9999)
  return `ELM-${year}-${rand}`
}

export async function createCheckoutOrder(
  input: CheckoutRequestInput,
): Promise<CheckoutResult> {
  if (input.items.length === 0) {
    throw new Error('Cannot place an order with an empty bag.')
  }

  // 1. Server-side price lookup (never trust client-sent prices)
  const resolvedLines: Array<{
    slug: string
    name: string
    size: string
    quantity: number
    unitPriceCents: number
    totalPriceCents: number
  }> = []

  let subtotalCents = 0

  const currency: CurrencyCode = input.currency ?? DEFAULT_CURRENCY

  for (const line of input.items) {
    const product = await findProductBySlug(line.slug)
    if (!product) {
      throw new Error(`Product not found: ${line.slug}`)
    }
    const qty = Math.max(1, Math.min(10, Math.floor(line.quantity)))
    const unitPriceMajor = convertFromUsd(product.price, currency)
    const unitPriceCents = unitPriceMajor * 100
    const totalPriceCents = unitPriceCents * qty
    subtotalCents += totalPriceCents

    resolvedLines.push({
      slug: product.slug,
      name: product.name,
      size: line.size,
      quantity: qty,
      unitPriceCents,
      totalPriceCents,
    })
  }

  const shippingCents = 0 // Complimentary shipping
  const grandTotalCents = subtotalCents + shippingCents
  const orderNumber = generateOrderNumber()
  const idempotencyKey = `chk_${orderNumber}_${crypto.randomUUID()}`

  const db = getDb()
  let orderId: string = crypto.randomUUID()
  let persistedToDb = false

  if (db) {
    await db.transaction(async (tx) => {
      // Upsert customer
      const existingCust = await tx
        .select()
        .from(customers)
        .where(eq(customers.email, input.email.toLowerCase()))
        .limit(1)

      let customerId: string
      if (existingCust.length > 0) {
        customerId = existingCust[0].id
      } else {
        const [newCust] = await tx
          .insert(customers)
          .values({
            email: input.email.toLowerCase(),
            phone: input.phone,
            firstName: input.firstName,
            lastName: input.lastName,
            isGuest: true,
          })
          .returning({ id: customers.id })
        customerId = newCust.id
      }

      // Insert immutable order
      const [createdOrder] = await tx
        .insert(orders)
        .values({
          orderNumber,
          customerId,
          status: input.gateway === 'cod' ? 'processing' : 'pending_payment',
          currency,
          subtotalCents,
          shippingCents,
          discountCents: 0,
          grandTotalCents,
          shippingFirstName: input.firstName,
          shippingLastName: input.lastName,
          shippingEmail: input.email.toLowerCase(),
          shippingPhone: input.phone,
          shippingAddress1: input.address,
          shippingCity: input.city,
          shippingPostalCode: input.postalCode,
          shippingCountry: input.country,
        })
        .returning({ id: orders.id })

      orderId = createdOrder.id

      // Insert order items & reserve inventory if product exists in DB
      for (const line of resolvedLines) {
        let variantId: string | null = null
        const dbProd = await tx
          .select({ id: products.id })
          .from(products)
          .where(eq(products.slug, line.slug))
          .limit(1)

        if (dbProd.length > 0) {
          const dbVar = await tx
            .select({ id: productVariants.id })
            .from(productVariants)
            .where(
              and(
                eq(productVariants.productId, dbProd[0].id),
                eq(productVariants.size, line.size),
              ),
            )
            .limit(1)

          if (dbVar.length > 0) {
            variantId = dbVar[0].id
            await tx
              .update(inventoryLevels)
              .set({
                quantityReserved: sql`${inventoryLevels.quantityReserved} + ${line.quantity}`,
                updatedAt: new Date(),
              })
              .where(eq(inventoryLevels.variantId, variantId))
          }
        }

        await tx.insert(orderItems).values({
          orderId,
          variantId,
          productSlug: line.slug,
          productName: line.name,
          size: line.size,
          unitPriceCents: line.unitPriceCents,
          quantity: line.quantity,
          totalPriceCents: line.totalPriceCents,
        })
      }

      const provider = getPaymentProvider(input.gateway)
      const paymentInit = await provider.initializePayment({
        orderId,
        orderNumber,
        amountCents: grandTotalCents,
        currency,
        customerEmail: input.email,
        idempotencyKey,
      })

      await tx.insert(payments).values({
        orderId,
        gateway: input.gateway,
        status: paymentInit.status,
        amountCents: grandTotalCents,
        currency,
        externalTransactionId: paymentInit.externalTransactionId,
        idempotencyKey,
      })

      persistedToDb = true
    })
  }

  // Send confirmation email (non-blocking if Resend key isn't set)
  await sendTransactionalEmail({
    to: input.email,
    subject: `ELMOURE Order Confirmation — ${orderNumber}`,
    html: buildOrderConfirmationEmail({
      orderNumber,
      firstName: input.firstName,
      grandTotalFormatted: formatCurrencyAmount(
        Math.round(grandTotalCents / 100),
        currency,
      ),
      paymentMethod: input.gateway,
    }),
  })

  return {
    orderNumber,
    status: input.gateway === 'cod' ? 'processing' : 'pending_payment',
    grandTotalCents,
    currency,
    gateway: input.gateway,
    persistedToDb,
  }
}
