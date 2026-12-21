import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import tailwind from '@astrojs/tailwind';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { remarkReadingTime } from './src/utils/remark-reading-time.mjs';
import { remarkImage } from './src/utils/remark-image.mjs';

// https://astro.build/config
export default defineConfig({
  site: 'https://antological.com',
  integrations: [
    mdx(),
    tailwind(),
    react(),
    sitemap(),
  ],
  markdown: {
    remarkPlugins: [
      remarkImage,
      remarkReadingTime,
    ],
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
  mdx: {
    remarkPlugins: [
      remarkImage,
      remarkReadingTime,
    ],
  },
  image: {
    domains: ['antological.com'],
  },
});

