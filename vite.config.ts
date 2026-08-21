import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, "index.html"),
        photos: resolve(__dirname, "photos.html"),
      },
    },
  },
  server: {
    host: "127.0.0.1",
  },
});
