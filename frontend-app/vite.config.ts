import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [inspectAttr(), react()],
  server: {
    allowedHosts: true, // allow ngrok and other tunnel hosts
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      input: {
        main: path.resolve(__dirname, 'index.html'),
        shawnedecker: path.resolve(__dirname, 'shawnedecker.html'),
        about: path.resolve(__dirname, 'about/index.html'),
        books: path.resolve(__dirname, 'books/index.html'),
        coaching: path.resolve(__dirname, 'coaching/index.html'),
        business: path.resolve(__dirname, 'business/index.html'),
        memberships: path.resolve(__dirname, 'memberships/index.html'),
      },
    },
  },
});
