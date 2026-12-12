import Image from 'next/image'
import Link from 'next/link'

const categories = [
  { name: 'Signature Belts', image: '/images/product-1.png', href: '/category/signature' },
  { name: 'Classic Belts', image: '/images/product-2.png', href: '/category/classic' },
  { name: 'Dress Belts', image: '/images/product-3.png', href: '/category/dress' },
  { name: 'Leather Care', image: '/images/product-5.png', href: '/category/care' },
]

export function CategoryGrid() {
  return (
    <section
      aria-labelledby="shop-heading"
      className="mx-auto max-w-[1600px] px-4 py-16 md:px-10 md:py-24"
    >
      <div className="mb-10 text-center md:mb-14">
        <h2
          id="shop-heading"
          className="font-serif text-3xl font-normal text-foreground md:text-4xl"
        >
          Shop by Category
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-6">
        {categories.map((c) => (
          <Link key={c.name} href={c.href} className="group block">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src={c.image || '/placeholder.svg'}
                alt={`${c.name} collection`}
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
            <h3 className="mt-4 text-center text-[12px] uppercase tracking-[0.2em] text-foreground">
              {c.name}
            </h3>
          </Link>
        ))}
      </div>
    </section>
  )
}
