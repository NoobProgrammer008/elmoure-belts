import Link from 'next/link'

const columns = [
  {
    title: 'Shop',
    links: [['Signature Belts', '/category/women'], ['Classic Belts', '/category/men'], ['Dress Belts', '/category/bags'], ['Leather Care', '/category/accessories']],
  },
  {
    title: 'Client Care',
    links: [['Contact Us', '/contact'], ['Size Guide', '/size-guide'], ['FAQ', '/contact#faq']],
  },
  {
    title: 'The House',
    links: [['Our Story', '/about'], ['Craftsmanship', '/about#craftsmanship'], ['Sustainability', '/about#sustainability']],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      {/* Newsletter */}
      <div className="mx-auto max-w-[1600px] border-b border-border px-4 py-16 md:px-10 md:py-20">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-serif text-2xl font-normal text-foreground md:text-3xl">
            Join the House
          </h2>
          <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
            Receive private previews of new collections and considered stories
            from the atelier.
          </p>
          <form className="mx-auto mt-8 flex max-w-md items-center border-b border-foreground/40 focus-within:border-foreground">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Email address"
              className="w-full bg-transparent py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              type="submit"
              className="whitespace-nowrap py-3 text-[11px] uppercase tracking-[0.2em] text-foreground transition-opacity duration-200 hover:opacity-50"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Link columns */}
      <div className="mx-auto max-w-[1600px] px-4 py-14 md:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="group inline-flex flex-col items-start text-foreground transition-opacity duration-200 hover:opacity-75"
            >
              <span className="font-serif text-2xl font-semibold tracking-[0.3em] pl-[0.3em] md:font-bold">
                ELMOURE
              </span>
              <div className="mt-1 flex w-full items-center justify-center gap-2 pl-[0.3em]">
                <span className="h-[1.5px] flex-1 bg-foreground" />
                <span className="h-1.5 w-1.5 rounded-full bg-foreground flex-none" />
                <span className="h-[1.5px] flex-1 bg-foreground" />
              </div>
            </Link>
            <p className="mt-4 max-w-[15rem] text-xs leading-relaxed text-muted-foreground">
              Handcrafted leather belts, made in Europe to be worn for a lifetime.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="mb-5 text-[11px] uppercase tracking-[0.2em] text-foreground">
                {col.title}
              </h3>
              <ul className="flex flex-col gap-3">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-xs text-muted-foreground transition-colors duration-200 hover:text-foreground"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-[1600px] flex-col items-center justify-between gap-3 px-4 py-6 md:flex-row md:px-10">
          <p className="text-[11px] tracking-wide text-muted-foreground">
            © 2026 ELMOURE. All rights reserved.
          </p>
          <ul className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Cookies'].map((l) => (
              <li key={l}>
                <a
                  href="#"
                  className="text-[11px] tracking-wide text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
