/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#14532D",
        accent: "#F59E0B",
        background: "#FAFAF5",
        surface: "#FFFFFF",
        ink: "#1F2937",
        muted: "#6B7280",
        success: "#16A34A",
        warning: "#D97706",
        danger: "#DC2626",
      },
      borderRadius: {
        card: "16px",
      },
      fontSize: {
        base: "17px",
      },
    },
  },
  plugins: [],
};
