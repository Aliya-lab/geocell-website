import assert from 'node:assert/strict'
import test from 'node:test'
import { readFileSync } from 'node:fs'

const base = 'https://www.sylvageo.com'
const products = [
  { path: '/products/geocell', title: 'Geocell Supplier – PCA Cellular Confinement', heading: /PCA Geocell for Ground Stabilization/, terms: [/cellular confinement system/i, /road base stabilization/i, /project designer/i], intent: '/contact?product=geocell&application=Road+Subgrade' },
  { path: '/products/concrete-blanket', title: 'GCCM Concrete Blanket Supplier for Civil Drainage', heading: /Concrete Blanket.*standard uncoated GCCM/, terms: [/geosynthetic cementitious composite mat/i, /channel lining/i, /not a removable concrete curing or insulation blanket/i, /has no membrane/i], intent: '/contact?product=concrete-blanket&application=Channel+Lining' },
]
const resources = [
  { path: '/products/geocell/cost', parent: '/products/geocell', title: 'Geocell Cost per Square Foot and per m²', heading: /Geocell Cost per Square Foot and per m²/, terms: [/Delivered cost per project area/i, /10,080 ft²/i], intent: '/contact?product=geocell' },
  { path: '/products/geocell/calculator', parent: '/products/geocell', title: 'Geocell Calculator for Panel Quantity and Cost', heading: /Geocell Calculator for Panel Quantity and Cost/, terms: [/800 SY covers 7,200 ft²/i, /How many panels do I need/i, /1,008 m²/i], intent: '/contact?product=geocell' },
  { path: '/products/geocell/installation', parent: '/products/geocell', title: 'Geocell Installation for Roads and Slopes', heading: /Geocell Installation for Roads and Slopes/, terms: [/Panel layout/i, /Slope protection installation/i], intent: '/contact?product=geocell&intent=documents' },
  { path: '/products/geocell/geocell-vs-geogrid', parent: '/products/geocell', title: 'Geocell vs Geogrid for Road Base Stabilization', heading: /Geocell vs Geogrid for Road Base Stabilization/, terms: [/planar grid/i, /designer/i], intent: '/contact?product=geocell&intent=documents' },
]
const guides = [
  { path: '/products/geocell/slope-protection', parent: '/products/geocell', title: 'Geocell Erosion Control and Slope Protection', heading: /Geocell Erosion Control and Slope Protection/, terms: [/surface erosion control/i, /Net slope-face coverage/i, /No maximum slope angle/i], intent: '/contact?product=geocell&application=Slope+Protection' },
  { path: '/products/geocell/specifications', parent: '/products/geocell', title: 'Geocell Specifications and Technical Submittals', heading: /Geocell Specifications and Technical Submittals/, terms: [/Reference dimensional tolerances/i, /±2.5%/, /ISO 13426-1 Method B/i, /not confirmed contractual tolerances/i], intent: '/contact?product=geocell&intent=documents' },
  { path: '/products/geocell/road-base', parent: '/products/geocell', title: 'Geocell for Road Base and Access Roads', heading: /Geocell for Road Base and Access Roads/, terms: [/gravel access road/i, /800 square yards/i, /gravel driveway/i, /Road geocell RFQ checklist/i, /destination ZIP code/i, /No project-specific design/i], intent: '/contact?product=geocell&application=Road+Subgrade' },
  { path: '/products/concrete-blanket/channel-lining', parent: '/products/concrete-blanket', title: 'GCCM Channel and Ditch Lining Procurement Guide', heading: /GCCM for Channel and Ditch Lining/, terms: [/Channel lining RFQ checklist/i, /standard product has no membrane/i, /state and postcode/i], intent: '/contact?product=concrete-blanket&application=Channel+Lining' },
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
for (const product of [...products, ...guides, ...resources]) {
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
    assert.ok(hrefs(raw).includes('/products'), 'breadcrumb products link')
    if (product.parent) assert.ok(hrefs(raw).includes(product.parent), 'application guide parent link')
    const breadcrumbs = [...raw.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
      .map(m => JSON.parse(m[1])).filter(x => x['@type'] === 'BreadcrumbList')
    assert.equal(breadcrumbs.length, 1)
    assert.equal(breadcrumbs[0].itemListElement.at(-1).item, base + product.path)
  })
}

test('construction guides retain source links, boundaries and separate quantity bases', () => {
  const road = withoutScripts(html('/products/geocell/road-base'))
  const slope = withoutScripts(html('/products/geocell/slope-protection'))
  assert.equal((270 * 12 + 45 * (20 - 12)) / 9, 400)
  assert.match(road, /3,600 ft² = 400 SY/)
  assert.match(road, /weak subgrade/)
  assert.match(road, /specimen width and pull configuration/)
  assert.match(road, /no SylvaGeo approval/)
  assert.ok(hrefs(road).some(h => h.startsWith('https://www.epa.gov/')))
  assert.match(slope, /only 150 ft²/)
  assert.match(slope, /no evidence of SylvaGeo involvement/)
  assert.ok(hrefs(slope).some(h => h.startsWith('https://www.clarkstonga.gov/')))
})

