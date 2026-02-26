import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        urgency: {
          red: '#DC2626',
          'red-dark': '#991B1B',
          yellow: '#F59E0B',
          'yellow-dark': '#B45309',
          orange: '#EA580C',
        },
        sos: {
          bg: '#FEF2F2',
          surface: '#FFFFFF',
          muted: '#6B7280',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}

export default config
