// Only URL enum values and locally authored copy may prefill an inquiry.
export const projectTypes = ['PCA Geocell', 'Concrete Blanket (GCCM)', 'Other', 'Not sure yet']
export const applications = [
  'Slope Protection', 'Road Subgrade', 'Channel Lining', 'Retaining Wall', 'Mining Application', 'Other',
]

type InquiryContext = { projectType?: string; application?: string; message?: string }

export function getInquiryContext(search: string): InquiryContext {
  const params = new URLSearchParams(search)
  const product = params.get('product')
  if (product !== 'geocell' && product !== 'concrete-blanket') return {}
  const context: InquiryContext = { projectType: product === 'geocell' ? 'PCA Geocell' : 'Concrete Blanket (GCCM)' }
  const application = params.get('application') ?? ''
  const allowedApplications = product === 'geocell' ? applications : ['Slope Protection', 'Channel Lining', 'Other']
  if (allowedApplications.includes(application)) context.application = application

  // Preserve the existing project brief's complete, allowlisted Geocell payload.
  if (product === 'geocell') {
    const grade = params.get('grade') ?? ''
    const load = params.get('load') ?? ''
    const soil = params.get('soil') ?? ''
    if (context.application && ['Light', 'Medium', 'Heavy', 'Unknown'].includes(load) &&
        ['Firm', 'Medium', 'Soft', 'Unknown'].includes(soil)) {
      context.message = ['PCA geocell project inquiry', 'Application: ' + context.application, 'Expected load: ' + load, 'Soil: ' + soil].join('\n')
    } else if (params.get('intent') === 'documents') {
      context.message = 'PCA Geocell technical document request. Please specify the required documents or test methods:'
    } else if (['A', 'B', 'C', 'D'].includes(grade)) {
      context.message = 'Please quote PCA Geocell Type ' + grade + '. Please confirm the available cell heights and weld spacings for this grade.'
    }
  }
  return context
}

export function inquiryMessageHelp(projectType: string): string {
  if (projectType === 'PCA Geocell') {
    return 'If known, include estimated area, cell height, weld spacing, required grade or test methods, delivery destination and required date.'
  }
  if (projectType === 'Concrete Blanket (GCCM)') {
    return 'If known, include estimated coverage, specified thickness, roll size, delivery destination and required date. Mention any separate membrane or fixing requirements.'
  }
  return 'If known, include the size or thickness, estimated quantity, destination and required date.'
}
