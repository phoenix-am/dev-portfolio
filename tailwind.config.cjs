/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "var(--color-primary)",
          hover: "var(--color-primary-hover)",
          on: "var(--color-on-primary)",
        },
        accent: {
          DEFAULT: "var(--color-accent)",
          on: "var(--color-on-accent)",
        },
        // The green band and the lilac button on it look the same in both themes
        band: { DEFAULT: "#0F4C3A", text: "#F7F8F6", muted: "#C3D5CC", line: "#7FA898" },
        lilac: { DEFAULT: "#CFC6F2", hover: "#DDD6F7" },
        ink: "#17201C",
        line: "var(--color-line)",
        surface: {
          base: "var(--color-base)",
          section: "var(--color-section)",
          card: "var(--color-card)",
        },
        text: {
          primary: "var(--color-text-primary)",
          secondary: "var(--color-text-secondary)",
        },
      },
      fontFamily: {
        heading: ['"Bricolage Grotesque"', "sans-serif"],
        body: ["Geist", "system-ui", "sans-serif"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      boxShadow: {
        modal: "0 20px 40px rgba(23, 32, 28, 0.12)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
