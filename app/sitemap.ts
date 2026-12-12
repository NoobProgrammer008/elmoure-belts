import type { MetadataRoute } from 'next'
import { categoryMeta, products } from '@/lib/products'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://www.elmoure.com'

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date()

  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about',
    '/contact',
    '/size-guide',
    '/privacy',
    '/terms',
    '/cookies',
  ].map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency: path === '' ? 'weekly' : 'monthly',
    priority: path === '' ? 1.0 : 0.7,
  }))

  const categoryRoutes: MetadataRoute.Sitemap = Object.keys(categoryMeta).map(
    (slug) => ({
      url: `${SITE_URL}/category/${slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.85,
    }),
  )

  const productRoutes: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${SITE_URL}/product/${product.slug}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9,
  }))

  return [...staticRoutes, ...categoryRoutes, ...productRoutes]
}
