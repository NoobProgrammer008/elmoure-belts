import type { Metadata } from 'next'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Cookie Policy — ELMOURE',
  description: 'Information on how ELMOURE uses cookies and local storage.',
}

export default function CookiesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-10 md:py-24">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Legal
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal text-foreground md:text-5xl">
          Cookie Policy
        </h1>
        <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Last updated: December 2026
        </p>

        <div className="mt-12 space-y-8 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              1. What Are Cookies?
            </h2>
            <p className="mt-3">
              Cookies and browser local storage are small files stored on your
              device to keep your shopping bag intact and ensure essential site
              functionality works smoothly.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              2. Essential Storage We Use
            </h2>
            <p className="mt-3">
              We use browser local storage (<code className="bg-secondary px-1.5 py-0.5 text-foreground">elmoure-cart</code>)
              strictly to remember items in your shopping bag between visits,
              along with secure HTTP-only session cookies for authenticated
              operations.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              3. Managing Preferences
            </h2>
            <p className="mt-3">
              You can clear or disable cookies and local storage at any time
              through your browser settings. Note that disabling essential
              storage may clear items in your shopping bag.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
