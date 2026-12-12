import Image from 'next/image'
import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative w-full">
      <div className="relative h-[72vh] min-h-[480px] w-full md:h-[88vh]">
        <Image
          src="/images/hero.png"
          alt="Handcrafted leather belt from the ELMOURE collection in soft natural light"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/10" />

        <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 text-center md:items-start md:justify-center md:pb-0 md:pl-16 md:text-left">
          <div className="max-w-md px-6 md:px-0">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-white/90">
              The Leather Collection
            </p>
            <h1 className="font-serif text-4xl font-normal leading-[1.05] text-white text-balance md:text-6xl">
              The Art of the Belt
            </h1>
            <Link
              href="/category/signature"
              className="mt-8 inline-block border border-white px-10 py-3.5 text-[11px] uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:bg-white hover:text-foreground"
            >
              Discover
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
