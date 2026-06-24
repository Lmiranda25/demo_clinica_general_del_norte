import { stock } from '@/lib/img'

// Estadísticas de confianza (valores de demo — el cliente ajusta los reales)
export const STATS = [
  { to: 6, suffix: '', label: 'Especialidades médicas' },
  { to: 6, suffix: '', label: 'Servicios y exámenes' },
  { to: 24, suffix: '/7', label: 'Emergencia disponible' },
  { to: 100, suffix: '%', label: 'Atención humana' },
]

// Ventajas / por qué elegirnos
export const ADVANTAGES = [
  {
    title: 'Tecnología de diagnóstico',
    desc: 'Laboratorio y diagnóstico por imágenes que garantizan resultados precisos y confiables.',
  },
  {
    title: 'Equipo médico capacitado',
    desc: 'Médicos generales y especialistas con experiencia y verdadera vocación de servicio.',
  },
  {
    title: 'Tu salud es nuestra prioridad',
    desc: 'Atención cercana e integral: te acompañamos desde la consulta hasta tu recuperación.',
  },
]

// Pasos para atenderse
export const STEPS = [
  { n: '01', title: 'Elige tu servicio', desc: 'Selecciona la especialidad o servicio que necesitas.' },
  { n: '02', title: 'Agenda tu cita', desc: 'Reserva por WhatsApp o desde nuestro formulario en minutos.' },
  { n: '03', title: 'Recibe tu atención', desc: 'Te atendemos y consultas tus resultados en línea.' },
]

// PLACEHOLDER: testimonios de ejemplo. Reemplazar por reseñas reales.
export interface Testimonial {
  name: string
  role: string
  avatar: string
  text: string
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: 'Rosa Linares',
    role: 'Paciente — Laboratorio',
    avatar: stock('psicologia.jpg'),
    text: 'Me hicieron mis análisis y pude ver los resultados en línea el mismo día. Atención rápida y muy amable. Excelente clínica.',
  },
  {
    name: 'Manuel Quispe',
    role: 'Paciente — Chequeo preventivo',
    avatar: stock('consulta.jpg'),
    text: 'Llevé a toda mi familia al chequeo preventivo. Instalaciones modernas y trato cercano. Se nota que tu salud es su prioridad.',
  },
  {
    name: 'Patricia Núñez',
    role: 'Paciente — Ginecología',
    avatar: stock('ginecologia.jpg'),
    text: 'La doctora fue muy profesional y el trato humano excelente. Me sentí en confianza y bien cuidada en todo momento.',
  },
]
