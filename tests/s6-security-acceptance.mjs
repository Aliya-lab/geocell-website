import { chromium } from 'playwright'
import { createServer } from 'node:http'
import { readFile, stat, mkdir } from 'node:fs/promises'
import { extname, join, resolve } from 'node:path'
import assert from 'node:assert/strict'
const root=resolve('out')
const headers=Object.fromEntries(JSON.parse(await readFile('vercel.json','utf8')).headers[0].headers.map(x=>[x.key,x.value]))
const mime={'.html':'text/html','.css':'text/css','.js':'application/javascript','.json':'application/json','.txt':'text/plain','.svg':'image/svg+xml','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.ico':'image/x-icon'}
const server=createServer(async(req,res)=>{
  try {
    const p=decodeURIComponent(new URL(req.url,'http://localhost').pathname)
    let f=resolve(root,'.'+p)
    if(!f.startsWith(root+'/')&&f!==root) throw Error()
    if(p==='/') f=join(root,'index.html')
    else if(!extname(f)) {try{if(!(await stat(f)).isFile()) f+= '.html'}catch{f+='.html'}}
    const body=await readFile(f)
    res.writeHead(200,{...headers,'Content-Type':mime[extname(f)]||'application/octet-stream'})
    res.end(body)
  }catch{res.writeHead(404);res.end('Not found')}
})
await new Promise(r=>server.listen(4173,'127.0.0.1',r))
const base='http://127.0.0.1:4173'

