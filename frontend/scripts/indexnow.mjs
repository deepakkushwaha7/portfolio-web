#!/usr/bin/env node
/**
 * Tells IndexNow (Bing, Yandex and others; Bing's index also feeds ChatGPT
 * search and Copilot) that the site's URLs have changed.
 *
 *   node scripts/indexnow.mjs            # submit every URL in the live sitemap
 *
 * Run it after a deploy that changes content. The key is public by design:
 * the service verifies it by fetching https://<host>/<key>.txt.
 */
const HOST = 'deepakkushwaha.com'
const KEY = process.env.INDEXNOW_KEY ?? '34d127ea773997b505da85b0557ea5a1'

const sitemap = await fetch(`https://${HOST}/sitemap.xml`).then((res) => res.text())
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1])

const keyCheck = await fetch(`https://${HOST}/${KEY}.txt`)
if (!keyCheck.ok) throw new Error(`Key file is not live yet (${keyCheck.status}); deploy first.`)

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
})
console.log(`Submitted ${urlList.length} URLs to IndexNow: HTTP ${res.status}`)
if (!res.ok && res.status !== 202) process.exitCode = 1
