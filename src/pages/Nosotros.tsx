import { motion } from 'framer-motion'
import { CheckCircle2, Cpu, Users, HeartHandshake } from 'lucide-react'
import PageWrapper from '@/components/layout/PageWrapper'
import PageHero from '@/components/ui/PageHero'
import Stats from '@/components/sections/Stats'
import Testimonios from '@/components/sections/Testimonios'
import { ADVANTAGES } from '@/data/content'
import { reciclada, stock } from '@/lib/img'
import { slideRight, slideLeft, stagger, fadeUp, inView } from '@/lib/motion'

const ICONS = [Cpu, Users, HeartHandshake]

export default function Nosotros() {
  return (
    <PageWrapper>
      <PageHero
        crumb="Nosotros"
        eyebrow="¿Quiénes somos?"
        title="Tu salud es nuestra prioridad"
        subtitle="Una clínica multidisciplinaria comprometida con el bienestar de cada paciente y su familia."
        bg={stock('consulta.jpg')}
      />

      <div className="bg-paper pt-12">
        <Stats />
      </div>

      <section className="section-pad bg-paper">
        <div className="container-pro grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            variants={slideRight}
            initial={inView.initial}
            whileInView={inView.whileInView}
            viewport={inView.viewport}
            className="relative"
          >
            <div className="absolute -inset-3 -z-10 rounded-3xl bg-cyan-gradient opacity-15 blur-xl" />
            <img src={reciclada('hero-lab.png')} alt="Instalaciones de la Clínica General del Norte" className="w-full rounded-3xl shadow-soft" />
          </motion.div>

          <motion.div
            variants={slideLeft}
            initial={inView.initial}
            whileInView={inView.whileInView}
            viewport={inView.viewport}
          >
            <span className="eyebrow">Quiénes somos</span>
            <h2 className="mt-3 font-display text-2xl font-bold leading-tight text-brand-800 sm:text-3xl lg:text-4xl">
              Tu respaldo en salud, cerca de ti
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/70">
              La Clínica General del Norte es un centro médico integral que reúne consulta externa,
              especialistas, laboratorio clínico y diagnóstico por imágenes, con un servicio de
              emergencia disponible las 24 horas para responder cuando más lo necesitas.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink/70">
              Tu salud es nuestra prioridad: combinamos tecnología de diagnóstico con un trato humano
              y cercano para acompañarte desde la consulta hasta tu recuperación.
            </p>
            <ul className="mt-6 space-y-2.5">
              {['Tecnología de diagnóstico', 'Médicos generales y especialistas', 'Atención cercana e integral', 'Emergencia 24/7'].map((c) => (
                <li key={c} className="flex items-center gap-3 text-sm font-medium text-ink/80">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-cyan-500" />
                  {c}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="section-pad bg-brand-50/40">
        <div className="container-pro">
          <motion.div
            variants={stagger}
            initial={inView.initial}
            whileInView={inView.whileInView}
            viewport={inView.viewport}
            className="grid gap-6 md:grid-cols-3"
          >
            {ADVANTAGES.map((adv, i) => {
              const Icon = ICONS[i]
              return (
                <motion.div key={adv.title} variants={fadeUp} className="rounded-2xl bg-white p-7 text-center shadow-card">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-white">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mt-4 font-display text-lg font-bold text-brand-800">{adv.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink/65">{adv.desc}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>
      </section>

      <Testimonios />
    </PageWrapper>
  )
}
