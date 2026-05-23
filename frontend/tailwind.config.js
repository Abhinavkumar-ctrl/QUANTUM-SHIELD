/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          dark: "#0a0f1d",      // Very deep slate dark
          card: "rgba(15, 23, 42, 0.45)", // Semi-transparent glass card
          border: "rgba(255, 255, 255, 0.08)", // Thin white border for glassmorphism
          neonCyan: "#06b6d4",  // Cyan-500
          neonPurple: "#a855f7",// Purple-500
          neonRed: "#ef4444",   // Red-500
          neonGreen: "#10b981", // Emerald-500
          neonYellow: "#f59e0b",// Amber-500
          textMuted: "#94a3b8"  // Slate-400
        }
      },
      backgroundImage: {
        'radial-gradient': 'radial-gradient(circle at top, rgba(99, 102, 241, 0.15) 0%, rgba(10, 15, 29, 0) 70%)',
        'grid-pattern': "linear-gradient(to right, rgba(255, 255, 255, 0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.03) 1px, transparent 1px)"
      },
      boxShadow: {
        'neon-cyan': '0 0 15px rgba(6, 182, 212, 0.3)',
        'neon-purple': '0 0 15px rgba(168, 85, 247, 0.3)',
        'neon-red': '0 0 15px rgba(239, 68, 68, 0.35)',
        'neon-green': '0 0 15px rgba(16, 185, 129, 0.3)',
      },
      animation: {
        'pulse-fast': 'pulse 1.2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'spin-slow': 'spin 12s linear infinite',
        'float': 'float 6s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        }
      }
    },
  },
  plugins: [],
}
