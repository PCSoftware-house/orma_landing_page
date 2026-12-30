// La palette sta in src/index.css: qui si leggono solo le variabili.
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  // Su touch l'hover resterebbe attivo dopo il tocco.
  future: { hoverOnlyWhenSupported: true },
  theme: {
    extend: {
      colors: {
        canvas: token('canvas'),
        surface: token('surface'),
        elevate: token('elevate'),
        ink: token('ink'),
        muted: token('muted'),
        faint: token('faint'),
        accent: token('accent'),
        spark: token('spark'),
        'on-accent': token('on-accent'),
        line: 'rgb(var(--ink) / 0.12)',
        // Colori dell'interfaccia di Orma, usati nella demo: non dipendono dalla palette del sito.
        os: {
          bg: '#0B0B0C',
          surface: '#18181B',
          low: '#111113',
          high: '#27272A',
          line: '#27272A',
          text: '#FAFAFA',
          secondary: '#A1A1AA',
          muted: '#71717A',
          accent: '#5C80BC',
          pending: '#E8C547',
          ready: '#10B981',
          cancelled: '#B25B5B',
          reservation: '#F97316',
          occupied: '#EF4444',
          free: '#22C55E',
          floor: '#0E0E11',
          row: '#1C1C20',
        },
      },
      fontFamily: {
        sans: [
          'Inter',
          '"Inter Fallback"',
          'SF Pro Display',
          'ui-sans-serif',
          'system-ui',
          '-apple-system',
          'Segoe UI',
          'sans-serif',
        ],
      },
      boxShadow: {
        window:
          '0 24px 60px -24px rgb(0 0 0 / var(--shadow))',
      },
    },
  },
  plugins: [],
}
