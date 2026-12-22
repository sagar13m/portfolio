import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  root: "app",

  base: "/portfolio/",

  build: {
    outDir: "../dist",
    emptyOutDir: true,
  },

  define: {
    BUILD_YEAR: new Date().getFullYear(),
  },

  plugins: [react(), tailwindcss()],
});