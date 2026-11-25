import type { NextConfig } from 'next'

import { LEGACY_POST_REDIRECTS } from './content/posts'
import { REDIRECT_HOSTS, SITE_URL } from './lib/site'

const nextConfig: NextConfig = {
  // Self-contained server.js for the Docker image.
  output: 'standalone',
  // The repo root has its own package.json (Railway SDK). Pin the app root here
  // so the standalone server is emitted at .next/standalone/server.js everywhere.
  outputFileTracingRoot: __dirname,
  turbopack: { root: __dirname },
  poweredByHeader: false,
  reactStrictMode: true,

  async redirects() {
    // Domain migration: the old .tech domain and every www host redirect to the
    // canonical origin with the path preserved, so search equity follows.
    const hostRedirects = REDIRECT_HOSTS.map((host) => ({
      source: '/:path*',
      has: [{ type: 'host' as const, value: host }],
      destination: `${SITE_URL}/:path*`,
      permanent: true,
    }))

    const legacyPosts = Object.entries(LEGACY_POST_REDIRECTS).map(([slug, destination]) => ({
      source: `/blog/${slug}`,
      destination,
      permanent: true,
    }))

    return [
      ...hostRedirects,
      { source: '/hire', destination: '/contact', permanent: true },
      { source: '/Deepak2026resume.pdf', destination: '/Deepak-Kushwaha-Resume.pdf', permanent: true },
      { source: '/Deepak_Kushwaha_Resume_2026.docx', destination: '/Deepak-Kushwaha-Resume.pdf', permanent: true },
      ...legacyPosts,
    ]
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
    ]
  },
}

export default nextConfig
