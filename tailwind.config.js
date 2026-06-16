/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        void:     '#0D0D0D',
        charcoal: '#1E1A17',
        dark2:    '#161310',
        orange:   '#D4621A',
        turmeric: '#E8A84A',
        rice:     '#E8E0D0',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Playfair Display', 'Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}
