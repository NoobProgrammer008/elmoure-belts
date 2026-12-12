import { products as staticProducts } from '../lib/products'
import { getDb, products, productVariants, inventoryLevels } from './index'
import { eq } from 'drizzle-orm'

const PKR_RATE = 278

export async function seedCatalog() {
  const db = getDb()
  if (!db) {
    throw new Error('DATABASE_URL is not configured. Add it to .env.local first.')
  }

  for (const item of staticProducts) {
    const existing = await db
      .select()
      .from(products)
      .where(eq(products.slug, item.slug))
      .limit(1)

    let productId: string
    if (existing.length > 0) {
      productId = existing[0].id
    } else {
      const [inserted] = await db
        .insert(products)
        .values({
          slug: item.slug,
          name: item.name,
          category: item.category,
          color: item.color,
          materials: item.materials,
          description: item.description,
          image: item.image,
          gallery: item.gallery,
          details: item.details,
          priceUsdCents: item.price * 100,
          pricePkrPaisas: item.price * PKR_RATE * 100,
          isActive: true,
        })
        .returning({ id: products.id })
      productId = inserted.id
    }

    for (const size of item.sizes) {
      const sku = `${item.slug.toUpperCase().replace(/[^A-Z0-9]/g, '-')}-${size.toUpperCase().replace(/\s+/g, '')}`
      const existingVariant = await db
        .select()
        .from(productVariants)
        .where(eq(productVariants.sku, sku))
        .limit(1)

      if (existingVariant.length === 0) {
        const [variant] = await db
          .insert(productVariants)
          .values({
            productId,
            sku,
            size,
            weightGrams: 350,
          })
          .returning({ id: productVariants.id })

        await db.insert(inventoryLevels).values({
          variantId: variant.id,
          quantityOnHand: 25,
          quantityReserved: 0,
        })
      }
    }
  }

  return { seededProducts: staticProducts.length }
}

if (require.main === module) {
  seedCatalog()
    .then((res) => {
      console.log('Seeded ELMOURE catalog:', res)
      process.exit(0)
    })
    .catch((err) => {
      console.error('Seed failed:', err)
      process.exit(1)
    })
}
