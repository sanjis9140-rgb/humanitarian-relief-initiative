/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Deep, muted blue — primary brand colour (not a generic "SaaS blue")
        ink: {
          50: '#eef2f6',
          100: '#d7e0ea',
          200: '#aebfd4',
          300: '#7f97b8',
          400: '#526f96',
          500: '#2f4d78',
          600: '#213a5f', // primary
          700: '#1a2e4c',
          800: '#14233a',
          900: '#0d1826'
        },
        // Warm terracotta-orange for the donation CTA only
        ember: {
          50: '#fdf1e9',
          100: '#fbdec5',
          400: '#e8823f',
          500: '#d96b25',
          600: '#b8551b', // CTA default — 4.8:1 against white, passes WCAG AA
          700: '#95440f'  // CTA hover — darker still
        },
        sand: {
          50: '#fbfaf7',
          100: '#f4f1ea'
        }
      },
      fontFamily: {
        display: ['"Tiro Bangla"', 'serif'],
        body: ['"Noto Sans Bengali"', 'ui-sans-serif', 'system-ui']
      },
      boxShadow: {
        soft: '0 4px 20px -6px rgba(13, 24, 38, 0.12)'
      },
      borderRadius: {
        card: '14px'
      }
    }
  },
  plugins: []
}
