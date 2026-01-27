// astro.config.mjs

import { defineConfig } from 'astro/config';
import path from 'path';
import cloudflare from '@astrojs/cloudflare';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import alpine from '@astrojs/alpinejs';

export default defineConfig({
  site: 'https://labs-infra.i-kinako.com',
  integrations: [alpine({ entrypoint: '/src/entrypoint' }), react(), sitemap()],
  vite: {
    resolve: {
      alias: {
        '@': path.resolve('./src'),
        '@/components': path.resolve('./src/components'),
        '@/layouts': path.resolve('./src/layouts'),
        '@/lib': path.resolve('./src/lib'),
        '@/styles': path.resolve('./src/styles'),
        '@/types': path.resolve('./src/types'),
      },
    },
  },
  output: 'static',
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
});
