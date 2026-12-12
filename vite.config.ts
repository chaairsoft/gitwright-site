import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath, URL } from "node:url";

// GitHub Pages serves a project site from /<repo>/. Set SITE_BASE=/ for a
// custom domain such as https://gitwright.dev/.
const base = process.env.SITE_BASE ?? "/gitwright-site/";

export default defineConfig({
  base,
  plugins: [tailwindcss(), react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
});
