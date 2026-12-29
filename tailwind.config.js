/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Saira', 'system-ui', 'sans-serif'],
        display: ['"Saira Condensed"', 'Saira', 'sans-serif'],
      },
      colors: {
        plum: { DEFAULT: '#1a1130', card: '#2c1f4d', line: '#45356b', rule: '#6d5a96', text: '#d9d0ea' },
        gold: { DEFAULT: '#ffb84d', soft: '#ffc87a', ink: '#1a1005' },
      },
    },
  },
  plugins: [],
};
