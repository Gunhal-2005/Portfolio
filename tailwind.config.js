/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#030712", // Obsidian Black/Navy
        secondary: "#0B1528", // Deep Royal Navy Card
        accent: "#D4AF37", // Gold Accent
        royal: "#4169E1", // Royal Blue
        gold: "#D4AF37", // Gold Color
      },
      fontFamily: {
        inter: ["Inter", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
      },
      animation: {
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(100, 255, 218, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(100, 255, 218, 0.6)' },
        }
      }
    },
  },
  plugins: [],
}

