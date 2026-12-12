import { NextResponse } from 'next/server'
import { listProducts } from '@/repositories/product.repository'

export async function GET() {
  const items = await listProducts()
  return NextResponse.json({ products: items })
}
