import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ["d95151a846a9.ngrok-free.app"],
    host: true,
    hmr: {
      host: "d95151a846a9.ngrok-free.app",
      protocol: "wss",
    },
  },
  build: {
    sourcemap: process.env.NODE_ENV === "development",
    minify: process.env.NODE_ENV === "production",
  },
  // Ignore warnings from browser extensions
  optimizeDeps: {
    exclude: ["moz-extension://*"],
  },
});
