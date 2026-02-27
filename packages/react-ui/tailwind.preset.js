/**
 * @zwing/ui — Tailwind CSS preset
 *
 * Add this to your consuming app's tailwind.config:
 *
 *   import zwingPreset from "@zwing/ui/tailwind-preset";
 *   export default {
 *     presets: [zwingPreset],
 *     content: [
 *       "./src/**\/*.{js,ts,jsx,tsx}",
 *       "./node_modules/@zwing/ui/dist/**\/*.js",   // ← pick up Zwing classes
 *     ],
 *   };
 */

/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        // IBM Plex Sans must be loaded by the consuming app (e.g. next/font)
        "ibm-plex-sans": ["var(--font-ibm-plex-sans)", "IBM Plex Sans", "sans-serif"],
      },
      colors: {
        // Zwing brand palette
        zwing: {
          purple:  "#8540f5",
          cyan:    "#0dcaf0",
          teal:    "#087990",
          yellow:  "#ffda6a",
          mint:    "#d2f4ea",
          danger:  "#dc3545",
          success: "#28a745",
          link:    "#6610f2",
        },
      },
    },
  },
};
