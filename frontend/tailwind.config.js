export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50: '#edf8ff',
          500: '#2563eb',
          700: '#1d4ed8'
        }
      }
    }
  },
  plugins: [],
};