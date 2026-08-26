import { Nav } from '@/components/nav'
import { Hero } from '@/components/hero'
import { CategoryGrid } from '@/components/category-grid'
import { ProductCarousel } from '@/components/product-carousel'
import { Editorial } from '@/components/editorial'
import { Footer } from '@/components/footer'

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Nav />
      <main className="flex-1">
        <Hero />
        <CategoryGrid />
        <ProductCarousel />
        <Editorial />
      </main>
      <Footer />
    </div>
  )
}
