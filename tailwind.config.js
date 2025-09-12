// tailwind.config.js
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // Caminho para os arquivos
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1E3A8A",
        secondary: {
          light: "#86EFAC",
          DEFAULT: "#22C55E",
          dark: "#166534",
        },
      },
      fontFamily: {
        sans: ["Roboto", "sans-serif"],
      },
      fontSize: {
        "5xl": "3rem",
      },
      screens: {
        "3xl": "1760px",
      },
    },
  },
  plugins: [],
};
