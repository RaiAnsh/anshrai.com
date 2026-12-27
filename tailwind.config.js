/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ground:  "#e6ebef",
        surface: "#ffffff",
        bg:      "#e6ebef",      // legacy alias
        card:    "#ffffff",      // legacy alias
        fg:      "#14202e",
        muted:   "#45525f",
        accent:  "#1d3fbb",
        // legacy aliases
        gold:    "#1d3fbb",
        blue:    "#1d3fbb",
        purple:  "#1d3fbb",
      },
      fontFamily: {
        sans:    ["var(--font-ui)",      "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia",   "serif"],
        heading: ["var(--font-display)", "Georgia",   "serif"],  // legacy alias
        ui:      ["var(--font-ui)",      "system-ui", "sans-serif"],
      },
      letterSpacing: {
        tightest: "-0.05em",
        tighter:  "-0.035em",
      },
    },
  },
  plugins: [],
};
