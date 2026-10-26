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
        bg: {
          primary: '#FBFBF9',
          surface: '#FFFFFF',
          elevated: '#F2F4F0',
          card: '#FFFFFF',
          subtle: '#EAECE7'
        },
        border: {
          subtle: '#E2E6DE',
          hover: '#CBD2C5',
          lime: '#A7D47C'
        },
        accent: {
          lime: '#3F8210',
          'lime-dim': 'rgba(63, 130, 16, 0.08)',
          'lime-glow': 'rgba(63, 130, 16, 0.18)',
          'lime-bright': '#4CAF18',
          'lime-light': '#EEF7E6'
        },
        content: {
          primary: '#121512',
          muted: '#5A655B',
          subtle: '#7E8B7F'
        }
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      animation: {
        'terminal-cursor': 'blink 1s step-end infinite'
      },
      keyframes: {
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' }
        }
      }
    },
  },
  plugins: [],
}
