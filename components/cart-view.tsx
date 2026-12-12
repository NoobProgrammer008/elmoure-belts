'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, X } from 'lucide-react'
import { useCart } from '@/components/cart-context'
import { useCurrency } from '@/components/currency-context'

export function CartView() {
  const { items, subtotal, count, setQuantity, removeItem } = useCart()
  const { format } = useCurrency()

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-[1600px] flex-col items-center px-4 py-28 text-center md:px-10">
        <h1 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
          Your Bag
        </h1>
        <p className="mt-6 text-sm text-muted-foreground">
          Your shopping bag is currently empty.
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

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 md:px-10 md:py-14">
      <h1 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
        Your Bag
      </h1>
      <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
        {count} {count === 1 ? 'Item' : 'Items'}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-12 lg:grid-cols-[1fr_360px] lg:gap-16">
        {/* Items */}
        <ul className="border-t border-border">
          {items.map((item) => (
            <li
              key={`${item.slug}-${item.size}`}
              className="flex gap-4 border-b border-border py-6 md:gap-6"
            >
              <Link
                href={`/product/${item.slug}`}
                className="relative aspect-[3/4] w-24 flex-none overflow-hidden bg-secondary md:w-28"
              >
                <Image
                  src={item.image || '/placeholder.svg'}
                  alt={item.name}
                  fill
                  sizes="112px"
                  className="object-cover"
                />
              </Link>

              <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <Link
                      href={`/product/${item.slug}`}
                      className="text-sm text-foreground transition-opacity hover:opacity-60"
                    >
                      {item.name}
                    </Link>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      Size {item.size}
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Remove ${item.name}`}
                    onClick={() => removeItem(item.slug, item.size)}
                    className="text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <X className="h-4 w-4" strokeWidth={1} />
                  </button>
                </div>

                <div className="mt-auto flex items-end justify-between gap-4 pt-4">
                  <div className="flex h-10 items-center justify-between gap-4 border border-border px-3">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() =>
                        setQuantity(item.slug, item.size, item.quantity - 1)
                      }
                      className="text-foreground transition-opacity hover:opacity-50"
                    >
                      <Minus className="h-3.5 w-3.5" strokeWidth={1} />
                    </button>
                    <span className="text-[13px] tabular-nums text-foreground">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() =>
                        setQuantity(item.slug, item.size, item.quantity + 1)
                      }
                      className="text-foreground transition-opacity hover:opacity-50"
                    >
                      <Plus className="h-3.5 w-3.5" strokeWidth={1} />
                    </button>
                  </div>
                  <p className="text-sm tabular-nums text-foreground">
                    {format(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:h-fit">
          <div className="border border-border p-6 md:p-8">
            <h2 className="text-[12px] uppercase tracking-[0.2em] text-foreground">
              Order Summary
            </h2>
            <dl className="mt-6 flex flex-col gap-3 text-sm">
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
            <Link
              href="/checkout"
              className="mt-8 flex h-12 items-center justify-center bg-foreground text-[12px] uppercase tracking-[0.2em] text-background transition-opacity duration-200 hover:opacity-85"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/category/signature"
              className="mt-3 flex h-12 items-center justify-center text-[12px] uppercase tracking-[0.16em] text-muted-foreground transition-colors hover:text-foreground"
            >
              Continue Shopping
            </Link>
          </div>
        </aside>
      </div>
    </div>
  )
}
