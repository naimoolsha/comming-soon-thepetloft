import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

const siteOrigin = process.env.VITE_SITE_ORIGIN ?? "";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tsconfigPaths(),
    tailwindcss(),
    {
      name: "html-inject-site-origin",
      transformIndexHtml(html) {
        return html.replace(/__SITE_ORIGIN__/g, siteOrigin);
      },
    },
  ],
});
