/** Tailwind CSS v3 config, wired to DTCG-generated CSS variables. */
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gift: {
          surface: "var(--component-gift-search-widget-surface)",
          text: "var(--component-gift-search-widget-text)",
          muted: "var(--component-gift-search-widget-muted-text)",
          alert: "var(--component-gift-search-widget-alert-surface)",
          alertIcon: "var(--component-gift-search-widget-alert-icon)",
          start: "var(--component-gift-search-widget-action-start)",
          end: "var(--component-gift-search-widget-action-end)",
          focus: "var(--component-gift-search-widget-focus-ring)",
        },
      },
      spacing: { 'gift-card': 'var(--component-gift-search-widget-padding)',
                 'gift-gap': 'var(--component-gift-search-widget-gap)' },
      borderRadius: { 'gift-card': 'var(--component-gift-search-widget-radius)',
                      'gift-button': 'var(--component-gift-search-widget-button-radius)' },
      fontSize: { 'gift-body': 'var(--component-gift-search-widget-font-body)' },
    },
  },
  plugins: [],
};
