import type { NextRequest } from 'next/server'

import { products } from '@/data/catalog'

export async function GET(request: NextRequest) {
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const { searchParams } = request.nextUrl

  const query = searchParams.get('q')
  if (query === null) return Response.json({ message: 'Missing query.' }, { status: 400 })

  const matches = products.filter((product) => {
    return product.title.toLocaleLowerCase().includes(query.toLocaleLowerCase())
  })

  return Response.json(matches)
}
