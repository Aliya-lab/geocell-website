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

  if (product === 'geocell' && !application && !params.has('intent') && !params.has('grade')) {
    switch (params.get('field')) {
      case 'packing':
        return { ...context, message: 'Please confirm panels per bundle, packed dimensions and gross weight for my geocell order. Delivery ZIP code or port and estimated area:' }
      case 'face':
        return { ...context, application: 'Retaining Wall', message: 'I am reviewing a layered geocell face. Please confirm which cross sections and course dimensions you need for a material quote.' }
      case 'bend':
        return { ...context, application: 'Channel Lining', message: 'I am comparing geocell options for a channel bend. Please advise which bank measurements and lining details you need.' }
      case 'edge':
        return { ...context, application: 'Slope Protection', message: 'I am reviewing geocell for bank protection at the waterline. Please confirm which site details you need to review the material requirements.' }
    }
  }

  // Preserve the existing project brief's complete, allowlisted Geocell payload.
  if (product === 'geocell') {
    const grade = params.get('grade') ?? ''
    const load = params.get('load') ?? ''
    const soil = params.get('soil') ?? ''
    if (context.application && ['Light', 'Medium', 'Heavy', 'Unknown'].includes(load) &&
        ['Firm', 'Medium', 'Soft', 'Unknown'].includes(soil)) {
      context.message = ['PCA geocell project inquiry', 'Application: ' + context.application, 'Expected load: ' + load, 'Soil: ' + soil].join('\n')
    } else if (params.get('intent') === 'documents') {
      context.message = 'PCA Geocell technical document request. Please confirm which data sheets, drawings and test reports cover the proposed product.\nSpecification section, drawing revision and deadline: \nRequired polymer, test method, edition and acceptance criteria: '
    } else if (params.get('intent') === 'project-bid') {
      context.message = 'Please review my project bid for PCA Geocell. Itemize panels, accessories and freight, including exclusions and quote expiry.\nSpecification, origin rules and drawing revision: \nNet area and unit, delivery ZIP, bid deadline and required date: '
    } else if (params.get('intent') === 'distributor') {
      context.message = 'Please quote a trial order and repeat orders for PCA Geocell. Include minimums, price breaks by size, panels per bundle, gross weight, freight terms, lead time and quote expiry.\nHeight, weld spacing and quantity per size: \nTrial and repeat volumes, ZIP code or port and consolidation plans: '
    } else if (params.get('intent') === 'delivered-cost') {
      context.message = 'I am comparing delivered panel costs for PCA Geocell. Please itemize panels, freight and any charges excluded from the quote.\nApplication, area or dimensions, ZIP code and required date — '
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
