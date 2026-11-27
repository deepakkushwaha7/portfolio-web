/**
 * Smoke and SEO checks against a running build.
 *
 *   BASE_URL=http://127.0.0.1:3210 npm test
 *
 * Every URL in the sitemap must return 200, declare itself canonical on
 * deepakkushwaha.com, carry valid JSON-LD and exactly one <h1>. The domain
 * migration redirects are asserted by sending the old Host header.
 */
import assert from 'node:assert/strict'
import http from 'node:http'
import { test } from 'node:test'

const BASE = process.env.BASE_URL ?? 'http://127.0.0.1:3210'
const CANONICAL = 'https://deepakkushwaha.com'

/** GET without following redirects, with an optional Host override. */
function get(path, host) {
  const url = new URL(path, BASE)
  return new Promise((resolve, reject) => {
    const req = http.request(
      { hostname: url.hostname, port: url.port, path: url.pathname + url.search, headers: host ? { Host: host } : {} },
      (res) => {
        let body = ''
        res.setEncoding('utf8')
        res.on('data', (chunk) => (body += chunk))
        res.on('end', () => resolve({ status: res.statusCode, headers: res.headers, body }))
      },
    )
    req.on('error', reject)
    req.end()
  })
}

const sitemap = await get('/sitemap.xml')
const paths = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].replace(CANONICAL, '') || '/')

test('sitemap lists every section of the site on the canonical domain', () => {
  assert.equal(sitemap.status, 200)
  assert.ok(paths.length >= 50, `expected 50+ URLs, got ${paths.length}`)
  assert.ok(!sitemap.body.includes('deepakkushwaha.tech'))
  for (const required of ['/', '/ai-architect', '/services', '/expertise/knowledge-graphs-ontology', '/expertise/ai-agents', '/glossary/ontology', '/contact']) {
    assert.ok(paths.includes(required), `sitemap is missing ${required}`)
  }
})

