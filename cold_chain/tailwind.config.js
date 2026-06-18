/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        slate: {
          50: "#f8fafc",
          100: "#f1f5f9",
          200: "#e2e8f0",
          300: "#cbd5e1",
          400: "#94a3b8",
          500: "#64748b",
          600: "#475569",
          700: "#334155",
          800: "#1e293b",
          900: "#0f172a",
          950: "#020617",
        },
        cyan: {
          400: "#06b6d4",
          500: "#06b6d4",
          600: "#0891b2",
        },
      },
      animation: {
        "pulse": "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "glow": "glow 2s ease-in-out infinite",
      },
      keyframes: {
        glow: {
          "0%, 100%": {
            "box-shadow": "0 0 20px rgba(6, 182, 212, 0.5)",
          },
          "50%": {
            "box-shadow": "0 0 30px rgba(6, 182, 212, 0.8)",
          },
        },
      },
      backdropBlur: {
        md: "12px",
      },
    },
  },
  plugins: [],
};
