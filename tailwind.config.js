/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#FFFFFF',
          50: '#FFFFFF',
          100: '#FAFAFA',
          200: '#F5F5F5',
        },
        secondary: {
          DEFAULT: '#FF2E51',
          50: '#FFE5EA',
          100: '#FFCCD5',
          200: '#FF99AB',
          300: '#FF6681',
          400: '#FF3357',
          500: '#FF2E51',
          600: '#E6294A',
          700: '#CC2541',
          800: '#B32138',
          900: '#991C2F',
        },
      },
      fontFamily:{
        'bricolage': ['Bricolage Grotesque', 'sans-serif'],
        'body': ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
        'slide-up': 'slideUp 0.5s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },

    },
  },
  plugins: [],
}