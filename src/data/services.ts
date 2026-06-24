import {
  Baby,
  Brain,
  HeartPulse,
  Activity,
  Ambulance,
  ScanLine,
  Stethoscope,
  Syringe,
  FlaskConical,
  ClipboardCheck,
  Flower2,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { stock } from '@/lib/img'

export type ServiceKind = 'especialidad' | 'examen'

export interface MedService {
  slug: string
  name: string
  kind: ServiceKind
  icon: LucideIcon
  image: string
  short: string
  long: string
  features: string[]
  badge?: string
}

// Especialidades y servicios de la Clínica General del Norte.
// (Contenido de demo basado en la cartera de servicios de una clínica general).
export const SERVICES: MedService[] = [
  // ---------- ESPECIALIDADES ----------
  {
    slug: 'medicina-general',
    name: 'Medicina General',
    kind: 'especialidad',
    icon: Stethoscope,
    image: stock('consulta.jpg'),
    short: 'Evaluación, diagnóstico y tratamiento de enfermedades agudas y crónicas.',
    long: 'Nuestra consulta externa de medicina general es la puerta de entrada a tu atención: evaluamos enfermedades agudas (infecciones, fiebres) y crónicas (diabetes, hipertensión, asma), realizamos controles preventivos y, de ser necesario, te derivamos al especialista indicado.',
    features: ['Atención primaria integral', 'Manejo de enfermedades crónicas', 'Derivación a especialistas'],
    badge: 'Consulta externa',
  },
  {
    slug: 'pediatria',
    name: 'Pediatría',
    kind: 'especialidad',
    icon: Baby,
    image: stock('chequeo.jpg'),
    short: 'Cuidado de la salud de niñas y niños en todas sus etapas.',
    long: 'Acompañamos el crecimiento y desarrollo de tus hijos con controles periódicos, evaluación nutricional y atención de enfermedades infantiles, con un trato cercano y amable para toda la familia.',
    features: ['Control de crecimiento y desarrollo', 'Atención de enfermedades infantiles', 'Orientación a los padres'],
  },
  {
    slug: 'ginecologia',
    name: 'Ginecología',
    kind: 'especialidad',
    icon: Flower2,
    image: stock('ginecologia.jpg'),
    short: 'Cuidado integral de la salud reproductiva femenina.',
    long: 'Controles ginecológicos, prevención y tratamiento para cuidar tu salud en cada etapa de la vida, con privacidad y profesionalismo. Incluye despistaje oncológico y orientación durante el embarazo.',
    features: ['Controles preventivos', 'Despistaje oncológico', 'Control y orientación del embarazo'],
  },
  {
    slug: 'cardiologia',
    name: 'Cardiología',
    kind: 'especialidad',
    icon: HeartPulse,
    image: stock('electrocardiograma.jpg'),
    short: 'Diagnóstico y tratamiento de enfermedades del corazón.',
    long: 'Evaluación cardiovascular completa para prevenir, diagnosticar y tratar enfermedades del corazón. Realizamos electrocardiograma y seguimiento de pacientes con hipertensión y riesgo cardiovascular.',
    features: ['Evaluación cardiovascular', 'Electrocardiograma', 'Control de hipertensión'],
  },
  {
    slug: 'endocrinologia',
    name: 'Endocrinología',
    kind: 'especialidad',
    icon: Activity,
    image: stock('endocrinologia.jpg'),
    short: 'Estudio de hormonas y glándulas endocrinas.',
    long: 'Diagnóstico y tratamiento de trastornos hormonales como diabetes, tiroides y otros desórdenes endocrinos, con un seguimiento cercano de tu evolución.',
    features: ['Manejo de diabetes', 'Trastornos de tiroides', 'Control hormonal'],
  },
  {
    slug: 'psicologia',
    name: 'Psicología',
    kind: 'especialidad',
    icon: Brain,
    image: stock('psicologia.jpg'),
    short: 'Evaluación y tratamiento para tu salud mental y emocional.',
    long: 'Brindamos un espacio seguro y confidencial para tu bienestar emocional. Evaluación, terapia individual y acompañamiento profesional adaptado a tu situación.',
    features: ['Terapia individual', 'Evaluación psicológica', 'Espacio confidencial'],
  },
  // ---------- SERVICIOS / EXÁMENES ----------
  {
    slug: 'emergencia',
    name: 'Emergencia y Urgencias 24/7',
    kind: 'examen',
    icon: Ambulance,
    image: stock('ambulancia.jpg'),
    short: 'Atención inmediata de emergencias y urgencias, las 24 horas.',
    long: 'Servicio de emergencia disponible las 24 horas, todos los días, para resolver urgencias, accidentes menores y complicaciones de salud que requieren atención rápida, con personal y equipamiento listos para responder.',
    features: ['Atención inmediata 24/7', 'Accidentes y urgencias', 'Personal de respuesta rápida'],
    badge: '24/7',
  },
  {
    slug: 'laboratorio',
    name: 'Laboratorio Clínico',
    kind: 'examen',
    icon: FlaskConical,
    image: stock('lab.jpg'),
    short: 'Análisis de sangre, orina y exámenes bioquímicos con resultados en línea.',
    long: 'Laboratorio clínico equipado para análisis de sangre, orina y otros exámenes bioquímicos que confirman tu diagnóstico. Consulta tus resultados en línea de forma rápida y segura desde nuestro portal.',
    features: ['Análisis de sangre y orina', 'Exámenes bioquímicos', 'Resultados en línea'],
    badge: 'Resultados online',
  },
  {
    slug: 'diagnostico-por-imagenes',
    name: 'Diagnóstico por Imágenes',
    kind: 'examen',
    icon: ScanLine,
    image: stock('radiologia.jpg'),
    short: 'Rayos X, ecografías y estudios de imagen para un diagnóstico preciso.',
    long: 'Contamos con diagnóstico por imágenes —rayos X y ecografías, y en los casos que lo requieran tomografías o resonancias— con equipos modernos que brindan imágenes claras para apoyar tu diagnóstico.',
    features: ['Rayos X y ecografías', 'Equipos de alta resolución', 'Apoyo al diagnóstico'],
  },
  {
    slug: 'topico',
    name: 'Tópico y Primeros Auxilios',
    kind: 'examen',
    icon: Syringe,
    image: stock('consulta.jpg'),
    short: 'Inyectables, sueros, suturas y curaciones por personal capacitado.',
    long: 'Nuestro tópico atiende procedimientos de primeros auxilios: administración de inyectables, sueros, suturas y curaciones, con materiales adecuados y personal de enfermería capacitado.',
    features: ['Inyectables y sueros', 'Suturas y curaciones', 'Personal de enfermería'],
  },
  {
    slug: 'electrocardiograma',
    name: 'Electrocardiograma',
    kind: 'examen',
    icon: HeartPulse,
    image: stock('electrocardiograma.jpg'),
    short: 'Evaluación de la actividad eléctrica del corazón.',
    long: 'El electrocardiograma registra la actividad cardíaca para detectar a tiempo posibles alteraciones. Un examen rápido, indoloro y fundamental para tu salud cardiovascular.',
    features: ['Examen rápido e indoloro', 'Detección temprana', 'Salud cardiovascular'],
  },
  {
    slug: 'chequeos-preventivos',
    name: 'Chequeos Preventivos',
    kind: 'examen',
    icon: ClipboardCheck,
    image: stock('chequeo.jpg'),
    short: 'Evaluaciones preventivas integrales para cuidar tu salud.',
    long: 'Paquetes de chequeo preventivo integral que evalúan tu estado de salud general para detectar y prevenir a tiempo. La mejor inversión en tu bienestar y el de tu familia.',
    features: ['Evaluación integral', 'Detección temprana', 'Planes preventivos'],
    badge: 'Preventivo',
  },
]

// Helpers
export const SPECIALTIES = SERVICES.filter((s) => s.kind === 'especialidad')
export const EXAMS = SERVICES.filter((s) => s.kind === 'examen')
export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug)
