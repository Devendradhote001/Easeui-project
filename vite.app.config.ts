import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// App build config — used by Vercel for the documentation/preview site.
// The library build (vite.config.ts) remains separate for npm publishing.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: "dist-app",
    emptyOutDir: true,
  },
});
