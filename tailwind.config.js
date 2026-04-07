/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/renderer/index.html",
    "./src/renderer/src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nexus-primary': '#00d2ff',
        'nexus-secondary': '#3a7bd5',
        'nexus-accent': '#00f2fe',
        'nexus-bg': '#0b0f19',
        'nexus-glass': 'rgba(255, 255, 255, 0.05)',
      },
      backgroundImage: {
        'nexus-gradient': 'linear-gradient(135deg, #0b0f19 0%, #1a2a4b 100%)',
        'nexus-glow': 'radial-gradient(circle at center, rgba(0, 210, 255, 0.15) 0%, transparent 70%)',
      },
      boxShadow: {
        'nexus-glass': '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
      }
    },
  },
  plugins: [],
}
