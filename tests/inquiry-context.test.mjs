import assert from 'node:assert/strict'
import test from 'node:test'
import { getInquiryContext, inquiryMessageHelp } from '../src/lib/inquiryContext.ts'

test('application-specific links preselect only an allowlisted product and application', () => {
  assert.deepEqual(getInquiryContext('?product=geocell&application=Slope+Protection'), { projectType: 'PCA Geocell', application: 'Slope Protection' })
  assert.deepEqual(getInquiryContext('?product=geocell&application=Road+Subgrade'), { projectType: 'PCA Geocell', application: 'Road Subgrade' })
  assert.deepEqual(getInquiryContext('?product=concrete-blanket&application=Channel+Lining'), { projectType: 'Concrete Blanket (GCCM)', application: 'Channel Lining' })
  assert.deepEqual(getInquiryContext('?product=concrete-blanket&application=Road+Subgrade'), { projectType: 'Concrete Blanket (GCCM)' })
  assert.deepEqual(getInquiryContext('?product=invalid&application=Road+Subgrade'), {})
  assert.deepEqual(getInquiryContext('?product=geocell&application=%3Cscript%3E&message=untrusted'), { projectType: 'PCA Geocell' })
})

test('preserves the Geocell project brief and does not accept partial or arbitrary load and soil data', () => {
  assert.deepEqual(getInquiryContext('?product=geocell&application=Slope+Protection&load=Heavy&soil=Soft'), {
    projectType: 'PCA Geocell',
    application: 'Slope Protection',
    message: 'PCA geocell project inquiry\nApplication: Slope Protection\nExpected load: Heavy\nSoil: Soft',
  })
  assert.deepEqual(getInquiryContext('?product=geocell&application=Slope+Protection&load=Heavy&soil=invalid'), {
    projectType: 'PCA Geocell', application: 'Slope Protection',
  })
})

test('technical document intent is explicit and product guidance is relevant', () => {
  assert.match(getInquiryContext('?product=geocell&intent=documents').message, /PCA Geocell technical document request/)
  assert.deepEqual(getInquiryContext('?product=concrete-blanket&intent=documents'), { projectType: 'Concrete Blanket (GCCM)' })
  assert.match(inquiryMessageHelp('PCA Geocell'), /weld spacing/)
  assert.match(inquiryMessageHelp('Concrete Blanket (GCCM)'), /thickness/)
  assert.match(inquiryMessageHelp('Not sure yet'), /estimated quantity/)
})

test('only Geocell A–D grades prefill a quote, technical requests take priority', () => {
  for (const grade of ['A','B','C','D']) {
    assert.ok(getInquiryContext('?product=geocell&grade='+grade).message.includes('Type '+grade+'.'))
  }
  for (const invalid of ['Z', 'A+Test', 'a', '%3Cscript%3E']) {
    assert.equal(getInquiryContext('?product=geocell&grade='+invalid).message, undefined)
  }
  assert.equal(getInquiryContext('?product=concrete-blanket&grade=A').message, undefined)
  assert.match(getInquiryContext('?product=geocell&grade=A&intent=documents').message, /technical document/)
})

import { estimatePanels, estimateMessage } from '../src/lib/geocellEstimate.ts'

test('estimate whole panels with exact hundredths, no automatic waste or price assumptions', () => {
  assert.deepEqual(estimatePanels('1000','48','12.20'),{count:21,area:1000,coverage:48,supplied:1008,subtotal:256.2})
  assert.equal(estimatePanels('0.14','0.01').count,14)
  assert.equal(estimatePanels('10000','240').count,42)
  assert.equal(estimatePanels('1','4').subtotal,null)
  for(const raw of ['0','-1','1e4','1,000','1.033','Infinity','invalid','123456789']) {
    assert.equal(estimatePanels(raw,'10'), null)
    assert.equal(estimatePanels('10',raw), null)
    assert.equal(estimatePanels('10','10',raw), null)
  }
  assert.equal(estimatePanels('99999999','0.01','99999999'),null)
  assert.match(estimateMessage('#takeoff-m-1000-48'),/1000 m²[\s\S]*21 \(area only\)/)
  assert.match(estimateMessage('#takeoff-ft-10000-240'),/10000 ft²[\s\S]*42 \(area only\)/)
  for(const bad of ['#takeoff-ft-1-0','#takeoff-ft-2-3-extra','#takeoff-m-..-1','#takeoff-invalid-4-2']) assert.equal(estimateMessage(bad),'')
})

import { projectInquiry, projectHash, projectEstimate } from '../src/lib/geocellEstimate.ts'

test('drawing takeoff uses true slope length and only rounds after summing sections', () => {
  const face={length:'4',width:'20',rise:'3'}
  const result=projectEstimate('rise','m',[face])
  assert.deepEqual(result,{area:100,metric:100,count:2,small:true})
  assert.equal(projectEstimate('face','m',[face]).area,80)
  assert.equal(projectEstimate('area','ft',[{length:'1000'}]).metric,92.90304)
  assert.equal(projectEstimate('road','m',[{length:'5.2',width:'11.2'}]).count,1)
  assert.equal(projectEstimate('road','m',[{length:'5.2',width:'11.21'}]).count,2)
  assert.equal(projectEstimate('road','m',[{length:'4',width:'6'},{length:'4',width:'6'}]).count,1)
  const draft=projectInquiry(projectHash('rise','m',[face],3,2))
  assert.equal(draft.application,'Slope Protection')
  assert.match(draft.message,/100 m²[\s\S]*Surface erosion[\s\S]*consolidate/)
  assert.doesNotMatch(draft.message,/58.24|\$/)
  for(const f of ['#measure-face-m-0-1-4x0','#measure-road-ft-9-0-4x2','#measure-rise-ft-1-1-2x2','#measure-face-m-0-0-2x2x3','#measure-area-m-0-0-1e4','#measure-__proto__-ft-0-0-2x2','#measure-area-ft-0-1-'+Array(11).fill('2').join('-')]) assert.equal(projectInquiry(f),null)
})

