/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      spacing: {
        4.5: '1.125rem',
      },
      colors: {
        navy: {
          50: '#f0f4fa',
          100: '#dce5f2',
          200: '#b8cbe6',
          300: '#8baad6',
          400: '#5a84c2',
          500: '#3763a8',
          600: '#274d8a',
          700: '#1e3c6e',
          800: '#142a4f',
          900: '#0b1933',
          950: '#061024',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 3px rgba(11, 25, 51, 0.06), 0 8px 24px -6px rgba(11, 25, 51, 0.08)',
        'card-hover': '0 4px 12px rgba(11, 25, 51, 0.08), 0 16px 32px -8px rgba(37, 99, 235, 0.14)',
      },
    },
  },
  plugins: [],
};
