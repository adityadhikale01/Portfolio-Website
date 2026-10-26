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
          primary: '#0B0D0C',
          surface: '#111512',
          elevated: '#161B18',
          card: '#131814',
          subtle: '#1C241E'
        },
        border: {
          subtle: '#252C26',
          hover: '#39443A',
          lime: '#4C6332'
        },
        accent: {
          lime: '#B7F36B',
          'lime-dim': 'rgba(183, 243, 107, 0.12)',
          'lime-glow': 'rgba(183, 243, 107, 0.25)',
          'lime-bright': '#C9FF85'
        },
        content: {
          primary: '#F1F4EE',
          muted: '#9BA49B',
          subtle: '#616D62'
        }
      },
      fontFamily: {
        sans: ['Manrope', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace']
      },
      animation: {
        'pulse-subtle': 'pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'terminal-cursor': 'blink 1s step-end infinite'
      },
      keyframes: {
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.6' }
        },
        blink: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0' }
        }
      }
    },
  },
  plugins: [],
}