for (const path of paths) {
  test(`page ${path}`, async () => {
    const res = await get(path)
    assert.equal(res.status, 200)

    const canonical = res.body.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
    assert.equal(canonical, path === '/' ? CANONICAL : `${CANONICAL}${path}`)

    assert.equal((res.body.match(/<h1[\s>]/g) ?? []).length, 1, 'exactly one <h1>')
    assert.match(res.body, /<meta name="description" content="[^"]{50,}"/)
    assert.match(res.body, /<title>[^<]{10,}<\/title>/)

    const blocks = [...res.body.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
    assert.ok(blocks.length >= 1, 'has JSON-LD')
    for (const block of blocks) JSON.parse(block[1])

    assert.ok(!res.body.includes('deepakkushwaha.tech'), 'no reference to the old domain')
    assert.ok(!/Mumbai/i.test(res.body), 'no stale location')
  })
}

test('home page text is server-rendered and sells', async () => {
  const { body } = await get('/')
  for (const phrase of ['Deepak Kushwaha', 'knowledge graph', 'Start a project', 'mailto:', 'tel:+91', 'wa.me/']) {
    assert.ok(body.includes(phrase), `home page should contain "${phrase}"`)
  }
  assert.ok(body.includes('"@type":"Person"') && body.includes('"@type":"FAQPage"'))
})

test('service pages publish a price in structured data', async () => {
  const { body } = await get('/services/web-app-mvp')
  assert.ok(body.includes('"priceCurrency":"USD"'))
  assert.ok(body.includes('"@type":"FAQPage"'))
})

for (const host of ['deepakkushwaha.tech', 'www.deepakkushwaha.tech', 'www.deepakkushwaha.com']) {
  test(`${host} redirects permanently to the canonical domain, keeping the path`, async () => {
    const res = await get('/work/metis-labs?x=1', host)
    assert.equal(res.status, 308)
    assert.equal(res.headers.location, `${CANONICAL}/work/metis-labs?x=1`)
  })
}

test('retired URLs redirect to their replacements', async () => {
  const cases = {
    '/hire': '/contact',
    '/blog/building-rag-pipelines-at-scale': '/expertise/rag-systems',
    '/blog/multi-agent-systems-langgraph': '/expertise/ai-agents',
    '/Deepak2026resume.pdf': '/Deepak-Kushwaha-Resume.pdf',
    '/blog': '/writing',
    '/blog/ontology-grounded-rag': '/writing/ontology-grounded-rag',
  }
  for (const [from, to] of Object.entries(cases)) {
    const res = await get(from)
    assert.equal(res.status, 308, from)
    assert.equal(res.headers.location, to, from)
  }
})

test('robots.txt and llms.txt point at the canonical domain', async () => {
  const robots = await get('/robots.txt')
  assert.match(robots.body, /Sitemap: https:\/\/deepakkushwaha\.com\/sitemap\.xml/)
  assert.ok(!/Disallow: \/\s*$/m.test(robots.body))

  const llms = await get('/llms.txt')
  assert.equal(llms.status, 200)
  assert.match(llms.body, /Knowledge graphs/i)
})

const MASTER_BIO =
  'Deepak Kushwaha is AI Architect &amp; CTO at Metis Labs B.V. (The Branding Club), a Netherlands-based company. He is based in Bengaluru and has built software for more than nine years, the last four and a half on AI systems in production: agents, knowledge graphs and RAG.'

const jsonLd = (body) =>
  [...body.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((match) => JSON.parse(match[1]))

test('the person entity is consistent, disambiguated and linked to known entities', async () => {
  for (const path of ['/', '/about', '/writing/ontology-grounded-rag', '/glossary/ontology']) {
    const { body } = await get(path)
    const person = jsonLd(body)
      .flatMap((graph) => graph['@graph'] ?? [])
      .find((node) => node['@type'] === 'Person')
    assert.ok(person, `${path} carries the Person node`)
    assert.equal(person['@id'], 'https://deepakkushwaha.com/#person')
    assert.equal(person.mainEntityOfPage, 'https://deepakkushwaha.com/about')
    assert.ok(person.disambiguatingDescription.includes('Metis Labs'))
    assert.ok(person.sameAs.some((url) => url.includes('linkedin.com')))
    assert.ok(person.knowsAbout.some((topic) => topic.sameAs === 'https://en.wikipedia.org/wiki/Knowledge_graph'))
    assert.ok(person.knowsAbout.some((topic) => topic.sameAs === 'https://en.wikipedia.org/wiki/Ontology_(information_science)'))
  }
})

test('the About page is the entity home', async () => {
  const { body } = await get('/about')
  assert.ok(body.includes('"@type":"ProfilePage"'))
  assert.ok(body.includes(MASTER_BIO), 'About shows the master bio word for word')
  assert.match(body, /property="og:type" content="profile"/)
})

test('articles carry takeaways, an author link and entity annotations', async () => {
  const { body } = await get('/writing/knowledge-graph-vs-vector-database')
  assert.ok(body.includes('class="takeaways"'))
  assert.ok(body.includes('rel="author"'))
  assert.ok(body.includes('<table>'))
  const article = jsonLd(body).find((node) => node['@type'] === 'BlogPosting')
  assert.equal(article.author['@id'], 'https://deepakkushwaha.com/#person')
  assert.ok(article.about.length > 0 && article.about[0].sameAs.startsWith('https://en.wikipedia.org/wiki/'))
  assert.ok(article.dateModified)
})

test('glossary terms are defined terms with a quotable first sentence', async () => {
  const { body } = await get('/glossary/knowledge-graph')
  assert.ok(body.includes('"@type":"DefinedTerm"'))
  assert.ok(body.includes('"sameAs":"https://en.wikipedia.org/wiki/Knowledge_graph"'))
  assert.match(body, /<h1[^>]*>What is a knowledge graph\?<\/h1>/)
  assert.ok(body.includes('A knowledge graph is a data structure'))
  const rag = await get('/glossary/retrieval-augmented-generation')
  assert.match(rag.body, /<h1[^>]*>What is retrieval-augmented generation\?<\/h1>/)
})

test('AI crawlers are welcomed and given a full-text copy', async () => {
  const robots = await get('/robots.txt')
  for (const bot of ['GPTBot', 'OAI-SearchBot', 'ClaudeBot', 'PerplexityBot', 'Google-Extended']) {
    assert.ok(robots.body.includes(`User-Agent: ${bot}`), `robots.txt names ${bot}`)
  }
  assert.ok(!/Disallow: \S/.test(robots.body), 'nothing is disallowed')

  const full = await get('/llms-full.txt')
  assert.equal(full.status, 200)
  assert.ok(full.body.length > 20000, 'full text is substantial')
  for (const phrase of ['Ontology', 'Knowledge graph', 'from $', 'Metis Engine']) assert.ok(full.body.includes(phrase), phrase)
})

test('the RSS feed lists every article and the IndexNow key is served', async () => {
  const feed = await get('/feed.xml')
  assert.equal(feed.status, 200)
  const articles = paths.filter((path) => /^\/writing\/(?!series\/)[^/]+$/.test(path))
  assert.ok(articles.length >= 7)
  assert.equal((feed.body.match(/<item>/g) ?? []).length, articles.length)
  const home = await get('/')
  assert.match(home.body, /type="application\/rss\+xml"/)
  const key = await get('/34d127ea773997b505da85b0557ea5a1.txt')
  assert.equal(key.body.trim(), '34d127ea773997b505da85b0557ea5a1')
})

test('sitemap entries carry a last-modified date', () => {
  assert.equal((sitemap.body.match(/<lastmod>/g) ?? []).length, paths.length)
})

test('unknown URLs return 404', async () => {
  assert.equal((await get('/no-such-page')).status, 404)
  assert.equal((await get('/writing/no-such-post')).status, 404)
})

test('security headers are set', async () => {
  const { headers } = await get('/')
  assert.equal(headers['x-frame-options'], 'DENY')
  assert.equal(headers['x-content-type-options'], 'nosniff')
  assert.ok(headers['strict-transport-security'])
  assert.equal(headers['x-powered-by'], undefined)
})

const pages = await Promise.all(paths.map(async (path) => ({ path, body: (await get(path)).body })))
const meta = (body, attr, name) => body.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`))?.[1]

test('every page has a unique title and meta description', () => {
  for (const [label, read] of [
    ['title', (body) => body.match(/<title>([^<]+)<\/title>/)?.[1]],
    ['description', (body) => meta(body, 'name', 'description')],
  ]) {
    const seen = new Map()
    for (const { path, body } of pages) {
      const value = read(body)
      assert.ok(value, `${path} has a ${label}`)
      assert.ok(!seen.has(value), `${label} on ${path} duplicates ${seen.get(value)}: "${value}"`)
      seen.set(value, path)
    }
  }
})

test('every page has Open Graph tags with an absolute 1200x630 image', () => {
  for (const { path, body } of pages) {
    for (const name of ['og:title', 'og:description', 'og:url', 'og:type']) assert.ok(meta(body, 'property', name), `${path} ${name}`)
    const image = meta(body, 'property', 'og:image')
    assert.ok(image?.startsWith(CANONICAL), `${path} og:image is absolute: ${image}`)
    assert.equal(meta(body, 'property', 'og:image:width'), '1200', path)
  }
})

test('every page links each profile with rel="me"', () => {
  for (const { path, body } of pages) {
    for (const host of ['linkedin.com', 'youtube.com', 'medium.com', 'github.com']) {
      assert.match(body, new RegExp(`<a href="https://(www\\.)?${host}[^"]*" rel="me noopener"`), `${path} footer links ${host}`)
    }
  }
})

