import type { Config } from "tailwindcss";

// En Tailwind v4 los colores, sombras y radios se definen en globals.css
// dentro del bloque @theme. Este archivo solo mantiene el content path.
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
};

export default config;
