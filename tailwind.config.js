/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      // 💡 On ajoute nos couleurs personnalisées du projet
      colors: {
        primary: '#e94560',    // Rouge/Rose principal
        dark: '#0f3460',       // Bleu foncé
        darker: '#16213e',     // Bleu très foncé
        darkest: '#1a1a2e',    // Bleu nuit
      }
    },
  },
  plugins: [],
}