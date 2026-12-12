import type { Metadata } from 'next'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'

export const metadata: Metadata = {
  title: 'Privacy Policy — ELMOURE',
  description: 'How ELMOURE collects, uses, and protects your personal information.',
}

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <section className="mx-auto max-w-3xl px-4 py-16 md:px-10 md:py-24">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          Legal
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal text-foreground md:text-5xl">
          Privacy Policy
        </h1>
        <p className="mt-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          Last updated: December 2026
        </p>

        <div className="mt-12 space-y-8 border-t border-border pt-10 text-sm leading-relaxed text-muted-foreground">
          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              1. Information We Collect
            </h2>
            <p className="mt-3">
              When you place an order, subscribe to our newsletter, or contact
              ELMOURE client care, we collect only the information necessary to
              fulfill your request—such as your name, email address, phone number,
              and shipping address.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              2. Payment Security
            </h2>
            <p className="mt-3">
              ELMOURE never stores raw credit or debit card numbers on its
              servers. All online card transactions are processed directly by
              PCI-DSS compliant payment partners. Cash on Delivery (COD) orders
              only require your delivery contact details.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              3. How We Use Your Data
            </h2>
            <p className="mt-3">
              We use your information strictly to process and deliver orders,
              coordinate courier tracking, respond to inquiries, and—when you
              explicitly opt in—send private previews of new collections.
            </p>
          </div>

          <div>
            <h2 className="font-serif text-xl font-normal text-foreground">
              4. Your Rights & Contact
            </h2>
            <p className="mt-3">
              You may request access to, correction of, or deletion of your
              personal data at any time by contacting us at{' '}
              <a
                href="mailto:care@elmoure.com"
                className="text-foreground underline underline-offset-4"
              >
                care@elmoure.com
              </a>
              .
            </p>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
