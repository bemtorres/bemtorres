import { heroui } from "@heroui/react";

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{astro,html,js,jsx,md,mdx,ts,tsx}",
    "./node_modules/@heroui/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "monospace"],
      },
    },
  },
  darkMode: "class",
  plugins: [
    heroui({
      themes: {
        light: {
          colors: {
            primary: { DEFAULT: "#C2410C", foreground: "#FFFFFF" },
            secondary: { DEFAULT: "#0C8599", foreground: "#FFFFFF" },
          },
        },
        dark: {
          colors: {
            primary: { DEFAULT: "#F76707", foreground: "#FFFFFF" },
            secondary: { DEFAULT: "#22B8CF", foreground: "#0B0B0C" },
          },
        },
      },
    }),
  ],
};
