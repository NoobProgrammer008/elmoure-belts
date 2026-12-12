import type { Metadata } from 'next'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { WishlistView } from '@/components/wishlist-view'

export const metadata: Metadata = {
  title: 'Wishlist — ELMOURE',
  description: 'Your saved leather belts and pieces from ELMOURE.',
}

export default function WishlistPage() {
  return (
    <main className="min-h-screen bg-background">
      <Nav />
      <WishlistView />
      <Footer />
    </main>
  )
}
