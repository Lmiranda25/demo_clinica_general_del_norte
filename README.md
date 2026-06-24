# Clínica General del Norte

Demo web para la **Clínica General del Norte** — *Tu salud es nuestra prioridad*.
Clínica con consulta externa, especialistas, laboratorio clínico, diagnóstico por
imágenes y **emergencia 24/7**.

**Multipágina** (cada vista con su propia URL) en React + Vite + TypeScript +
Tailwind + Framer Motion + React Router (**HashRouter**), con efecto **3D sutil** en las tarjetas.

---

## 🚀 Comandos

```bash
npm install      # solo la primera vez
npm run dev      # desarrollo: http://localhost:5173
npm run build    # compila a /dist  (ya ejecutado: la carpeta /dist está lista)
npm run preview  # previsualiza el build
```

---

## 🌐 Despliegue MANUAL a GitHub Pages (sin GitHub Actions)

El proyecto usa **rutas relativas** (`base: './'`) + **HashRouter**, así funciona en
cualquier repo de GitHub Pages sin reconfigurar y sin imágenes rotas ni rutas que
rompan al recargar.

El build ya está hecho en `/dist`. Para publicar tú solo tienes que subir esa carpeta:

**Opción A — con el script (recomendado):**
```bash
npm run deploy   # compila y publica /dist en la rama gh-pages
```
Luego en GitHub: **Settings → Pages → Source: rama `gh-pages` / `/(root)`**.

**Opción B — subir /dist a mano:** copia el contenido de `dist/` a la rama `gh-pages`
(o a la carpeta/branch que uses para Pages) y publícalo.

> `public/.nojekyll` ya está incluido para que GitHub Pages no procese el sitio con Jekyll.

### Dominio propio
Cuando conectes tu dominio, agrégalo en **Settings → Pages → Custom domain**
(GitHub crea/gestiona el archivo `CNAME`). Se quitó el CNAME del demo anterior para
que no apunte a un dominio ajeno.

---

## 🧩 Vistas (cada una con su propia URL)

| Ruta                    | Contenido                                                                 |
| ----------------------- | ------------------------------------------------------------------------- |
| `/`                     | Home: hero, stats, especialidades y servicios destacados, resultados, testimonios |
| `/especialidades`       | Catálogo de especialidades (Medicina General, Pediatría, Ginecología, Cardiología, Endocrinología, Psicología) |
| `/examenes`             | Catálogo de servicios (Emergencia 24/7, Laboratorio, Diagnóstico por imágenes, Tópico, ECG, Chequeos) |
| `/servicio/:slug`       | Detalle de cada especialidad o servicio (su propia URL)                   |
| `/resultados`           | Página informativa de resultados en línea + acceso al portal              |
| `/portal`               | **Portal del paciente SIMULADO**: login → dashboard de resultados         |
| `/portal/resultado/:id` | Detalle de cada análisis (valores, rangos, estado, PDF)                   |
| `/nosotros`             | Quiénes somos, ventajas, stats y testimonios                              |
| `/contacto`             | Formulario + datos de contacto + mapa embebido                           |

Más **WhatsApp flotante** siempre visible.

---

## ✨ Funcionalidades y detalles

- **Catálogo de servicios**: especialidades y servicios como tarjetas con ícono,
  imagen, badge ("24/7", "Resultados online", "Consulta externa", "Preventivo") y CTA a WhatsApp.
- **Efecto 3D sutil (tilt)**: las tarjetas se inclinan siguiendo el cursor en desktop;
  en móvil quedan planas.
- **Portal del paciente SIMULADO** (`/portal`): login demo → dashboard con lista de
  resultados → detalle de cada análisis con valores, rangos de referencia y estado
  (Normal/Alto/Bajo), descarga PDF (imprimir) y médico responsable.
  **Credenciales demo:** DNI `12345678` · código `CGN-2026`. Todo es simulado, sin
  backend; el cliente lo conectaría a su sistema de laboratorio real.
- **Emergencia 24/7** destacada en hero, servicios y footer.

---

## ⚙️ Pendiente del cliente (placeholders en `src/lib/constants.ts`)

Todos los datos editables están en **un solo archivo**: `src/lib/constants.ts`.

| Constante            | Qué hacer                                                       |
| -------------------- | -------------------------------------------------------------- |
| `CONTACT.phone` / `phoneRaw` | Teléfono / WhatsApp reales de la clínica.              |
| `CONTACT.email`      | Correo real.                                                   |
| `CONTACT.address` / `city` / `hours` | Dirección, ciudad y horarios reales.            |
| `SOCIALS`            | URLs reales de Facebook, Instagram y LinkedIn.                 |
| `RESULTS_PORTAL_URL` | URL real del portal de resultados.                             |
| `FORMSPREE_ENDPOINT` | Crear form gratis en https://formspree.io y pegar el ID.       |

Si Formspree no se configura, el formulario deriva el mensaje a **WhatsApp** automáticamente.
Testimonios de ejemplo en `src/data/content.ts` (reemplazables por reseñas reales).
El mapa de Contacto apunta a una ubicación genérica; ajústalo a la dirección real en
`src/components/sections/Contacto.tsx`.

---

## 🖼️ Imágenes (todas locales)

- `public/images/reciclada/` → logo SVG, favicon e imagen del hero.
- `public/images/stock/` → fotos de servicios y especialidades.

---

## 🎨 Paleta (derivada del logo de la clínica: azul + verde)

| Color           | Hex       | Uso                            |
| --------------- | --------- | ------------------------------ |
| Azul marca      | `#1C75BC` | Color principal                |
| Azul profundo   | `#0E3A60` | Headers, footer, hero          |
| Verde marca     | `#6CB33F` | Acentos, CTAs, badges          |
| Blanco azulado  | `#F4F9FD` | Fondo base                     |
