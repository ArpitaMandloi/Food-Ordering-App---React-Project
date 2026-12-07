import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.js",
    globals: true,
  },

  server: {
    proxy: {
      "/swiggy-api": {
        target: "https://www.swiggy.com",
        changeOrigin: true,
        secure: true,

        headers: {
          Referer: "https://www.swiggy.com/",
          Origin: "https://www.swiggy.com",
          "User-Agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36",
          Accept: "application/json",
        },

        rewrite: (path) => path.replace(/^\/swiggy-api/, ""),
      },

      "/namaste-api": {
        target: "https://namastedev.com",
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/namaste-api/, ""),
      },
    },
  },
});