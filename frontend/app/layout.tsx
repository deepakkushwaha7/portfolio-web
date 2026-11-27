import type { Metadata, Viewport } from 'next'
import localFont from 'next/font/local'

import './globals.css'
import { ContactDock, Footer, JsonLd, Nav } from '@/components/Chrome'
import { siteGraph } from '@/lib/seo'
import { PERSON, PROFILES, SITE_URL, VERIFICATION } from '@/lib/site'

const geistSans = localFont({
  src: './fonts/geist.woff2',
  variable: '--font-geist-sans',
  weight: '100 900',
  display: 'swap',
})
const geistMono = localFont({
  src: './fonts/geist-mono.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  display: 'swap',
  preload: false,
})
const playfair = localFont({
  src: './fonts/playfair.woff2',
  variable: '--font-playfair',
  weight: '400 900',
  display: 'swap',
})

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#06070a',
  colorScheme: 'dark',
}

const DEFAULT_TITLE = 'Deepak Kushwaha — AI Architect for Agents, Knowledge Graphs & RAG'
const DEFAULT_DESCRIPTION =
  'AI Architect & CTO at Metis Labs B.V. (The Branding Club). Deepak Kushwaha designs agentic systems, ontology-grounded RAG and knowledge graphs, and builds web apps, mobile apps and AI agents at fixed starting prices.'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: DEFAULT_TITLE, template: `%s | ${PERSON.name}` },
  description: DEFAULT_DESCRIPTION,
  applicationName: PERSON.name,
  authors: [{ name: PERSON.name, url: SITE_URL }],
  creator: PERSON.name,
  publisher: PERSON.name,
  alternates: {
    canonical: SITE_URL,
    types: { 'application/rss+xml': [{ url: '/feed.xml', title: `${PERSON.name} — Writing` }] },
  },
  verification: {
    ...(VERIFICATION.google ? { google: VERIFICATION.google } : {}),
    ...(VERIFICATION.bing ? { other: { 'msvalidate.01': VERIFICATION.bing } } : {}),
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: PERSON.name,
    title: DEFAULT_TITLE,
    description: DEFAULT_DESCRIPTION,
  },
  twitter: { card: 'summary_large_image', title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/icon', type: 'image/png', sizes: '32x32' },
    ],
    apple: [{ url: '/apple-icon', type: 'image/png', sizes: '180x180' }],
  },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable}`}>
      <head>
        <JsonLd data={siteGraph()} />
        {PROFILES.map((profile) => (
          <link key={profile.name} rel="me" href={profile.url} />
        ))}
      </head>
      <body>
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <Nav />
        <main id="main-content">{children}</main>
        <Footer />
        <ContactDock />
      </body>
    </html>
  )
}
