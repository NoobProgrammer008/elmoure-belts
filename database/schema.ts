import {
  pgTable,
  pgEnum,
  uuid,
  varchar,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
  bigserial,
  index,
} from 'drizzle-orm/pg-core'

export const orderStatusEnum = pgEnum('order_status', [
  'draft',
  'pending_payment',
  'payment_confirmed',
  'processing',
  'shipped',
  'delivered',
  'cancelled',
  'returned',
])

export const paymentStatusEnum = pgEnum('payment_status', [
  'pending',
  'authorized',
  'captured',
  'failed',
  'refunded',
  'partially_refunded',
])

export const paymentGatewayEnum = pgEnum('payment_gateway', [
  'cod',
  'safepay',
  'payfast',
  'stripe',
  'bank_transfer',
])

export const customers = pgTable('customers', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  phone: varchar('phone', { length: 32 }),
  firstName: varchar('first_name', { length: 100 }),
  lastName: varchar('last_name', { length: 100 }),
  isGuest: boolean('is_guest').default(true).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
})

export const products = pgTable(
  'products',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    slug: varchar('slug', { length: 255 }).notNull().unique(),
    name: varchar('name', { length: 255 }).notNull(),
    category: varchar('category', { length: 64 }).notNull(),
    color: varchar('color', { length: 64 }).notNull(),
    materials: varchar('materials', { length: 255 }).notNull(),
    description: text('description').notNull(),
    image: varchar('image', { length: 512 }).notNull(),
    gallery: jsonb('gallery').$type<string[]>().notNull(),
    details: jsonb('details').$type<string[]>().notNull(),
    // Prices stored in whole major units * 100 (cents/paisas) or exact integer units
    // Here we store USD cents (e.g. 18500 = $185.00) and PKR paisas
    priceUsdCents: integer('price_usd_cents').notNull(),
    pricePkrPaisas: integer('price_pkr_paisas').notNull(),
    isActive: boolean('is_active').default(true).notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index('idx_products_slug').on(table.slug), index('idx_products_category').on(table.category)],
)

export const productVariants = pgTable('product_variants', {
  id: uuid('id').defaultRandom().primaryKey(),
  productId: uuid('product_id')
    .notNull()
    .references(() => products.id, { onDelete: 'cascade' }),
  sku: varchar('sku', { length: 64 }).notNull().unique(),
  size: varchar('size', { length: 32 }).notNull(),
  weightGrams: integer('weight_grams').default(350).notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const inventoryLevels = pgTable('inventory_levels', {
  variantId: uuid('variant_id')
    .primaryKey()
    .references(() => productVariants.id, { onDelete: 'cascade' }),
  quantityOnHand: integer('quantity_on_hand').default(25).notNull(),
  quantityReserved: integer('quantity_reserved').default(0).notNull(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
})

export const orders = pgTable(
  'orders',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    orderNumber: varchar('order_number', { length: 32 }).notNull().unique(),
    customerId: uuid('customer_id')
      .notNull()
      .references(() => customers.id),
    status: orderStatusEnum('status').default('draft').notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    subtotalCents: integer('subtotal_cents').notNull(),
    shippingCents: integer('shipping_cents').default(0).notNull(),
    discountCents: integer('discount_cents').default(0).notNull(),
    grandTotalCents: integer('grand_total_cents').notNull(),

    // Immutable shipping address snapshot
    shippingFirstName: varchar('shipping_first_name', { length: 100 }).notNull(),
    shippingLastName: varchar('shipping_last_name', { length: 100 }).notNull(),
    shippingEmail: varchar('shipping_email', { length: 255 }).notNull(),
    shippingPhone: varchar('shipping_phone', { length: 32 }).notNull(),
    shippingAddress1: varchar('shipping_address_1', { length: 255 }).notNull(),
    shippingCity: varchar('shipping_city', { length: 100 }).notNull(),
    shippingPostalCode: varchar('shipping_postal_code', { length: 20 }).notNull(),
    shippingCountry: varchar('shipping_country', { length: 100 }).notNull(),

    placedAt: timestamp('placed_at', { withTimezone: true }).defaultNow().notNull(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [
    index('idx_orders_customer').on(table.customerId),
    index('idx_orders_status').on(table.status),
    index('idx_orders_number').on(table.orderNumber),
  ],
)

export const orderItems = pgTable('order_items', {
  id: uuid('id').defaultRandom().primaryKey(),
  orderId: uuid('order_id')
    .notNull()
    .references(() => orders.id, { onDelete: 'cascade' }),
  variantId: uuid('variant_id').references(() => productVariants.id),
  productSlug: varchar('product_slug', { length: 255 }).notNull(),
  productName: varchar('product_name', { length: 255 }).notNull(),
  size: varchar('size', { length: 32 }).notNull(),
  unitPriceCents: integer('unit_price_cents').notNull(),
  quantity: integer('quantity').notNull(),
  totalPriceCents: integer('total_price_cents').notNull(),
})

export const payments = pgTable(
  'payments',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    orderId: uuid('order_id')
      .notNull()
      .references(() => orders.id, { onDelete: 'cascade' }),
    gateway: paymentGatewayEnum('gateway').notNull(),
    status: paymentStatusEnum('status').default('pending').notNull(),
    amountCents: integer('amount_cents').notNull(),
    currency: varchar('currency', { length: 3 }).default('USD').notNull(),
    externalTransactionId: varchar('external_transaction_id', { length: 255 }),
    idempotencyKey: varchar('idempotency_key', { length: 255 }).notNull().unique(),
    createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow().notNull(),
  },
  (table) => [index('idx_payments_order').on(table.orderId)],
)

export const contactMessages = pgTable('contact_messages', {
  id: uuid('id').defaultRandom().primaryKey(),
  name: varchar('name', { length: 150 }).notNull(),
  email: varchar('email', { length: 255 }).notNull(),
  subject: varchar('subject', { length: 255 }).notNull(),
  message: text('message').notNull(),
  status: varchar('status', { length: 32 }).default('new').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const newsletterSubscribers = pgTable('newsletter_subscribers', {
  id: uuid('id').defaultRandom().primaryKey(),
  email: varchar('email', { length: 255 }).notNull().unique(),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})

export const auditLogs = pgTable('audit_logs', {
  id: bigserial('id', { mode: 'number' }).primaryKey(),
  actorId: varchar('actor_id', { length: 100 }).notNull(),
  action: varchar('action', { length: 100 }).notNull(),
  entityName: varchar('entity_name', { length: 100 }).notNull(),
  entityId: varchar('entity_id', { length: 100 }).notNull(),
  beforeState: jsonb('before_state'),
  afterState: jsonb('after_state'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull(),
})
