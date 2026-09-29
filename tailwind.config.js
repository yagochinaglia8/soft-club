/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Urbanist", "system-ui", "sans-serif"],
      },
      colors: {
        cream: "#FAF7F4",
        shell: "#F3EEEA",
        ink: "#1F1A24",
        muted: "#6E6674",
        line: "#E9E2DC",
        blush: "#F6D5DC",
        rose: "#E4A3B4",
        lavender: "#E3DBF5",
        lilac: "#B7A6E3",
        sage: "#DCEAD8",
        mint: "#9FC7A8",
        peach: "#FBE3D2",
        butter: "#F8EFC9",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 20px 60px -20px rgba(31, 26, 36, 0.15)",
        glow: "0 0 80px -10px rgba(228, 163, 180, 0.6)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-14px) scale(1.03)" },
        },
        breathe: {
          "0%, 100%": { transform: "scale(0.92)", opacity: "0.85" },
          "50%": { transform: "scale(1.06)", opacity: "1" },
        },
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        breathe: "breathe 8s ease-in-out infinite",
        "fade-up": "fadeUp .6s ease-out both",
      },
    },
  },
  plugins: [],
};
