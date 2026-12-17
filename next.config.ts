import type { NextConfig } from 'next'

const pages = process.env.GITHUB_PAGES === 'true'
const basePath = pages ? '/projeto-devstore-fullstack' : ''

const nextConfig: NextConfig = {
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  ...(pages && {
    output: 'export',
    trailingSlash: true,
    // The storefront uses .tsx pages. The .ts API routes need a Node server.
    pageExtensions: ['tsx'],
  }),
  images: {
    unoptimized: pages,
    remotePatterns: [{ protocol: 'https', hostname: 'github.com', pathname: '/paulfms.png' }],
    qualities: [75, 100],
  },
}

export default nextConfig
