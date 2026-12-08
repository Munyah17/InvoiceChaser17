import colors from 'tailwindcss/colors'

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: {
          DEFAULT: '#f8fafc',
          dark: '#0f172a',
          card: '#ffffff',
          'card-dark': '#1e293b',
          border: '#e6ebf2',
          'border-dark': '#334155',
        },
        primary: {
          DEFAULT: '#1d5bf0',
          hover: '#1440a0',
          light: '#e8efff',
          muted: '#64748b',
        },
        accent: {
          DEFAULT: '#3b7bff',
          hover: '#1d5bf0',
          light: '#dbeafe',
        },
        brand: {
          50: '#f4f8ff',
          100: '#e8efff',
          400: '#6ea0ff',
          500: '#3b7bff',
          600: '#1d5bf0',
          700: '#1440a0',
          800: '#0e2a6e',
          900: '#0a1f4d',
        },
        // Portal used pure-neutral blacks; remap the whole scale to the
        // homepage's blue-tinted palette. The dark end is a saturated
        // navy ramp, not near-black slate.
        neutral: {
          ...colors.slate,
          800: '#1b2c4d',
          900: '#12233f',
          950: '#0a1730',
        }
      },
      borderRadius: {
        xl: '14px',
        '2xl': '18px',
        '3xl': '22px',
      },
      boxShadow: {
        'soft': '0 1px 4px rgba(15, 23, 42, 0.05)',
        'card': '0 6px 20px rgba(15, 23, 42, 0.08)',
        'glow': '0 18px 44px rgba(13, 42, 110, 0.14)',
      },
    },
  },
  plugins: [],
}
