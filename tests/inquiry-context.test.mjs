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
