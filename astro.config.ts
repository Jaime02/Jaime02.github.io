import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import { defaultLocale, languages } from "./src/i18n/translations";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
// import glsl from "vite-plugin-glsl";

// https://astro.build/config
export default defineConfig({
  output: "static",
  site: "https://resano.es",
  integrations: [
    react({
      experimentalReactChildren: true,
    }),
    sitemap(),
  ],
  i18n: {
    locales: Object.keys(languages),
    defaultLocale: defaultLocale,
  },
  vite: {
    plugins: [
      // TODO update Astro to support Tailwind
      tailwindcss(),
    ],
    build: {
      assetsInlineLimit: 0,
      rollupOptions: {
        output: {
          assetFileNames: "[ext]/[name][extname]",
          entryFileNames: "script/entry.js",
        },
      },
      cssCodeSplit: false,
    },
    resolve: {
      alias: [{ find: "@", replacement: "/src" }],
    },
  },
});
