import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          50: "#FFF0F0",
          100: "#FFE0E0",
          500: "#FF2B2B",
          600: "#E01E1E",
          700: "#B81515",
        },
        secondary: {
          500: "#1A1A2E",
          600: "#0F0F1A",
        },
        success: "#00C853",
        warning: "#FFB300",
        error: "#FF3B30",
        info: "#2196F3",
      },
      fontFamily: {
        heading: ["var(--font-heading)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      spacing: {
        "18": "4.5rem",
      },
      borderRadius: {
        "2xl": "16px",
        "3xl": "24px",
      },
      animation: {
        "heart-burst": "heartBurst 200ms ease-out",
        "cart-bounce": "cartBounce 300ms ease-out",
        "fade-in": "fadeIn 150ms ease-in",
        "slide-up": "slideUp 200ms ease-out",
      },
      keyframes: {
        heartBurst: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.3)" },
          "100%": { transform: "scale(1)" },
        },
        cartBounce: {
          "0%": { transform: "scale(1)" },
          "40%": { transform: "scale(1.2)" },
          "100%": { transform: "scale(1)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
