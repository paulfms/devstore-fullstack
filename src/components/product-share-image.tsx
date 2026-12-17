import { ImageResponse } from 'next/og'
import colors from 'tailwindcss/colors'

import { getProduct } from '@/data/get-product'

export const alt = ''

export const size = {
  width: 1200,
  height: 630,
}

export const contentType = 'image/png'

export default async function OgImage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const product = getProduct((await params).slug)

  const productImageURL = new URL(product.image, process.env.APP_URL || 'http://localhost:3000').toString()

  return new ImageResponse(
    (
      <div
        style={{
          background: colors.zinc[950],
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* ImageResponse renders its own image elements on the server. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={productImageURL} alt="" style={{ width: '100%' }} />
      </div>
    ),
    {
      ...size,
    },
  )
}
