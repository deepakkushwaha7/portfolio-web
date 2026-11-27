/**
 * Articles are Markdown files in content/writing/, read once at build time.
 * The file name is the URL: content/writing/my-article.md → /writing/my-article.
 * See content/writing/_TEMPLATE.md for the front matter. Files starting with
 * "_" are ignored, and `draft: true` keeps an article off the site.
 *
 * A missing or malformed field fails the build with the file name, so a broken
 * article never ships.
 */
import fs from 'node:fs'
import path from 'node:path'

import { Marked, type Tokens } from 'marked'
import { parse as parseYaml } from 'yaml'

import { FIGURE_MARKER, isFigureName } from '@/content/figures'
import { getSeries } from '@/content/series'

export type Post = {
  slug: string
  title: string
  description: string
  category: string
  publishedAt: string
  updatedAt: string
  readMinutes: number
  keywords: string[]
  relatedExpertise?: string
  /** Shown at the top of the article; written to stand alone when quoted. */
  takeaways: string[]
  /** YouTube video id for the embed at the top of the article. */
  youtubeId?: string
  series?: { slug: string; part: number }
  markdown: string
  html: string
}

export const WRITING_DIR = path.join(process.cwd(), 'content', 'writing')

const DATE = /^\d{4}-\d{2}-\d{2}$/

const marked = new Marked({
  gfm: true,
  renderer: {
    // Tables keep the site's design: scrollable wrapper, first column as row headers.
    table(token: Tokens.Table) {
      const inline = (cell: Tokens.TableCell) => this.parser.parseInline(cell.tokens)
      const head = token.header.map((cell) => `<th scope="col">${inline(cell)}</th>`).join('')
      const rows = token.rows
        .map((row) => `<tr>${row.map((cell, i) => (i === 0 ? `<th scope="row">${inline(cell)}</th>` : `<td>${inline(cell)}</td>`)).join('')}</tr>`)
        .join('')
      return `<div class="table-wrap"><table><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>`
    },
  },
})

/** Accepts youtube.com/watch?v=, youtu.be/, youtube.com/embed/ and /shorts/ URLs, or a bare id. */
export function youtubeIdFrom(value: string): string | undefined {
  const id = /^[\w-]{11}$/
  if (id.test(value)) return value
  try {
    const url = new URL(value)
    const host = url.hostname.replace(/^www\.|^m\./, '')
    const candidate =
      host === 'youtu.be'
        ? url.pathname.slice(1)
        : host === 'youtube.com' || host === 'youtube-nocookie.com'
          ? url.searchParams.get('v') ?? url.pathname.split('/')[2]
          : undefined
    return candidate && id.test(candidate) ? candidate : undefined
  } catch {
    return undefined
  }
}

function fail(file: string, message: string): never {
  throw new Error(`content/writing/${file}: ${message}`)
}

function str(file: string, data: Record<string, unknown>, key: string, required = true): string | undefined {
  const value = data[key]
  if (value === undefined || value === null || value === '') {
    if (required) fail(file, `"${key}" is required`)
    return undefined
  }
  // YAML may read an unquoted date as a Date.
  if (value instanceof Date) return value.toISOString().slice(0, 10)
  if (typeof value !== 'string' && typeof value !== 'number') fail(file, `"${key}" must be text`)
  return String(value).trim()
}

function list(file: string, data: Record<string, unknown>, key: string): string[] {
  const value = data[key] ?? []
  if (!Array.isArray(value) || value.some((item) => typeof item !== 'string')) fail(file, `"${key}" must be a list of text`)
  return value as string[]
}

function load(file: string): Post | null {
  const raw = fs.readFileSync(path.join(WRITING_DIR, file), 'utf8')
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) fail(file, 'must start with a front matter block between --- lines')
  const data = (parseYaml(match[1]) ?? {}) as Record<string, unknown>
  if (data.draft === true) return null

  const slug = file.replace(/\.md$/, '')
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail(file, 'file name must be lowercase words joined by hyphens')

  const markdown = match[2].trim()
  if (!markdown) fail(file, 'has no body')
  for (const [, name] of markdown.matchAll(FIGURE_MARKER)) {
    if (!isFigureName(name)) fail(file, `unknown figure "${name}" (see content/figures.ts)`)
  }

  const publishedAt = str(file, data, 'date')!
  const updatedAt = str(file, data, 'updated', false) ?? publishedAt
  for (const [key, value] of [['date', publishedAt], ['updated', updatedAt]]) {
    if (!DATE.test(value) || Number.isNaN(Date.parse(value))) fail(file, `"${key}" must be a date like 2026-12-01`)
  }

  const description = str(file, data, 'description')!
  if (description.length < 50) fail(file, '"description" should be at least 50 characters (it is the search snippet)')

  const videoValue = str(file, data, 'video', false)
  const youtubeId = videoValue ? youtubeIdFrom(videoValue) : undefined
  if (videoValue && !youtubeId) fail(file, '"video" must be a YouTube link or video id')

  let series: Post['series']
  const seriesSlug = str(file, data, 'series', false)
  if (seriesSlug) {
    if (!getSeries(seriesSlug)) fail(file, `unknown series "${seriesSlug}" (see content/series.ts)`)
    const part = Number(data.part)
    if (!Number.isInteger(part) || part < 1) fail(file, '"part" must be a whole number when "series" is set')
    series = { slug: seriesSlug, part }
  }

  const words = markdown.replace(FIGURE_MARKER, '').split(/\s+/).length
  const readValue = Number(data.readMinutes)

  return {
    slug,
    title: str(file, data, 'title')!,
    description,
    category: str(file, data, 'category', false) ?? (series ? getSeries(series.slug)!.title : 'Writing'),
    publishedAt,
    updatedAt,
    readMinutes: Number.isInteger(readValue) && readValue > 0 ? readValue : Math.max(1, Math.round(words / 220)),
    keywords: list(file, data, 'keywords'),
    relatedExpertise: str(file, data, 'expertise', false),
    takeaways: list(file, data, 'takeaways'),
    youtubeId,
    series,
    markdown,
    html: marked.parse(markdown, { async: false }),
  }
}

function loadAll(): Post[] {
  const posts = fs
    .readdirSync(WRITING_DIR)
    .filter((file) => file.endsWith('.md') && !file.startsWith('_'))
    .map(load)
    .filter((post): post is Post => post !== null)

  const parts = new Set<string>()
  for (const post of posts) {
    if (!post.series) continue
    const key = `${post.series.slug}#${post.series.part}`
    if (parts.has(key)) throw new Error(`Two articles claim part ${post.series.part} of "${post.series.slug}"`)
    parts.add(key)
  }

  // Newest first; ties keep a stable order by title.
  return posts.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title))
}

export const POSTS: Post[] = loadAll()

export function getPost(slug: string): Post | undefined {
  return POSTS.find((post) => post.slug === slug)
}

/** A series' parts in order, each with its published article if there is one. */
export function seriesParts(slug: string) {
  const series = getSeries(slug)
  if (!series) return []
  return series.parts.map((entry) => {
    const post = POSTS.find((p) => p.series?.slug === slug && p.series.part === entry.part)
    return { part: entry.part, title: post?.title ?? entry.title, post }
  })
}

/** True once every part has a title, published or planned. */
export function seriesIsReady(slug: string): boolean {
  const parts = seriesParts(slug)
  return parts.length > 0 && parts.every((part) => part.title.trim() !== '')
}
