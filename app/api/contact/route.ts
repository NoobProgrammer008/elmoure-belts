import { NextResponse } from 'next/server'
import { z } from 'zod'
import { getDb, contactMessages } from '@/database'
import { sendTransactionalEmail } from '@/integrations/messaging/resend.adapter'

const contactSchema = z.object({
  name: z.string().min(1, 'Name is required').max(150),
  email: z.string().email('Valid email is required').max(255),
  subject: z.string().min(1, 'Subject is required').max(255),
  message: z.string().min(5, 'Message is required').max(5000),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = contactSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please fill in all fields correctly.' },
        { status: 400 },
      )
    }

    const db = getDb()
    if (db) {
      await db.insert(contactMessages).values(parsed.data)
    }

    await sendTransactionalEmail({
      to: process.env.EMAIL_FROM || 'care@elmoure.com',
      subject: `[Contact Form] ${parsed.data.subject}`,
      html: `<p><strong>From:</strong> ${parsed.data.name} (${parsed.data.email})</p><p>${parsed.data.message}</p>`,
    })

    return NextResponse.json({ ok: true }, { status: 201 })
  } catch {
    return NextResponse.json(
      { error: 'Failed to submit message.' },
      { status: 500 },
    )
  }
}
