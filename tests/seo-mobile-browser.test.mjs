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
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json','.txt':'text/plain','.woff2':'font/woff2','.woff':'font/woff','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.svg':'image/svg+xml','.ico':'image/x-icon'}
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
} finally {
  socket?.close()
  chrome.kill('SIGTERM')
  await Promise.race([once(chrome,'exit').catch(()=>{}),pause(2000)])
  await new Promise(r=>server.close(r))
  rmSync(temp,{recursive:true,force:true,maxRetries:3})
}
