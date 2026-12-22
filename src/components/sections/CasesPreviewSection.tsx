import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

export function CasesPreviewSection() {
  return (
    <Section className="bg-pearl-grey text-center" id="cases">
      <h2 className="text-3xl font-heading font-bold text-slate-rock-700 mb-4">Geocell Applications</h2>
      <p className="text-slate-rock-600 mb-6">Find out which site details to share for a road, slope or channel project.</p>
      <Button variant="text" href="/cases">Explore applications →</Button>
    </Section>
  )
}
