import path from "node:path"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

// Tres versiones de la web: /v1, /v2 y /v3 (la raíz muestra la v1)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": path.resolve(import.meta.dirname, "./src") } },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(import.meta.dirname, "index.html"),
        v1: path.resolve(import.meta.dirname, "v1/index.html"),
        v2: path.resolve(import.meta.dirname, "v2/index.html"),
        v3: path.resolve(import.meta.dirname, "v3/index.html"),
      },
    },
  },
})
