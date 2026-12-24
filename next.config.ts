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
      // /blog → /blogs (308 permanent, every locale)
      { source: '/blog',                                   destination: '/blogs',       permanent: true },
      { source: '/:locale(ms|zh|ta|ar|es|fr)/blog',       destination: '/:locale/blogs', permanent: true },
      { source: '/index.html',       destination: '/',         permanent: true },
      { source: '/blogs.html',       destination: '/blogs',    permanent: true },
      { source: '/post.html',        destination: '/blogs',    permanent: true },
      { source: '/all-blogs.html',   destination: '/admin',    permanent: true },
      { source: '/create-post.html', destination: '/admin/new',permanent: true },
      { source: '/login.html',       destination: '/login',    permanent: true },
      // Language versions
      { source: '/zh/index.html',    destination: '/zh',       permanent: true },
      { source: '/zh/blogs.html',    destination: '/zh/blogs', permanent: true },
      { source: '/es/index.html',    destination: '/es',       permanent: true },
      { source: '/es/blogs.html',    destination: '/es/blogs', permanent: true },
      { source: '/ar/index.html',    destination: '/ar',       permanent: true },
      { source: '/ar/blogs.html',    destination: '/ar/blogs', permanent: true },
      { source: '/fr/index.html',    destination: '/fr',       permanent: true },
      { source: '/fr/blogs.html',    destination: '/fr/blogs', permanent: true },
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
