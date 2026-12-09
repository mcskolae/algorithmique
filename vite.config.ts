import { defineConfig } from "vite";

export default defineConfig({
  appType: "spa",

  server: {
    port: 5173,
    open: true,
  },

  build: {
    outDir: "dist",
    target: "es2023",
    sourcemap: true,
  },
});
