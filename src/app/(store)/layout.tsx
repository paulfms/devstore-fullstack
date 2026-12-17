import { Header } from '@/components/header'
import { ReactNode } from 'react'
import { CartProvider } from '@/contexts/cart-context'

export default function StoreLayout({ children }: { children: ReactNode }) {
  return (
    <CartProvider>
      <div className="mx-auto grid min-h-screen w-full max-w-[1600px] grid-rows-[min-content_max-content] gap-5 px-4 py-6 sm:p-8">
        <Header />
        {children}
      </div>
    </CartProvider>
  )
}
