import type { Metadata } from 'next'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Terms & Conditions — ELMOURE',
  description: 'Terms and conditions governing purchases and use of the ELMOURE website.',
}

export default function TermsPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-10 md:py-24">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Legal
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal text-foreground md:text-5xl">
          Terms & Conditions
        </h1>
        <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Last updated: December 2026
        </p>

        <div className="mt-12 space-y-8 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              1. Orders & Acceptance
            </h2>
            <p className="mt-3">
              All orders placed through ELMOURE are subject to availability and
              confirmation. For Cash on Delivery (COD) orders within Pakistan,
              our client care team may confirm your order via SMS, WhatsApp, or
              phone prior to dispatch.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              2. Pricing & Payment
            </h2>
            <p className="mt-3">
              Prices are displayed clearly at checkout. Shipping is complimentary
              on eligible orders. Online card payments are authorized at the
              time of purchase, while COD orders are payable in cash upon
              delivery to the courier.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              3. Shipping & Returns
            </h2>
            <p className="mt-3">
              Orders are dispatched within two business days. Unworn pieces in
              original condition with tags and packaging may be returned within
              30 days of delivery.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              4. Intellectual Property
            </h2>
            <p className="mt-3">
              All imagery, product designs, copy, and the ELMOURE wordmark are
              the exclusive property of ELMOURE and may not be reproduced
              without written permission.
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
