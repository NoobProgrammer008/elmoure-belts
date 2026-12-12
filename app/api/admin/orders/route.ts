import { NextResponse } from 'next/server'
import { desc, eq } from 'drizzle-orm'
import { z } from 'zod'
import {
  getDb,
  orders,
  contactMessages,
  newsletterSubscribers,
  auditLogs,
} from '@/database'
import { isAdminAuthenticated } from '@/lib/admin-auth'

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const db = getDb()
  if (!db) {
    return NextResponse.json({
      databaseConnected: false,
      orders: [],
      messages: [],
      subscribers: [],
    })
  }

  const [orderRows, messageRows, subscriberRows] = await Promise.all([
    db.select().from(orders).orderBy(desc(orders.createdAt)).limit(50),
    db.select().from(contactMessages).orderBy(desc(contactMessages.createdAt)).limit(50),
    db.select().from(newsletterSubscribers).orderBy(desc(newsletterSubscribers.createdAt)).limit(100),
  ])

  return NextResponse.json({
    databaseConnected: true,
    orders: orderRows,
    messages: messageRows,
    subscribers: subscriberRows,
  })
}

const patchSchema = z.object({
  orderId: z.string().uuid(),
  status: z.enum([
    'draft',
    'pending_payment',
    'payment_confirmed',
    'processing',
    'shipped',
    'delivered',
    'cancelled',
    'returned',
  ]),
})

export async function PATCH(req: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  const db = getDb()
  if (!db) {
    return NextResponse.json({ error: 'Database not configured' }, { status: 400 })
  }

  const body = await req.json()
  const parsed = patchSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid status update' }, { status: 400 })
  }

  const existing = await db
    .select()
    .from(orders)
    .where(eq(orders.id, parsed.data.orderId))
    .limit(1)

  if (existing.length === 0) {
    return NextResponse.json({ error: 'Order not found' }, { status: 404 })
  }

  await db
    .update(orders)
    .set({ status: parsed.data.status, updatedAt: new Date() })
    .where(eq(orders.id, parsed.data.orderId))

  await db.insert(auditLogs).values({
    actorId: 'admin',
    action: 'order_status_updated',
    entityName: 'orders',
    entityId: parsed.data.orderId,
    beforeState: { status: existing[0].status },
    afterState: { status: parsed.data.status },
  })

  return NextResponse.json({ ok: true })
}
