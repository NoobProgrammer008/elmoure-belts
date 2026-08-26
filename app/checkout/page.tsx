import type { Metadata } from 'next'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { CheckoutView } from '@/components/checkout-view'

export const metadata: Metadata = {
  title: 'Checkout — ELMOURE',
  description: 'Complete your order.',
}

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <CheckoutView />
      <Footer />
    </main>
  )
}
