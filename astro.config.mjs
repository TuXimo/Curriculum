import { defineConfig } from "astro/config";
import tailwind from "@tailwindcss/vite";
export default defineConfig({
  site: "https://maximobrunetti.com.ar",
  vite: { plugins: [tailwind()] },
});