test('the Person entity matches the master bio and employer', async () => {
  const { body } = await get('/')
  const person = jsonLd(body).flatMap((graph) => graph['@graph'] ?? []).find((node) => node['@type'] === 'Person')
  assert.equal(person.name, 'Deepak Kushwaha')
  assert.equal(person.jobTitle, 'AI Architect & CTO')
  assert.equal(person.url, CANONICAL)
  assert.equal(person.address.addressLocality, 'Bengaluru')
  assert.equal(person.description, MASTER_BIO.replace('&amp;', '&'))
  assert.ok(person.image.startsWith(CANONICAL))
  const employer = jsonLd(body).flatMap((graph) => graph['@graph'] ?? []).find((node) => node['@id'] === person.worksFor['@id'])
  assert.equal(employer['@type'], 'Organization')
  assert.equal(employer.name, 'Metis Labs B.V.')
  assert.equal(employer.address.addressCountry, 'NL')
  assert.deepEqual(person.sameAs, [
    'https://www.linkedin.com/in/deepak8896484842/',
    'https://www.youtube.com/channel/UCpjIEnyEpoeLPr8yNJKNHZg',
    'https://medium.com/@kdeepakkushwaha75',
    'https://github.com/deepakkushwaha7',
  ])
  for (const url of person.sameAs) assert.ok(body.includes(`<link rel="me" href="${url}"/>`), `head rel=me for ${url}`)
})

