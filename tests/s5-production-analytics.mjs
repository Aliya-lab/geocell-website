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

const canonical='https://www.sylvageo.com'
const browser=await chromium.launch()
try {
const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
const page=await context.newPage()
page.setDefaultTimeout(15000)
let mode='ok'
let payloads=[]
await context.route('**/*',r=>r.abort())
await context.route(canonical+'/**',async route=>{
    const u=new URL(route.request().url())
    const response=await route.fetch({url:base+u.pathname+u.search,maxRedirects:0})
    await route.fulfill({response})
})
await context.route('https://www.googletagmanager.com/**',r=>r.fulfill({status:200,contentType:'application/javascript',body:''}))
await context.route('https://formspree.io/**',async route=>{
  const req=route.request()
  if(req.method()==='POST')payloads.push(req.postDataJSON())
  await route.fulfill({status:req.method()==='OPTIONS'?204:mode==='ok'?200:422,contentType:'application/json',headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type, accept'},body:req.method()==='OPTIONS'?undefined:JSON.stringify({ok:mode==='ok'})})
})
const getEvents=()=>page.evaluate(()=>(window.dataLayer||[]).filter(x=>x[0]==='event').map(x=>Array.from(x)))
const go=async path=>{await page.goto(canonical+path,{waitUntil:'networkidle'});await page.evaluate(()=>document.fonts.ready);assert.equal(await page.evaluate(()=>typeof window.gtag),'function')}
for(const [label,product] of [['Request a geocell quote','geocell'],['Request a Concrete Blanket quote','concrete_blanket']]){
  await go('/products')
  await page.getByRole('link',{name:label,exact:true}).click()
  await page.waitForURL(/\/contact\?product=/)
  const count=payloads.length
  await page.getByRole('button',{name:'Submit Inquiry'}).click()
  await page.getByText('Company name is required',{exact:true}).waitFor()
  assert.equal(payloads.length,count)
  assert.deepEqual(await getEvents(),[])
  await page.getByLabel('Company Name *',{exact:true}).fill('Offline QA')
  await page.getByLabel('Your Name *',{exact:true}).fill('QA')
  await page.getByLabel('Email *',{exact:true}).fill('mock@example.invalid')
  mode='failed'
  await page.getByRole('button',{name:'Submit Inquiry'}).click()
  await page.getByRole('alert').filter({hasText:"We couldn't send your inquiry"}).waitFor()
  assert.deepEqual(await getEvents(),[])
  mode='ok'
  await page.getByRole('button',{name:'Submit Inquiry'}).click()
  await page.getByText('Message Sent',{exact:true}).waitFor()
  assert.deepEqual(await getEvents(),[['event','generate_lead',{send_to:'G-PX107W9NQP',form_id:'project_inquiry',product_line:product,page_location:canonical+'/contact'}]])
  assert.equal(payloads.length,count+2)
  console.log('PASS production-like GA4',product,'invalid/failed/success, exact event parameters')
}
await go('/products/concrete-blanket')
await page.getByRole('button',{name:/Request from technical sales: Installation Guide/}).click()
const dialog=page.getByRole('dialog')
const count=payloads.length
await dialog.getByRole('button',{name:'Submit request'}).click()
await dialog.getByText('Name is required',{exact:true}).waitFor()
assert.equal(payloads.length,count)
assert.deepEqual(await getEvents(),[])
await dialog.getByLabel('Name',{exact:true}).fill('Offline QA')
await dialog.getByLabel('Email',{exact:true}).fill('mock@example.invalid')
mode='failed'
await dialog.getByRole('button',{name:'Submit request'}).click()
await dialog.getByText(/We couldn't send your request/).waitFor()
assert.deepEqual(await getEvents(),[])
mode='ok'
await dialog.getByRole('button',{name:'Submit request'}).click()
await dialog.waitFor({state:'hidden'})
assert.equal(payloads.length,count+2)
assert.deepEqual(await getEvents(),[['event','request_document',{send_to:'G-PX107W9NQP',form_id:'cb_technical_documents',product_line:'concrete_blanket',page_location:canonical+'/products/concrete-blanket'}]])
console.log('PASS production-like request_document invalid/failed/success, exact event parameters')
await context.close()
} finally {await browser.close(); server.close()}
