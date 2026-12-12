export type Category = 'signature' | 'classic' | 'dress' | 'care'

export type Product = {
  slug: string
  name: string
  price: number
  category: Category
  image: string
  gallery: string[]
  color: string
  materials: string
  description: string
  details: string[]
  sizes: string[]
}

export const categoryMeta: Record<Category, { label: string; title: string; description: string; image: string }> = {
  signature: { label: 'Signature', title: 'Signature Belts', description: 'Our essential silhouettes, cut from full-grain leather and finished with considered hardware.', image: '/images/product-1.png' },
  classic: { label: 'Classic', title: 'Classic Belts', description: 'Refined everyday belts with a quiet presence and an enduring point of view.', image: '/images/product-2.png' },
  dress: { label: 'Dress', title: 'Dress Belts', description: 'Polished leather and discreet buckles for tailored occasions.', image: '/images/product-3.png' },
  care: { label: 'Care', title: 'Leather Care', description: 'The finishing details that keep your belt beautiful for years to come.', image: '/images/product-5.png' },
}

const BELT_SIZES = ['28', '30', '32', '34', '36', '38', '40', '42']
const ONE_SIZE = ['One Size']

export const products: Product[] = [
  { slug: 'no-01-the-essential', name: 'No. 01 The Essential', price: 185, category: 'signature', image: '/images/product-1.png', gallery: ['/images/product-1.png', '/images/hero.png', '/images/editorial.png'], color: 'Black', materials: 'Full-Grain Calf Leather', description: 'Our definitive everyday belt. A clean 30mm profile in full-grain leather, finished with a softly brushed silver buckle.', details: ['Full-grain Italian leather', 'Brushed silver buckle', '30mm width', 'Hand-finished in France'], sizes: BELT_SIZES },
  { slug: 'no-02-the-patina', name: 'No. 02 The Patina', price: 210, category: 'classic', image: '/images/product-2.png', gallery: ['/images/product-2.png', '/images/editorial.png', '/images/hero.png'], color: 'Cognac', materials: 'Vegetable-Tanned Leather', description: 'A warm cognac belt that grows more personal with every wear. Vegetable-tanned slowly for a rich, living patina.', details: ['Vegetable-tanned leather', 'Aged brass buckle', '35mm width', 'Made in Italy'], sizes: BELT_SIZES },
  { slug: 'no-03-the-dress', name: 'No. 03 The Dress', price: 225, category: 'dress', image: '/images/product-3.png', gallery: ['/images/product-3.png', '/images/product-1.png', '/images/editorial.png'], color: 'Espresso', materials: 'Polished Calf Leather', description: 'A refined, narrow belt for tailoring. Polished calf leather and a low-profile buckle keep the line precise.', details: ['Polished calf leather', 'Solid brass buckle', '25mm width', 'Hand-finished in France'], sizes: BELT_SIZES },
  { slug: 'no-04-the-slate', name: 'No. 04 The Slate', price: 195, category: 'classic', image: '/images/product-4.png', gallery: ['/images/product-4.png', '/images/product-1.png', '/images/editorial.png'], color: 'Slate', materials: 'Pebbled Calf Leather', description: 'A quietly textured belt in slate gray, designed to move between denim and tailoring with ease.', details: ['Pebbled calf leather', 'Matte gunmetal buckle', '35mm width', 'Made in Portugal'], sizes: BELT_SIZES },
  { slug: 'no-05-the-stitch', name: 'No. 05 The Stitch', price: 235, category: 'signature', image: '/images/product-5.png', gallery: ['/images/product-5.png', '/images/editorial.png', '/images/product-2.png'], color: 'Natural Tan', materials: 'Hand-Stitched Bridle Leather', description: 'A tactile bridle leather belt with a hand-stitched edge, made for a lifetime of daily wear.', details: ['Bridle leather', 'Hand-stitched edge', 'Antique brass buckle', 'Made in England'], sizes: BELT_SIZES },
  { slug: 'leather-care-kit', name: 'Leather Care Kit', price: 48, category: 'care', image: '/images/product-2.png', gallery: ['/images/product-2.png', '/images/editorial.png'], color: 'Natural', materials: 'Beeswax & Cotton', description: 'A simple care ritual for keeping full-grain leather nourished, supple and beautiful.', details: ['Natural beeswax balm', 'Lint-free cotton cloth', 'Care guide included', 'Made in France'], sizes: ONE_SIZE },
]

export function getProduct(slug: string): Product | undefined { return products.find((p) => p.slug === slug) }
export function getProductsByCategory(category: Category): Product[] { return products.filter((p) => p.category === category) }
export function formatPrice(value: number): string { return `$${value.toLocaleString('en-US')}` }
