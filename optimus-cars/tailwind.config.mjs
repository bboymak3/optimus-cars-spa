/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        neon: {
          DEFAULT: '#CCFF00',
          50: '#f5ffcc',
          100: '#e6ffb3',
          200: '#ccff66',
          300: '#b3ff1a',
          400: '#CCFF00',
          500: '#CCFF00',
          600: '#99cc00',
          700: '#669900',
          800: '#336600',
          900: '#1a3300',
        },
        carbon: {
          DEFAULT: '#0a0a0a',
          100: '#1a1a1a',
          200: '#171717',
          300: '#141414',
          400: '#111111',
          500: '#0d0d0d',
          600: '#0a0a0a',
          700: '#070707',
          800: '#050505',
          900: '#000000',
        },
      },
      fontFamily: {
        heading: ['Inter', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'glow-pulse': 'glow-pulse 2s ease-in-out infinite alternate',
        'glow-border': 'glow-border 3s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'radial-glow': 'radial-glow 2s ease-in-out infinite',
      },
      keyframes: {
        'glow-pulse': {
          '0%': { boxShadow: '0 0 5px rgba(204, 255, 0, 0.2), 0 0 20px rgba(204, 255, 0, 0.1)' },
          '100%': { boxShadow: '0 0 20px rgba(204, 255, 0, 0.4), 0 0 60px rgba(204, 255, 0, 0.2)' },
        },
        'glow-border': {
          '0%, 100%': { borderColor: 'rgba(204, 255, 0, 0.3)' },
          '50%': { borderColor: 'rgba(204, 255, 0, 0.8)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'shimmer': {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'radial-glow': {
          '0%, 100%': { opacity: '0.1', transform: 'scale(1)' },
          '50%': { opacity: '0.3', transform: 'scale(1.05)' },
        },
      },
      backgroundImage: {
        'neon-gradient': 'linear-gradient(135deg, rgba(204, 255, 0, 0.15) 0%, transparent 50%)',
        'neon-gradient-strong': 'linear-gradient(135deg, rgba(204, 255, 0, 0.3) 0%, rgba(204, 255, 0, 0.05) 100%)',
      },
    },
  },
  plugins: [],
};