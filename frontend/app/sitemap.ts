import type { MetadataRoute } from 'next'

import { EXPERTISE } from '@/content/expertise'
import { OFFERS } from '@/content/offers'
import { POSTS } from '@/content/posts'
import { CASE_STUDIES } from '@/content/work'
import { SITE_URL } from '@/lib/site'

type Entry = MetadataRoute.Sitemap[number]

const page = (path: string, priority: number, changeFrequency: Entry['changeFrequency'] = 'monthly'): Entry => ({
  url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
  changeFrequency,
  priority,
})

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page('/', 1, 'weekly'),
    page('/services', 0.95),
    ...OFFERS.map((offer) => page(`/services/${offer.slug}`, 0.9)),
    page('/expertise', 0.9),
    ...EXPERTISE.map((item) => page(`/expertise/${item.slug}`, 0.9)),
    page('/work', 0.8),
    ...CASE_STUDIES.map((study) => page(`/work/${study.slug}`, 0.7)),
    page('/about', 0.8),
    page('/contact', 0.8),
    page('/mock-interview', 0.6),
    page('/blog', 0.7, 'weekly'),
    ...POSTS.map((post) => ({ ...page(`/blog/${post.slug}`, 0.7), lastModified: post.updatedAt })),
  ]
}
