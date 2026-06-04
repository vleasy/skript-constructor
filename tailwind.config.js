/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/renderer/**/*.{js,ts,jsx,tsx,html}'],
  theme: {
    extend: {
      colors: {
        glass: {
          DEFAULT: 'rgba(15, 23, 42, 0.8)',
          light: 'rgba(30, 41, 59, 0.6)',
          border: 'rgba(255, 255, 255, 0.08)'
        },
        accent: {
          yellow: '#F59E0B',
          red: '#EF4444',
          cyan: '#06B6D4',
          purple: '#7C3AED',
          orange: '#F97316',
          green: '#22C55E'
        },
        text: {
          primary: '#F1F5F9',
          secondary: '#94A3B8',
          muted: '#64748B'
        },
        surface: {
          DEFAULT: '#0A0F1E',
          canvas: '#0F172A'
        }
      },
      animation: {
        'glass-in': 'glassIn 250ms ease-out',
        'scale-in': 'scaleIn 200ms ease-out',
        'slide-right': 'slideRight 250ms ease-out',
        'toggle-slide': 'toggleSlide 200ms ease-out'
      },
      keyframes: {
        glassIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' }
        },
        slideRight: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' }
        },
        toggleSlide: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(20px)' }
        }
      }
    }
  },
  plugins: []
}
