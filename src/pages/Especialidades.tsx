import PageWrapper from '@/components/layout/PageWrapper'
import PageHero from '@/components/ui/PageHero'
import ServiceCatalog from '@/components/sections/ServiceCatalog'
import ComoFunciona from '@/components/sections/ComoFunciona'
import { SPECIALTIES } from '@/data/services'
import { stock } from '@/lib/img'

export default function Especialidades() {
  return (
    <PageWrapper>
      <PageHero
        crumb="Especialidades"
        eyebrow="Especialidades médicas"
        title="Especialistas para cada necesidad"
        subtitle="Atención médica integral con profesionales capacitados y tecnología moderna."
        bg={stock('consulta.jpg')}
      />
      <section className="section-pad bg-paper">
        <div className="container-pro">
          <ServiceCatalog items={SPECIALTIES} />
        </div>
      </section>
      <ComoFunciona />
    </PageWrapper>
  )
}
