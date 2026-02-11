/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#007BFF",
        secondary: "#0a192f",
        accent: "#00f3ff", // Neon Cyan
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'futuristic-gradient': 'linear-gradient(to bottom right, #0a192f, #112240)',
      },
    },
  },
  plugins: [],
}
