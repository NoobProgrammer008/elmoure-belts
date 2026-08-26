import type { Metadata } from 'next'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { ContactForm } from '@/components/contact-form'
import { FaqAccordion } from '@/components/faq-accordion'

export const metadata: Metadata = {
  title: 'Contact & FAQ — ELMOURE',
  description:
    'Reach the ELMOURE client care team and find answers to frequently asked questions.',
}

const faqs = [
  {
    question: 'How long does delivery take?',
    answer:
      'Orders are dispatched from our atelier within two business days. Standard delivery arrives within 3–5 business days, and express within 1–2. Shipping is complimentary on every order.',
  },
  {
    question: 'What is your returns policy?',
    answer:
      'We accept returns within 30 days of delivery, provided items are unworn and in their original condition with tags attached. Returns are complimentary; simply use the prepaid label included with your order.',
  },
  {
    question: 'Do you ship internationally?',
    answer:
      'Yes. We ship to over 60 countries. Any applicable duties and taxes are calculated at checkout so there is nothing further to pay on arrival.',
  },
  {
    question: 'How should I care for my pieces?',
    answer:
      'Each garment carries specific care instructions on its label. As a rule, we recommend professional cleaning for tailoring and knitwear, and conditioning leather goods twice a year to preserve their patina.',
  },
  {
    question: 'Can I alter or repair an ELMOURE piece?',
    answer:
      'We offer a repair and alteration service on all pieces purchased from us. Contact our client care team and we will arrange collection and assessment at our atelier.',
  },
]

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />

      <section className="mx-auto max-w-[1600px] px-4 py-12 md:px-10 md:py-16">
        <p className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
          We Are Here to Help
        </p>
        <h1 className="mt-4 font-serif text-4xl font-normal text-foreground md:text-6xl">
          Contact & FAQ
        </h1>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-[1600px] px-4 pb-16 md:px-10 md:pb-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <div>
            <h2 className="mb-8 font-serif text-2xl font-normal text-foreground">
              Send a Message
            </h2>
            <ContactForm />
          </div>

          <aside className="flex flex-col gap-8 border-t border-foreground pt-8 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.18em] text-foreground">
                Client Care
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Monday to Friday, 9am–6pm CET
              </p>
              <a
                href="mailto:care@elmoure.com"
                className="mt-2 block text-sm text-foreground underline underline-offset-4 transition-opacity hover:opacity-60"
              >
                care@elmoure.com
              </a>
              <a
                href="tel:+3300000000"
                className="mt-1 block text-sm text-foreground underline underline-offset-4 transition-opacity hover:opacity-60"
              >
                +33 0 00 00 00
              </a>
            </div>
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.18em] text-foreground">
                Flagship
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Machar Colony
                <br />
                Liaquatabad
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-[1600px] border-t border-border px-4 py-16 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[320px_1fr] lg:gap-16">
          <h2 className="font-serif text-3xl font-normal text-foreground md:text-4xl">
            Frequently
            <br />
            Asked Questions
          </h2>
          <FaqAccordion items={faqs} />
        </div>
      </section>

      <Footer />
    </main>
  )
}
