/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0A192F",
        secondary: "#112240",
        accent: "#64FFDA",
        royal: "#4169E1",
        navy: {
          light: "#112240",
          DEFAULT: "#0A192F",
          dark: "#020C1B",
        },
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

