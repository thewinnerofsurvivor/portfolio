import { copyFile } from "node:fs/promises";
import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

/**
 * GitHub Pages has no single-page-app fallback: opening /portfolio/projects
 * directly would show its own 404 page. It serves 404.html for any unknown
 * path, so make that a copy of index.html; the app then loads and React
 * Router renders the right page for the URL.
 */
const spaFallback = () => {
  let outDir;
  return {
    name: "spa-fallback-404",
    apply: "build",
    configResolved: (config) => (outDir = resolve(config.root, config.build.outDir)),
    closeBundle: () => copyFile(resolve(outDir, "index.html"), resolve(outDir, "404.html")),
  };
};

export default defineConfig({
  plugins: [react(), spaFallback()],
  // Served from https://thewinnerofsurvivor.github.io/portfolio/ on GitHub Pages.
  base: "/portfolio/",
});
