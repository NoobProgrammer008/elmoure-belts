import { NextResponse } from 'next/server'
import { z } from 'zod'
import { createCheckoutOrder } from '@/services/checkout.service'

const checkoutSchema = z.object({
  email: z.string().email('Valid email is required'),
  phone: z.string().min(5, 'Phone number is required'),
  firstName: z.string().min(1, 'First name is required'),
  lastName: z.string().min(1, 'Last name is required'),
  address: z.string().min(3, 'Address is required'),
  city: z.string().min(1, 'City is required'),
  postalCode: z.string().min(1, 'Postal code is required'),
  country: z.string().min(1, 'Country is required'),
  gateway: z.enum(['cod', 'safepay', 'stripe', 'bank_transfer']).default('cod'),
  currency: z.enum(['PKR', 'USD', 'EUR', 'GBP', 'AED']).default('PKR'),
  items: z
    .array(
      z.object({
        slug: z.string().min(1),
        size: z.string().min(1),
        quantity: z.number().int().min(1).max(10),
      }),
    )
    .min(1, 'Your bag is empty'),
})

export async function POST(req: Request) {
  try {
    const body = await req.json()
    const parsed = checkoutSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json(
        {
          error: 'Invalid checkout details',
          details: parsed.error.flatten().fieldErrors,
        },
        { status: 400 },
      )
    }

    const result = await createCheckoutOrder(parsed.data)
    return NextResponse.json(result, { status: 201 })
  } catch (err) {
    const message =
      err instanceof Error ? err.message : 'Unable to process checkout'
    return NextResponse.json({ error: message }, { status: 500 })
  }
}
