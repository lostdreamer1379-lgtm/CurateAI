import type { Config } from 'tailwindcss';

export default {
  darkMode: ['class'],
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: {
          DEFAULT: '#000000',
          surface: '#0B0B0B',
          elevated: '#111113',
        },
        glass: {
          DEFAULT: 'rgba(255,255,255,0.05)',
          hover: 'rgba(255,255,255,0.08)',
          border: 'rgba(255,255,255,0.08)',
          borderStrong: 'rgba(255,255,255,0.14)',
        },
        accent: {
          DEFAULT: '#8B5CF6',
          secondary: '#A855F7',
          soft: 'rgba(139,92,246,0.15)',
        },
        text: {
          primary: '#FFFFFF',
          secondary: '#A1A1AA',
          tertiary: '#71717A',
        },
        success: '#22C55E',
        danger: '#EF4444',
      },
      fontFamily: {
        display: ['"Clash Display"', '"General Sans"', 'system-ui', 'sans-serif'],
        sans: ['"General Sans"', 'Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      backdropBlur: {
        xs: '2px',
        glass: '24px',
        heavy: '40px',
      },
      borderRadius: {
        xl2: '1.25rem',
        '3xl': '1.75rem',
        '4xl': '2.25rem',
      },
      boxShadow: {
        glass: '0 8px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.06)',
        glow: '0 0 24px rgba(139,92,246,0.35)',
        glowStrong: '0 0 48px rgba(139,92,246,0.5)',
        card: '0 4px 24px rgba(0,0,0,0.5)',
      },
      backgroundImage: {
        'aurora-gradient':
          'radial-gradient(60% 60% at 20% 20%, rgba(139,92,246,0.18) 0%, rgba(0,0,0,0) 60%), radial-gradient(50% 50% at 80% 30%, rgba(168,85,247,0.14) 0%, rgba(0,0,0,0) 60%), radial-gradient(60% 60% at 50% 90%, rgba(139,92,246,0.10) 0%, rgba(0,0,0,0) 60%)',
        'accent-gradient': 'linear-gradient(135deg, #8B5CF6 0%, #A855F7 100%)',
        'glass-gradient':
          'linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.02) 100%)',
      },
      keyframes: {
        aurora: {
          '0%, 100%': { transform: 'translate(0%, 0%) scale(1)' },
          '50%': { transform: 'translate(3%, -2%) scale(1.05)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        aurora: 'aurora 18s ease-in-out infinite',
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 2.5s linear infinite',
      },
      transitionTimingFunction: {
        premium: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
} satisfies Config;
