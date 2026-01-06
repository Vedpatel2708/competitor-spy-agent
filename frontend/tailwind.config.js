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
            black: "#050505",
            dark: "#0a0f0d",
            green: "#00ff41",
            dim: "#003b00",
          }
        },
        fontFamily: {
          mono: ['"JetBrains Mono"', 'monospace'], // Ensure you import this font in index.css
        },
        animation: {
          'scan': 'scan 2s linear infinite',
        },
        keyframes: {
          scan: {
            '0%': { top: '0%', opacity: '0' },
            '50%': { opacity: '1' },
            '100%': { top: '100%', opacity: '0' },
          }
        }
      },
    },
    plugins: [],
  }