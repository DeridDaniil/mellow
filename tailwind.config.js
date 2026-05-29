/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0a0a0d",
        charcoal: "#1c1c22",
        paper: "#ffffff",
        ash: "#f5f5f1",
        cloud: "#eef4ff",
        accent: "#a3e635",
        "accent-deep": "#84cc16",
        saffron: "#fef3c8",
        lavender: "#fae9ff",
        mint: "#d2fae5",
        pink: "#f5d1fe",
        sun: "#fbbf25",
        sky: "#dbeafe",
      },
      fontFamily: {
        // Satoshi is the only project typeface. The `display` token stays as a
        // semantic alias so headings can opt into tighter tracking / heavier
        // weight without introducing a second font family.
        sans: ["Satoshi", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        display: ["Satoshi", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        "offset-xs": "1px 1px 0px 0px #0a0a0d",
        "offset-sm": "2px 2px 0px 0px #0a0a0d",
        offset: "4px 4px 0px 0px #0a0a0d",
        "offset-lg": "6px 6px 0px 0px #0a0a0d",
        "offset-accent": "4px 4px 0px 0px #84cc16",
      },
      fontSize: {
        "8xl": ["5.5rem", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
      },
      keyframes: {
        swim: {
          "0%": { transform: "translateX(0) translateY(0) rotate(0deg)" },
          "25%": { transform: "translateX(8px) translateY(-6px) rotate(3deg)" },
          "50%": { transform: "translateX(16px) translateY(0) rotate(0deg)" },
          "75%": { transform: "translateX(8px) translateY(6px) rotate(-3deg)" },
          "100%": { transform: "translateX(0) translateY(0) rotate(0deg)" },
        },
        bob: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "bob-slow": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        drift: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(24px)" },
        },
      },
      animation: {
        swim: "swim 7s ease-in-out infinite",
        "swim-slow": "swim 11s ease-in-out infinite",
        bob: "bob 5s ease-in-out infinite",
        "bob-slow": "bob-slow 8s ease-in-out infinite",
        drift: "drift 9s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
