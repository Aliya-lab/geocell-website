import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'

const base = 'https://www.sylvageo.com'
const products = [
  { path: '/products/geocell', title: 'PCA Geocell Supplier for Road Stabilization', heading: /PCA Geocell for Ground Stabilization/, terms: [/cellular confinement system/i, /road base stabilization/i, /project designer/i], intent: '/contact?product=geocell&application=Road+Subgrade' },
  { path: '/products/concrete-blanket', title: 'GCCM Concrete Blanket for Channel Lining', heading: /Concrete Blanket.*standard uncoated GCCM/, terms: [/geosynthetic cementitious composite mat/i, /channel lining/i, /not a removable concrete curing or insulation blanket/i, /has no membrane/i], intent: '/contact?product=concrete-blanket&application=Channel+Lining' },
]
function html(path) {
  return readFileSync(path === '/' ? 'out/index.html' : 'out' + path + '.html', 'utf8')
}
function withoutScripts(markup) {
  return markup.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '').replace(/<!--[\s\S]*?-->/g, '')
}
function attr(tag, name) {
  const found = tag.match(new RegExp('\\s' + name + '="([^"]*)"', 'i'))
  return found?.[1]?.replace(/&amp;/g, '&')
}
function tags(markup, tag) {
  return [...markup.matchAll(new RegExp('<' + tag + '\\b[^>]*>', 'gi'))].map(m => m[0])
}
function hrefs(markup) {
  return tags(withoutScripts(markup), 'a').map(tag => attr(tag, 'href')).filter(Boolean)
}
for (const product of products) {
  test(product.path + ' contains a single canonical, title, H1 and search-relevant visible content', () => {
    const raw = html(product.path)
    const markup = withoutScripts(raw)
    const titles = [...markup.matchAll(/<title>([^<]+)<\/title>/gi)]
    assert.equal(titles.length, 1)
    assert.equal(titles[0][1], product.title + ' | SylvaGeo')
    const canonicals = tags(markup, 'link').filter(t => attr(t, 'rel') === 'canonical')
    assert.equal(canonicals.length, 1)
    assert.equal(attr(canonicals[0], 'href'), base + product.path)
    const meta = tags(markup, 'meta')
    const descriptions = meta.filter(t => attr(t, 'name') === 'description')
    assert.equal(descriptions.length, 1)
    assert.ok(attr(descriptions[0], 'content').length > 60)
    assert.equal(meta.some(t => ['robots', 'googlebot'].includes(attr(t, 'name')) && /noindex/i.test(attr(t, 'content') || '')), false)
    const headings = [...markup.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
    assert.equal(headings.length, 1)
    assert.match(headings[0][1], product.heading)
    for (const term of product.terms) assert.match(markup, term)
    assert.ok(hrefs(raw).includes(product.intent), 'application-specific contact link')
    assert.ok(hrefs(raw).includes('/products'), 'breadcrumb parent link')
    const breadcrumbs = [...raw.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
      .map(m => JSON.parse(m[1])).filter(x => x['@type'] === 'BreadcrumbList')
    assert.equal(breadcrumbs.length, 1)
    assert.equal(breadcrumbs[0].itemListElement.at(-1).item, base + product.path)
  })
}

test('all three navigation/entry pages link to both canonical products in static HTML', () => {
  for (const path of ['/', '/products', '/cases']) {
    const links = hrefs(html(path))
    for (const product of products) {
      assert.ok(links.includes(product.path), path + ' must link to ' + product.path)
    }
  }
})

test('robots and sitemap retain indexable canonical product entries and exclude retired PDFs', () => {
  const robots = readFileSync('out/robots.txt', 'utf8')
  assert.match(robots, /User-Agent:\s*\*/i)
  assert.match(robots, /Allow:\s*\/(?:\n|\r|$)/i)
  assert.ok(robots.includes(base + '/sitemap.xml'))
  const sitemap = readFileSync('out/sitemap.xml', 'utf8')
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/gi)].map(m => m[1])
  assert.equal(new Set(urls).size, urls.length)
  assert.equal(urls.length, 9)
  for (const product of products) assert.ok(urls.includes(base + product.path))
  assert.ok(urls.every(url => url.startsWith(base) && !/\.pdf|[?#]|vercel\.app/i.test(url)))
})
