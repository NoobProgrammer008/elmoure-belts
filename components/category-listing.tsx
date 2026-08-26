'use client'

import { useMemo, useState } from 'react'
import Image from 'next/image'
import { ProductCard } from '@/components/product-card'
import { categoryMeta, type Category, type Product } from '@/lib/products'

type Sort = 'featured' | 'price-asc' | 'price-desc'

const sortOptions: { value: Sort; label: string }[] = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

export function CategoryListing({
  category,
  products,
}: {
  category: Category
  products: Product[]
}) {
  const [sort, setSort] = useState<Sort>('featured')
  const meta = categoryMeta[category]

  const sorted = useMemo(() => {
    const list = [...products]
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [products, sort])

  return (
    <div>
      {/* Category hero */}
      <section className="relative flex h-[38vh] min-h-[280px] items-end overflow-hidden md:h-[46vh]">
        <Image
          src={meta.image || '/placeholder.svg'}
          alt={`${meta.title} collection`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/20" />
        <div className="relative mx-auto w-full max-w-[1600px] px-4 pb-10 md:px-10 md:pb-14">
          <h1 className="font-serif text-4xl font-normal text-background md:text-6xl">
            {meta.title}
          </h1>
        </div>
      </section>

      {/* Intro + controls */}
      <section className="mx-auto max-w-[1600px] px-4 md:px-10">
        <div className="flex flex-col gap-6 border-b border-border py-8 md:flex-row md:items-end md:justify-between md:py-10">
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            {meta.description}
          </p>
          <div className="flex items-center justify-between gap-6 md:justify-end">
            <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {sorted.length} {sorted.length === 1 ? 'Item' : 'Items'}
            </span>
            <label className="flex items-center gap-3">
              <span className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                Sort
              </span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="border-b border-foreground/30 bg-transparent py-1 text-[12px] uppercase tracking-[0.14em] text-foreground focus:border-foreground focus:outline-none"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Grid */}
        {sorted.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-3 gap-y-10 py-12 md:grid-cols-3 md:gap-x-6 lg:grid-cols-4">
            {sorted.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        ) : (
          <p className="py-24 text-center text-sm text-muted-foreground">
            New pieces are arriving soon.
          </p>
        )}
      </section>
    </div>
  )
}
