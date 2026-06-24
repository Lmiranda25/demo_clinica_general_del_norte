/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta derivada del logo real de la Clínica General del Norte (azul + verde).
        // `brand` = azul institucional · `cyan` se mantiene como key pero representa el
        // VERDE de la cruz, así los acentos del template quedan verdes sin renombrar clases.
        brand: {
          50: '#EAF4FB',
          100: '#CFE6F6',
          200: '#A5D0EE',
          300: '#6FB4E3',
          400: '#3D96D6',
          500: '#1C75BC', // azul marca (principal)
          600: '#1763A2',
          700: '#124E80',
          800: '#0E3A60', // azul profundo (headers/footer)
          900: '#0A2A47',
        },
        cyan: {
          50: '#EEF7E6',
          100: '#DCEFCB',
          200: '#BFE19F',
          300: '#9DD06E',
          400: '#82C24B',
          500: '#6CB33F', // verde marca (acento brillante)
          600: '#579A30',
          700: '#447A27',
          800: '#345C1F',
          900: '#264417',
        },
        ink: '#15233A',
        paper: '#F4F9FD',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 14px 44px -14px rgba(28, 117, 188, 0.28)',
        card: '0 6px 26px -10px rgba(28, 117, 188, 0.20)',
        glow: '0 0 30px -4px rgba(108, 179, 63, 0.50)',
        '3d': '0 30px 60px -20px rgba(14, 58, 96, 0.40)',
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(135deg, #1C75BC 0%, #0E3A60 100%)',
        'cyan-gradient': 'linear-gradient(135deg, #82C24B 0%, #4E9B2E 100%)',
        'hero-gradient': 'linear-gradient(120deg, #0A2A47 0%, #124E80 50%, #1C75BC 100%)',
      },
      height: { 18: '4.5rem' },
      keyframes: {
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        floatSlow: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-8px)' } },
        pulseRing: {
          '0%': { transform: 'scale(0.95)', opacity: '1' },
          '100%': { transform: 'scale(1.7)', opacity: '0' },
        },
        shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        floatSlow: 'floatSlow 8s ease-in-out infinite',
        pulseRing: 'pulseRing 1.8s cubic-bezier(0.4,0,0.6,1) infinite',
      },
    },
  },
  plugins: [],
}
