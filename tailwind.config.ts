import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#025269",
          dark: "#013B4C",
        },
        brand: {
          // Official 8-Color Palette
          teal: "#0199BB",       // RGB 1-153-187 (Cyan / Teal Blue)
          mint: "#8FD2C8",       // RGB 143-210-200 (Soft Mint / Aqua Ice)
          blue: "#1166B0",       // RGB 17-102-176 (Primary Brand Blue)
          navy: "#025269",       // RGB 2-82-105 (Deep Navy)
          darkNavy: "#013B4C",
          greenDark: "#7BC144",  // RGB 123-193-68 (Accent Green)
          lime: "#7BC144",
          sparkGreen: "#7BC144",
          slateTeal: "#65A1AC",  // RGB 101-161-172 (Slate Teal / Muted Blue)
          turquoise: "#2FBEBC",  // RGB 47-190-188 (Bright Turquoise)
          gray: "#646464",       // RGB 100-100-100 (Neutral Gray)
          text: "#646464",       // Gray for text, captions, tables
          heading: "#1166B0",    // Color for titles & headings (Brand Blue)

          // Semantic Theme Utilities
          lightBlue: "#0199BB",
          green: "#F0F8EC",      // Soft light green tint
          // Design guidelines (Dec 2026): white base, #F2F8FA light bands, deep teal headings.
          sky: "#F2F8FA",        // Light gray-blue band / card ground
          bg: "#F2F8FA",
          border: "#DCE7EC",     // Hairline rule
          ivory: "#F2F8FA",      // (was cream; cream is retired)
          ink: "#025269",        // Deep Teal: headings and dark bands
          royal: "#1166B0",      // Royal Blue: buttons, labels, results band
          deepTeal: "#025269",
          brightBlue: "#0199BB",
          steel: "#65A1AC",
          mist: "#F2F8FA",
          body: "#3D3D3D",       // Body copy
          caption: "#646464",
          heroTop: "#2A75CB",
          heroBottom: "#1D4685",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        heading: ["var(--font-sans)"],
        display: ["var(--font-display)"],
        serif: ["var(--font-display)"],
        montserrat: ["var(--font-sans)"],
        jakarta: ["var(--font-sans)"],
        inter: ["var(--font-sans)"],
      },
      boxShadow: {
        card: "none",
        "card-hover": "none",
        faq: "0 3px 10px rgba(2, 82, 105, 0.04)",
        menu: "0 12px 20px rgba(2, 82, 105, 0.08)",
      },
      borderRadius: {
        brand: "10px",
        btn: "6px",
      },
      maxWidth: {
        container: "1200px",
      },
    },
  },
  plugins: [],
};

export default config;

