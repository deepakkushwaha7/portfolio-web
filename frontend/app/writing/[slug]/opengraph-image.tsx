import { POSTS, getPost } from '@/content/posts'
import { OG_SIZE, ogCard } from '@/lib/og-card'
import { DESCRIPTOR, PERSON } from '@/lib/site'

export const size = OG_SIZE
export const contentType = 'image/png'
export const alt = 'Article by Deepak Kushwaha'

export function generateStaticParams() {
  return POSTS.map((post) => ({ slug: post.slug }))
}

/** Per-article social card, so a shared link previews with the article's own title. */
export default async function ArticleOgImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getPost(slug)!
  return ogCard({
    heading: post.title,
    headingSize: post.title.length > 70 ? 48 : post.title.length > 45 ? 56 : 64,
    subheading: `${PERSON.name} · ${DESCRIPTOR}`,
    footer: post.category,
  })
}
