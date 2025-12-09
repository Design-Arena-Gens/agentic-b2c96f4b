/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        navy: "#0A1A35",
        electric: "#2A7FFF",
        accent: "#FF6B35"
      },
      fontFamily: {
        heading: ["'Poppins'", "sans-serif"],
        body: ["'Inter'", "sans-serif"]
      },
      boxShadow: {
        cta: "0 20px 40px -15px rgba(42, 127, 255, 0.45)"
      }
    }
  },
  plugins: []
};
