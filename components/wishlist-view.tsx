'use client'

import Link from 'next/link'
import { useWishlist } from '@/components/wishlist-context'
import { ProductCard } from '@/components/product-card'
import { products } from '@/lib/products'

export function WishlistView() {
  const { slugs } = useWishlist()
  const savedProducts = products.filter((p) => slugs.includes(p.slug))

  if (savedProducts.length === 0) {
    return (
      <div className="mx-auto flex max-w-[1600px] flex-col items-center px-4 py-28 text-center md:px-10">
        <h1 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
          Wishlist
        </h1>
        <p className="mt-6 text-sm text-muted-foreground">
          You have not saved any pieces yet.
        </p>
        <Link
          href="/category/signature"
          className="mt-8 inline-flex h-12 items-center justify-center border border-foreground px-10 text-[12px] uppercase tracking-[0.2em] text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
        >
          Explore Collection
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-[1600px] px-4 py-10 md:px-10 md:py-14">
      <h1 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
        Wishlist
      </h1>
      <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-muted-foreground">
        {savedProducts.length} {savedProducts.length === 1 ? 'Piece' : 'Pieces'} Saved
      </p>

      <div className="mt-10 grid grid-cols-2 gap-x-3 gap-y-10 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
        {savedProducts.map((p) => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  )
}
