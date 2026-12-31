import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';
import robotsTxt from 'astro-robots-txt';

// https://astro.build/config
export default defineConfig({
  // base: '.', // Set a path prefix.
  site: 'https://aaronspring.github.io/', // Use to generate your sitemap and canonical URLs in your final build.
  trailingSlash: 'always', // Use to always append '/' at end of url
  markdown: {
    shikiConfig: {
      // Choose from Shiki's built-in themes (or add your own)
      // https://github.com/shikijs/shiki/blob/main/docs/themes.md
      theme: 'monokai',
    },
  },
  integrations: [react(), tailwind({}), sitemap({
      // noindex pages stay out of the sitemap too.
      filter: (page) => !/\/(impressum|datenschutz)\/$/.test(page),
      // Project sites deployed from their own repos; keep in sync with the
      // site maps in this README and the aaronspring/aaronspring README.
      customPages: [
        'https://aaronspring.github.io/wasserstandvorhersage_overwerder/',
        'https://aaronspring.github.io/zu-fuss-zu-kita-und-schule/',
        'https://aaronspring.github.io/world-cup-climate/',
        'https://aaronspring.github.io/llm-cliche-highlighter-de/',
      ],
    }), robotsTxt()],
});
