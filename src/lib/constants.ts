// DATOS DE CONTACTO (placeholder para la demo). El cliente reemplaza estos valores
// por los reales en este único archivo y se actualizan en toda la web.
export const CONTACT = {
  name: 'Clínica General del Norte',
  slogan: 'Tu salud es nuestra prioridad',
  phone: '+51 900 000 000',
  phoneRaw: '51900000000',
  email: 'contacto@clinicageneraldelnorte.com',
  address: 'Av. Principal 1234 — Sede Norte',
  city: 'Lima, Perú',
  hours: 'Lun a Sáb: 07:00 am – 09:00 pm',
  emergency: 'Emergencias 24/7',
} as const

export const SOCIALS = {
  facebook: 'https://www.facebook.com/clinicageneraldelnorte',
  instagram: 'https://www.instagram.com/clinicageneraldelnorte',
  linkedin: 'https://www.linkedin.com/company/clinica-general-del-norte',
} as const

export function whatsappLink(message?: string): string {
  const text = message ?? 'Hola, quiero agendar una cita en la Clínica General del Norte.'
  return `https://api.whatsapp.com/send?phone=${CONTACT.phoneRaw}&text=${encodeURIComponent(text)}`
}

// Portal de resultados en línea (placeholder). El cliente conecta su sistema real.
export const RESULTS_PORTAL_URL = 'https://resultados.clinicageneraldelnorte.com'

// Formspree (placeholder) -> https://formspree.io/f/XXXXXXXX
export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/your-form-id'

// Rutas de las vistas (cada una con su propia URL).
export const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Especialidades', to: '/especialidades' },
  { label: 'Servicios', to: '/examenes' },
  { label: 'Resultados', to: '/resultados' },
  { label: 'Nosotros', to: '/nosotros' },
  { label: 'Contacto', to: '/contacto' },
] as const
