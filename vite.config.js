import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Served from the custom domain esterolivellacapellades.com
  base: "/",
  plugins: [tailwindcss()],
});
