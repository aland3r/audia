import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base = nome do repositório, para o GitHub Pages (aland3r.github.io/audia/)
export default defineConfig({
  plugins: [react()],
  base: "/audia/",
});
