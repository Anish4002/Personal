/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        peach: {
          50: '#fff8f5',
          100: '#fde8d8',
          200: '#fbc7a4',
          300: '#f8a070',
          400: '#f57a4a',
          500: '#f25a2a',
        },
        blush: {
          50: '#fff0f3',
          100: '#ffd6de',
          200: '#ffadbf',
          300: '#ff7fa0',
          400: '#ff5c85',
          500: '#ff3a6e',
        },
        lavender: {
          50: '#f5f0ff',
          100: '#ede0ff',
          200: '#d9bfff',
          300: '#b890ff',
          400: '#9d6aff',
          500: '#7c47f0',
        },
        sky: {
          pastel: '#d0e8ff',
        },
        cream: '#fff9f0',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
        cursive: ['"Dancing Script"', 'cursive'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'fade-up': 'fadeUp 0.8s ease-out forwards',
        'spin-slow': 'spin 20s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        fadeUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
