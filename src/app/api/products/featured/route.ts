import { products } from '@/data/catalog'

export async function GET() {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const featuredProducts = products.filter((product) => product.featured)
  return Response.json(featuredProducts)
}
