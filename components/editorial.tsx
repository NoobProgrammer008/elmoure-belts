import Image from 'next/image'

export function Editorial() {
  return (
    <section className="relative w-full">
      <div className="relative h-[70vh] min-h-[440px] w-full">
        <Image
          src="/images/editorial.png"
          alt="An artisan working fine leather by hand in the ELMOURE atelier"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-black/25" />

        <div className="absolute inset-0 flex items-center justify-center px-6">
          <div className="max-w-xl text-center">
            <p className="mb-4 text-[11px] uppercase tracking-[0.28em] text-white/90">
              The House
            </p>
            <h2 className="font-serif text-3xl font-normal leading-tight text-white text-balance md:text-5xl">
              Made to Be Kept
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-white/85">
              Every belt is cut, burnished and finished by hand in our atelier, honouring
              a craft passed down through generations.
            </p>
            <a
              href="#"
              className="mt-8 inline-block border border-white px-10 py-3.5 text-[11px] uppercase tracking-[0.22em] text-white transition-colors duration-300 hover:bg-white hover:text-foreground"
            >
              Our Story
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
