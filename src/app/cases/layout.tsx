import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Geocell and Concrete Blanket Applications',
  description: 'Review geocell field photographs, measurement notes and procurement checklists for geocell and concrete blanket applications.',
  alternates: { canonical: 'https://www.sylvageo.com/cases' },
}

export default function CasesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
