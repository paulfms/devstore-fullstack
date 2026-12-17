import { notFound } from 'next/navigation'
import { products } from './catalog'

export function getProduct(slug: string) {
  const product = products.find(product => product.slug === slug)
  if (!product) notFound()
  return product
}
