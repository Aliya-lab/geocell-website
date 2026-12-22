import { chromium } from 'playwright'
import { createServer } from 'node:http'
import { readFile, stat, mkdir } from 'node:fs/promises'
import { extname, join, resolve } from 'node:path'
import assert from 'node:assert/strict'
const root=resolve('out')
const mime={'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json','.txt':'text/plain','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.ico':'image/x-icon'}
const server=createServer(async(req,res)=>{
  try {
    const p=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    let f=resolve(root,'.'+p)
    if(!f.startsWith(root+'/')&&f!==root) throw Error()
    if(p==='/') f=join(root,'index.html')
    else if(!extname(f)) {try{if(!(await stat(f)).isFile()) f+= '.html'}catch{f+='.html'}}
    const body=await readFile(f)
    res.writeHead(200,{'Content-Type':mime[extname(f)]||'application/octet-stream'})
    res.end(body)
  }catch{res.writeHead(404);res.end('Not found')}
})
await new Promise(r=>server.listen(4173,'127.0.0.1',r))
const base='http://127.0.0.1:4173'
await mkdir('mobile-evidence',{recursive:true})
const browser=await chromium.launch()
let failures=[]
const pages=['/','/products','/products/geocell','/products/concrete-blanket','/contact','/about','/support','/cases','/privacy']
for (const width of [360,390,768,1366]) {
  const context=await browser.newContext({viewport:{width,height:844},deviceScaleFactor:2,isMobile:width<1000,hasTouch:width<1000})
  const page=await context.newPage()
  let formPayloads=[]
  let mode='ok'
  await context.route('https://formspree.io/**',async route=>{
    const req=route.request()
    if(req.method()==='POST')formPayloads.push(req.postDataJSON())
    await route.fulfill({status:req.method()==='OPTIONS'?204:mode==='ok'?200:422,contentType:'application/json',headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type, accept'},body:req.method()==='OPTIONS'?undefined:JSON.stringify({ok:mode==='ok'})})
  })
  await context.route(/https?:\/\/(?!127\.0\.0\.1:4173\/|formspree\.io\/)/,route=>route.abort())
  const test=async(name,fn)=>{try{await fn();console.log('PASS',width,name)}catch(e){failures.push([width,name,e.message]);console.error('FAIL',width,name,e.message);await page.screenshot({path:'mobile-evidence/fail-'+width+'-'+name.replace(/[^a-z0-9]/gi,'_')+'.png'}).catch(()=>{})}}
  const go=async p=>{await page.goto(base+p,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready)}
  for(const path of pages) await test('layout '+path,async()=>{
    await go(path)
    const m=await page.evaluate(()=>({viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,inner:innerWidth,heading:document.querySelector('main h1')?.textContent?.trim(),broken:[...document.querySelectorAll('main img')].filter(x=>x.complete&&!x.naturalWidth).length,fonts:document.fonts.check('16px Inter')}))
    console.log('METRIC',width,path,JSON.stringify(m))
    assert.equal(m.viewport,width)
    assert.ok(m.heading)
    assert.ok(await page.title())
    assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://www.sylvageo.com'+(path==='/'?'':path))
    assert.equal(await page.evaluate(()=>typeof window.gtag),'undefined')
    assert.ok(m.scroll<=width+2,'document overflow: '+m.scroll+' > '+width)
    assert.equal(m.broken,0)
    assert.equal(m.fonts,true)
    if(['/','/products','/contact','/products/concrete-blanket'].includes(path))await page.screenshot({path:'mobile-evidence/'+width+(path==='/'?'_home':path.replaceAll('/','_'))+'.png'})
  })
  for(const [label,expected,application] of [['Request a geocell quote','PCA Geocell','Road Subgrade'],['Request a Concrete Blanket quote','Concrete Blanket (GCCM)','Channel Lining']]){
    await test(label,async()=>{
      await go('/products')
      await page.getByRole('link',{name:label,exact:true}).click()
      await page.waitForURL(/\/contact\?product=/)
      const select=page.getByRole('combobox',{name:'Product *',exact:true})
      await page.waitForFunction((v)=>document.querySelector('#projectType')?.value===v,expected)
      await page.getByRole('combobox',{name:'Application (optional)'}).selectOption({label:application})
      assert.equal(await select.inputValue(),expected)
      const fields=await page.evaluate(()=>[...document.querySelectorAll('main input:not([type=hidden]), main select, main textarea')].map(x=>({id:x.id,width:x.getBoundingClientRect().width,font:parseFloat(getComputedStyle(x).fontSize)})))
      assert.ok(fields.every(f=>f.width>100&&f.font>=16))
      const count=formPayloads.length
      await page.getByRole('button',{name:'Submit Inquiry'}).click()
      await page.getByText('Company name is required',{exact:true}).waitFor()
      assert.equal(formPayloads.length,count)
      await page.getByLabel('Company Name *',{exact:true}).fill('Offline QA')
      await page.getByLabel('Your Name *',{exact:true}).fill('QA')
      await page.getByLabel('Email *',{exact:true}).fill('mock@example.invalid')
      mode='failed'
      await page.getByRole('button',{name:'Submit Inquiry'}).click()
      await page.getByRole('alert').filter({hasText:"We couldn't send your inquiry"}).waitFor()
      mode='ok'
      await page.getByRole('button',{name:'Submit Inquiry'}).click()
      await page.getByText('Message Sent',{exact:true}).waitFor()
      assert.equal(formPayloads.length,count+2)
      assert.equal(formPayloads.at(-1).projectType,expected)
      assert.equal(formPayloads.at(-1).application,application)
      assert.equal(await page.evaluate(()=>typeof window.gtag),'undefined')
    })
  }
  if(width<768) await test('mobile menu',async()=>{
    await go('/')
    await page.getByRole('button',{name:'Open menu'}).click()
    await page.getByRole('button',{name:'Close menu'}).waitFor()
    await page.getByRole('link',{name:'Concrete Blanket (GCCM)',exact:true}).filter({visible:true}).first().click()
    await page.waitForURL(/\/products\/concrete-blanket$/)
    await page.getByRole('button',{name:'Open menu'}).waitFor()
    assert.equal(await page.getByRole('button',{name:'Close menu'}).count(),0)
  })
  await context.close()
}
await browser.close()
server.close()
console.log('FAILURES',JSON.stringify(failures))
assert.equal(failures.length,0)
