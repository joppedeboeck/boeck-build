import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        surface: {
          0: '#0A0A0A',
          1: '#111111',
          2: '#161616',
          3: '#1C1C1C',
        },
        border: {
          subtle: '#1E1E1E',
          default: '#222222',
          strong: '#2A2A2A',
        },
        accent: {
          DEFAULT: '#FF5A1F',
          dim: 'rgba(255,90,31,0.15)',
          glow: 'rgba(255,90,31,0.25)',
          faint: 'rgba(255,90,31,0.06)',
        },
        text: {
          primary: '#F5F5F5',
          secondary: '#A0A0A0',
          muted: '#606060',
          faint: '#404040',
        },
        green: {
          400: '#34D399',
          dim: 'rgba(52,211,153,0.12)',
        },
        red: {
          400: '#F87171',
          dim: 'rgba(248,113,113,0.12)',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'hero-glow': 'radial-gradient(ellipse 60% 50% at 50% -10%, rgba(255,90,31,0.12) 0%, transparent 70%)',
        'card-shine': 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, transparent 60%)',
        'surface-gradient': 'linear-gradient(180deg, #161616 0%, #111111 100%)',
        'accent-gradient': 'linear-gradient(135deg, #FF5A1F 0%, #FF3D00 100%)',
        'cta-glow': 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(255,90,31,0.15) 0%, transparent 70%)',
      },
      boxShadow: {
        'card': '0 1px 3px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)',
        'card-hover': '0 8px 32px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,90,31,0.2)',
        'accent': '0 0 30px rgba(255,90,31,0.25), 0 0 60px rgba(255,90,31,0.1)',
        'accent-sm': '0 0 16px rgba(255,90,31,0.2)',
        'featured': '0 0 0 1px rgba(255,90,31,0.4), 0 4px 40px rgba(255,90,31,0.15)',
        'calculator': '0 40px 80px rgba(0,0,0,0.8), 0 0 0 1px rgba(255,255,255,0.06)',
        'inner-bright': 'inset 0 1px 0 rgba(255,255,255,0.06)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.4s ease forwards',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 6s ease-in-out infinite',
        'scroll': 'scroll 30s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(-1deg)' },
          '50%': { transform: 'translateY(-12px) rotate(-1deg)' },
        },
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}

export default config
