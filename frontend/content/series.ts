/**
 * Article series. A series lists its parts in reading order. A part is
 * "published" when a Markdown file in content/writing/ declares
 *
 *   series: <series slug>
 *   part: <number>
 *
 * Until then the part is shown as "coming" with the title given here.
 * The series page stays out of the sitemap and is marked noindex until every
 * part has a title, so a half-planned series is never indexed.
 */

export type SeriesPart = { part: number; title: string }

export type Series = {
  slug: string
  title: string
  description: string
  parts: SeriesPart[]
}

export const SERIES: Series[] = [
  {
    slug: 'building-vs-product',
    title: 'Building vs. Product',
    // TODO(Deepak): replace with your own one-paragraph description of the series.
    description: 'An eight-part series by Deepak Kushwaha, published in order. Parts not yet published are marked as coming.',
    // TODO(Deepak): fill in the eight working titles.
    parts: [1, 2, 3, 4, 5, 6, 7, 8].map((part) => ({ part, title: '' })),
  },
]

export function getSeries(slug: string): Series | undefined {
  return SERIES.find((series) => series.slug === slug)
}
