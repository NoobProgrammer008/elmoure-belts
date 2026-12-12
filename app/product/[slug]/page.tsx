import { notFound } from 'next/navigation'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { ProductDetail } from '@/components/product-detail'
import { products } from '@/lib/products'
import { findProductBySlug, listProducts } from '@/repositories/product.repository'

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }))
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await findProductBySlug(slug)
  if (!product) notFound()
  const allProducts = await listProducts()
  const related = allProducts.filter((item) => item.category === product.category && item.slug !== product.slug).slice(0, 4)

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Nav />
      <main className="flex-1">
        <ProductDetail product={product} related={related} />
      </main>
      <Footer />
    </div>
  )
}
