import { eq, asc } from 'drizzle-orm'
import { getDb, products as productsTable, productVariants } from '@/database'
import {
  products as staticProducts,
  type Category,
  type Product,
} from '@/lib/products'

function mapRowToProduct(
  row: typeof productsTable.$inferSelect,
  sizes: string[],
): Product {
  return {
    slug: row.slug,
    name: row.name,
    price: Math.round(row.priceUsdCents / 100),
    category: row.category as Category,
    image: row.image,
    gallery: row.gallery,
    color: row.color,
    materials: row.materials,
    description: row.description,
    details: row.details,
    sizes: sizes.length > 0 ? sizes : ['One Size'],
  }
}

export async function listProducts(): Promise<Product[]> {
  const db = getDb()
  if (!db) return staticProducts

  try {
    const rows = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.isActive, true))
      .orderBy(asc(productsTable.createdAt))

    if (rows.length === 0) return staticProducts

    const variants = await db.select().from(productVariants)
    const sizesByProduct = new Map<string, string[]>()
    for (const v of variants) {
      const list = sizesByProduct.get(v.productId) ?? []
      list.push(v.size)
      sizesByProduct.set(v.productId, list)
    }

    return rows.map((r) => mapRowToProduct(r, sizesByProduct.get(r.id) ?? []))
  } catch {
    return staticProducts
  }
}

export async function findProductBySlug(slug: string): Promise<Product | undefined> {
  const db = getDb()
  if (!db) return staticProducts.find((p) => p.slug === slug)

  try {
    const rows = await db
      .select()
      .from(productsTable)
      .where(eq(productsTable.slug, slug))
      .limit(1)

    if (rows.length === 0) {
      return staticProducts.find((p) => p.slug === slug)
    }

    const variants = await db
      .select()
      .from(productVariants)
      .where(eq(productVariants.productId, rows[0].id))

    return mapRowToProduct(
      rows[0],
      variants.map((v) => v.size),
    )
  } catch {
    return staticProducts.find((p) => p.slug === slug)
  }
}

export async function listProductsByCategory(category: Category): Promise<Product[]> {
  const all = await listProducts()
  return all.filter((p) => p.category === category)
}