test('articles are Markdown-built, self-canonical and have their own social card', async () => {
  const path = '/writing/knowledge-graph-vs-vector-database'
  const { body } = await get(path)
  assert.match(body, new RegExp(`<link rel="canonical" href="${CANONICAL}${path}"`))
  assert.ok(meta(body, 'property', 'og:image').startsWith(`${CANONICAL}${path}/opengraph-image`))
  assert.ok(body.includes('<th scope="row">'), 'tables keep row headers')
  const article = jsonLd(body).find((node) => node['@type'] === 'BlogPosting')
  assert.equal(article.author['@id'], `${CANONICAL}/#person`)
  assert.equal(article.url, `${CANONICAL}${path}`)
  const card = await get(`${path}/opengraph-image`)
  assert.equal(card.status, 200)
  assert.equal(card.headers['content-type'], 'image/png')
})

test('the Building vs. Product series lists eight parts in order', async () => {
  const res = await get('/writing/series/building-vs-product')
  assert.equal(res.status, 200)
  assert.ok(res.body.includes('Building vs. Product'))
  const parts = [...res.body.matchAll(/Part (\d)</g)].map((match) => Number(match[1]))
  assert.deepEqual(parts, [1, 2, 3, 4, 5, 6, 7, 8])
  const series = jsonLd(res.body).find((node) => node['@type'] === 'CreativeWorkSeries')
  assert.equal(series.author['@id'], `${CANONICAL}/#person`)
  const listed = paths.includes('/writing/series/building-vs-product')
  const noindex = /<meta name="robots" content="noindex/.test(res.body)
  assert.ok(listed !== noindex, 'the series page is either in the sitemap or noindex, never both or neither')
})

test('Building vs. Product part 1 renders its figures and links into the series', async () => {
  const path = '/writing/building-got-cheap-products-didnt'
  const { status, body } = await get(path)
  assert.equal(status, 200)
  assert.equal((body.match(/<figure class="fig"/g) ?? []).length, 5, 'five figures')
  assert.ok(!body.includes('data-figure='), 'no unrendered figure markers')
  assert.ok(body.includes('Part <!-- -->1<!-- --> of <!-- -->8') || /Part 1 of 8/.test(body))
  const article = jsonLd(body).find((node) => node['@type'] === 'BlogPosting')
  assert.equal(article.headline, "Building got cheap. Products didn't.")
  assert.equal(article.position, 1)
  assert.ok(article.isPartOf.some((node) => node['@id'] === `${CANONICAL}/writing/series/building-vs-product#series`))
  const full = await get('/llms-full.txt')
  assert.ok(full.body.includes('[Figure: A grid of 95 dots'), 'figures are described in the full-text file')
  assert.ok(!full.body.includes('data-figure='))
})

