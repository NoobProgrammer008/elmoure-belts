'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Price } from '@/components/price'
import { products as catalog } from '@/lib/products'

const products = catalog.slice(0, 5).map((p) => ({
  name: p.name,
  price: p.price,
  image: p.image,
  href: `/product/${p.slug}`,
}))

export function ProductCarousel() {
  const scrollerRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: 'smooth' })
  }

  return (
    <section
      aria-labelledby="new-in-heading"
      className="border-t border-border py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1600px] px-4 md:px-10">
        <div className="mb-10 flex items-end justify-between md:mb-14">
          <div>
            <p className="mb-3 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
              The Collection
            </p>
            <h2
              id="new-in-heading"
              className="font-serif text-3xl font-normal text-foreground md:text-4xl"
            >
              Leather Belts
            </h2>
          </div>
          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              aria-label="Previous products"
              onClick={() => scrollBy(-1)}
              className="flex h-11 w-11 items-center justify-center border border-border text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1} />
            </button>
            <button
              type="button"
              aria-label="Next products"
              onClick={() => scrollBy(1)}
              className="flex h-11 w-11 items-center justify-center border border-border text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1} />
            </button>
          </div>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-2 md:gap-6 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {products.map((p) => (
          <Link
            key={p.name}
            href={p.href}
            className="group w-[70%] flex-none snap-start sm:w-[42%] md:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)]"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden bg-secondary">
              <Image
                src={p.image || '/placeholder.svg'}
                alt={p.name}
                fill
                sizes="(max-width: 640px) 70vw, (max-width: 1024px) 42vw, 25vw"
                className={`object-cover transition-transform duration-700 ease-out ${
                  p.image === '/images/product-3.png'
                    ? 'scale-[1.18] group-hover:scale-[1.24]'
                    : 'group-hover:scale-105'
                }`}
              />
            </div>
            <div className="mt-4 flex items-baseline justify-between gap-4">
              <h3 className="text-[13px] tracking-wide text-foreground">
                {p.name}
              </h3>
              <p className="text-[13px] tabular-nums text-muted-foreground">
                <Price amount={p.price} />
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  )
}
