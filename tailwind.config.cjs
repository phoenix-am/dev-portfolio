/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  darkMode: "class",
  mode: "jit",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0058be",
          container: "#2170e4",
        },
        surface: {
          base: "var(--color-base)",
          section: "var(--color-section)",
          card: "var(--color-card)",
          floating: "var(--color-floating)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
        }
      },
      // Blue text needs a lighter shade in dark mode; blue buttons keep the deep one
      textColor: {
        primary: {
          DEFAULT: "rgb(var(--color-primary-text) / <alpha-value>)",
        },
      },
      fontFamily: {
        heading: ["Space Grotesk", "sans-serif"],
        body: ["Inter", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      fontSize: {
        'display-lg': '3.5rem',
        'title-lg': '1.5rem',
      },
      boxShadow: {
        modal: "0 20px 40px rgba(17, 28, 45, 0.06)",
      },
      borderRadius: {
        'full': '9999px',
      },
      gridTemplateColumns: {
        '12': 'repeat(12, minmax(0, 1fr))',
      },
      transitionDuration: {
        'DEFAULT': '200ms',
      },
      transitionTimingFunction: {
        'DEFAULT': 'ease-in-out',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
};