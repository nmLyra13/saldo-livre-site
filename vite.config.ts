import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

// "npm run build": site normal (GitHub Pages). "npm run previa": um único HTML, com tudo embutido.
export default defineConfig(({ mode }) => ({
  base: "./",
  plugins: mode === "previa" ? [react(), viteSingleFile()] : [react()],
  build: {
    outDir: mode === "previa" ? "dist-previa" : "dist",
    assetsInlineLimit: mode === "previa" ? 100_000_000 : 4096,
  },
}));
