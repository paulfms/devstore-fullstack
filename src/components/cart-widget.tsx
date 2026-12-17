'use client'

import Image from 'next/image'
import { ChevronDown, ShoppingBag, Trash2 } from 'lucide-react'
import { useEffect, useId, useRef, useState } from 'react'
import { useCart } from '@/contexts/cart-context'
import { productImage } from '@/data/product-image'

export function CartWidget() {
  const { items, removeFromCart } = useCart()
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const productCount = new Set(items.map(item => item.product.id)).size

  useEffect(() => {
    if (!open) return

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !root.current?.contains(event.target)) setOpen(false)
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('keydown', closeOnEscape)
    return () => {
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  return (
    <div
      ref={root}
      className="sm:relative"
      onBlur={event => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false)
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
        className="flex h-10 cursor-pointer items-center gap-2 rounded-full px-3 text-sm transition-colors hover:bg-zinc-800 focus-visible:outline-2 focus-visible:outline-violet-300 aria-expanded:bg-zinc-800"
      >
        <ShoppingBag className="size-4" aria-hidden="true" />
        <span>Cart ({productCount})</span>
        <ChevronDown aria-hidden="true" className={`size-3.5 text-zinc-400 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <section
        id={panelId}
        aria-label="Carrinho"
        hidden={!open}
        className="absolute top-full right-0 z-50 mt-2 w-full max-w-88 rounded-2xl border border-zinc-700 bg-zinc-900 p-4 shadow-xl sm:w-80"
      >
        <h2 className="font-semibold">Seu carrinho</h2>
        {items.length === 0 ? (
          <p className="mt-3 text-sm text-zinc-400">Seu carrinho está vazio.</p>
        ) : (
          <ul className="mt-2 max-h-[50dvh] divide-y divide-zinc-800 overflow-y-auto">
            {items.map(({ product, size, quantity }) => (
              <li key={`${product.id}-${size}`} className="flex items-center gap-3 py-3">
                <Image src={productImage(product.image)} width={44} height={44} alt="" className="size-11 rounded-lg bg-zinc-800 object-contain" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{product.title}</p>
                  <p className="mt-1 text-xs text-zinc-400">Tamanho {size} · Qtd. {quantity}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Remover ${product.title}, tamanho ${size}`}
                  onClick={() => {
                    removeFromCart(product.id, size)
                    trigger.current?.focus()
                  }}
                  className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-zinc-400 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-violet-300"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
