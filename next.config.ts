import type { NextConfig } from 'next'
import createNextIntlPlugin from 'next-intl/plugin'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')

const nextConfig: NextConfig = {
  // next/image optimization
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [],
  },
  // 301 redirects for old static URLs
  async redirects() {
    return [
      // /blogs and /blog → /case-studies (insights are merged there)
      { source: '/blog',                             destination: '/case-studies',               permanent: true },
      { source: '/blogs',                            destination: '/case-studies',               permanent: true },
      { source: '/:locale(ms|zh|ta|ar|es|fr)/blog', destination: '/:locale/case-studies',       permanent: true },
      { source: '/:locale(ms|zh|ta|ar|es|fr)/blogs',destination: '/:locale/case-studies',       permanent: true },
      // Individual old blog post URLs → new /insights/ route
      { source: '/blogs/:slug',                               destination: '/insights/:slug',          permanent: true },
      { source: '/:locale(ms|zh|ta|ar|es|fr)/blogs/:slug',   destination: '/:locale/insights/:slug',  permanent: true },
      { source: '/index.html',       destination: '/',         permanent: true },
      { source: '/post.html',        destination: '/case-studies', permanent: true },
      { source: '/all-blogs.html',   destination: '/admin',    permanent: true },
      { source: '/create-post.html', destination: '/admin/new',permanent: true },
      { source: '/login.html',       destination: '/login',    permanent: true },
      // Language index redirects
      { source: '/zh/index.html',    destination: '/zh',       permanent: true },
      { source: '/es/index.html',    destination: '/es',       permanent: true },
      { source: '/ar/index.html',    destination: '/ar',       permanent: true },
      { source: '/fr/index.html',    destination: '/fr',       permanent: true },
    ]
  },
  async headers() {
    return [
      {
        source: '/data/(.*)',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Cache-Control',               value: 'no-cache, no-store, must-revalidate' },
        ],
      },
    ]
  },
}

export default withNextIntl(nextConfig)