const browser=await chromium.launch()
const paths=['/','/products','/products/geocell','/products/concrete-blanket','/contact','/about','/support','/cases','/privacy']
const live=process.argv.includes('--production')
await mkdir('s6-evidence',{recursive:true})
const openPage=async(p,url)=>{await p.goto(url,{waitUntil:'load',timeout:45000});await p.evaluate(()=>document.fonts.ready)}
const choice=(p,name)=>p.getByRole('button',{name,exact:true})
const fillInquiry=async(p)=>{
 await p.getByLabel('Company Name *',{exact:true}).fill('Offline QA')
 await p.getByLabel('Your Name *',{exact:true}).fill('QA')
 await p.getByLabel('Email *',{exact:true}).fill('mock@example.invalid')
}
const redirects=JSON.parse(await readFile('vercel.json','utf8')).redirects
assert.equal(redirects.length,4)
assert.ok(redirects.every(r=>r.destination==='/products/geocell#downloads'&&r.permanent===false))
console.log('PASS S1 four legacy PDF temporary redirects in deployment config')
const checkBrief=async(p,origin)=>{
 await openPage(p,origin+'/cases')
 assert.ok((await p.locator('main').innerText()).includes('do not represent completed SylvaGeo projects'))
 await p.getByRole('link',{name:/Prepare a geocell inquiry/}).click()
 await p.waitForURL(/\/support#project-brief/)
 await p.getByLabel('Application',{exact:true}).selectOption('Road Subgrade')
 await p.getByLabel('Expected load',{exact:true}).selectOption('Heavy')
 await p.getByLabel('Soil condition',{exact:true}).selectOption('Soft')
 await p.getByRole('link',{name:'Review inquiry'}).click()
 await p.waitForURL(/\/contact\?product=geocell/)
 await p.waitForFunction(()=>document.querySelector('#projectType')?.value==='PCA Geocell')
 assert.equal(await p.locator('#application').inputValue(),'Road Subgrade')
 const message=await p.locator('#message').inputValue()
 assert.ok(message.includes('Soil: Soft'))
 assert.ok(message.includes('Expected load: Heavy'))
 await p.locator('#message').fill(message+'\nEditable buyer note')
 assert.ok((await p.locator('#message').inputValue()).endsWith('Editable buyer note'))
 console.log('PASS S1 cases disclaimer and allowed application/load/soil prefill/editable inquiry')
}
try {
if(!live){
 for(const width of [360,390,768,1366]){
  const context=await browser.newContext({viewport:{width,height:844},isMobile:width<1000,hasTouch:width<1000})
  let external=0
  await context.route('**/*',r=>{if(r.request().url().startsWith(base+'/'))return r.continue();external++;return r.abort()})
  const p=await context.newPage();p.setDefaultTimeout(12000)
  await openPage(p,base+'/')
  await choice(p,'Reject analytics').waitFor()
  assert.equal(await p.evaluate(()=>typeof window.gtag),'undefined')
  if(width===390)await p.screenshot({path:'s6-evidence/consent-390.png'})
  await choice(p,'Reject analytics').click()
  for(const path of paths){
    await openPage(p,base+path)
    const m=await p.evaluate(()=>({width:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,heading:document.querySelector('main h1')?.textContent?.trim(),broken:[...document.querySelectorAll('main img')].filter(x=>x.complete&&!x.naturalWidth).length,fonts:[...document.fonts].filter(f=>f.status==='loaded').length,tag:typeof window.gtag,canonical:document.querySelector('link[rel=canonical]')?.href}))
    assert.equal(m.width,width);assert.ok(m.scroll<=width+2);assert.ok(m.heading);assert.equal(m.broken,0);assert.ok(m.fonts>0);assert.equal(m.tag,'undefined');assert.equal(m.canonical,'https://www.sylvageo.com'+path)
    console.log('PASS S6 preview layout',width,path)
  }
  for(const [label,product] of [['Request a geocell quote','PCA Geocell'],['Request a Concrete Blanket quote','Concrete Blanket (GCCM)']]){
    await openPage(p,base+'/products')
    await p.getByRole('link',{name:label,exact:true}).click()
    await p.waitForURL(/\/contact\?product=/)
    await p.waitForFunction(v=>document.querySelector('#projectType')?.value===v,product)
    console.log('PASS S6 preview prefill',width,label)
  }
  if(width<768){
    await openPage(p,base+'/')
    await p.getByRole('button',{name:'Open menu'}).click()
    await p.getByRole('button',{name:'Close menu'}).waitFor()
    await p.getByRole('link',{name:'Concrete Blanket (GCCM)',exact:true}).filter({visible:true}).first().click()
    await p.waitForURL(/\/products\/concrete-blanket$/)
    await p.getByRole('button',{name:'Open menu'}).waitFor()
    console.log('PASS integrated mobile menu',width)
  }
  if(width===390){
    await openPage(p,base+'/products/geocell')
    assert.equal(await p.locator('a[href$=".pdf"]').count(),0)
    const spec=await p.locator('#specifications').innerText()
    for(const val of ['20 MPa','22 MPa','23 MPa','24 MPa','≥10 kN/m','≥14 kN/m','≥15.5 kN/m','≥16.5 kN/m','≥23 kN/m','≥28 kN/m','≥31 kN/m','≥33 kN/m','245 × 210','520 × 448'])assert.ok(spec.includes(val),val)
    await p.getByLabel('Type A',{exact:true}).check()
    await p.getByLabel('Type C',{exact:true}).check()
    await p.getByRole('heading',{name:'Side-by-Side Comparison'}).waitFor()
    const font=await p.evaluate(()=>({body:getComputedStyle(document.body).fontFamily,heading:getComputedStyle(document.querySelector('main h1')).fontFamily,requests:performance.getEntriesByType('resource').filter(x=>/\.woff2(?:\?|$)/.test(x.name)).map(x=>x.name),loaded:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family)}))
    assert.ok(font.requests.length>0);assert.ok(font.loaded.length>0)
    console.log('PASS S1 specs comparison and font evidence',JSON.stringify(font))
    await checkBrief(p,base)
    await p.getByRole('button',{name:'Submit Inquiry'}).click()
    await p.getByText('Company name is required',{exact:true}).waitFor()
    await fillInquiry(p)
    assert.equal(await p.locator('#message').getAttribute('maxlength'),'3000')
    await p.getByRole('button',{name:'Submit Inquiry'}).click()
    await p.getByRole('alert').filter({hasText:'This preview does not send real inquiries.'}).waitFor()
    await p.getByRole('button',{name:'Analytics preferences',exact:true}).click()
    await choice(p,'Accept analytics').click()
    assert.equal(await p.evaluate(()=>typeof window.gtag),'undefined')
    console.log('PASS S6 preview blocks submission and analytics even on consent')
  }
  assert.equal(external,0)
  await context.close()
 }
}else {
 const canonical='https://www.sylvageo.com'
 const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const p=await context.newPage();p.setDefaultTimeout(22000)
 const payloads=[];let mode='ok',tagLoads=0,regional=0
 await context.route('**/*',r=>r.abort())
 await context.route(canonical+'/**',async r=>{
   const u=new URL(r.request().url());const response=await r.fetch({url:base+u.pathname+u.search,maxRedirects:0});await r.fulfill({response})
 })
 await context.route('https://www.googletagmanager.com/**',r=>{tagLoads++;return r.fulfill({status:200,contentType:'application/javascript',body:''})})
 await context.route('https://region1.google-analytics.com/**',r=>{regional++;return r.fulfill({status:204,headers:{'access-control-allow-origin':'*'}})})
 await context.route('https://formspree.io/**',async r=>{
   const req=r.request(); if(req.method()==='POST')payloads.push(req.postDataJSON())
   if(mode==='timeout'&&req.method()==='POST'){await new Promise(resolve=>setTimeout(resolve,18000));await r.fulfill({status:200,body:'{}'}).catch(()=>{});return}
   await r.fulfill({status:req.method()==='OPTIONS'?204:mode==='ok'?200:mode==='rate'?429:422,contentType:'application/json',headers:{'access-control-allow-origin':'*','access-control-allow-methods':'POST, OPTIONS','access-control-allow-headers':'content-type, accept'},body:req.method()==='OPTIONS'?undefined:JSON.stringify({ok:mode==='ok'})})
 })
 const events=()=>p.evaluate(()=>(window.dataLayer||[]).filter(x=>x[0]==='event').map(x=>Array.from(x)))
 const go=async path=>openPage(p,canonical+path)
 await go('/contact?product=geocell')
 await choice(p,'Reject analytics').waitFor()
 assert.equal(tagLoads,0);assert.equal(await p.evaluate(()=>typeof window.gtag),'undefined')
 await choice(p,'Reject analytics').click()
 await checkBrief(p,canonical)
 await fillInquiry(p)
 await p.getByRole('button',{name:'Submit Inquiry'}).click()
 await p.getByText('Message Sent',{exact:true}).waitFor()
 assert.equal(payloads.length,1);assert.equal(tagLoads,0);assert.deepEqual(await events(),[])
 assert.equal(payloads[0].projectType,'PCA Geocell');assert.equal(payloads[0].application,'Road Subgrade');assert.ok(payloads[0].message.includes('Soil: Soft'));assert.ok(payloads[0].message.endsWith('Editable buyer note'))
 console.log('PASS integrated S1 brief -> protected S6 mock submission; no analytics without consent')
 console.log('PASS S6 no consent no tag, rejected analytics does not block accepted inquiry')
 await go('/contact?product=geocell&application=Unexpected&load=Injected&soil=Unknown')
 await p.waitForFunction(()=>document.querySelector('#projectType')?.value==='PCA Geocell')
 assert.equal(await p.locator('#application').inputValue(),'');assert.equal(await p.locator('#message').inputValue(),'')
 console.log('PASS S1 unrecognized brief ignored')
 assert.equal(await choice(p,'Reject analytics').count(),0)
 assert.equal(tagLoads,0)
 await p.getByRole('button',{name:'Analytics preferences',exact:true}).click()
 await choice(p,'Accept analytics').click()
 await p.waitForFunction(()=>window.__sylvaAnalyticsGranted===true)
 await p.waitForFunction(()=>typeof window.gtag==='function')
 await p.waitForTimeout(300)
 assert.ok(tagLoads>=1)
 assert.equal(await p.evaluate(()=>window.dataLayer.some(x=>x[0]==='config'&&x[1]==='G-PX107W9NQP'&&x[2].allow_ad_personalization_signals===false)),true)
 await p.evaluate(()=>fetch('https://region1.google-analytics.com/g/collect',{method:'POST',mode:'no-cors',body:'offline QA'}))
 assert.ok(regional>=1)
 console.log('PASS S6 explicit consent, configured GA and regional CSP connect (intercepted)')
 const count=payloads.length
 await p.getByRole('button',{name:'Submit Inquiry'}).click()
 await p.getByText('Company name is required',{exact:true}).waitFor()
 assert.equal(payloads.length,count)
 await fillInquiry(p)
 await p.evaluate(()=>document.querySelector('input[name="_gotcha"]').value='bot')
 await p.getByRole('button',{name:'Submit Inquiry'}).click()
 await p.getByRole('alert').filter({hasText:'Please review your form'}).waitFor()
 assert.equal(payloads.length,count)
 await p.evaluate(()=>document.querySelector('input[name="_gotcha"]').value='')
 mode='failed'
 await p.getByRole('button',{name:'Submit Inquiry'}).click()
 await p.getByRole('alert').filter({hasText:"We couldn't send your inquiry"}).waitFor()
 assert.deepEqual(await events(),[])
 mode='rate'
 await p.getByRole('button',{name:'Submit Inquiry'}).click()
 await p.getByRole('alert').filter({hasText:'Too many requests'}).waitFor()
 assert.deepEqual(await events(),[])
 mode='timeout'
 await p.getByRole('button',{name:'Submit Inquiry'}).click()
 await p.getByRole('alert').filter({hasText:'Delivery could not be confirmed'}).waitFor()
 assert.equal(await p.locator('#email').inputValue(),'mock@example.invalid')
 assert.deepEqual(await events(),[])
 mode='ok'
 await p.getByRole('button',{name:'Submit Inquiry'}).click()
 await p.getByText('Message Sent',{exact:true}).waitFor()
 assert.deepEqual(await events(),[['event','generate_lead',{send_to:'G-PX107W9NQP',form_id:'project_inquiry',product_line:'geocell',page_location:canonical+'/contact'}]])
 console.log('PASS S6 inquiry validation, honeypot, 422, 429, timeout, preserved values, single accepted event')
 await go('/contact?product=concrete-blanket')
 await fillInquiry(p)
 await p.getByRole('button',{name:'Submit Inquiry'}).click()
 await p.getByText('Message Sent',{exact:true}).waitFor()
 assert.deepEqual(await events(),[['event','generate_lead',{send_to:'G-PX107W9NQP',form_id:'project_inquiry',product_line:'concrete_blanket',page_location:canonical+'/contact'}]])
 console.log('PASS S6 concrete blanket inquiry attribution')
 await go('/products/concrete-blanket')
 await p.getByRole('button',{name:/Request from technical sales: Installation Guide/}).click()
 const dialog=p.getByRole('dialog')
 await dialog.getByRole('button',{name:'Submit request'}).click()
 await dialog.getByText('Name is required',{exact:true}).waitFor()
 await dialog.getByLabel('Name',{exact:true}).fill('Offline QA')
 await dialog.getByLabel('Email',{exact:true}).fill('mock@example.invalid')
 mode='failed'
 await dialog.getByRole('button',{name:'Submit request'}).click()
 await dialog.getByText(/We couldn't send your request/).waitFor()
 assert.deepEqual(await events(),[])
 mode='ok'
 await dialog.getByRole('button',{name:'Submit request'}).click()
 await dialog.waitFor({state:'hidden'})
 assert.equal(payloads.at(-1)['Requested document'],'Installation Guide')
 assert.deepEqual(await events(),[['event','request_document',{send_to:'G-PX107W9NQP',form_id:'cb_technical_documents',product_line:'concrete_blanket',page_location:canonical+'/products/concrete-blanket'}]])
 console.log('PASS S6 technical document request success and failure attribution')
 await p.getByRole('button',{name:'Analytics preferences',exact:true}).click()
 await choice(p,'Reject analytics').click()
 assert.equal(await p.evaluate(()=>window.__sylvaAnalyticsGranted),false)
 assert.equal(await p.evaluate(()=>window['ga-disable-G-PX107W9NQP']),true)
 assert.equal(await p.evaluate(()=>window.dataLayer.filter(x=>x[0]==='consent'&&x[1]==='update').at(-1)[2].analytics_storage),'denied')
 const tagsBefore=tagLoads
 await go('/contact?product=geocell')
 assert.equal(tagLoads,tagsBefore)
 assert.equal(await p.evaluate(()=>typeof window.gtag),'undefined')
 await fillInquiry(p)
 await p.getByRole('button',{name:'Submit Inquiry'}).click()
 await p.getByText('Message Sent',{exact:true}).waitFor()
 assert.deepEqual(await events(),[])
 console.log('PASS S6 withdrawal persisted, subsequent inquiry allowed without analytics')
 const probe=canonical+'/__isolated-csp-probe'
 await context.route(probe,r=>r.fulfill({status:200,headers:{...headers,'Content-Type':'text/html'},body:'<!doctype html><script>window.__evalBlocked=false;try { new Function("return 1")() } catch(e) { window.__evalBlocked=e.name==="EvalError" }</script>'}))
 const probeResponse=await p.goto(probe)
 const csp=(await probeResponse.allHeaders())['content-security-policy']
 assert.equal(csp,headers['Content-Security-Policy'])
 assert.equal(await p.evaluate(()=>window.__evalBlocked),true)
 console.log('PASS S6 CSP unsafe-eval blocked by browser')
 await context.close()
}
}finally{await browser.close();server.close()}
