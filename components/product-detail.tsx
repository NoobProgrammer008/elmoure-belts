'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Check, Heart } from 'lucide-react'
import { useCart } from '@/components/cart-context'
import { useWishlist } from '@/components/wishlist-context'
import { Price } from '@/components/price'
import { ProductCard } from '@/components/product-card'
import { categoryMeta, type Product } from '@/lib/products'

export function ProductDetail({
  product,
  related,
}: {
  product: Product
  related: Product[]
}) {
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const saved = has(product.slug)
  const isOneSize = product.sizes.length === 1
  const [size, setSize] = useState<string | null>(
    isOneSize ? product.sizes[0] : null,
  )
  const [quantity, setQuantity] = useState(1)
  const [error, setError] = useState(false)
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    if (!size) {
      setError(true)
      return
    }
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      image: product.image,
      size,
      quantity,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div>
      {/* Breadcrumb */}
      <div className="mx-auto max-w-[1600px] px-4 pt-6 md:px-10">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-muted-foreground"
        >
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <span aria-hidden>/</span>
          <Link
            href={`/category/${product.category}`}
            className="transition-colors hover:text-foreground"
          >
            {categoryMeta[product.category].label}
          </Link>
          <span aria-hidden>/</span>
          <span className="text-foreground">{product.name}</span>
        </nav>
      </div>

      {/* Main */}
      <div className="mx-auto max-w-[1600px] px-4 py-8 md:px-10 md:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {product.gallery.map((src, i) => (
              <div
                key={src + i}
                className={`relative aspect-[3/4] w-full overflow-hidden bg-secondary ${
                  i === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <Image
                  src={src || '/placeholder.svg'}
                  alt={`${product.name} view ${i + 1}`}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>

          {/* Info — sticky on desktop */}
          <div className="lg:sticky lg:top-28 lg:h-fit">
            <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
              {product.materials}
            </p>
            <h1 className="mt-3 font-serif text-3xl font-normal text-foreground md:text-4xl">
              {product.name}
            </h1>
            <p className="mt-4 text-lg tabular-nums text-foreground">
              <Price amount={product.price} />
            </p>

            <p className="mt-8 max-w-md text-sm leading-relaxed text-muted-foreground">
              {product.description}
            </p>

            {/* Size */}
            <div className="mt-10">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-[11px] uppercase tracking-[0.18em] text-foreground">
                  {isOneSize ? 'Size' : 'Select Size'}
                </span>
                <Link
                  href="/size-guide"
                  className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
                >
                  Size Guide
                </Link>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => {
                  const selected = size === s
                  return (
                    <button
                      key={s}
                      type="button"
                      onClick={() => {
                        setSize(s)
                        setError(false)
                      }}
                      aria-pressed={selected}
                      className={`flex h-11 min-w-11 items-center justify-center border px-4 text-[12px] tracking-wide transition-colors duration-200 ${
                        selected
                          ? 'border-foreground bg-foreground text-background'
                          : 'border-border text-foreground hover:border-foreground'
                      }`}
                    >
                      {s}
                    </button>
                  )
                })}
              </div>
              {error && (
                <p className="mt-3 text-[12px] text-destructive">
                  Please select a size.
                </p>
              )}
            </div>

            {/* Quantity + Add */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <div className="flex h-12 items-center justify-between border border-border px-4 sm:w-32">
                <button
                  type="button"
                  aria-label="Decrease quantity"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="text-foreground transition-opacity hover:opacity-50"
                >
                  <Minus className="h-4 w-4" strokeWidth={1} />
                </button>
                <span className="text-sm tabular-nums text-foreground">
                  {quantity}
                </span>
                <button
                  type="button"
                  aria-label="Increase quantity"
                  onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                  className="text-foreground transition-opacity hover:opacity-50"
                >
                  <Plus className="h-4 w-4" strokeWidth={1} />
                </button>
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="flex h-12 flex-1 items-center justify-center gap-2 bg-foreground text-[12px] uppercase tracking-[0.2em] text-background transition-opacity duration-200 hover:opacity-85"
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4" strokeWidth={1.5} />
                    Added to Bag
                  </>
                ) : (
                  'Add to Bag'
                )}
              </button>
              <button
                type="button"
                onClick={() => toggle(product.slug)}
                aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
                aria-pressed={saved}
                className="flex h-12 w-full items-center justify-center border border-border text-foreground transition-colors duration-200 hover:border-foreground sm:w-12"
              >
                <Heart
                  className="h-4 w-4"
                  strokeWidth={1.25}
                  fill={saved ? 'currentColor' : 'none'}
                />
              </button>
            </div>

            {/* Details */}
            <div className="mt-12 border-t border-border pt-8">
              <h2 className="mb-4 text-[11px] uppercase tracking-[0.18em] text-foreground">
                Details
              </h2>
              <ul className="flex flex-col gap-2">
                {product.details.map((d) => (
                  <li
                    key={d}
                    className="text-sm leading-relaxed text-muted-foreground"
                  >
                    {d}
                  </li>
                ))}
              </ul>
              <dl className="mt-6 flex flex-col gap-2 text-sm">
                <div className="flex gap-3">
                  <dt className="text-muted-foreground">Colour</dt>
                  <dd className="text-foreground">{product.color}</dd>
                </div>
              </dl>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                Complimentary shipping and returns. Cash on Delivery available.
                Delivered in signature ELMOURE packaging.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto max-w-[1600px] border-t border-border px-4 py-16 md:px-10 md:py-20">
          <h2 className="mb-10 font-serif text-2xl font-normal text-foreground md:text-3xl">
            You May Also Like
          </h2>
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
