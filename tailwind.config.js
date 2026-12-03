/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        fog: '#E9EDF2',
        paper: '#F7F9FB',
        ink: '#0E1A2B',
        muted: '#4A5768',
        line: '#B9C3CF',
        cobalt: { DEFAULT: '#1F4BFF', deep: '#1636C7', wash: '#E3E9FF' },
        signal: '#FF6A1A',
      },
      fontFamily: {
        sans: ['"Readex Pro Variable"', '"Readex Pro"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        node: '0 1px 0 rgb(14 26 43 / 0.06), 0 8px 24px -12px rgb(14 26 43 / 0.25)',
      },
    },
  },
  plugins: [],
}