test('all three navigation/entry pages link to both canonical products in static HTML', () => {
  for (const path of ['/', '/products', '/cases']) {
    const links = hrefs(html(path))
    for (const product of products) {
      assert.ok(links.includes(product.path), path + ' must link to ' + product.path)
    }
  }
})

test('all guides have direct crawlable links from their parent and application directory', () => {
  for (const guide of guides) {
    assert.ok(hrefs(html(guide.parent)).includes(guide.path), guide.parent + ' must link to ' + guide.path)
    assert.ok(hrefs(html('/cases')).includes(guide.path), 'applications directory must link to ' + guide.path)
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
  assert.equal(urls.length, 17)
  for (const product of [...products, ...guides, ...resources]) assert.ok(urls.includes(base + product.path))
  assert.ok(urls.every(url => url.startsWith(base) && !/\.pdf|[?#]|vercel\.app/i.test(url)))
})

test('S10B product and guide content preserves scope and does not restore retired PDFs', () => {
  const slope = withoutScripts(html('/products/geocell/slope-protection'))
  const specs = withoutScripts(html('/products/geocell/specifications'))
  const channel = withoutScripts(html('/products/concrete-blanket/channel-lining'))
  assert.match(slope, /not a substitute for a geotechnical stability assessment/)
  assert.match(specs, /material currently described on this website is PCA/)
  assert.match(channel, /standard product has no membrane/)
  assert.match(channel, /not a recommended allowance/)
  assert.ok(hrefs(html('/support')).includes('/products/geocell/specifications'))
  assert.ok(hrefs(html('/support')).includes('/products/geocell/slope-protection'))
  for (const path of ['/products/geocell', '/products/geocell/slope-protection', '/products/geocell/specifications']) {
    assert.ok(!hrefs(html(path)).some(href => href.startsWith('/downloads/') && href.endsWith('.pdf')))
  }
})

test('homepage keeps the Geocell H1, default banner, and crawlable product-specific CTAs', () => {
  const markup = withoutScripts(html('/'))
  assert.equal(tags(markup, 'h1').length, 1)
  assert.match(markup, /<h1[^>]*>PCA Geocell for roads and slopes<\/h1>/)
  assert.match(markup, /<h2[^>]*>Concrete Blanket \(GCCM\) for civil drainage<\/h2>/)
  const buttons = tags(markup, 'button')
  assert.ok(buttons.some(t => attr(t, 'aria-controls') === 'bh-geocell' && attr(t, 'aria-pressed') === 'true'))
  assert.ok(buttons.some(t => attr(t, 'aria-controls') === 'bh-gccm' && attr(t, 'aria-pressed') === 'false'))
  for (const target of ['/contact?product=geocell', '/products/geocell/specifications', '/contact?product=concrete-blanket&application=Channel+Lining', '/products/concrete-blanket#specifications']) {
    assert.ok(hrefs(markup).includes(target), target)
  }
  assert.match(markup, /Application illustration/)
  assert.match(markup, /geocell-mobile-480\.avif/)
  assert.match(markup, /geocell-1600\.avif/)
  assert.doesNotMatch(markup, /\/images\/banners\/gccm-/)
  assert.ok(tags(markup,'img').some(t=>attr(t,'src')==='/images/banners/geocell-fallback.webp' && attr(t,'fetchpriority')==='high'))
  const budgets = {
    geocell: {'mobile-480.avif':60000,'mobile-800.avif':110000,'960.avif':100000,'1600.avif':200000},
    'gccm-channel': {'mobile-480.avif':60000,'mobile-800.avif':125000,'mobile.webp':300000,'1200.avif':200000,'1920.webp':600000},
  }
  for (const [product,files] of Object.entries(budgets)) {
    for (const [suffix,limit] of Object.entries(files)) {
      const bytes=readFileSync('out/images/banners/'+product+'-'+suffix)
      assert.ok(bytes.length>0 && bytes.length<=limit, product+' '+suffix+' byte budget')
    }
  }
})

test('Geocell buyer resources are discoverable without JavaScript and preserve grade data', () => {
  const markup = withoutScripts(html('/products/geocell'))
  for (const { path } of resources) {
    for (const origin of ['/products/geocell','/support']) assert.ok(hrefs(html(origin)).includes(path), origin + ' to ' + path)
  }
  assert.ok(hrefs(html('/')).includes('/products/geocell/calculator'))
  assert.ok(hrefs(markup).includes('/contact?product=geocell&application=Slope+Protection'))
  assert.equal((markup.match(/aria-label="PCA grade comparison"/g) || []).length, 1)
  for (const value of ['≥15.5','≥16.5','≥33','±7%','3.94 in','7.87 in','520 × 448']) assert.ok(markup.includes(value),value)
  assert.doesNotMatch(markup, /product-type-[abcd]\.webp/)
})

test('field evidence has visible captions, dimensions, working references and bounded web assets', () => {
  const root='/products/geocell'
  const gallery=withoutScripts(html('/cases'))
  for(const ref of ['face','bend','edge']) {
    assert.ok(gallery.includes('id="field-'+ref+'"'))
    assert.ok(hrefs(gallery).includes('/contact?product=geocell&field='+ref))
  }
  assert.ok(hrefs(html(root)).includes('/cases#geocell-field'))
  assert.ok(hrefs(html(root)).includes('/contact?product=geocell&field=packing'))
  for(const [path, count] of [['/cases',3],[root,4],[root+'/road-base',1],[root+'/slope-protection',1],[root+'/installation',2]]) {
    const markup=withoutScripts(html(path))
    const photos=tags(markup,'img').filter(t=>/^\/images\/(geocell-field\/|case-)/.test(attr(t,'src')))
    assert.equal(photos.length,count,path)
    assert.equal(tags(markup,'figcaption').filter(t=>attr(t,'itemprop')==='caption').length,count,path)
    for (const photo of photos) {
      assert.ok(attr(photo,'alt').length>35)
      assert.equal(attr(photo,'loading'),'lazy')
      assert.equal(Number(attr(photo,'width'))/Number(attr(photo,'height')),4/3)
      assert.ok(markup.includes('>'+attr(photo,'alt')+'</figcaption>'))
      const src=attr(photo,'src')
      const candidates=attr(photo,'srcset') || src
      for (const variant of candidates.split(',')) {
        const file=variant.trim().split(' ')[0]
        const bytes=readFileSync('out'+file)
        assert.ok(bytes.length>0 && bytes.length <= (file.endsWith('-480.webp') ? 80000 : 245000))
        if (file.includes('geocell-field/')) {
          for(const key of ['EXIF','XMP ']) assert.equal(bytes.includes(key),false)
        }
      }
    }
  }
})

test('US procurement resources and blank comparison worksheet are accessible in static output', () => {
  const root = '/products/geocell'
  const specs = withoutScripts(html(root + '/specifications'))
  for (const term of ['submittal-status', 'Public reference', 'Check by configuration', 'Coverage unconfirmed', 'Project review required']) assert.ok(specs.includes(term), term)
  const main = withoutScripts(html(root))
  assert.match(main, /delivered geocell prices per square yard/)
  assert.ok(hrefs(main).includes(root + '/road-base#road-takeoff'))
  const road = withoutScripts(html(root + '/road-base'))
  assert.match(road, /id="road-takeoff"/)
  assert.match(road, /id="bid-sy"/)
  assert.ok(hrefs(road).includes(root + '/specifications#submittal-status'))
  const sheet = '/downloads/geocell-bid-comparison.csv'
  for (const page of [main, html(root + '/slope-protection')]) assert.ok(hrefs(page).includes(sheet))
  const rows = readFileSync('out' + sheet, 'utf8').trimEnd().split(/\r?\n/).map(row => row.split(','))
  assert.equal(rows[0].length, 8)
  assert.ok(rows.slice(1).every(row => row.length === 8 && row[3] === '' && row[5] === '' && row[6] === ''))
  for (const line of ['Panels', 'Anchors', 'Freight', 'Validity', 'Unit cost']) assert.ok(rows.some(row => row[1] === line))
})

test('bulk buying and delivered cost routes are visible before hydration',()=>{
  const main=withoutScripts(html('/products/geocell'))
  const cost=withoutScripts(html('/products/geocell/cost'))
  assert.match(main,/id="bulk-orders"/)
  assert.match(main,/trial order/)
  assert.match(main,/origin restrictions/)
  for(const intent of ['project-bid','distributor']) assert.ok(hrefs(main).includes('/contact?product=geocell&intent='+intent))
  assert.match(cost,/Geocell vs. gravel cost calculator/)
  assert.ok(hrefs(cost).includes('/contact?product=geocell&intent=delivered-cost'))
  assert.ok(hrefs(cost).includes('#compare-costs'))
  for (const slug of ['cost','specifications','road-base']) assert.ok(hrefs(html('/products/geocell/'+slug)).includes('/products/geocell#bulk-orders'))
})

test('cost evidence is crawlable and distinguishes US purchasing and engineering assumptions',()=>{
  const content=withoutScripts(html('/products/geocell/cost'))
  for (const term of ['AGT-GS100','$2,474.80','$5,444.56','37.5%','931 yd²','27,875 ft²','$5,575','561-2','62P01','$3,257','per cubic yard']) assert.ok(content.includes(term),term)
  for (const host of ['maritimefare.com','www.5688.cn','www.agtec.com','www.homedepot.com','www.codot.gov','apps.dot.illinois.gov','www.nrcs.usda.gov','centraltexasmaterials.com','atlas-recycling.com','www.terrabaymaterials.com','www.vanderlinderecycling.com']) {
    assert.ok(hrefs(content).some(h=>h.startsWith('https://'+host+'/')),host)
  }
})

test('freight snapshots carry a sample date per port and a separate validity warning',()=>{
  const htmlText=withoutScripts(html('/products/geocell/cost'))
  assert.ok(hrefs(htmlText).includes('#ocean-freight'))
  assert.match(htmlText,/Historical rates for budgeting only/)
  assert.match(htmlText,/quote expiry before booking/)
  assert.match(htmlText,/December 1–31, 2026 only/)
  const table=htmlText.match(/<table[^>]*aria-describedby="freight-validity"[\s\S]*?<\/table>/)?.[0] || ''
  for(const [port,day,amount] of [['los-angeles','24','$5,575'],['new-york','25','$7,150'],['savannah','25','$7,500'],['houston','17','$9,455']]){
    const row=table.split('</tr>').find(line=>line.includes('qingdao-to-'+port+'"'))
    assert.ok(row?.includes('2026-12-'+day) && row.includes(amount),port)
  }
})


test('source notes are linkable, visible before hydration and dated consistently', () => {
  const map = readFileSync('out/sitemap.xml', 'utf8')
  const items = map.split('<url>').slice(1).map(entry => entry.split('</url>')[0])
  for (const [path, scope] of [
    ['/products/geocell', /material and weld properties/],
    ['/products/geocell/specifications', /tensile yield in MPa/],
    ['/products/geocell/calculator', /Round up once/],
    ['/products/concrete-blanket', /uncoated and have no membrane/],
    ['/cases', /visible features/],
  ]) {
    const raw = html(path)
    const visible = withoutScripts(raw)
    const url = base + path + '#reference'
    assert.equal((visible.match(/ id="reference"/g) || []).length, 1)
    const data = [...raw.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/gi)]
      .map(m => JSON.parse(m[1])).filter(d => d['@type'] === 'WebPageElement')
    assert.equal(data.length, 1)
    // Main-content extractors can discard an aside even when its text is visible.
    const section = visible.match(/<section\b[^>]*\bid="reference"[^>]*>([\s\S]*?)<\/section>/)?.[1]
    assert.ok(section, path + ' must keep its technical reference in a section')
    assert.match(section, /id="reference-heading"/)
    assert.match(section, /<strong>Source<\/strong>/)
    const [note] = data
    assert.equal(note.url, url)
    assert.ok(hrefs(raw).includes(url))
    assert.match(note.description, scope)
    assert.ok(section.includes(note.description))
    assert.ok(section.includes(note.dateModified))
    assert.ok(items.find(x => x.includes('<loc>' + base + path + '</loc>'))?.includes('<lastmod>' + note.dateModified))
    assert.doesNotMatch(visible, /Type A\s*50|Heilongjiang|Highway Embankment Protection|Mine Haul Road Construction/i)
  }
  assert.match(withoutScripts(html('/products/concrete-blanket')), /TDS Issue 1\.3/)
  assert.match(withoutScripts(html('/cases')), /do not verify a project location/)
})

test('PCA grade references preserve all values without assigning a splitting configuration', () => {
  const root = '/products/geocell'
  const product = withoutScripts(html(root))
  for (const path of [root, root + '/specifications']) {
    const raw = html(path)
    assert.doesNotMatch(raw, /double-pull (?:weld )?peel|two weld peel tests/i)
    const visible = withoutScripts(raw)
    assert.match(visible, /ISO 13426-1:2019/)
    assert.match(visible, /peeling/i)
    assert.match(visible, /splitting/i)
    assert.match(visible, /unverified for C1 or C2/)
    assert.match(visible, /dateTime="2026-12-26"/i)
  }
  const grades = product.split('aria-label="PCA grade comparison"')[1].split('</table>')[0]
  const rows = [...grades.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/g)]
  assert.deepEqual(rows.slice(1).map(r => r[1].replace(/<[^>]+>/g, ' ').trim().split(/\s+/)), [
    ['Type','A','20','≥10','≥23'], ['Type','B','22','≥14','≥28'],
    ['Type','C','23','≥15.5','≥31'], ['Type','D','24','≥16.5','≥33'],
  ])
  assert.match(rows[0][1], /Single-pull peel/)
  assert.match(rows[0][1], /Double-pull/)
})
