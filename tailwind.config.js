/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0b0b10',
          900: '#101017',
          850: '#14141c',
          800: '#1a1a24',
          700: '#242431',
          600: '#32323f',
        },
        accent: {
          violet: '#8b7cf6',
          blue: '#5b9cf5',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(139,124,246,0.25), 0 10px 40px -10px rgba(91,156,245,0.25)',
      },
    },
  },
  plugins: [],
}
