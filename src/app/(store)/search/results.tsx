'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { redirect, useSearchParams } from 'next/navigation'
import { productImage } from '@/data/product-image'
import type { Product } from '@/data/types/product'

export function SearchResults() {
  const [catalog, setCatalog] = useState<Product[] | null>(null)
  const [failed, setFailed] = useState(false)
  const query = useSearchParams().get('q')?.trim()
  useEffect(() => {
    const controller = new AbortController()
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH
    async function loadCatalog() {
      try {
        const url = basePath ? basePath + '/api/products/catalog.json' : '/api/products'
        const response = await fetch(url, { signal: controller.signal })
        if (!response.ok) throw new Error('Catalog unavailable')
        setCatalog(await response.json())
      } catch {
        if (!controller.signal.aborted) setFailed(true)
      }
    }
    loadCatalog()
    return () => controller.abort()
  }, [])

  if (!query) redirect('/')
  if (failed) return <p>Não foi possível carregar os produtos. Recarregue a página para tentar novamente.</p>
  if (!catalog) return <p>Buscando produtos…</p>

  const products = catalog.filter(product =>
    product.title.toLocaleLowerCase().includes(query.toLocaleLowerCase()),
  )

  return (
    <div className="flex flex-col gap-4">
      <p className="text-sm">
        Resultados para: <span className="font-semibold">{query}</span>
      </p>

      {products.length === 0 && <p>Nenhum produto encontrado.</p>}

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => {
          return (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="group relative rounded-lg bg-zinc-900 overflow-hidden flex justify-center items-end"
            >
              <Image
                src={productImage(product.image)}
                className="group-hover:scale-105 transition-transform duration-500"
                width={480}
                height={480}
                quality={100}
                alt=""
              />

              <div className="absolute bottom-4 right-4 lg:bottom-10 lg:right-10 h-12 flex items-center gap-2 max-w-[calc(100%-2rem)] lg:max-w-[280px] rounded-full border-2 border-zinc-500 bg-black/60 p-1 pl-5">
                <span className="text-sm truncate">{product.title}</span>
                <span className="flex h-full items-center justify-center rounded-full bg-violet-500 px-4 font-semibold">
                  {product.price.toLocaleString('pt-BR', {
                    style: 'currency',
                    currency: 'BRL',
                    minimumFractionDigits: 0,
                    maximumFractionDigits: 0,
                  })}
                </span>
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
