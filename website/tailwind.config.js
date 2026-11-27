/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
colors: {
  theme: {
    bg: '#2B2D31',       // Matte Black (Hero, Features strip, Footer)
    card: '#F2EFE9',     // Cream canvas background for content sections
    textLight: '#F2EFE9',// Cream text for dark sections
    textDark: '#2B2D31', // Dark text for light sections
    copper: '#C98A4E',   // True Copper accent metallic tone
  }
}

    },
  },
  plugins: [],
}
