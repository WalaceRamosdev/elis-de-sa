import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.enfermeiraelis.com.br',
  output: 'static',
  integrations: [
    sitemap({
      // a página de manual é interna, não precisa aparecer no Google
      filter: (page) => !page.includes('/manual'),
    }),
  ],
});