test('field examples prefill only the matching geocell request', () => {
  for (const [field, application, phrase] of [
    ['face','Retaining Wall','layered geocell face'],
    ['edge','Slope Protection','waterline'],
    ['bend','Channel Lining','channel bend'],
    ['packing',undefined,'packed dimensions'],
  ]) {
    const q=getInquiryContext('?product=geocell&field='+field)
    assert.equal(q.application, application)
    assert.ok(q.message.includes(phrase))
    assert.equal(getInquiryContext('?product=concrete-blanket&field='+field).message, undefined)
  }
  assert.equal(getInquiryContext('?product=geocell&field=__proto__').message, undefined)
  assert.equal(getInquiryContext('?product=geocell&field=bend&application=Road+Subgrade').message, undefined)
  assert.match(getInquiryContext('?product=geocell&intent=documents&field=packing').message,/technical document/)
})

test('bid areas in SY agree with lane plus two turnouts and reject mixed dimension units', () => {
  const bid = projectEstimate('area','yd',[{length:'800'}])
  const road = projectEstimate('road','ft',[{length:'500',width:'12'},{length:'60',width:'10'},{length:'60',width:'10'}])
  assert.equal(road.area,7200)
  assert.equal(bid.metric,road.metric)
  assert.equal(bid.count,12)
  assert.equal(bid.small,false)
  assert.equal(projectEstimate('area','yd',[{length:'100'}]).small,true)
  assert.match(projectInquiry('#measure-area-yd-0-0-800').message,/800 yd²/)
  for(const bad of ['#measure-road-yd-0-0-20x30','#measure-face-yd-0-0-30x20','#measure-area-sy-0-0-2']) assert.equal(projectInquiry(bad),null)
})

import { budgetExamples, compareBudget, emptyBudget } from '../src/lib/geocellBudget.ts'

test('project, distributor and delivered cost links use distinct editable requests', () => {
  for(const [intent, phrase] of [['project-bid','project bid'],['distributor','trial order'],['delivered-cost','delivered panel costs']]) {
    const search='&intent='+intent+'&price=4624&message=untrusted'
    const draft=getInquiryContext('?product=geocell'+search)
    assert.equal(draft.projectType,'PCA Geocell')
    assert.ok(draft.message.includes(phrase))
    assert.doesNotMatch(draft.message,/4624|untrusted/)
    assert.equal(getInquiryContext('?product=concrete-blanket'+search).message,undefined)
  }
})

test('road budgets match all three published subtotals and freight can reverse the result',()=>{
  const rows=['retail','separate','shared'].map(id=>compareBudget(budgetExamples.find(item=>item.id===id).values))
  assert.deepEqual(rows.map(r=>r.withGeocell),[1932813,1762400,1582400])
  assert.ok(rows.every(r=>r.conventional===1600000 && r.panelLimit===480000))
  const shared=budgetExamples.find(item=>item.id==='shared').values
  assert.equal(rows[2].difference,-17600)
  assert.equal(rows[2].shippingLimit,177600)
  assert.equal(compareBudget({...shared,shipping:'1,776'}).difference,0)
  assert.equal(compareBudget({...shared,shipping:'1800'}).difference,2400)
  assert.equal(compareBudget({...shared,confined:'400'}).panelLimit,-120000)
  assert.equal(compareBudget({...shared,baseline:'0.50',rate:'0.01'}).conventional,1)
  assert.equal(compareBudget(emptyBudget),null)
  for(const bad of ['','-1','NaN','1e5','1,0','1.111','10000001']) assert.equal(compareBudget({...shared,work:bad}),null)
})

test('equal tons and the two Texas trucking bills change the comparison',()=>{
  const tx=budgetExamples.find(i=>i.id==='texas').values
  const equal=budgetExamples.find(i=>i.id==='equal').values
  assert.equal(compareBudget(equal).difference,582400)
  const r=compareBudget(tx)
  assert.equal(r.conventional,(400*24+20*119)*100)
  assert.equal(r.withGeocell,(250*24+12*119+95+4624+1200)*100)
  assert.equal(r.panelLimit,325700)
  assert.equal(r.difference,136700)
  for (const v of ['', '1.001', '-50']) assert.equal(compareBudget({...tx,cellHaul:v}),null)
  assert.equal(compareBudget({...tx,baseHaul:'0',cellHaul:'0'}).difference,222400)
})

test('road bid quantities keep the original SY and carry only validated numbers', () => {
  const request = projectInquiry('#road-bid-1,234.56')
  assert.equal(request.application, 'Road Subgrade')
  assert.match(request.message, /1234\.56 SY \(11111\.04 ft²\)/)
  assert.match(projectInquiry('#road-bid-0.01').message, /0\.09 ft²/)
  assert.match(projectInquiry('#road-bid-400').message, /400 SY \(3600 ft²\)/)
  for (const value of ['', '0', '1,2', '1.001', '-50', '1e3', '3.0a', '99999999.99', '400&message=private', '400#more']) {
    assert.equal(projectInquiry('#road-bid-' + value), null, value)
  }
})
