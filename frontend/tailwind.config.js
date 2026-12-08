/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#F7F5F0",
        ink: "#14181F",
        surface: "#FFFFFF",
        border: "#E2DFD6",
        forest: {
          50: "#EAF2EE",
          100: "#CFE3D8",
          400: "#2E7A5F",
          500: "#1C4E3F",
          600: "#153B30",
          700: "#0F2B23",
        },
        amber: {
          50: "#FDF3E2",
          100: "#F9E0B3",
          400: "#EFB458",
          500: "#E8A33D",
          600: "#C4822A",
        },
        status: {
          applied: "#6B7280",
          shortlisted: "#E8A33D",
          selected: "#1C4E3F",
          rejected: "#B54A4A",
        },
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
        mono: ["IBM Plex Mono", "monospace"],
      },
    },
  },
  plugins: [],
};
