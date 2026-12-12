// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import cloudflare from "@astrojs/cloudflare";

// https://astro.build/config
export default defineConfig({
 site: "https://prit.eu.org",
 // Canonical URL form everywhere: internal links, glob post URLs,
 // canonical tags and the sitemap all use trailing slashes.
 trailingSlash: "always",
 integrations: [sitemap()],
 adapter: cloudflare({ prerenderEnvironment: "node" }),
 vite: {
   plugins: [tailwindcss()],
 }
});
