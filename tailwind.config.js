/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Urbanist", "Arial", "Helvetica", "sans-serif"],
        display: ["Fraunces", "Georgia", "serif"],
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
      backgroundImage: {
        // Gradient Glow — Lilac → Rose → Peach, linear 135° (brand book p.17). Max 1 per piece.
        glow: "linear-gradient(135deg, #B7A6E3 0%, #E4A3B4 52%, #FBE3D2 100%)",
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "2.5rem",
      },
      boxShadow: {
        soft: "0 24px 60px -24px rgba(31, 26, 36, 0.18)",
        glow: "0 14px 40px -12px rgba(228, 163, 180, 0.75)",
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
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        pop: {
          from: { opacity: "0", transform: "translateY(-6px) scale(.97)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        shine: {
          "0%": { transform: "translateX(-120%) skewX(-20deg)" },
          "60%, 100%": { transform: "translateX(220%) skewX(-20deg)" },
        },
        kenburns: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.08)" },
        },
        drift: {
          "0%, 100%": { transform: "translate(0, 0) rotate(0deg)" },
          "33%": { transform: "translate(18px, -12px) rotate(6deg)" },
          "66%": { transform: "translate(-12px, 10px) rotate(-4deg)" },
        },
      },
      animation: {
        float: "float 9s ease-in-out infinite",
        breathe: "breathe 8s ease-in-out infinite",
        "fade-up": "fadeUp .7s cubic-bezier(.2,.7,.2,1) both",
        marquee: "marquee 38s linear infinite",
        pop: "pop .18s ease-out both",
        shine: "shine 3.6s ease-in-out infinite",
        kenburns: "kenburns 14s ease-out both",
        drift: "drift 18s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
