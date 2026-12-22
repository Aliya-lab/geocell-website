import { chromium } from 'playwright'
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
const origin='https://www.sylvageo.com'
const paths=['/','/products','/products/geocell','/products/concrete-blanket','/contact','/about','/support','/cases','/privacy']
const browser=await chromium.launch()
const metrics=[]
const fontHits=new Map()
await mkdir('live-evidence',{recursive:true})
try {
  for(const width of [360,390,768,1366]){
    const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:2,isMobile:width<1000,hasTouch:width<1000})
    // Read-only production inspection: block every off-origin request, including GA4 and Formspree.
    await context.route('**/*',route=>{
      const u=new URL(route.request().url())
      return u.origin===origin&&route.request().method()==='GET' ? route.continue():route.abort()
    })
    const page=await context.newPage()
    page.on('response',r=>{if(r.url().endsWith('.woff2'))fontHits.set(r.url(),{status:r.status(),type:r.headers()['content-type']})})
    for(const path of paths){
      const response=await page.goto(origin+path,{waitUntil:'networkidle',timeout:30000})
      assert.equal(response.status(),200)
      assert.ok(!/noindex/i.test(response.headers()['x-robots-tag']||''))
      await page.evaluate(()=>document.fonts.ready)
      const m=await page.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,heading:document.querySelector('main h1')?.textContent?.trim(),bodyFont:getComputedStyle(document.body).fontFamily,h1Font:getComputedStyle(document.querySelector('main h1')).fontFamily,h1Size:getComputedStyle(document.querySelector('main h1')).fontSize,fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>({family:f.family,weight:f.weight})),broken:[...document.querySelectorAll('main img')].filter(x=>x.complete&&!x.naturalWidth).length,canonical:document.querySelector('link[rel=canonical]')?.href,ga:typeof window.gtag==='function',gaConfig:(window.dataLayer||[]).some(x=>x[0]==='config'&&x[1]==='G-PX107W9NQP')}))
      assert.equal(m.width,width)
      assert.ok(m.scroll<=width+2)
      assert.ok(m.heading)
      assert.ok(m.fonts.length>0)
      assert.ok(/inter/i.test(m.bodyFont),'Inter computed style missing: '+m.bodyFont)
      assert.equal(m.broken,0)
      assert.equal(m.canonical,origin+(path==='/'?'/':path))
      assert.ok(m.ga&&m.gaConfig)
      metrics.push({width,path,...m})
      console.log('PASS LIVE',width,path,JSON.stringify(m))
      if(width===390&&['/','/products','/contact'].includes(path))await page.screenshot({path:'live-evidence/'+(path==='/'?'home':path.slice(1))+'.png'})
    }
    for(const [label,product] of [['Request a geocell quote','PCA Geocell'],['Request a Concrete Blanket quote','Concrete Blanket (GCCM)']]){
      await page.goto(origin+'/products',{waitUntil:'networkidle'})
      await page.getByRole('link',{name:label,exact:true}).click()
      await page.waitForURL(/\/contact\?product=/)
      await page.waitForFunction(v=>document.querySelector('#projectType')?.value===v,product)
      console.log('PASS LIVE',width,label,'prefill only, no submission')
    }
    await context.close()
  }
  assert.ok(fontHits.size>=2)
  for(const [url,record] of fontHits){assert.ok([200,304].includes(record.status));console.log('FONT LIVE',url,JSON.stringify(record))}
  await writeFile('live-evidence/metrics.json',JSON.stringify({metrics,fontHits:[...fontHits]},null,2))
} finally {await browser.close()}
