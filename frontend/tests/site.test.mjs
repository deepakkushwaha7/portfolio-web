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

const jsonLd = (body) =>
  [...body.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((match) => JSON.parse(match[1]))

test('the person entity is consistent, disambiguated and linked to known entities', async () => {
  for (const path of ['/', '/about', '/blog/ontology-grounded-rag', '/glossary/ontology']) {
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
  assert.ok(body.includes('Deepak Kushwaha is an AI architect and the Chief Technology Officer of Metis Labs B.V.'))
  assert.match(body, /property="og:type" content="profile"/)
})

test('articles carry takeaways, an author link and entity annotations', async () => {
  const { body } = await get('/blog/knowledge-graph-vs-vector-database')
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
  assert.equal((feed.body.match(/<item>/g) ?? []).length, 6)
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
  assert.equal((await get('/blog/no-such-post')).status, 404)
})

test('security headers are set', async () => {
  const { headers } = await get('/')
  assert.equal(headers['x-frame-options'], 'DENY')
  assert.equal(headers['x-content-type-options'], 'nosniff')
  assert.ok(headers['strict-transport-security'])
  assert.equal(headers['x-powered-by'], undefined)
})
