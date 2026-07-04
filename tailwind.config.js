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
          50: '#FFF6DE', // specular highlight
          100: '#F1DFAE',
          200: '#E8CE8F',
          300: '#E0BE79', // primary accent
          400: '#D3A857',
          500: '#C9A24C', // core metallic gold
          600: '#A9823B',
          700: '#8C6A34', // deep shadow gold
          800: '#5E4620',
          900: '#4A3618',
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
        'gold-metal': 'linear-gradient(150deg, #FFF6DE 0%, #E0BE79 30%, #C9A24C 55%, #8C6A34 75%, #F1DFAE 100%)',
        'gold-shimmer': 'linear-gradient(115deg, #FFF6DE 0%, #E0BE79 22%, #C9A24C 45%, #4A3618 60%, #E0BE79 78%, #FFF6DE 100%)',
        'gold-line': 'linear-gradient(90deg, transparent, #C9A24C, transparent)',
        'radial-fade':
          'radial-gradient(ellipse 900px 500px at 50% -10%, rgba(233,197,120,0.10), transparent 60%), radial-gradient(ellipse 700px 600px at 82% 40%, rgba(201,162,76,0.07), transparent 65%)',
      },
      boxShadow: {
        'gold-glow': '0 12px 30px -8px rgba(201,162,76,0.55)',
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
