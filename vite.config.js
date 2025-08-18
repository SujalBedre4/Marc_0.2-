import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: [
      "e5252951290f.ngrok-free.app",
      "18fecab71dd5.ngrok-free.app",
      "4c445bfb45dc.ngrok-free.app",
      "4df0c679b62e.ngrok-free.app",
      "22dbb108e7e8.ngrok-free.app",
      "cd00edd0c31b.ngrok-free.app",
      "5c892039c71f.ngrok-free.app",
    ],
  },
});
