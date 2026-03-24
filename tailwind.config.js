/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        studio: {
          bg: "#0f172a",
          indigo: "#6366f1",
          teal: "#14b8a6",
        },
      },
      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, #6366f1 0%, #14b8a6 100%)",
        "gradient-brand-soft":
          "linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(20, 184, 166, 0.2) 100%)",
        "gradient-radial-glow":
          "radial-gradient(ellipse 80% 50% at 50% -20%, rgba(99, 102, 241, 0.35), transparent)",
      },
      animation: {
        "pulse-subtle": "pulse-subtle 2.5s ease-in-out infinite",
      },
      keyframes: {
        "pulse-subtle": {
          "0%, 100%": { opacity: "1", boxShadow: "0 0 0 0 rgba(99, 102, 241, 0.4)" },
          "50%": { opacity: "0.92", boxShadow: "0 0 16px 4px rgba(99, 102, 241, 0.25)" },
        },
      },
      boxShadow: {
        glass: "0 8px 32px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
        "glass-hover":
          "0 20px 48px rgba(99, 102, 241, 0.15), 0 8px 24px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.08)",
      },
    },
  },
  plugins: [],
};
