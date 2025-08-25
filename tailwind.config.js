/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{js,ts,jsx,tsx}", // Scan all source files
      "./node_modules/aceternity-ui/**/*.{js,ts,jsx,tsx}" // Scan Aceternity UI components
    ],
    theme: {
      extend: {}, // Add custom colors, spacing, etc., if needed
    },
    plugins: [],
  }