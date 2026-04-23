/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        abyss: '#03070f',
        'abyss-deep': '#010308',
        deepwater: '#0a1a2a',
        void: '#000000',
        brine: '#1e2a3a',
        maroon: {
          50: '#fdf2f2',
          100: '#fde3e3',
          200: '#f5c6c6',
          300: '#e89b9b',
          400: '#d96c6c',
          500: '#c41e3a',    // Main maroon
          600: '#a81830',
          700: '#8b1326',
          800: '#6e0f1e',
          900: '#520a16',
          950: '#3a060f',
        },
        burgundy: {
          400: '#9e2a3e',
          500: '#7a1f2f',
          600: '#5c1724',
        }
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'abyssal-glow': 'radial-gradient(ellipse at 30% 40%, rgba(100, 25, 45, 0.25) 0%, transparent 70%)',
        'vignette': 'radial-gradient(circle at center, transparent 40%, rgba(0,0,0,0.7) 100%)',
        'maroon-glow': 'radial-gradient(circle at 50% 50%, rgba(196, 30, 58, 0.15), transparent 70%)',
      },
      animation: {
        'pulse-slow': 'pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 8s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { opacity: 0.6 },
          '50%': { opacity: 1 },
        }
      }
    },
  },
  plugins: [],
}