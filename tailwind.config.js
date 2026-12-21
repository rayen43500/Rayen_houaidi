/** @type {import('tailwindcss').Config} */
const token = (name) => `rgb(var(--${name}) / <alpha-value>)`

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Noir, orange, blanc. Les valeurs changent avec le thème (src/index.css).
        paper: token('paper'),
        surface: token('surface'),
        fg: token('fg'),
        muted: token('muted'),
        accent: token('accent'), // orange lisible en texte
        'accent-large': token('accent-large'), // titres et chiffres
        brand: '#ff7a00', // orange de fond, toujours avec du texte noir
        coal: '#0a0a0a',
      },
      fontFamily: {
        sans: ['"Archivo Variable"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
