import { Section } from '@/components/ui/Section'
import { Button } from '@/components/ui/Button'

export function CasesPreviewSection() {
  return (
    <Section className="bg-pearl-grey text-center" id="cases">
      <h2 className="text-3xl font-heading font-bold text-slate-rock-700 mb-4">Geocell and Concrete Blanket Applications</h2>
      <p className="text-slate-rock-600 mb-6">Find the information to prepare for a geocell road or slope inquiry, or a Concrete Blanket channel-lining or erosion-control project.</p>
      <Button variant="text" href="/cases">Explore product applications →</Button>
    </Section>
  )
}
