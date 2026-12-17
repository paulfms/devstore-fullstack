import { products } from '@/data/catalog'

export async function GET() {
  return Response.json(products)
}
