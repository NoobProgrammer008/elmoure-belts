import { notFound } from 'next/navigation'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { CategoryListing } from '@/components/category-listing'
import { categoryMeta, getProductsByCategory, type Category } from '@/lib/products'

export function generateStaticParams() {
  return Object.keys(categoryMeta).map((slug) => ({ slug }))
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!(slug in categoryMeta)) notFound()
  const category = slug as Category

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Nav />
      <main className="flex-1">
        <CategoryListing category={category} products={getProductsByCategory(category)} />
      </main>
      <Footer />
    </div>
  )
}
