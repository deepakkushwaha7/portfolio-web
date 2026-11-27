import type { MetadataRoute } from 'next'

import { EXPERTISE } from '@/content/expertise'
import { GLOSSARY_UPDATED, TERMS } from '@/content/glossary'
import { OFFERS } from '@/content/offers'
import { POSTS, seriesIsReady } from '@/content/posts'
import { SERIES } from '@/content/series'
import { CASE_STUDIES } from '@/content/work'
import { TREE_UPDATED } from '@/content/ai-learning-tree.data'
import { SITE_URL } from '@/lib/site'

type Entry = MetadataRoute.Sitemap[number]

/** Date of the last substantive content change. Update when pages are edited. */
const CONTENT_UPDATED = '2026-11-27'

const page = (
  path: string,
  priority: number,
  changeFrequency: Entry['changeFrequency'] = 'monthly',
  lastModified: string = CONTENT_UPDATED,
): Entry => ({
  url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
  lastModified,
  changeFrequency,
  priority,
})

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    page('/', 1, 'weekly'),
    page('/ai-architect', 0.95),
    page('/services', 0.95),
    ...OFFERS.map((offer) => page(`/services/${offer.slug}`, 0.9)),
    page('/expertise', 0.9),
    ...EXPERTISE.map((item) => page(`/expertise/${item.slug}`, 0.9)),
    page('/about', 0.9),
    page('/work', 0.8),
    ...CASE_STUDIES.map((study) => page(`/work/${study.slug}`, 0.7)),
    page('/contact', 0.8),
    page('/writing', 0.8, 'weekly', POSTS[0]?.updatedAt ?? CONTENT_UPDATED),
    ...POSTS.map((post) => page(`/writing/${post.slug}`, 0.8, 'monthly', post.updatedAt)),
    // A series page is listed once every part has a title; until then it is noindex.
    ...SERIES.filter((series) => seriesIsReady(series.slug)).map((series) => page(`/writing/series/${series.slug}`, 0.8, 'weekly')),
    page('/ai-learning-tree', 0.8, 'monthly', TREE_UPDATED),
    page('/glossary', 0.8, 'monthly', GLOSSARY_UPDATED),
    ...TERMS.map((term) => page(`/glossary/${term.slug}`, 0.7, 'monthly', GLOSSARY_UPDATED)),
    page('/mock-interview', 0.6),
  ]
}
