/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        void: '#050505',
        panel: '#0B0B0C',
        line: '#1C1C1E',
        gold: {
          50: '#FFF4C7', // specular highlight
          100: '#FFE08A',
          200: '#FFD15A',
          300: '#FFCC33', // primary accent
          400: '#E8A800',
          500: '#D99500', // core metallic gold
          600: '#B87800',
          700: '#8A5600', // deep shadow gold
          800: '#5A3400',
          900: '#2B1800',
        },
        smoke: {
          100: '#F5F5F7', // Apple off-white
          300: '#98989D', // Apple secondary gray
          500: '#6E6E73', // Apple tertiary gray
          700: '#3A3A3D',
          900: '#141415',
        },
      },
      fontFamily: {
        display: ['"Manrope"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'gold-metal': 'linear-gradient(150deg, #FFF4C7 0%, #FFD84D 26%, #E8A800 48%, #8A5600 72%, #FFE08A 100%)',
        'gold-shimmer': 'linear-gradient(115deg, #FFF4C7 0%, #FFD84D 22%, #D99500 45%, #2B1800 60%, #FFD15A 78%, #FFF4C7 100%)',
        'gold-line': 'linear-gradient(90deg, transparent, #FFD15A, transparent)',
        'radial-fade':
          'radial-gradient(ellipse 900px 500px at 50% -10%, rgba(255,204,51,0.10), transparent 60%), radial-gradient(ellipse 700px 600px at 82% 40%, rgba(217,149,0,0.07), transparent 65%)',
      },
      boxShadow: {
        'gold-glow': '0 12px 30px -8px rgba(217,149,0,0.55)',
        'card-float': '0 30px 60px -20px rgba(0,0,0,0.6)',
        contact: 'inset 0 1.5px 0 rgba(255,255,255,.14), inset 0 -1px 0 rgba(0,0,0,.6)',
      },
      keyframes: {
        sparkle: {
          '0%, 100%': { opacity: 0.15, transform: 'scale(0.8)' },
          '50%': { opacity: 0.9, transform: 'scale(1.1)' },
        },
      },
      animation: {
        sparkle: 'sparkle 4.2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
