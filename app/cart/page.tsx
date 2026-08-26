import type { Metadata } from 'next'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { CartView } from '@/components/cart-view'

export const metadata: Metadata = {
  title: 'Your Bag — ELMOURE',
  description: 'Review the items in your shopping bag.',
}

export default function CartPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <CartView />
      <Footer />
    </main>
  )
}
