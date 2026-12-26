// Exercise the actual Next static export in a fresh Chromium session; no production calls.
import assert from 'node:assert/strict'
import { spawn } from 'node:child_process'
import { once } from 'node:events'
import { existsSync, mkdtempSync, readFileSync, statSync, rmSync, createReadStream } from 'node:fs'
import { createServer } from 'node:http'
import { join, resolve, extname, sep } from 'node:path'
import { tmpdir } from 'node:os'

const out = resolve('out')
assert.ok(existsSync(join(out, 'index.html')), 'Build the static export first')
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.txt':'text/plain','.woff2':'font/woff2','.woff':'font/woff','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.svg':'image/svg+xml','.ico':'image/x-icon'}
const server = createServer((req, res) => {
  try {
    const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname)
    let file = resolve(out, '.' + pathname)
    if (file !== out && !file.startsWith(out + sep)) { res.writeHead(403).end(); return }
    // Next export can emit both route.html and a same-name folder with segment data.
    // Serve the clean HTML URL first; do not substitute a missing folder index.
    if (!extname(file) && existsSync(file+'.html')) file += '.html'
    else if (existsSync(file) && statSync(file).isDirectory()) file = join(file,'index.html')
    if (!existsSync(file) && !extname(file)) file += '.html'
    if (!existsSync(file) || !statSync(file).isFile()) { res.writeHead(404).end(); return }
    res.writeHead(200, {'Content-Type':mime[extname(file)] || 'application/octet-stream'})
    createReadStream(file).pipe(res)
  } catch { res.writeHead(400).end() }
})
server.listen(0, '127.0.0.1')
await once(server, 'listening')
const origin = 'http://127.0.0.1:' + server.address().port
const temp = mkdtempSync(join(tmpdir(), 'sylvageo-chromium-'))
const browserPath = process.env.CHROME_BIN || ['/usr/bin/google-chrome','/usr/bin/chromium','/opt/google/chrome/chrome'].find(existsSync)
assert.ok(browserPath, 'Chromium/Chrome not installed on CI runner')
const chrome = spawn(browserPath, ['--headless=new','--no-sandbox','--disable-dev-shm-usage','--disable-background-networking','--no-first-run','--remote-debugging-port=0','--user-data-dir='+temp,'about:blank'], {stdio:'ignore'})
const pause = ms => new Promise(r=>setTimeout(r,ms))
async function until(fn, label, timeout=15000) {
  const deadline = Date.now()+timeout
  let last
  while (Date.now()<deadline) {
    try { last = await fn(); if (last) return last } catch (err) { last=err }
    await pause(100)
  }
  throw new Error(label + ': timed out (' + String(last) + ')')
}
let socket
try {
  const port = await until(()=>existsSync(join(temp,'DevToolsActivePort')) && Number(readFileSync(join(temp,'DevToolsActivePort'),'utf8').split('\n')[0]), 'Chrome DevTools ready')
  const page = await until(async()=> (await (await fetch('http://127.0.0.1:'+port+'/json/list')).json()).find(t=>t.type==='page'), 'Chrome page target')
  socket = new WebSocket(page.webSocketDebuggerUrl)
  await once(socket,'open')
  let id=0
  const pending = new Map()
  socket.addEventListener('message', e=>{
    const msg=JSON.parse(e.data)
    if (!msg.id || !pending.has(msg.id)) return
    const cb=pending.get(msg.id); pending.delete(msg.id)
    msg.error ? cb.reject(new Error(JSON.stringify(msg.error))) : cb.resolve(msg.result)
  })
  function cdp(method,params={}) {
    return new Promise((resolve,reject)=>{
      const n=++id
      pending.set(n,{resolve,reject})
      socket.send(JSON.stringify({id:n,method,params}))
      const timeout=setTimeout(()=>{if(pending.delete(n))reject(new Error(method+' timed out'))},20000)
      timeout.unref()
    })
  }
  async function evaluate(expression) {
    const r=await cdp('Runtime.evaluate',{expression,returnByValue:true,awaitPromise:true})
    if(r.exceptionDetails) throw Error(r.exceptionDetails.text)
    return r.result.value
  }
  await cdp('Page.enable')
  await cdp('Runtime.enable')
  const products=[
    {slug:'geocell',heading:'PCA Geocell for Ground Stabilization',product:'PCA Geocell',application:'Road Subgrade',query:'product=geocell&application=Road+Subgrade'},
    {slug:'concrete-blanket',heading:'Concrete Blanket',product:'Concrete Blanket (GCCM)',application:'Channel Lining',query:'product=concrete-blanket&application=Channel+Lining'},
    {slug:'geocell/road-base',heading:'Geocell for Road Base and Access Roads',product:'PCA Geocell',application:'Road Subgrade',query:'product=geocell&application=Road+Subgrade'},
    {slug:'concrete-blanket/channel-lining',heading:'GCCM for Channel and Ditch Lining',product:'Concrete Blanket (GCCM)',application:'Channel Lining',query:'product=concrete-blanket&application=Channel+Lining'},
    {slug:'geocell/slope-protection',heading:'Geocell Erosion Control and Slope Protection',product:'PCA Geocell',application:'Slope Protection',query:'product=geocell&application=Slope+Protection'},
    {slug:'geocell/specifications',heading:'Geocell Specifications and Technical Submittals',product:'PCA Geocell',application:'',query:'product=geocell&intent=documents',message:'PCA Geocell technical document request'},
  ]
  // Check the untouched viewport before any scrolling or preference choice.
  const notice = 'section[aria-label="Analytics preferences"]'
  for (const [width,height] of [[360,800],[390,844],[430,932],[1440,900]]) {
    const mobile = width < 1024
    await cdp('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile})
    await cdp('Emulation.setTouchEmulationEnabled',{enabled:mobile})
    for (const slug of ['', 'geocell','concrete-blanket']) {
      const path = slug ? '/products/'+slug : '/'
      await cdp('Page.navigate',{url:origin+path})
      await until(()=>evaluate('location.pathname === '+JSON.stringify(path)+' && document.readyState==="complete" && !!document.querySelector('+JSON.stringify(notice)+')'), 'first visit '+path)
      await evaluate('document.fonts.ready.then(()=>true)')
      const first = await evaluate(`(()=>{
        const panel = document.querySelector('${notice}')
        const area = document.querySelector('main')
        const selector = ${JSON.stringify(slug ? 'a[href^="/contact?"],a[href="#downloads"],a[href="#download-datasheet"],a[href="#specifications"]' : '.bh-switch button, .bh-slide[aria-hidden="false"] a')}
        const links = [...area.querySelectorAll(selector)].slice(0,${slug ? 3 : 4})
        const targets = links.map(a=>{
          const r = a.getBoundingClientRect()
          const hit = document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)
          return [a.getAttribute('href'),Math.round(r.bottom),r.height>=44 && r.bottom<=innerHeight+1 && a.contains(hit)]
        })
        return {targets,width:document.documentElement.scrollWidth,noticeBottom:panel.getBoundingClientRect().bottom,mainTop:area.getBoundingClientRect().top,scroll:scrollY}
      })()`)
      console.log('First visit', width,path, JSON.stringify(first))
      assert.equal(first.scroll,0)
      assert.ok(first.width<=width+1 && first.noticeBottom<=first.mainTop)
      assert.equal(first.targets.length, slug ? 3 : 4)
      assert.ok(first.targets.every(t=>t[2]), 'unobstructed first-screen actions '+path+' '+width)
      if (mobile) {
        await until(()=>evaluate(`(()=>{const menu=document.querySelector('dialog[aria-label="Main navigation"]');if(!menu.open)document.querySelector('button[aria-label="Open menu"]').click();return menu.open})()`),'open mobile menu')
      }
      const menu = mobile ? 'dialog[open] nav' : 'header nav'
      const quote = slug ? '/contact?product='+slug : '/contact'
      const spec = !slug ? '/support' : slug==='geocell' ? '/products/geocell/specifications' : '/products/concrete-blanket#specifications'
      const links = await evaluate(`Array.from(document.querySelectorAll('${menu} a'),a=>a.getAttribute("href"))`)
      assert.ok(links.includes(spec) && links.at(-1)===quote, 'contextual menu '+path)
      if (mobile && !slug) await evaluate('document.querySelector(\'button[aria-label="Close menu"]\').click()')
      if (slug) {
        await evaluate(`document.querySelector('${menu} a[href="${quote}"]').click()`)
        const product = slug==='geocell' ? 'PCA Geocell' : 'Concrete Blanket (GCCM)'
        await until(()=>evaluate('location.pathname==="/contact" && document.querySelector("#projectType")?.value==='+JSON.stringify(product)), 'header prefill '+slug)
      } else {
        await until(()=>evaluate(`(()=>{const b=document.querySelector('${notice} button');b?.click();return !b})()`),'reject analytics')
        await evaluate(`[...document.querySelectorAll('footer button')].find(b=>b.textContent.includes("Analytics preferences")).click()`)
        await until(()=>evaluate(`document.activeElement.matches('${notice}') && scrollY===0`),'reopen preferences')
        await evaluate(`document.querySelector('${notice} button:last-child').click()`)
        await until(()=>evaluate(`document.activeElement.matches('footer button') && localStorage.getItem("sylvageo-analytics-consent-v1")==="accepted"`),'return to preferences control')
        assert.equal(await evaluate('!!window.__sylvaAnalyticsGranted || !!document.querySelector(\'script[src*="googletagmanager"]\')'),false)
        await evaluate('localStorage.removeItem("sylvageo-analytics-consent-v1")')
      }
    }
  }
  console.log('PASS first view, product-aware menus, quote prefill and consent controls')

  // Exercise native pointer/touch and keyboard input for the two product banners.
  async function hitTarget(selector, width, height) {
    const rect = await evaluate(`(()=>{
      const el=document.querySelector(${JSON.stringify(selector)});
      if(!el)return null;
      const r=el.getBoundingClientRect(),x=r.x+r.width/2,y=r.y+r.height/2;
      return {x,y,left:r.left,right:r.right,bottom:r.bottom,height:r.height,hit:el.contains(document.elementFromPoint(x,y))}
    })()`)
    assert.ok(rect && rect.hit && rect.height>=44 && rect.left>=-1 && rect.right<=width+1 && rect.bottom<=height+1, selector+' visible target '+JSON.stringify(rect))
    return rect
  }
  async function tap(selector,width,height,mobile) {
    const {x,y} = await hitTarget(selector,width,height)
    if(mobile) {
      await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]})
      await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
    } else {
      await cdp('Input.dispatchMouseEvent',{type:'mousePressed',button:'left',clickCount:1,x,y})
      await cdp('Input.dispatchMouseEvent',{type:'mouseReleased',button:'left',clickCount:1,x,y})
    }
  }
  const bannerHeight = () => evaluate('document.querySelector(".bh-hero").getBoundingClientRect().height')
  const bannerImage = (part) => until(()=>evaluate(`(()=>{const i=document.querySelector('.bh-picture-active img');return i?.complete && i.naturalWidth>0 && i.currentSrc.includes(${JSON.stringify(part)})})()`),'banner image decoded '+part)
  const bannerLayout = () => evaluate(`(()=>{
    const hero = document.querySelector('.bh-hero')
    const img = hero.querySelector('.bh-picture-active img')
    const panel = hero.querySelector('.bh-slide[aria-hidden="false"]')
    const heading = panel.querySelector('h1,h2')
    const button = panel.querySelector('.bh-button')
    const rect = el => { const r=el.getBoundingClientRect();return [r.x,r.y,r.width,r.height] }
    const style = el => getComputedStyle(el)
    return {
      viewport:document.documentElement.clientWidth, hero:rect(hero), image:rect(img), titleOrigin:rect(heading).slice(0,2),
      photo:[img.naturalWidth,img.naturalHeight,style(img).objectFit], source:new URL(img.currentSrc).pathname,
      typography:[style(heading).fontFamily,style(heading).fontSize,style(heading).fontWeight,style(heading).lineHeight,style(heading).color],
      action:[style(button).fontSize,style(button).backgroundColor,style(button).color],
      overlay:getComputedStyle(hero,'::before').backgroundImage,
      unobscured:style(img).opacity==='1' && style(img).filter==='none'
    }
  })()`)
  async function bannerState(selected,other) {
    assert.equal(await evaluate(`document.querySelector('button[aria-controls="bh-${selected}"]').getAttribute('aria-pressed')`),'true')
    assert.equal(await evaluate(`document.querySelector('#bh-${selected}').inert`),false)
    assert.equal(await evaluate(`document.querySelector('#bh-${other}').inert && getComputedStyle(document.querySelector('#bh-${other}')).visibility==='hidden'`),true)
  }
  for (const [width,height] of [[360,800],[390,844],[430,932],[768,1024],[1024,900],[1440,900],[1894,960]]) {
    const mobile = width < 1024
    await cdp('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile})
    await cdp('Emulation.setTouchEmulationEnabled',{enabled:mobile})
    for (const product of ['geocell','gccm']) {
      await cdp('Page.navigate',{url:origin+'/'})
      await until(()=>evaluate('location.pathname === "/" && document.readyState==="complete" && !!document.querySelector(".bh-switch")'),'hero loaded')
      await evaluate('document.fonts.ready.then(()=>true)')
      await bannerImage('/images/banners/geocell-')
      await bannerState('geocell','gccm')
      const before = await bannerHeight()
      const original = await bannerLayout()
      assert.deepEqual(original.hero,original.image,'Geocell background fills hero')
      const selectGccm = 'button[aria-controls="bh-gccm"]'
      const selectGeo = 'button[aria-controls="bh-geocell"]'
      await tap(selectGccm,width,height,mobile)
      await bannerImage('/images/banners/gccm-')
      await bannerState('gccm','geocell')
      assert.ok(Math.abs((await bannerHeight())-before)<=1,'GCCM selection must not change hero height')
      assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'),'GCCM banner horizontal overflow')
      const placement = await bannerLayout()
      console.log('GCCM full-width background',width,JSON.stringify(placement))
      assert.ok(placement.photo[0]>0 && placement.photo[1]>0 && placement.photo[2]==='cover')
      // Chromium may reuse a larger cached candidate during viewport changes.
      // Exact sizes and transfer budgets are asserted separately with cache disabled.
      const allowed = width<=540?['mobile-480','mobile-800']:width<=960?['960','1600']:['1600']
      const channel = width<=540?['mobile-480.avif','mobile-800.avif']:width<=1200?['1200.avif']:['1920.webp']
      assert.ok(channel.some(file=>placement.source==='/images/banners/gccm-channel-'+file))
      const aspect=width<=540?3/4:1920/1084
      assert.ok(Math.abs(placement.photo[0]/placement.photo[1]-aspect)<0.005,'Preserve channel photo proportions')
      if(width>1200) assert.deepEqual(placement.photo,[1920,1084,'cover'],'Full original resolution')
      assert.ok(allowed.some(candidate=>original.source==='/images/banners/geocell-'+candidate+'.avif'))
      assert.ok(placement.unobscured && Math.abs(placement.hero[2]-placement.viewport)<=1)
      assert.deepEqual(placement.hero,placement.image,'GCCM background fills hero')
      assert.deepEqual(placement.titleOrigin,original.titleOrigin,'Both headings have the same origin')
      assert.deepEqual(placement.typography,original.typography,'Both headings use the same typography')
      assert.deepEqual(placement.action,original.action,'Both quote buttons use the same styles')
      assert.equal(placement.overlay,original.overlay,'Both banners share one overlay')
      assert.match(placement.overlay,/linear-gradient/)
      if(width>850) assert.match(placement.overlay,/rgba\(16, 35, 36, 0\)/,'Desktop right side fades to transparent')
      await hitTarget('#bh-gccm a[href="/products/concrete-blanket#specifications"]',width,height)
      await hitTarget('#bh-gccm a[href^="/contact?product=concrete-blanket"]',width,height)
      if(width===1440 && product==='gccm') {
        // Keyboard navigation advances from the switch to GCCM quote only.
        await evaluate(`document.querySelector('${selectGccm}').focus()`)
        await cdp('Input.dispatchKeyEvent',{type:'rawKeyDown',key:'Tab',code:'Tab',windowsVirtualKeyCode:9})
        await cdp('Input.dispatchKeyEvent',{type:'keyUp',key:'Tab',code:'Tab',windowsVirtualKeyCode:9})
        assert.equal(await evaluate('document.activeElement.getAttribute("href")'),'/contact?product=concrete-blanket&application=Channel+Lining')
        await pause(6500)
        await bannerState('gccm','geocell')
      }
      if(product==='geocell') {
        await tap(selectGeo,width,height,mobile)
        await bannerImage('/images/banners/geocell-')
        await bannerState('geocell','gccm')
        assert.ok(Math.abs((await bannerHeight())-before)<=1,'returning to Geocell must not change hero height')
        await hitTarget('#bh-geocell a[href="/products/geocell/specifications"]',width,height)
      }
      await tap('#bh-'+product+' a[href^="/contact?"]',width,height,mobile)
      const expected = product==='geocell'?'PCA Geocell':'Concrete Blanket (GCCM)'
      const application = product==='gccm'?'Channel Lining':''
      await until(()=>evaluate(`location.pathname==="/contact" && document.querySelector("#projectType")?.value===${JSON.stringify(expected)} && document.querySelector("#application")?.value===${JSON.stringify(application)}`),'banner quote prefill '+product)
      console.log('PASS manual banner',width+'px',product,'full-width images, unified styles, actions, stable height and quote prefill')
    }
  }
  console.log('PASS: fourteen desktop/mobile banner journeys, keyboard focus and no automatic cycling')

  // Measure cold responsive requests, background warm-up order and repeat-switch reuse.
  await cdp('Network.enable')
  await cdp('Network.setCacheDisabled',{cacheDisabled:true})
  for (const [width,height,dpr,candidate,channelFile,channelLimit] of [
    [390,844,2,'mobile-800','mobile-800.avif',125000],
    [768,1024,1,'960','1200.avif',200000],
    [1440,900,1,'1600','1920.webp',600000],
    [1551,960,2,'1600','1920.webp',600000],
  ]) {
    const mobile=width<1024
    await cdp('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:dpr,mobile})
    await cdp('Emulation.setTouchEmulationEnabled',{enabled:mobile})
    await cdp('Page.navigate',{url:origin+'/'})
    await until(()=>evaluate('location.pathname==="/" && document.readyState==="complete" && !!document.querySelector(".bh-picture-active")'),'speed check homepage')
    await bannerImage('/images/banners/geocell-')
    const downloads=await until(()=>evaluate(`(()=>{
      const all=performance.getEntriesByType('resource').filter(e=>e.name.includes('/images/banners/'))
      const a=all.find(e=>e.name.includes('/geocell-')),b=all.find(e=>e.name.includes('/gccm-'))
      const ready=document.querySelector('.bh-picture-gccm img')
      return a&&b&&ready?.complete&&ready.naturalWidth>0?{entries:all.map(e=>({path:new URL(e.name).pathname,bytes:e.encodedBodySize,start:e.startTime,end:e.responseEnd})),primaryEnd:a.responseEnd,secondaryStart:b.startTime}:null
    })()`),'responsive secondary image warmed after primary')
    console.log('Banner cold downloads',width,dpr,JSON.stringify(downloads))
    assert.equal(downloads.entries.length,2,'Only selected format/size per product requested')
    for(const name of ['geocell','gccm']) {
      const asset=downloads.entries.find(x=>x.path.includes('/'+name+'-'))
      const file=name==='gccm'?'gccm-channel-'+channelFile:'geocell-'+candidate+'.avif'
      const maxBytes=name==='gccm'?channelLimit:(width<=540?110000:200000)
      assert.equal(asset.path,'/images/banners/'+file)
      assert.ok(asset.bytes>0&&asset.bytes<=maxBytes,'Compressed asset byte budget')
    }
    assert.ok(downloads.secondaryStart>=downloads.primaryEnd-1,'Secondary transfer starts after primary finishes')
    await tap('button[aria-controls="bh-gccm"]',width,height,mobile)
    await bannerImage('/images/banners/gccm-')
    await tap('button[aria-controls="bh-geocell"]',width,height,mobile)
    await bannerImage('/images/banners/geocell-')
    assert.equal(await evaluate('performance.getEntriesByType("resource").filter(e=>e.name.includes("/images/banners/")).length'),2,'No repeated banner download when switching')
  }
  await cdp('Network.setCacheDisabled',{cacheDisabled:false})
  console.log('PASS: responsive AVIF/WebP, cold byte budgets, post-primary warmup and cached switching')


  for(const width of [360,390,430]) {
    await cdp('Emulation.setDeviceMetricsOverride',{width,height:844,deviceScaleFactor:1,mobile:true})
    await cdp('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:1})
    for(const item of products) {
      const path='/products/'+item.slug
      const check = await fetch(origin+path)
      assert.equal(check.status,200,'static server route '+path)
      assert.ok((await check.text()).includes('<h1 '),'actual static HTML '+path)
      const navigation=await cdp('Page.navigate',{url:origin+path})
      assert.ok(!navigation.errorText,'navigation: '+navigation.errorText)
      try {
        await until(()=>evaluate('location.pathname === '+JSON.stringify(path)+' && document.readyState !== "loading" && !!document.querySelector("h1")'), 'product loaded '+path)
      } catch (error) {
        console.error('Page state',await evaluate('({path:location.pathname,title:document.title,ready:document.readyState,body:document.body?.innerText.slice(0,160)})'))
        throw error
      }
      await evaluate('document.fonts.ready.then(()=>true)')
      const layout=await evaluate('(()=>{const h=document.querySelector("h1");return {viewport:innerWidth,document:document.documentElement.scrollWidth,h1:h.innerText,h1width:h.getBoundingClientRect().width,headingOverflow:h.scrollWidth>h.clientWidth+1}})()')
      assert.equal(layout.viewport,width)
      assert.ok(layout.document<=width+1, path+' horizontal overflow '+JSON.stringify(layout))
      assert.ok(layout.h1.includes(item.heading), path+' heading')
      assert.ok(!layout.headingOverflow && layout.h1width<=width+1,path+' heading overflow')
      const selector='a[href="/contact?'+item.query+'"]'
      const rect=await evaluate('(()=>{const a=document.querySelector('+JSON.stringify(selector)+');if(!a)return null;a.scrollIntoView({block:"center",behavior:"instant"});const r=a.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2,left:r.left,right:r.right,width:r.width,height:r.height}})()')
      assert.ok(rect && rect.left>=-1 && rect.right<=width+1 && rect.height>=44, path+' visible tap target '+JSON.stringify(rect))
      await cdp('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:rect.x,y:rect.y}]})
      await cdp('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
      const selected=await until(()=>evaluate('(()=>{if(location.pathname!=="/contact")return null;const p=document.querySelector("#projectType"),a=document.querySelector("#application"),m=document.querySelector("#message");return p?.value==='+JSON.stringify(item.product)+' && a?.value==='+JSON.stringify(item.application)+' && (m?.value??"").includes('+JSON.stringify(item.message??'')+') ? {product:p.value,application:a.value,message:m?.value??"",width:innerWidth,documentWidth:document.documentElement.scrollWidth} : null})()'), 'actual quote prefill '+path)
      assert.equal(selected.width,width)
      assert.ok(selected.documentWidth<=width+1,'contact horizontal overflow')
      console.log('PASS',width+'px',item.slug,JSON.stringify({layout,selected,tapHeight:rect.height}))
    }
  }
  console.log('PASS: eighteen actual Chromium mobile viewport and quote/technical-document prefill checks; no form submitted')
  for (const width of [360,390,430,1440]) {
    const mobile=width<1024, height=900
    await cdp('Emulation.setDeviceMetricsOverride',{width,height,deviceScaleFactor:1,mobile})
    await cdp('Emulation.setTouchEmulationEnabled',{enabled:mobile})
    const go = async (path,selector) => {
      await cdp('Page.navigate',{url:origin+path})
      await until(()=>evaluate('location.pathname==='+JSON.stringify(path)+' && document.readyState==="complete" && !!document.querySelector('+JSON.stringify(selector)+')'),path)
      await evaluate('document.fonts.ready.then(()=>true)')
      assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'), 'horizontal overflow '+path+' '+width)
    }
    const center = async selector => {
      await evaluate('document.querySelector('+JSON.stringify(selector)+').scrollIntoView({behavior:"instant",block:"center"})')
      await pause(120)
    }
    for(const [path,count] of [['/cases',3],['/products/geocell',4],['/products/geocell/installation',2],['/products/geocell/road-base',1],['/products/geocell/slope-protection',1]]) {
      await go(path, 'figure[itemscope] img')
      assert.equal(await evaluate('document.querySelectorAll("figure[itemscope] img").length'), count)
      await until(()=>evaluate(`(async()=>{
        const photos=Array.from(document.querySelectorAll('figure[itemscope] img'))
        for(const img of photos) {
          img.loading='eager'
          await img.decode()
          const box=img.getBoundingClientRect()
          if(img.naturalWidth<=0 || box.width<100 || box.right>innerWidth+1 || box.left<0 ||
            Math.abs(box.width/box.height-4/3)>0.01 || !img.closest('figure').querySelector('figcaption')?.innerText) return false
        }
        return true
      })()`), 'field images decode and keep proportions '+path+' '+width)
    }
    for(const [ref,phrase] of [['packing','packed dimensions'],['bend','channel bend']]) {
      const selector='a[href*="field='+ref+'"]'
      await go(ref==='packing'?'/products/geocell':'/cases',selector)
      await center(selector)
      await tap(selector,width,height,mobile)
      await until(()=>evaluate('location.pathname==="/contact" && document.querySelector("#projectType")?.value==="PCA Geocell" && document.querySelector("#message")?.value.includes('+JSON.stringify(phrase)+')'), 'field inquiry '+ref)
    }
    console.log('PASS field photos, captions and field inquiries',width)
    for (const [intent,phrase] of [['project-bid','project bid'],['distributor','trial order'],['delivered-cost','delivered panel costs']]) {
      const selector='a[href*="intent='+intent+'"]'
      if (intent==='delivered-cost') {
        await go('/products/geocell/cost','#budget-shared')
        assert.ok(await evaluate(`(()=>{
          const box=document.querySelector('#ocean-freight')
          const note=box.querySelector('#freight-validity')
          const table=box.querySelector('table')
          return box.querySelectorAll('tbody time').length===4 &&
            !!document.querySelector('#compare-costs a[href="#ocean-freight"]') &&
            note.innerText.includes('expiry date') && note.offsetHeight>0 &&
            note.getBoundingClientRect().bottom<=table.getBoundingClientRect().top &&
            table.getBoundingClientRect().right<=innerWidth+1 && box.scrollWidth<=box.clientWidth+1
        })()`),'visible historical freight notice and dated port table '+width)
        for (const [id,total] of [['equal','$5,824.00 more'],['texas','$1,367.00 more']]) {
          await center('#budget-'+id)
          await tap('#budget-'+id,width,height,mobile)
          await until(()=>evaluate('document.querySelector("#budget-result")?.innerText.includes('+JSON.stringify(total)+')'),'local freight '+id)
        }
        assert.ok(await evaluate('document.querySelector("#budget-itemized").checked && document.querySelector("#budget-baseHaul").value==="2380" && document.querySelector("#budget-cellHaul").value==="1523" && document.documentElement.scrollWidth<=innerWidth+1'))
        await center('#budget-itemized')
        await evaluate('document.querySelector("#budget-itemized").click()')
        await until(()=>evaluate('!document.querySelector("#budget-baseHaul") && !document.querySelector("#budget-result") && !document.querySelector("#budget-rate").value'), 'prevent haul double counting')
        for (const [id,total] of [['retail','$19,328.13'],['separate','$17,624.00'],['shared','$176.00 less']]) {
          await center('#budget-'+id)
          await tap('#budget-'+id,width,height,mobile)
          await until(()=>evaluate('document.querySelector("#budget-result")?.innerText.includes('+JSON.stringify(total)+')'), 'budget '+id)
        }
        await evaluate(`(()=>{const el=document.querySelector('#budget-shipping');Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,'1800');el.dispatchEvent(new Event('input',{bubbles:true}));return true})()`)
        await until(()=>evaluate('document.querySelector("#budget-result")?.innerText.includes("$24.00 more")'), 'freight reversal')
        assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth+1'), 'budget result overflow '+width)
        await center('#budget-reset')
        await tap('#budget-reset',width,height,mobile)
        await until(()=>evaluate('!document.querySelector("#budget-result") && !document.querySelector("#budget-shipping").value'), 'clear costs')
        await center('#budget-shared')
        await tap('#budget-shared',width,height,mobile)
        await until(()=>evaluate('!!document.querySelector("#budget-result")'),'reload example')
      } else {
        await go('/products/geocell',selector)
      }
      await center(selector)
      await tap(selector,width,height,mobile)
      await until(()=>evaluate('location.pathname==="/contact" && document.querySelector("#projectType")?.value==="PCA Geocell" && document.querySelector("#message")?.value.includes('+JSON.stringify(phrase)+')'), 'RFQ prefill '+intent)
      assert.equal(await evaluate('location.search+location.hash'),'?product=geocell&intent='+intent)
      assert.ok(await evaluate('!document.querySelector("#message").readOnly && !/3024|1600|4624/.test(document.querySelector("#message").value)'))
    }
    console.log('PASS project bid, distributor, cost comparisons and price-free RFQs',width)
    await go('/products/geocell/road-base','#bid-sy')
    await center('#bid-sy')
    await evaluate('document.querySelector("#bid-sy").focus()')
    await cdp('Input.insertText',{text:'1,250.50'})
    await until(()=>evaluate('document.querySelector("#bid-conversion").innerText.includes("11,254.5 ft²") && !!document.querySelector("#bid-review")'),'net SY conversion')
    assert.equal(await evaluate('document.querySelector("#bid-review").getAttribute("href")'),'/contact?product=geocell#road-bid-1250.5')
    await center('#bid-review')
    await tap('#bid-review',width,height,mobile)
    await until(()=>evaluate('location.pathname==="/contact" && document.querySelector("#application")?.value==="Road Subgrade" && document.querySelector("#message")?.value.includes("1250.5 SY (11254.5 ft²)") && !document.querySelector("#message").readOnly'),'editable road bid')
    console.log('PASS square yard road bid and editable inquiry', width)
    await go('/products/geocell','#quote-grade')
    assert.ok(await evaluate('Array.from(document.querySelectorAll("#specifications [role=region], #specifications th, #specifications td")).every(e=>e.scrollWidth<=e.clientWidth+1)'), 'full grade and geometry data visible '+width)
    await until(()=>evaluate(`(()=>{const g=document.querySelector('#quote-grade');g.value='C';g.dispatchEvent(new Event('change',{bubbles:true}));return !!document.querySelector('#specifications a[href*="grade=C"]')})()`),'grade selection')
    const gradeLink='#specifications a[href*="grade=C"]'
    await center(gradeLink)
    await tap(gradeLink,width,height,mobile)
    await until(()=>evaluate('location.pathname==="/contact" && document.querySelector("#message")?.value.includes("Type C.") && document.querySelector("#projectType")?.value==="PCA Geocell"'),'grade quote')
    for (const slug of ['cost','installation','geocell-vs-geogrid']) {
      await go('/products/geocell/'+slug,'article')
      const link='main a[href^="/contact?product=geocell"]'
      await center(link)
      await tap(link,width,height,mobile)
      await until(()=>evaluate('location.pathname==="/contact" && document.querySelector("#projectType")?.value==="PCA Geocell" && '+(slug==='cost'?'true':'document.querySelector("#message")?.value.includes("technical document")')),slug+' prefill')
    }
    await go('/products/geocell/calculator','#net-area')
    const fill = async (id,value) => {
      await evaluate('document.getElementById('+JSON.stringify(id)+').focus()')
      await cdp('Input.insertText',{text:value})
    }
    await fill('section-0-length','100')
    await fill('section-0-width','10')
    await until(()=>evaluate('document.querySelector("#project-area")?.innerText.includes("1,000 ft²")'),'drawing area')
    assert.equal(await evaluate('document.querySelector("#reference-count").innerText'),'2 panels by area')
    await center('#review-project')
    await tap('#review-project',width,height,mobile)
    await until(()=>evaluate('location.pathname==="/contact" && document.querySelector("#application")?.value==="Road Subgrade" && document.querySelector("#message")?.value.includes("1000 ft²")'),'drawing RFQ')
    await go('/products/geocell/calculator','#net-area')
    const selectUnit = async (id, value) => evaluate('(()=>{const el=document.getElementById('+JSON.stringify(id)+');el.value='+JSON.stringify(value)+';el.dispatchEvent(new Event("change",{bubbles:true}));return el.value})()')
    await selectUnit('project-shape','area')
    await until(()=>evaluate('!!document.querySelector("#drawing-unit option[value=yd]")'),'bid units')
    await selectUnit('drawing-unit','yd')
    await fill('section-0-length','800')
    await until(()=>evaluate('document.querySelector("#converted-area")?.innerText.includes("7,200 ft²") && document.querySelector("#reference-count")?.innerText==="12 panels by area"'),'bid conversion')
    await center('#review-project')
    await tap('#review-project',width,height,mobile)
    await until(()=>evaluate('location.pathname==="/contact" && document.querySelector("#message")?.value.includes("800 yd²")'),'square yard prefill')
    await go('/products/geocell/calculator','#net-area')
    await fill('net-area','1000')
    await fill('panel-area','48')
    await fill('panel-price','12.20')
    await until(()=>evaluate('document.querySelector("#material-total")?.innerText.includes("$256.20")'),'material total')
    assert.equal(await evaluate('document.querySelector("#panel-count").innerText'),'21 panels')
    await evaluate('const unitsEl=document.querySelector("#area-unit");unitsEl.value="m";unitsEl.dispatchEvent(new Event("change",{bubbles:true}))')
    await until(()=>evaluate('!document.querySelector("#review-estimate") && !document.querySelector("#net-area").value && !document.querySelector("#panel-price").value'),'unit reset')
    await fill('net-area','10000')
    await fill('panel-area','240')
    await fill('panel-price','21.25')
    await until(()=>evaluate('document.querySelector("#panel-count")?.innerText==="42 panels"'),'metric count')
    assert.equal(await evaluate('document.querySelector("#review-estimate").getAttribute("href")'),'/contact?product=geocell#takeoff-m-10000-240')
    await center('#review-estimate')
    await tap('#review-estimate',width,height,mobile)
    await until(()=>evaluate('location.pathname==="/contact" && document.querySelector("#projectType")?.value==="PCA Geocell" && document.querySelector("#message")?.value.includes("10000 m²") && document.querySelector("#message")?.value.includes("42 (area only)")'),'quantity prefill')
    assert.equal(await evaluate('document.querySelector("#message").value.includes("21.25")'),false)
    console.log('PASS Geocell grade, buyer resources, calculator and quote prefill',width)
  }
} finally {
  socket?.close()
  chrome.kill('SIGTERM')
  await Promise.race([once(chrome,'exit').catch(()=>{}),pause(2000)])
  await new Promise(r=>server.close(r))
  rmSync(temp,{recursive:true,force:true,maxRetries:3})
}
