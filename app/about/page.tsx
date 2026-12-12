import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'About — ELMOURE',
  description:
    'ELMOURE is a house of quiet luxury — natural materials, considered design, and enduring craft.',
}

const pillars = [
  {
    title: 'Material',
    body: 'We source full-grain and vegetable-tanned leathers from tanneries that have supplied European ateliers for generations.',
  },
  {
    title: 'Craft',
    body: 'Every piece is cut and finished by hand in small runs. We favour construction that can be repaired, not replaced.',
  },
  {
    title: 'Permanence',
    body: 'We design against the season. Our collections are built to be worn, kept, and passed on rather than discarded.',
  },
]

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      {/* Hero */}
      <section className="relative flex h-[60vh] min-h-[420px] items-center justify-center overflow-hidden">
        <Image
          src="/images/editorial.png"
          alt="ELMOURE atelier"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-foreground/25" />
        <div className="relative px-4 text-center">
          <p className="text-[11px] uppercase tracking-[0.3em] text-background/80">
            Est. 1998
          </p>
          <h1 className="mt-4 font-serif text-4xl font-normal text-background text-balance md:text-6xl">
            The House of ELMOURE
          </h1>
        </div>
      </section>

      {/* Manifesto */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center md:py-28">
        <p className="font-serif text-2xl font-normal leading-relaxed text-foreground text-pretty md:text-3xl md:leading-relaxed">
          {
            'We believe luxury is quiet. It is the weight of good leather, the click of a buckle, and the patina a belt earns over years of wear.'
          }
        </p>
        <p className="mx-auto mt-8 max-w-xl text-sm leading-relaxed text-muted-foreground">
          ELMOURE was founded on a single conviction: that the finest things are
          made slowly, from honest materials, by people who care. A quarter of a
          century later, that conviction still shapes every seam we sew and every
          hide we choose.
        </p>
      </section>

      {/* Split image + text */}
      <section className="mx-auto grid max-w-[1600px] grid-cols-1 items-stretch gap-0 md:grid-cols-2">
        <div className="relative aspect-[4/5] w-full md:aspect-auto">
          <Image
            src="/images/category-bags.png"
            alt="Leather goods in progress"
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center bg-secondary px-6 py-16 md:px-16">
          <h2 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
            From the Atelier
          </h2>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            Our workshop sits in a converted textile mill, where a team of
            pattern-cutters, tailors, and leatherworkers translate each design
            into a finished piece. Nothing leaves the atelier until it has been
            checked by hand.
          </p>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            We keep our collections deliberately small. It allows us to know our
            makers, to control every stage of production, and to stand behind
            everything we sell.
          </p>
        </div>
      </section>

      {/* Pillars */}
      <section className="mx-auto max-w-[1600px] px-4 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-8">
          {pillars.map((p) => (
            <div key={p.title} className="border-t border-foreground pt-6">
              <h3 className="font-serif text-2xl font-normal text-foreground">
                {p.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                {p.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center px-4 py-20 text-center md:py-24">
          <h2 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
            Discover the Collection
          </h2>
          <Link
            href="/category/signature"
            className="mt-8 inline-flex h-12 items-center justify-center border border-foreground px-10 text-[12px] uppercase tracking-[0.2em] text-foreground transition-colors duration-200 hover:bg-foreground hover:text-background"
          >
            Shop Now
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  )
}