test('AI system design article renders its diagrams, code and links to the deep dives', async () => {
  const path = '/writing/ai-system-design-for-developers'
  assert.ok(paths.includes(path), 'listed in the sitemap')
  const { status, body } = await get(path)
  assert.equal(status, 200)
  assert.equal((body.match(/<figure class="fig"/g) ?? []).length, 7, 'seven diagrams')
  assert.ok(!body.includes('data-figure='), 'no unrendered figure markers')
  assert.ok((body.match(/<pre><code class="language-/g) ?? []).length >= 6, 'code examples')
  for (const slug of [
    'ontology-vs-taxonomy-vs-knowledge-graph',
    'knowledge-graph-vs-vector-database',
    'ontology-grounded-rag',
    'intent-routing-before-llm',
    'agentic-sdlc-pipeline',
    'building-got-cheap-products-didnt',
  ]) {
    assert.ok(body.includes(`href="/writing/${slug}"`), `links to ${slug}`)
  }
  const article = jsonLd(body).find((node) => node['@type'] === 'BlogPosting')
  assert.equal(article.author['@id'], `${CANONICAL}/#person`)
  assert.equal(article.mainEntityOfPage?.['@id'] ?? article.url, `${CANONICAL}${path}`)
  const full = await get('/llms-full.txt')
  assert.ok(full.body.includes('[Figure: Three diagrams of the same business'), 'diagrams are described in the full-text file')
})

test('AI Learning Tree: the outline, links and schema are in the HTML without JavaScript', async () => {
  const path = '/ai-learning-tree'
  assert.ok(paths.includes(path), 'listed in the sitemap')
  const { status, body } = await get(path)
  assert.equal(status, 200)
  assert.ok(body.includes('<title>The AI Learning Tree: from machine learning to production AI systems</title>'))
  assert.equal(meta(body, 'property', 'og:image'), `${CANONICAL}${path}/opengraph-image`)

  // Every node is in the outline once, under a unique id.
  const ids = [...body.matchAll(/ id="o-([a-z0-9-]+)"/g)].map((match) => match[1])
  assert.ok(ids.length >= 150, `the outline lists the whole tree (${ids.length} nodes)`)
  assert.equal(new Set(ids).size, ids.length, 'node ids are unique')
  for (const id of ['foundations', 'machine-learning', 'rag', 'mcp', 'llmops', 'ai-system-design']) {
    assert.ok(ids.includes(id), `outline includes ${id}`)
    assert.ok(body.includes(`href="#${id}"`), `${id} can be linked to`)
  }

  // External links open in a new tab and never hand over the opener.
  const external = [...body.matchAll(/<a href="(https?:\/\/[^"]+)" target="_blank" rel="([^"]+)"/g)]
  assert.ok(external.length >= 150, `learning links are rendered (${external.length})`)
  assert.ok(external.every(([, , rel]) => rel.split(' ').includes('noopener')))
  assert.ok(!/<a href="https?:\/\/[^"]+" target="_blank"(?! rel=)/.test(body), 'no new-tab link without rel')

  // Icons come from one sprite; nothing is fetched from an icon CDN.
  assert.ok(body.includes('<symbol id="ti-si-pytorch"'), 'tool logos are inlined')
  assert.ok(!/cdn\.simpleicons|unpkg\.com|jsdelivr/.test(body), 'no icon CDN')

  const nodes = jsonLd(body)
  const resource = nodes.find((node) => node['@type'] === 'LearningResource')
  assert.equal(resource.author['@id'], `${CANONICAL}/#person`)
  assert.equal(resource.isAccessibleForFree, true)
  const list = nodes.find((node) => node['@type'] === 'ItemList')
  assert.equal(list.numberOfItems, 10, 'ten main branches')

  assert.ok(/Last updated <time dateTime="\d{4}-\d{2}-\d{2}"/.test(body) || /Last updated.*<time datetime="\d{4}-\d{2}-\d{2}"/.test(body), 'visible last-updated date')
  assert.ok(body.includes('Suggest a node'))

  const writing = await get('/writing')
  assert.ok(writing.body.includes('href="/ai-learning-tree"'), 'linked from the Writing page')
})
