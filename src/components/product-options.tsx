'use client'

import { useState } from 'react'
import { useCart } from '@/contexts/cart-context'
import { productSizes, type Product, type ProductSize } from '@/data/types/product'

export function ProductOptions({ product }: { product: Product }) {
  const { addToCart } = useCart()
  const [size, setSize] = useState<ProductSize | null>(null)
  const [notice, setNotice] = useState('')

  function addSelectedSize() {
    if (!size) return
    addToCart(product, size)
    setNotice(`Tamanho ${size} adicionado ao carrinho.`)
  }

  return (
    <>
      <fieldset className="mt-8">
        <legend className="font-semibold">Tamanhos</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {productSizes.map(option => (
            <label key={option} className="cursor-pointer">
              <input
                type="radio"
                name="size"
                value={option}
                className="peer sr-only"
                checked={size === option}
                onChange={() => {
                  setSize(option)
                  setNotice('')
                }}
              />
              <span className="flex h-10 w-14 items-center justify-center rounded-full border border-zinc-700 bg-zinc-800 text-sm font-semibold transition-colors hover:border-zinc-400 hover:bg-zinc-700 peer-checked:border-violet-400 peer-checked:bg-violet-600 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-violet-300">
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <p aria-live="polite" className="mt-3 min-h-5 text-sm text-zinc-400">
        {size ? notice : 'Selecione um tamanho para adicionar ao carrinho.'}
      </p>
      <button
        type="button"
        disabled={!size}
        onClick={addSelectedSize}
        className="mt-3 flex h-12 cursor-pointer items-center justify-center rounded-full bg-emerald-600 font-semibold text-white transition-colors enabled:hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-300 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-400"
      >
        Adicionar ao carrinho
      </button>
    </>
  )
}
