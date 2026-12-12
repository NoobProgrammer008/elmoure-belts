'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart } from 'lucide-react'
import { Price } from '@/components/price'
import { useWishlist } from '@/components/wishlist-context'
import { type Product } from '@/lib/products'

export function ProductCard({
  product,
  sizes = '(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw',
}: {
  product: Product
  sizes?: string
}) {
  const { has, toggle } = useWishlist()
  const saved = has(product.slug)

  return (
    <div className="group relative">
      <Link href={`/product/${product.slug}`} className="block">
        <div className="relative aspect-[3/4] w-full overflow-hidden bg-secondary">
          <Image
            src={product.image || '/placeholder.svg'}
            alt={product.name}
            fill
            sizes={sizes}
            className={`object-cover transition-transform duration-700 ease-out ${
              product.image === '/images/product-3.png'
                ? 'scale-[1.18] group-hover:scale-[1.24]'
                : 'group-hover:scale-105'
            }`}
          />
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="text-[13px] tracking-wide text-foreground">
            {product.name}
          </h3>
          <p className="text-[13px] tabular-nums text-muted-foreground">
            <Price amount={product.price} />
          </p>
        </div>
        <p className="mt-1 text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
          {product.color}
        </p>
      </Link>

      <button
        type="button"
        aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        aria-pressed={saved}
        onClick={() => toggle(product.slug)}
        className="absolute right-2.5 top-2.5 flex h-8 w-8 items-center justify-center bg-background/85 text-foreground transition-opacity duration-200 hover:bg-background"
      >
        <Heart
          className="h-4 w-4"
          strokeWidth={1.25}
          fill={saved ? 'currentColor' : 'none'}
        />
      </button>
    </div>
  )
}
