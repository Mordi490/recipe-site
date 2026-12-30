import { defineConfig } from "astro/config";
import tailwind from "@tailwindcss/vite";
import vercel from "@astrojs/vercel";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  vite: {
    plugins: [tailwind()],
  },
  site: "https://www.bentesoppskrifter.no",
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: "no",
        locales: { no: "no" },
      },
    }),
  ],
  output: "static",
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
});
