/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./App.{js,jsx,ts,tsx}", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#6C63FF",
        secondary: "#00BFA6",
        accent: "#FF6B6B",
        background: {
          light: "#FAFAFA",
          dark: "#1A1A2E",
        },
      },
      fontFamily: {
        poppins: ["Poppins_700Bold", "Poppins_600SemiBold"],
        inter: ["Inter_400Regular", "Inter_300Light"],
      },
    },
  },
  plugins: [],
};
