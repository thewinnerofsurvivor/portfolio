import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Served from https://thewinnerofsurvivor.github.io/portfolio/ on GitHub Pages.
  base: "/portfolio/",
});
