import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getDb, newsletterSubscribers } from '@/database'

const newsletterSchema = z.object({
  email: z.string().email('Valid email is required').max(255),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = newsletterSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please enter a valid email address.' },
        { status: 400 },
      )
    }

    const db = getDb()
    if (db) {
      await db
        .insert(newsletterSubscribers)
        .values({ email: parsed.data.email.toLowerCase() })
        .onConflictDoNothing()
    }

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: 'Subscription failed.' },
      { status: 500 },
    )
  }
}
