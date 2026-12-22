import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  // Source lives in app/; the repository root holds the published build
  root: "app",
  build: { outDir: "../dist", emptyOutDir: true },
  // Relative paths support a GitHub Pages project or user site.
  base: "./",
  define: { BUILD_YEAR: new Date().getFullYear() },
  plugins: [react(), tailwindcss()],
});
