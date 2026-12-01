/* Medviber – Tailwind (Play CDN) theme */
tailwind.config = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#effcf9',
          100: '#c9f5ec',
          200: '#94eadb',
          300: '#57d8c5',
          400: '#27bfac',
          500: '#0ea393',
          600: '#078478',
          700: '#0a6962',
          800: '#0d544f',
          900: '#0f4542',
          950: '#022927',
        },
      },
      boxShadow: {
        card: '0 1px 2px 0 rgb(15 23 42 / 0.04), 0 1px 3px 0 rgb(15 23 42 / 0.06)',
        pop: '0 10px 30px -10px rgb(15 23 42 / 0.25), 0 4px 10px -4px rgb(15 23 42 / 0.08)',
      },
    },
  },
};
