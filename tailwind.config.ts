import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Identidad oficial — Finca El Arroyo
        beige: {
          DEFAULT: "#EFE6D8", // Beige Trigo — fondos, tarjetas, secciones
        },
        wood: {
          DEFAULT: "#6B4F3F", // Marrón Madera — títulos, navegación, bordes
        },
        mustard: {
          DEFAULT: "#D4A017", // Mostaza — botones, iconografía, estados activos
        },
        charcoal: {
          DEFAULT: "#1F1F1F", // Negro Carbón — texto, contraste
        },
      },
      fontFamily: {
        display: ["var(--font-cinzel)", "serif"], // H1, H2, Hero, nombre del restaurante
        body: ["var(--font-merriweather)", "serif"], // párrafos, menú, formularios
      },
      transitionDuration: {
        DEFAULT: "300ms",
      },
      maxWidth: {
        content: "1280px",
      },
    },
  },
  plugins: [],
};

export default config;
