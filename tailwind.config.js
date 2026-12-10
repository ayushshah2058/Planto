/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          950: '#0b130e',
          900: '#101a14',
          800: '#16231a',
          700: '#1f3025',
          600: '#2b4333',
        },
        leaf: {
          300: '#a7e08a',
          400: '#86cf63',
          500: '#6bbf45',
          600: '#4f9a2f',
        },
      },
      fontFamily: {
        sans: ['Poppins', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        glass: '0 8px 32px 0 rgba(0, 0, 0, 0.35)',
      },
    },
  },
  plugins: [],
};
