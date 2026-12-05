import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Path where GitHub Pages serves the site: https://laiano.github.io/EsterOlivella/
  // Change to "/" if you connect a custom domain.
  base: "/EsterOlivella/",
  plugins: [tailwindcss()],
});
