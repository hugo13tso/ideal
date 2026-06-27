import type { Config } from 'tailwindcss'

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          50: '#e6e6ef',
          100: '#b3b3cc',
          200: '#8080a8',
          300: '#4d4d85',
          400: '#26266b',
          500: '#0a0a4a',
          600: '#0a0a3d',
          700: '#0a0a30',
          800: '#0a0a24',
          900: '#0a0a1a',
          950: '#050510',
        },
        accent: {
          DEFAULT: '#60a5fa',
          light: '#93c5fd',
          dark: '#3b82f6',
          glow: 'rgba(96,165,250,0.3)',
        },
        surface: {
          DEFAULT: '#ffffff',
          secondary: '#f8fafc',
          tertiary: '#f1f5f9',
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Inter', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      animation: {
        fadeInUp: 'fadeInUp 0.8s cubic-bezier(0.16,1,0.3,1) forwards',
        fadeIn: 'fadeIn 0.6s ease forwards',
        slideIn: 'slideIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        scaleIn: 'scaleIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        float: 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4,0,0.6,1) infinite',
        shimmer: 'shimmer 2s linear infinite',
      },
      keyframes: {
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
    },
  },
  plugins: [],
}

export default config
