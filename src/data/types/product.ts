export interface Product {
    id: number
    title: string
    slug: string
    price: number
    image: string
    description: string
    featured: boolean
  }

export const productSizes = ['S', 'M', 'L', 'XL'] as const
export type ProductSize = (typeof productSizes)[number]
