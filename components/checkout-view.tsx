'use client'

import { useState, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { useCart } from '@/components/cart-context'
import { useCurrency } from '@/components/currency-context'

function Field({
  label,
  id,
  type = 'text',
  autoComplete,
  required = true,
  className = '',
}: {
  label: string
  id: string
  type?: string
  autoComplete?: string
  required?: boolean
  className?: string
}) {
  return (
    <div className={className}>
      <label
        htmlFor={id}
        className="mb-2 block text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
      >
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="h-12 w-full border border-border bg-transparent px-3 text-sm text-foreground transition-colors focus:border-foreground focus:outline-none"
      />
    </div>
  )
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-border pt-8">
      <legend className="mb-6 font-serif text-xl font-normal text-foreground">
        {title}
      </legend>
      {children}
    </fieldset>
  )
}

export function CheckoutView() {
  const { items, subtotal, clear } = useCart()
  const { currency, format } = useCurrency()
  const [done, setDone] = useState(false)
  const [orderNumber, setOrderNumber] = useState<string | null>(null)
  const [gateway, setGateway] = useState<'cod' | 'safepay' | 'stripe'>('cod')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  if (done) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center px-4 py-28 text-center md:px-10">
        <span className="flex h-14 w-14 items-center justify-center rounded-full border border-foreground">
          <Check className="h-6 w-6 text-foreground" strokeWidth={1} />
        </span>
        <h1 className="mt-8 font-serif text-3xl font-normal text-foreground md:text-4xl">
          Thank You
        </h1>
        {orderNumber && (
          <p className="mt-4 text-[11px] uppercase tracking-[0.22em] text-foreground">
            Order {orderNumber} · {gateway === 'cod' ? 'Cash on Delivery' : gateway.toUpperCase()}
          </p>
        )}
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
          {gateway === 'cod'
            ? 'Your Cash on Delivery order has been received. Please have the exact amount ready upon delivery. A confirmation has been sent to your email.'
            : 'Your order has been received. A confirmation has been sent to your email, and our atelier is preparing your pieces for dispatch.'}
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-12 items-center justify-center border border-foreground px-10 text-[12px] uppercase tracking-[0.2em] text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
        >
          Return Home
        </Link>
      </div>
    )
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-[1600px] flex-col items-center px-4 py-28 text-center md:px-10">
        <h1 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
          Checkout
        </h1>
        <p className="mt-6 text-sm text-muted-foreground">
          Your bag is empty — there is nothing to check out.
        </p>
        <Link
          href="/category/signature"
          className="mt-8 inline-flex h-12 items-center justify-center border border-foreground px-10 text-[12px] uppercase tracking-[0.2em] text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const formData = new FormData(e.currentTarget)

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: String(formData.get('email') || ''),
          phone: String(formData.get('phone') || ''),
          firstName: String(formData.get('first-name') || ''),
          lastName: String(formData.get('last-name') || ''),
          address: String(formData.get('address') || ''),
          city: String(formData.get('city') || ''),
          postalCode: String(formData.get('postal-code') || ''),
          country: String(formData.get('country') || ''),
          gateway,
          currency,
          items: items.map((i) => ({
            slug: i.slug,
            size: i.size,
            quantity: i.quantity,
          })),
        }),
      })

      const data = (await res.json()) as {
        orderNumber?: string
        redirectUrl?: string
        error?: string
      }

      if (!res.ok) {
        throw new Error(data.error || 'Unable to place order.')
      }

      clear()
      if (data.redirectUrl) {
        window.location.href = data.redirectUrl
        return
      }
      setOrderNumber(data.orderNumber || null)
      setDone(true)
      if (typeof window !== 'undefined') window.scrollTo({ top: 0 })
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to place order.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 md:px-10 md:py-14">
      <h1 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
        Checkout
      </h1>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_400px] lg:gap-16">
        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-10">
          <Section title="Contact">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="Email"
                id="email"
                type="email"
                autoComplete="email"
                className="sm:col-span-2"
              />
              <Field
                label="Phone"
                id="phone"
                type="tel"
                autoComplete="tel"
                className="sm:col-span-2"
              />
            </div>
          </Section>

          <Section title="Shipping Address">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="First Name" id="first-name" autoComplete="given-name" />
              <Field label="Last Name" id="last-name" autoComplete="family-name" />
              <Field
                label="Address"
                id="address"
                autoComplete="address-line1"
                className="sm:col-span-2"
              />
              <Field label="City" id="city" autoComplete="address-level2" />
              <Field
                label="Postal Code"
                id="postal-code"
                autoComplete="postal-code"
              />
              <Field
                label="Country"
                id="country"
                autoComplete="country-name"
                className="sm:col-span-2"
              />
            </div>
          </Section>

          <Section title="Payment">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {[
                { id: 'cod' as const, label: 'Cash on Delivery' },
                { id: 'safepay' as const, label: 'Safepay (Pakistan)' },
                { id: 'stripe' as const, label: 'Card / Apple Pay' },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setGateway(option.id)}
                  aria-pressed={gateway === option.id}
                  className={`flex h-12 items-center justify-center border px-4 text-[11px] uppercase tracking-[0.16em] transition-colors ${
                    gateway === option.id
                      ? 'border-foreground bg-foreground text-background'
                      : 'border-border text-foreground hover:border-foreground'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
              {gateway === 'cod'
                ? 'Pay in cash upon delivery. Our client care team may confirm your order via SMS or WhatsApp.'
                : 'Online payments are processed securely via our PCI-compliant payment partner. No card details are stored by ELMOURE.'}
            </p>
          </Section>

          {error && (
            <p className="text-xs text-destructive">{error}</p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="flex h-12 items-center justify-center bg-foreground text-[12px] uppercase tracking-[0.2em] text-background transition-opacity duration-200 hover:opacity-85 disabled:opacity-50"
          >
            {submitting
              ? 'Processing...'
              : `Place Order — ${format(subtotal)}`}
          </button>
        </form>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="border border-border p-6 md:p-8">
            <h2 className="text-[12px] uppercase tracking-[0.2em] text-foreground">
              Order Summary
            </h2>
            <ul className="mt-6 flex flex-col gap-5">
              {items.map((item) => (
                <li key={`${item.slug}-${item.size}`} className="flex gap-4">
                  <div className="relative aspect-[3/4] w-16 flex-none overflow-hidden bg-secondary">
                    <Image
                      src={item.image || '/placeholder.svg'}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <span className="text-[13px] text-foreground">
                      {item.name}
                    </span>
                    <span className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                      Size {item.size} · Qty {item.quantity}
                    </span>
                    <span className="mt-auto text-[13px] tabular-nums text-foreground">
                      {format(item.price * item.quantity)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
            <dl className="mt-6 flex flex-col gap-3 border-t border-border pt-6 text-sm">
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="tabular-nums text-foreground">
                  {format(subtotal)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd className="text-foreground">Complimentary</dd>
              </div>
              <div className="mt-3 flex justify-between border-t border-border pt-4 text-base">
                <dt className="text-foreground">Total</dt>
                <dd className="tabular-nums text-foreground">
                  {format(subtotal)}
                </dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </div>
  )
}
